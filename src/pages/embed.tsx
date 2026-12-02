import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

// Webmaster page for the embeddable estimate widget (Nov 30, 2026).
// Offers the free calculator at /embed/estimate to DFW real estate, HOA,
// home improvement, and contractor adjacent sites, with a live preview
// and the copy paste snippet. Copy discipline: no prices (claims register
// item 3), no SEO benefit promises to the host, no invented claims. The
// only ask is that the attribution line in the snippet stays in place,
// stated plainly as what keeps the widget free.

const EMBED_CODE = `<iframe src="https://fencestexas.com/embed/estimate" width="100%" height="980" style="border:1px solid #e3ddd2;border-radius:8px;max-width:560px;background:#ffffff;" title="Fence cost estimate calculator" loading="lazy"></iframe>
<p style="font-size:13px;">Powered by <a href="https://fencestexas.com" target="_blank" rel="noopener">Fences Texas</a></p>`;

const audiences = [
  {
    title: 'Real estate sites and blogs',
    text: 'Buyers and sellers across Dallas Fort Worth price fence work while they plan a move or a listing. The calculator gives them a ballpark on your page, in about a minute, without sending them away to find one.',
  },
  {
    title: 'HOA and neighborhood sites',
    text: 'Fence rules and fence costs are two of the most common questions residents bring to a neighborhood site. The widget answers the cost half with a range built from the footage and material the resident enters.',
  },
  {
    title: 'Home improvement sites',
    text: 'A fence is one of the biggest line items in a yard project. If your readers plan outdoor work anywhere in the metroplex, the estimate fits naturally next to your guides and checklists.',
  },
  {
    title: 'Contractor adjacent businesses',
    text: 'Landscapers, deck and patio builders, pool companies, and suppliers talk to homeowners in the middle of yard projects. The calculator is a useful hand off for the fence part of the conversation.',
  },
];

const faqs = [
  {
    q: 'Does the widget collect my readers\u2019 information?',
    a: 'No. The widget has no contact fields and creates no lead. A reader enters footage, material, gates, and optionally a ZIP code and timeline, and sees a ballpark range. Nothing is submitted anywhere. Only a reader who clicks the button to the full Fences Texas form and completes it there becomes a lead, on our site, under our privacy policy.',
  },
  {
    q: 'What does it cost?',
    a: 'Nothing. There is no fee, no account, no signup, and no advertising inside the widget. The one condition is the attribution line in the snippet below the calculator. That line is how readers reach the full service, and it is what keeps the widget free.',
  },
  {
    q: 'What happens when a reader wants a real price?',
    a: 'The estimate is a planning range, and the widget says so. Under the range, a button takes the reader to Fences Texas, where they can ask for a free measurement. A local contractor calls within one business day to schedule it, measures the fence line, and provides a free written quote that spells out gates, removal, and any required permit line by line.',
  },
  {
    q: 'Can I change how it looks or how tall it is?',
    a: 'The widget is responsive up to 560 pixels wide and uses our branding, so it looks the same on every site. You can adjust the height value in the snippet if your layout needs more or less room; 980 pixels shows the full tool including an estimate. Styling inside the frame is ours, the same way a video embed keeps its player.',
  },
  {
    q: 'Can I take it down later?',
    a: 'Any time. Delete the snippet and the widget is gone. There is no contract, no notice period, and nothing installed on your site beyond the snippet itself.',
  },
];

const EmbedPage = () => {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(EMBED_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Free Fence Estimate Widget for Your Website | Fences Texas</title>
        <meta
          name="description"
          content="Add the free Fences Texas fence estimate calculator to your Dallas Fort Worth website. One copy paste snippet, no cost, no account, no ads."
        />
      </Helmet>

      <Navbar />

      <main>
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Put a free fence estimate calculator on your site
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Fences Texas runs a free online estimate for Dallas Fort Worth fence projects. If your readers plan fence work, you can offer them the same calculator on your own pages with one copy paste snippet. It costs nothing, needs no account, and carries no advertising.
              </p>
              <p className="text-muted-foreground">
                A reader enters rough footage, a material, and a gate count, and sees a ballpark range right there on your page. The widget collects no contact information. Readers who want a firm price can click through to us for a free measurement and a written quote.
              </p>
              <div className="mt-8">
                <Button
                  className="h-[52px] px-10 text-base bg-texas-terracotta text-white hover:bg-texas-earth transition-colors"
                  onClick={() =>
                    document
                      .getElementById('get-the-code')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                >
                  Get the embed code
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">Who it is for</h2>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              {audiences.map((a) => (
                <div key={a.title} className="rounded-lg border border-secondary bg-white p-6">
                  <h3 className="text-xl font-semibold mb-3">{a.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">See it live</h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
              This is the exact widget your readers would use, running below. Try it the way they would: pick a material, enter rough footage, and watch the range appear.
            </p>
            <div className="flex flex-col items-center">
              <iframe
                src="/embed/estimate"
                width="100%"
                height="980"
                style={{
                  border: '1px solid #e3ddd2',
                  borderRadius: '8px',
                  maxWidth: '560px',
                  background: '#ffffff',
                }}
                title="Fence cost estimate calculator"
                loading="lazy"
              />
              <p style={{ fontSize: '13px' }} className="mt-2 text-muted-foreground">
                Powered by{' '}
                <a
                  href="https://fencestexas.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-texas-terracotta underline underline-offset-2"
                >
                  Fences Texas
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-10">How it works</h2>
              <ol className="space-y-6">
                <li className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-texas-terracotta text-white font-bold">1</span>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Your reader gets a ballpark</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      The estimate is built from the footage, material, and gate count the reader enters, the same calculator we run on our own site. The result is labeled a planning range, with a plain explanation of what it cannot price: the actual gates a yard needs, removal of an old fence, and any required permit.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-texas-terracotta text-white font-bold">2</span>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Nothing is collected</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      There are no name, phone, or email fields in the widget, and no submission happens inside it. Your readers stay anonymous on your page, and you are not handing us your audience.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-texas-terracotta text-white font-bold">3</span>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">A firm price is one click away, on our site</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Under the estimate, a button offers a free measurement. It opens Fences Texas in the full browser window, where the reader can complete our regular form. From there the process is the one we publish everywhere: your contractor will call within one business day to schedule your free measurement, and the written quote spells out gates, removal, and any required permit line by line. Installations are handled by our DFW installation partner.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="get-the-code" className="py-16 bg-secondary/10 scroll-mt-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">Get the code</h2>
              <p className="text-center text-muted-foreground mb-8">
                Paste this where you want the calculator to appear. Keep the Powered by line under it in place; that line is the whole arrangement, and it is what keeps the widget free for everyone who uses it.
              </p>
              <div className="rounded-lg bg-[#2b2320] p-5 overflow-x-auto">
                <pre className="text-sm leading-relaxed text-[#f3ead9] whitespace-pre-wrap break-all">
                  {EMBED_CODE}
                </pre>
              </div>
              <div className="mt-4 text-center">
                <Button
                  className="h-[48px] px-8 bg-texas-terracotta text-white hover:bg-texas-earth transition-colors"
                  onClick={copyCode}
                >
                  {copied ? 'Copied' : 'Copy the embed code'}
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  Questions, or want a hand placing it? Email us at{' '}
                  <a href="mailto:team@fencestexas.com" className="text-texas-terracotta underline underline-offset-2">
                    team@fencestexas.com
                  </a>{' '}
                  and we will help.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">More free tools for your readers</h2>
              <p className="text-muted-foreground leading-relaxed">
                The calculator is one of five free embeds. The{' '}
                <a href="/tools/permit-checker" className="text-texas-terracotta underline underline-offset-2">
                  DFW fence permit checker
                </a>{' '}
                answers the permit question city by city from the cities&apos; own published rules, the{' '}
                <a href="/tools/repair-or-replace" className="text-texas-terracotta underline underline-offset-2">
                  repair or replace checker
                </a>{' '}
                walks a homeowner through the repair versus replacement decision, the{' '}
                <a href="/tools/pool-compliance" className="text-texas-terracotta underline underline-offset-2">
                  Texas pool fence compliance checker
                </a>{' '}
                reads a pool barrier against the Chapter 757 numbers, and the{' '}
                <a href="/tools/stain-schedule" className="text-texas-terracotta underline underline-offset-2">
                  stain schedule calculator
                </a>{' '}
                builds a restain window from the wood, the finish, and the sun. All five, with live previews and copy paste code for each, are on the{' '}
                <a href="/embeds" className="text-texas-terracotta underline underline-offset-2">
                  free fence tools page
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-10">Questions webmasters ask</h2>
              <div className="space-y-6">
                {faqs.map((f) => (
                  <div key={f.q} className="rounded-lg border border-secondary bg-white p-6">
                    <h3 className="font-semibold text-lg mb-2">{f.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default EmbedPage;
