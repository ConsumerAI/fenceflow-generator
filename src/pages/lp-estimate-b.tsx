import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import UsaStyleLeadForm from '@/components/UsaStyleLeadForm';
import PartnerProof from '@/components/PartnerProof';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';

// Dedicated cold traffic landing page, variant B, for the Facebook
// funnel A/B test (Dec 2, 2026). The shell is identical to variant A
// (/lp/estimate): same slim header, same hero, same offer, same
// PartnerProof block. The only test variable is the form: variant B
// runs UsaStyleLeadForm, a replica of the fencecompaniesusa.com step
// flow (ZIP, project type and timeline, contact details, success
// screen) with the USA form's fabricated social proof swapped out for
// the locked Texas wording.
//
// Attribution: the form records source_page as this page's full URL
// plus the standard UTM capture, so test leads are unmistakable in the
// leads table next to organic rows and next to variant A rows.
//
// Kept out of organic on purpose: noindex and nofollow in the head
// below, and the route is prerender-only in scripts/routes.mjs (it is
// rendered to static HTML for speed but never enters the sitemap), so
// it cannot compete with or duplicate any SEO page.

const scrollToForm = () => {
  document.querySelector('[data-lead-form="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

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

const LpEstimateBPage = () => {
  return (
    <>
      <Helmet>
        <title>Free Fence Estimate | Fences Texas</title>
        <meta
          name="description"
          content="See your new fence priced on your own yard before you spend a dollar. Free online estimate in about 60 seconds, then one local DFW contractor calls within one business day to schedule your free measurement."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-[#f6f2ec]">
        {/* Slim header: the brand and the promise, nothing to click away to. */}
        <header className="bg-white border-b border-secondary">
          <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-4">
            <span className="text-xl font-bold text-foreground">
              Fences <span className="text-texas-terracotta">Texas</span>
            </span>
            <span className="text-sm font-medium text-texas-terracotta text-right">
              Free fence estimate
            </span>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero and the estimate experience. One column, phone first:
              headline, one short paragraph, the trust chips, then the
              form itself. On wide screens the same column stays narrow
              and centered so the funnel never sprawls. */}
          <section className="px-4 pt-8 pb-10 md:pt-12">
            <div className="mx-auto max-w-xl">
              <div className="inline-block px-4 py-1 bg-texas-terracotta/10 rounded-full text-texas-terracotta text-sm font-medium mb-4">
                Free online fence estimates for Dallas Fort Worth
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                See your new fence priced on your own yard, before you spend a dollar.
              </h1>
              <p className="text-muted-foreground mt-4 text-base md:text-lg leading-relaxed">
                Type in your ZIP, your footage, and the material you want. The calculator gives
                you a ballpark range in about 60 seconds, built from the numbers you enter. If
                the range works for you, send the form: one local contractor calls within one
                business day to schedule your free measurement and write the real, itemized
                quote. Your number goes to that one contractor only.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6">
                <CheckChip>One contractor call within one business day</CheckChip>
                <CheckChip>Free measurement and itemized quote</CheckChip>
                <CheckChip>One-year workmanship warranty in writing</CheckChip>
              </div>

              <div className="mt-8">
                <UsaStyleLeadForm />
              </div>
            </div>
          </section>

          {/* The real offer, stated plainly. */}
          <section className="bg-white px-4 py-12">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">What happens after the estimate</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-secondary/20 rounded-lg p-6">
                  <p className="font-bold text-texas-terracotta mb-2">1. Run the estimate</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    ZIP, footage, and material. About 60 seconds, and no phone number needed to
                    see your range.
                  </p>
                </div>
                <div className="bg-secondary/20 rounded-lg p-6">
                  <p className="font-bold text-texas-terracotta mb-2">2. Send the form</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Your phone number goes to that one contractor only, the one who covers your
                    ZIP. No list of companies calling you after.
                  </p>
                </div>
                <div className="bg-secondary/20 rounded-lg p-6">
                  <p className="font-bold text-texas-terracotta mb-2">3. Get the real quote</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    He calls within one business day to schedule your free measurement, measures
                    your fence line, and writes an itemized quote that spells out gates, removal,
                    and any required permit.
                  </p>
                </div>
              </div>

              <div className="mt-10 space-y-3 text-muted-foreground leading-relaxed">
                <p>
                  The online estimate is free. So are the measurement visit and the written
                  quote, with no obligation. You pay only the contractor you hire, and only for
                  the work.
                </p>
                <p>
                  Every installation is backed by a one-year workmanship warranty in writing.
                </p>
                <p>
                  Homes and businesses are both welcome, at any scale. A backyard privacy fence,
                  a full commercial perimeter, or a gate that will not close all start with the
                  same estimate.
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

          <section className="px-4 py-12">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-2xl font-bold mb-3">Ready when you are</h2>
              <p className="text-muted-foreground mb-6">
                Your ballpark takes about 60 seconds. The measurement and the written quote
                are free.
              </p>
              <Button
                type="button"
                onClick={scrollToForm}
                className="w-full sm:w-auto h-[48px] px-8 text-base bg-texas-terracotta text-white hover:bg-texas-earth transition-colors"
              >
                Get my free estimate
              </Button>
            </div>
          </section>
        </main>

        {/* Slim legal footer: no link farm, just the two pages the form
            itself already points to. */}
        <footer className="bg-white border-t border-secondary">
          <div className="mx-auto max-w-5xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>
              Fences <span className="text-texas-terracotta font-semibold">Texas</span>
              {' '}&middot; Free estimates for Dallas Fort Worth
            </span>
            <span className="flex gap-5">
              <Link to="/privacy-policy" className="underline hover:text-texas-terracotta">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="underline hover:text-texas-terracotta">Terms and Conditions</Link>
            </span>
          </div>
        </footer>
      </div>
      {/* The USA style form reports validation problems with sonner
          toasts, and this app mounts no Toaster anywhere else, so this
          page mounts one locally. Scoped to this page only. */}
      <Toaster />
    </>
  );
};

export default LpEstimateBPage;
