import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import PartnerProof from '@/components/PartnerProof';
import {
  buildGraph,
  businessNode,
  webPageNode,
  serviceNode,
  BUSINESS_DESCRIPTION_DFW,
} from '@/lib/schema';

// Fence Calculator landing page (Dec 4, 2026). The lead magnet: a
// homeowner lands here, draws the fence line on their own yard, and
// sees a real estimate, one price, before any contact information is asked
// for. The tool itself ships as a self-contained static file
// (public/fence-calculator-tool.html) and runs in the iframe below;
// this page is the indexable shell around it: search-facing copy, the
// plain offer, and the partner proof.
//
// The page query string (UTMs from ads or shares) is passed through
// to the tool frame, and the tool records it on the lead row, so
// calculator leads carry the same attribution as form leads.
//
// Deliberately not wired into the programmatic city and service
// template system, and not linked from city pages yet. It stands on
// its own as a landing page; internal linking is a later pass.

const PAGE_URL = 'https://fencestexas.com/fence-calculator';
const TOOL_SRC = '/fence-calculator-tool.html';

function CheckChip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-texas-terracotta/10 rounded-full">
      <svg className="w-5 h-5 text-texas-terracotta shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-sm font-medium text-texas-terracotta">{children}</span>
    </div>
  );
}

const FenceCalculatorPage = () => {
  const [toolSrc, setToolSrc] = useState(TOOL_SRC);
  const toolFrameRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    // Carry this page's query string (UTMs, campaign tags) into the
    // tool so a lead from the calculator is attributed exactly like a
    // lead from any other page on the site.
    if (window.location.search) {
      setToolSrc(TOOL_SRC + window.location.search);
    }
  }, []);

  // Full-viewport focus mode (Dec 11, 2026): on a phone, once the yard
  // loads, the tool asks for the whole viewport so drawing feels like
  // an app instead of a window inside a page. The tool posts
  // {type: 'fb-focus-mode', on} and this page stretches its frame:
  // fixed, inset 0, 100dvw by 100dvh, page scroll locked behind it.
  // The tool's X posts on: false; the frame returns to its place in
  // the page and the scroll position the visitor left is restored.
  // The fixed overlay is the baseline on every phone browser (iPhone
  // Safari has no element fullscreen); nothing here depends on the
  // Fullscreen API. Desktop never sends the message, and the width
  // check below is a second guard.
  useEffect(() => {
    const frame = toolFrameRef.current;
    if (!frame) return;
    let active = false;
    let savedScrollY = 0;
    let prevFrameCss = '';
    let prevHtmlOverflow = '';
    let prevBodyOverflow = '';
    // iPhone Safari's bottom toolbar can overlap a 100dvh frame: dvh is
    // the layout height, and the toolbar covers part of it while it is
    // shown. While focus is on, pin the frame to the visual viewport
    // (the part of the screen the visitor actually sees) and refit on
    // every visual viewport change, so the tool's bottom bar never sits
    // under the browser chrome. Falls back to the 100dvh sizing when
    // visualViewport is unavailable.
    const vv = window.visualViewport;
    const fitFrame = () => {
      if (!active || !vv) return;
      frame.style.width = vv.width + 'px';
      frame.style.height = vv.height + 'px';
      frame.style.left = vv.offsetLeft + 'px';
      frame.style.top = vv.offsetTop + 'px';
    };
    const restore = () => {
      if (!active) return;
      active = false;
      if (vv) {
        vv.removeEventListener('resize', fitFrame);
        vv.removeEventListener('scroll', fitFrame);
      }
      frame.style.cssText = prevFrameCss;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.scrollTo(0, savedScrollY);
    };
    const onMessage = (ev: MessageEvent) => {
      if (ev.source !== frame.contentWindow) return;
      const data = ev.data as { type?: string; on?: boolean } | null;
      if (!data || data.type !== 'fb-focus-mode') return;
      if (data.on) {
        if (active || window.innerWidth > 700) return;
        active = true;
        savedScrollY = window.scrollY;
        prevFrameCss = frame.style.cssText;
        prevHtmlOverflow = document.documentElement.style.overflow;
        prevBodyOverflow = document.body.style.overflow;
        frame.style.position = 'fixed';
        frame.style.top = '0';
        frame.style.left = '0';
        frame.style.width = '100dvw';
        frame.style.height = '100dvh';
        frame.style.minHeight = '0';
        frame.style.zIndex = '9999';
        frame.style.borderRadius = '0';
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        fitFrame();
        if (vv) {
          vv.addEventListener('resize', fitFrame);
          vv.addEventListener('scroll', fitFrame);
        }
      } else {
        restore();
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      restore();
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Fence Calculator: Draw Your Fence on Your Yard, See Your Estimate | Fences Texas</title>
        <meta
          name="description"
          content="Free fence cost calculator for Dallas Fort Worth. Enter your address, draw your fence line on your actual yard, try cedar, pine, or iron, and see your estimate before you share any contact information."
        />
        <link rel="canonical" href={PAGE_URL} />
        {/* Claims-safe structured data, same graph pattern as the service
            hub pages (Dec 11, 2026, SEO elite pass): this page previously
            shipped with no business, page, or service markup at all. The
            service description is condensed from this page's own visible
            copy, per the rules in lib/schema.ts. No prices, no ratings. */}
        <script type="application/ld+json">
          {buildGraph([
            businessNode(BUSINESS_DESCRIPTION_DFW),
            webPageNode(PAGE_URL, 'Fence Calculator'),
            serviceNode({
              pageUrl: PAGE_URL,
              name: 'Fence Calculator',
              description:
                'Enter your address, trace the fence line on your actual yard, try cedar, pine, or iron, and see your estimate before you share any contact information.',
            }),
          ])}
        </script>
        {/* One reCAPTCHA badge on this page, not two (Dec 10, 2026): the
            site shell (index.html) loads reCAPTCHA Enterprise globally,
            which drops a page-level badge at the bottom right, and the
            calculator tool inside the iframe loads the same script and
            drops its own badge in the same corner, so the two stacked
            over the map. This page has no form of its own; every form
            here lives inside the tool, and the tool keeps its badge and
            its verification flow exactly as they were. The unused
            page-level badge is hidden on this route only (Helmet drops
            this style again when the page unmounts). */}
        <style>{`.grecaptcha-badge{visibility:hidden !important;}`}</style>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-[#f6f2ec]">
        {/* Slim header: the brand and the tool name, nothing to click away to. */}
        <header className="bg-white border-b border-secondary">
          <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-4">
            <span className="text-xl font-bold text-foreground">
              Fences <span className="text-texas-terracotta">Texas</span>
            </span>
            <span className="text-sm font-medium text-texas-terracotta text-right">
              Fence calculator
            </span>
          </div>
        </header>

        <main className="flex-1">
          <section className="px-4 pt-8 pb-6 md:pt-10">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-block px-4 py-1 bg-texas-terracotta/10 rounded-full text-texas-terracotta text-sm font-medium mb-4">
                Free online fence calculator for Dallas Fort Worth
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Draw your fence. See your estimate.
              </h1>
              <p className="text-muted-foreground mt-4 text-base md:text-lg leading-relaxed">
                Enter your address and we fly to your house. Trace the fence line on your
                actual yard, try cedar, pine, or iron, and watch your estimate update as you
                build. No sign up, no email, and no phone number needed to see your estimate.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mt-6">
                <CheckChip>Your estimate before any contact info</CheckChip>
                <CheckChip>Measured on your own yard</CheckChip>
                <CheckChip>One-year workmanship warranty in writing</CheckChip>
              </div>
            </div>
          </section>

          {/* The tool. It is a full height app, not a widget: the frame
              gets nearly the whole viewport so drawing on a phone or a
              desktop feels the same. */}
          <section className="px-0 sm:px-4 pb-10">
            <div className="mx-auto max-w-6xl">
              <iframe
                ref={toolFrameRef}
                data-fc-tool="true"
                src={toolSrc}
                title="Fence calculator: draw your fence line on your yard and see your estimate"
                className="w-full block bg-[#0b1c2c] sm:rounded-xl shadow-md"
                style={{ height: 'min(880px, calc(100vh - 110px))', minHeight: '560px', border: 0 }}
                loading="eager"
              />
            </div>
          </section>

          {/* How it works, stated plainly. */}
          <section className="bg-white px-4 py-12">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">How the fence calculator works</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-secondary/20 rounded-lg p-6">
                  <p className="font-bold text-texas-terracotta mb-2">1. Draw your fence</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Type your address, then click the corners of your fence line on the
                    aerial view of your yard. Add gates where they go. The calculator
                    measures every side as you draw.
                  </p>
                </div>
                <div className="bg-secondary/20 rounded-lg p-6">
                  <p className="font-bold text-texas-terracotta mb-2">2. See your estimate</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Pick cedar, pine, or iron, a height, and a style, and see one price
                    for your exact footage, priced line by line. Save it by email if you
                    want it sent to you. Nothing is required to look.
                  </p>
                </div>
                <div className="bg-secondary/20 rounded-lg p-6">
                  <p className="font-bold text-texas-terracotta mb-2">3. Get it built</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    When you are ready, send your drawing to one local contractor. He calls
                    within one business day to schedule your free measurement, verifies the
                    exact measurements on site, and writes the itemized quote.
                  </p>
                </div>
              </div>

              <div className="mt-10 space-y-3 text-muted-foreground leading-relaxed">
                <p>
                  The estimate is measured from your drawing on aerial imagery, and it is
                  one price at the rate shown. Your contractor verifies the measurements
                  on site before work starts; if the measured footage differs, the total
                  adjusts at that same rate, nothing else changes. The written quote after
                  the measurement is the number you approve.
                </p>
                <p>
                  Your drawing, measurements, and design go to that one contractor only.
                  Your number is never sold or shared with anyone else.
                </p>
                <p>
                  Homes and businesses are both welcome, at any scale. A backyard privacy
                  fence, a full commercial perimeter, or a gate that will not close all
                  start with the same drawing.
                </p>
              </div>

              <figure className="mt-10">
                <img
                  src="/images/residential-board-on-board.jpg"
                  alt="Board-on-board cedar privacy fence with trim and cap rail on a stone base in a suburban backyard"
                  className="w-full rounded-lg shadow-md object-cover"
                  loading="lazy"
                />
                <figcaption className="text-sm text-muted-foreground mt-2">
                  Board-on-board cedar privacy fence with trim and cap, built on a stone base.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Partner proof, exactly as established on the main site. */}
          <PartnerProof />
        </main>

        {/* Slim legal footer, same as the landing pages. */}
        <footer className="bg-white border-t border-secondary">
          <div className="mx-auto max-w-5xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>
              Fences <span className="text-texas-terracotta font-semibold">Texas</span>
              {' '}&middot; Free fence calculator for Dallas Fort Worth
            </span>
            <span className="flex gap-5">
              <Link to="/privacy-policy" className="underline hover:text-texas-terracotta">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="underline hover:text-texas-terracotta">Terms and Conditions</Link>
            </span>
          </div>
        </footer>
      </div>
    </>
  );
};

export default FenceCalculatorPage;
