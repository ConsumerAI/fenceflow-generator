import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToolsNav from '@/components/ToolsNav';
import CalculatorFunnel from '@/components/CalculatorFunnel';
import PermitChecker from '@/components/PermitChecker';

// Landing page for the DFW fence permit checker (Dec 1, 2026). The tool
// runs on the rules compiled in the permit guide hub from the cities'
// own ordinances, permit handouts, and application forms. Copy
// discipline mirrors the guide: no invented rules, no prices, and where
// a city publishes no clear threshold, the page says so the same way
// the checker does.

const surprises = [
  {
    title: 'Lewisville counts to ten percent',
    text: 'A replacement fence exceeding ten percent of the total fence in length requires a permit in Lewisville. Ten percent of a typical backyard fence is a handful of panels, which makes it the tightest replacement trigger in the metroplex.',
  },
  {
    title: 'North Richland Hills counts panels',
    text: 'A building permit is required for replacing four or more panels in North Richland Hills. Four panels is a small storm repair, and the city puts the responsibility in writing: the homeowner makes sure the contractor obtains the permit.',
  },
  {
    title: 'Keller counts to eight feet',
    text: 'Replacement of eight linear feet or more of an existing fence requires a fence permit in Keller, though there is no fee for replacement fences. Eight feet of storm damage is a repair almost anywhere else; in Keller it is permitted work.',
  },
  {
    title: 'Ennis skips the permit, keeps the inspection',
    text: 'The Ennis Code Enforcement FAQ states it directly: the city does not require a fence permit. The same answer says the fence must be inspected by the building inspections department, so the paperwork disappears and the oversight does not.',
  },
];

const faqs = [
  {
    q: 'Is this checker the city?',
    a: 'No. The checker reads the same published sources the permit guide compiles: each city\u2019s own ordinances, permit handouts, and application forms. Cities amend these rules, so treat the answer as the starting point and confirm the current reading for your address before anyone digs. The contractor who quotes your fence does that confirmation as part of the job.',
  },
  {
    q: 'Does a city permit cover my homeowners association?',
    a: 'No. A city permit is not the only approval that can apply. An association can require its own architectural approval on top of the city permit, and the two approvals run on separate tracks. Some cities, Anna and Celina among them, ask for the association approval letter as part of the permit application itself.',
  },
  {
    q: 'My city is not in the checker. Why not?',
    a: 'The checker covers the cities in the permit guide, the ones whose fence rules we could compile from official city sources. Cities whose documents carry no official permit core are left out rather than guessed at. If yours is missing, the free measurement path still works the same way: describe the job once, and the contractor confirms the rule for your address as part of quoting it.',
  },
  {
    q: 'What does the permit itself cost?',
    a: 'Each city sets its own fees and changes them on its own schedule, so this page does not quote them. What we can promise is the shape of your quote: after the free measurement, the written quote spells out gates, removal, and any required permit line by line, so the permit is a named line you can see, not a surprise at the end.',
  },
  {
    q: 'Who handles the permit if I hire through Fences Texas?',
    a: 'Your contractor does. The process is the one we publish everywhere: your contractor will call within one business day to schedule your free measurement, he measures the fence line, confirms the current permit reading for your address, and the written quote follows. Installations are handled by our DFW installation partner.',
  },
];

const ToolsPermitCheckerPage = () => {
  return (
    <>
      <Helmet>
        <title>DFW Fence Permit Checker: Do You Need a Permit? | Fences Texas</title>
        <meta
          name="description"
          content="Pick your Dallas Fort Worth city, the kind of fence work, and the height, and get the permit answer from the city's own published rules. Free, no signup."
        />
        <link rel="canonical" href="https://fencestexas.com/tools/permit-checker" />
      </Helmet>

      <Navbar />

      <main>
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Do you need a fence permit? Ask your city.
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                There is no single Dallas Fort Worth fence permit rule. Every city in the metroplex writes its own: its own trigger for when a permit is required, its own height caps, its own idea of how much of an old fence you can replace before the job counts as new work.
              </p>
              <p className="text-muted-foreground">
                This checker runs on the rules compiled in our permit guide, drawn from the cities&apos; own ordinances, permit handouts, and application forms. Pick your city, tell it what kind of work you are planning and how tall the fence is, and it answers the way your city&apos;s rulebook answers, including when the honest answer is that the city does not publish a clear one.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">Run the checker</h2>
            <PermitChecker />
            <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto mt-8">
              The same checker is free for other Dallas Fort Worth websites to embed. See the{' '}
              <a href="/embeds" className="text-texas-terracotta underline underline-offset-2">
                free fence tools page
              </a>{' '}
              for the copy paste code.
            </p>
          </div>
        </section>

        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">How the checker gets its answers</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every answer comes from the permit guide, which compiles each city&apos;s fence rules from that city&apos;s own published sources and nothing else. When a city writes its trigger as a percentage, the checker asks for a percentage. When a city counts linear feet, the checker asks for linear feet. North Richland Hills counts panels, so for North Richland Hills the checker asks for panels. The question changes because the rulebooks change.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Two things the checker will never do. It will not guess: where a city publishes a permit process but no repair threshold, the answer says exactly that, in plain words, instead of rounding the city off to its neighbors. And it will not smooth over the splits. A fence that needs no permit at all on one side of a city limit line can need a permit, a registered contractor, and a final inspection on the other side, and the checker keeps those lines where the cities drew them.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Read the full rules for your city, with the height limits and the repair thresholds in context, in the{' '}
                <a href="/guides/fence-permits-dfw" className="text-texas-terracotta underline underline-offset-2">
                  DFW fence permit guide
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">The thresholds that surprise people</h2>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              {surprises.map((s) => (
                <div key={s.title} className="rounded-lg border border-secondary bg-white p-6">
                  <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mt-10 leading-relaxed">
              Height splits just as sharply. The most common backyard cap in the metroplex is 8 feet. Coppell allows 9, Princeton and Fairview stop at 6, and front yards everywhere run stricter, with caps of 3 to 4 feet and open designs a driver can see through.
            </p>
          </div>
        </section>

        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-10">Questions the checker always raises</h2>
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

        <section id="quote" className="py-16 md:py-20 bg-texas-terracotta/10 scroll-mt-28">
          <div className="container mx-auto px-4">
            <div className="max-w-lg mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">Rather have the permit handled?</h2>
              <p className="text-center text-muted-foreground mb-8">
                Describe the job once. Your contractor will call within one business day to schedule your free measurement, confirm the permit reading for your address, and quote the work in writing.
              </p>
              <CalculatorFunnel city="Dallas Fort Worth" />
            </div>
          </div>
        </section>
      </main>

      <ToolsNav current="/tools/permit-checker" />
      <Footer />
    </>
  );
};

export default ToolsPermitCheckerPage;
