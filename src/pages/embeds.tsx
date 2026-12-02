import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

// Tools directory (Dec 1, 2026): every live Fences Texas embed in one
// place, with a live preview and the copy paste code for each. The
// embed pattern is the one the link program runs on: an iframe plus a
// normal attribution link under it in the host page HTML. That regular
// link is what carries full link value; the iframe alone is not enough,
// so the link is part of the snippet, not an optional extra. Copy
// discipline matches the webmaster page: no prices, no SEO benefit
// promised to the host, attribution stated plainly as the one condition.

interface ToolEmbed {
  id: string;
  name: string;
  blurb: string;
  audience: string;
  previewSrc: string;
  previewHeight: number;
  code: string;
  landingHref: string;
  landingLabel: string;
}

const TOOLS: ToolEmbed[] = [
  {
    id: 'estimate',
    name: 'Fence estimate calculator',
    blurb:
      'The same estimate calculator we run on our own site. A reader enters rough footage, a material, and a gate count, and sees a ballpark range on your page. It collects no contact information and creates no lead; readers who want a firm price click through to us for a free measurement.',
    audience:
      'Real estate sites and blogs, HOA and neighborhood sites, home improvement sites, and contractor adjacent businesses anywhere in Dallas Fort Worth.',
    previewSrc: '/embed/estimate',
    previewHeight: 980,
    code: `<iframe src="https://fencestexas.com/embed/estimate" width="100%" height="980" style="border:1px solid #e3ddd2;border-radius:8px;max-width:560px;background:#ffffff;" title="Fence cost estimate calculator" loading="lazy"></iframe>
<p style="font-size:13px;">Powered by <a href="https://fencestexas.com" target="_blank" rel="noopener">Fences Texas</a></p>`,
    landingHref: '/embed',
    landingLabel: 'The full webmaster page for the calculator',
  },
  {
    id: 'permit-checker',
    name: 'DFW fence permit checker',
    blurb:
      'A reader picks their city, the kind of work, and the fence height, and gets the permit answer from that city\u2019s own published rules: the trigger, the repair threshold in the unit the city counts in, and the height cap. Where a city publishes no clear threshold, the checker says so instead of guessing. The rules come from our permit guide, compiled from the cities\u2019 own ordinances, permit handouts, and application forms.',
    audience:
      'Real estate and relocation sites whose readers ask permit questions, HOA and neighborhood sites, city focused blogs, and home improvement sites covering Dallas Fort Worth.',
    previewSrc: '/embed/permit-checker',
    previewHeight: 1060,
    code: `<iframe src="https://fencestexas.com/embed/permit-checker" width="100%" height="1060" style="border:1px solid #e3ddd2;border-radius:8px;max-width:560px;background:#ffffff;" title="DFW fence permit checker" loading="lazy"></iframe>
<p style="font-size:13px;">DFW fence permit checker by <a href="https://fencestexas.com/guides/fence-permits-dfw" target="_blank" rel="noopener">Fences Texas</a></p>`,
    landingHref: '/tools/permit-checker',
    landingLabel: 'The permit checker page on our site',
  },
  {
    id: 'repair-or-replace',
    name: 'Fence repair or replace checker',
    blurb:
      'Six questions built on the framework in our repair or replace guide: the screwdriver post test, local versus systemic damage, the lean, age and material, and prior repairs. The verdict is repair it, replace it, or the honest middle, repair now and budget for replacement, with the reasoning shown. No invented percentage settles it, because the guide refuses one and the tool inherits the refusal.',
    audience:
      'Home improvement and DIY sites, real estate blogs with homeowner readers, HOA and neighborhood sites, and storm season coverage anywhere in Dallas Fort Worth.',
    previewSrc: '/embed/repair-or-replace',
    previewHeight: 1240,
    code: `<iframe src="https://fencestexas.com/embed/repair-or-replace" width="100%" height="1240" style="border:1px solid #e3ddd2;border-radius:8px;max-width:560px;background:#ffffff;" title="Fence repair or replace checker" loading="lazy"></iframe>
<p style="font-size:13px;">Fence repair or replace checker by <a href="https://fencestexas.com/guides/repair-or-replace-fence" target="_blank" rel="noopener">Fences Texas</a></p>`,
    landingHref: '/tools/repair-or-replace',
    landingLabel: 'The repair or replace checker page on our site',
  },
  {
    id: 'pool-compliance',
    name: 'Texas pool fence compliance checker',
    blurb:
      'A reader answers questions about their pool barrier and gets a plain language readout against Texas Health and Safety Code Chapter 757: height, openings, gates, latch placement, and the 31 day inspection duty for community pools. The checker is honest about the chapter\u2019s limit: Section 757.002 covers apartment, condo, and HOA pools, and for a backyard pool it reports the same answers as a benchmark and names the city ordinance as the governing rule. It is labeled general information, not legal advice, on the tool itself.',
    audience:
      'HOA and property management sites, pool builders and pool service sites, apartment and condo community sites, and real estate sites with pool owning readers anywhere in Texas.',
    previewSrc: '/embed/pool-compliance',
    previewHeight: 1900,
    code: `<iframe src="https://fencestexas.com/embed/pool-compliance" width="100%" height="1900" style="border:1px solid #e3ddd2;border-radius:8px;max-width:560px;background:#ffffff;" title="Texas pool fence compliance checker" loading="lazy"></iframe>
<p style="font-size:13px;">Texas pool fence compliance checker by <a href="https://fencestexas.com/guides/texas-pool-fence-code" target="_blank" rel="noopener">Fences Texas</a></p>`,
    landingHref: '/tools/pool-compliance',
    landingLabel: 'The pool compliance checker page on our site',
  },
  {
    id: 'stain-schedule',
    name: 'Fence stain schedule calculator',
    blurb:
      'Wood, finish type, sun exposure, and the last stain date in; a restain window and the reasons behind it out. The model is the one in our stain guide: the finish sets the clock, Texas sun moves the fence within it, and the water test overrules every date. No single year count is handed out as a rule, because there is not one.',
    audience:
      'Home improvement and DIY sites, real estate blogs with homeowner readers, HOA and neighborhood sites, and fence and deck care coverage anywhere in Texas.',
    previewSrc: '/embed/stain-schedule',
    previewHeight: 1120,
    code: `<iframe src="https://fencestexas.com/embed/stain-schedule" width="100%" height="1120" style="border:1px solid #e3ddd2;border-radius:8px;max-width:560px;background:#ffffff;" title="Fence stain schedule calculator" loading="lazy"></iframe>
<p style="font-size:13px;">Fence stain schedule calculator by <a href="https://fencestexas.com/guides/how-often-stain-cedar-fence-texas" target="_blank" rel="noopener">Fences Texas</a></p>`,
    landingHref: '/tools/stain-schedule',
    landingLabel: 'The stain schedule calculator page on our site',
  },
];

function ToolSection({ tool }: { tool: ToolEmbed }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(tool.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="py-16 border-t border-secondary/60">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">{tool.name}</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">{tool.blurb}</p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            <strong className="text-foreground">Who it fits:</strong> {tool.audience}
          </p>
        </div>

        <div className="flex flex-col items-center mb-12">
          <iframe
            src={tool.previewSrc}
            width="100%"
            height={tool.previewHeight}
            style={{
              border: '1px solid #e3ddd2',
              borderRadius: '8px',
              maxWidth: '560px',
              background: '#ffffff',
            }}
            title={tool.name}
            loading="lazy"
          />
        </div>

        <div className="max-w-3xl mx-auto">
          <h3 className="font-semibold text-lg mb-3">Embed code</h3>
          <div className="rounded-lg bg-[#2b2320] p-5 overflow-x-auto">
            <pre className="text-sm leading-relaxed text-[#f3ead9] whitespace-pre-wrap break-all">
              {tool.code}
            </pre>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Button
              className="h-[48px] px-8 bg-texas-terracotta text-white hover:bg-texas-earth transition-colors"
              onClick={copyCode}
            >
              {copied ? 'Copied' : 'Copy the embed code'}
            </Button>
            <a
              href={tool.landingHref}
              className="text-texas-terracotta underline underline-offset-2 text-sm font-medium"
            >
              {tool.landingLabel}
            </a>
          </div>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
            Keep the credit line under the frame in place; it is part of the snippet, and it is the whole arrangement that keeps the tool free. You can adjust the height value if your layout needs more or less room.
          </p>
        </div>
      </div>
    </section>
  );
}

const EmbedsDirectoryPage = () => {
  return (
    <>
      <Helmet>
        <title>Free Fence Tools for Your Website | Fences Texas</title>
        <meta
          name="description"
          content="Free embeddable fence tools for Dallas Fort Worth websites: an estimate calculator, a city by city permit checker, a repair or replace checker, a Texas pool fence compliance checker, and a stain schedule calculator. One copy paste snippet each."
        />
        <link rel="canonical" href="https://fencestexas.com/embeds" />
      </Helmet>

      <Navbar />

      <main>
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Free fence tools for your website
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Fences Texas builds tools for Dallas Fort Worth fence questions, and every one of them is free for other websites to run. One copy paste snippet per tool. No cost, no account, no advertising inside the tools, and nothing for your readers to sign up for.
              </p>
              <p className="text-muted-foreground">
                The one condition is the credit line that sits under each tool in the snippet. Keep it in place and the tools stay free for everyone who uses them. Questions, or want a hand placing one? Email us at{' '}
                <a href="mailto:team@fencestexas.com" className="text-texas-terracotta underline underline-offset-2">
                  team@fencestexas.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {TOOLS.map((tool) => (
          <ToolSection key={tool.id} tool={tool} />
        ))}
      </main>

      <Footer />
    </>
  );
};

export default EmbedsDirectoryPage;
