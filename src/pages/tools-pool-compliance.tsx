import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToolsNav from '@/components/ToolsNav';
import CalculatorFunnel from '@/components/CalculatorFunnel';
import PoolComplianceChecker from '@/components/PoolComplianceChecker';

// Landing page for the Texas pool fence compliance checker (embed
// wave 2, Dec 1, 2026). The tool reads against Texas Health and
// Safety Code Chapter 757, quoted from the chapter's own text, and
// the page copy keeps the scope honest the same way the guide at
// /guides/texas-pool-fence-code does: the chapter governs multiunit
// rental complex and property owners association pools, and a single
// family home pool answers to its city. No invented rules, no
// prices, and the tool is labeled general information, not legal
// advice, everywhere it appears.

const numbers = [
  {
    title: '48 inches of height',
    text: 'The enclosure must stand at least 48 inches tall, measured from the ground on the side away from the pool. Measured from the pool deck instead, a barrier can look tall enough and still be short.',
  },
  {
    title: 'A four inch sphere',
    text: 'Openings under the enclosure, and through it where the rails are set wide, may not pass a sphere four inches across. Where the horizontal members sit closer than 45 inches, close enough to climb, the limit tightens to 1-3/4 inches.',
  },
  {
    title: 'A latch at 60 inches',
    text: 'The gate latch sits at least 60 inches above the ground. The chapter allows it lower only in two defined cases: pool side placement near the top of the gate with no opening over half an inch within 18 inches, or a gate that opens only by key, card, or combination on both sides with the latch at 42 inches or higher.',
  },
  {
    title: 'An inspection every 31 days',
    text: 'Owners the chapter covers must inspect the enclosure, its gates, and their self-closing and self-latching devices no less than once every 31 days, and that duty may not be waived. Compliance is a habit, not a one time build.',
  },
];

const faqs = [
  {
    q: 'Does Chapter 757 apply to the pool in my backyard?',
    a: 'No, and the checker says so before it asks you anything. Section 757.002 limits the chapter to pools owned, controlled, or maintained by the owner of a multiunit rental complex or by a property owners association, plus the doors and windows of rental dwellings opening into those pool yards. A single family home pool answers to its city\u2019s ordinance instead. The checker still measures a home barrier against the chapter\u2019s numbers, because most Texas city rules were modeled on them, but it labels the result a benchmark rather than your legal standard.',
  },
  {
    q: 'My gate closes but does not latch. How bad is that?',
    a: 'It is the failure the whole chapter is aimed at. Section 757.004(a)(1) requires a self-closing and self-latching device: the gate closes on its own and latches when it closes, every time. A barrier with a gate standing unlatched is a barrier in name only, and it is also one of the most common repairs in fence work. Treat it as the urgent version of a gate repair, not a someday item.',
  },
  {
    q: 'Is this checker a legal compliance check?',
    a: 'No. It is general information drawn from the chapter\u2019s own text, not legal advice, not an inspection, and not a compliance certification. Two things sit outside any checklist: a municipality may keep a greater overall height requirement than the chapter sets, and rules adopted under Section 757.011 can set standards above the chapter. For a community pool, your association\u2019s documents and your city\u2019s current reading both belong in the conversation.',
  },
  {
    q: 'What about the door from my house into the pool area?',
    a: 'Section 757.006 covers it, and the answer turns on dates and door type. A door may not open directly into a pool yard at all if the date of electrical service for initial construction of the building or pool is on or after January 1, 1994. For an older building, the door needs the chapter\u2019s hardware: self-engaging latch and automatic closing on a standard door, plus a keyless bolting device set 36 to 48 inches above the interior floor, with its own lists for French doors and sliding glass doors. The checker flags the item and states the rule rather than guessing your case.',
  },
  {
    q: 'Who fixes a barrier that falls short?',
    a: 'A fence contractor does, and for a community pool it is commercial work. Describe the property in the form below: your contractor will call within one business day to schedule the visit, measure the enclosure, confirm the current reading for your address, and quote the work in writing, line by line.',
  },
];

const ToolsPoolCompliancePage = () => {
  return (
    <>
      <Helmet>
        <title>Texas Pool Fence Compliance Checker | Fences Texas</title>
        <meta
          name="description"
          content="Answer for your pool and get a plain language readout against Texas Health and Safety Code Chapter 757: height, openings, gates, latch placement, and the 31 day inspection duty. Free, no signup."
        />
        <link rel="canonical" href="https://fencestexas.com/tools/pool-compliance" />
      </Helmet>

      <Navbar />

      <main>
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Does your pool barrier meet the Texas numbers?
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Texas writes its pool barrier rules in two layers. Chapter 757 of the Health and Safety Code sets exact numbers for apartment, condo, and HOA pools: height, openings, gates, latch placement, even an inspection cycle. Your city writes the layer that governs a backyard pool, usually modeled on the same numbers and never identical for long.
              </p>
              <p className="text-muted-foreground">
                This checker walks your barrier through the Chapter 757 list item by item and shows the section behind every answer. If yours is a community pool, the readout is against your actual state standard. If yours is a home pool, the checker tells you plainly that the chapter is a benchmark for you, not your rulebook, and that your city&apos;s ordinance is the standard to confirm.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">Run the checker</h2>
            <PoolComplianceChecker />
            <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto mt-8">
              The same checker is free for other Texas websites to embed, HOA and property management sites especially. See the{' '}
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
              <h2 className="text-3xl font-bold mb-6">Where these answers come from</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every number in the checker is quoted from the text of Chapter 757 itself, the chapter the Texas Legislature titled Pool Yard Enclosures. The checker does not borrow from other states&apos; pool codes, does not average city ordinances into a fake state rule, and does not round. Where the chapter makes an answer turn on a detail a web form cannot see, like the half inch opening limit around a low latch, the readout says the item depends on that detail instead of stamping it passed or failed.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The scope limit is part of the honesty. Section 757.002 names who the chapter covers, and the checker puts that limit in front of a homeowner before the first question rather than letting a backyard pool collect a verdict from a law that does not govern it. Our{' '}
                <a href="/guides/texas-pool-fence-code" className="text-texas-terracotta underline underline-offset-2">
                  Texas pool fence code guide
                </a>{' '}
                walks both layers, state and city, in full.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This page is general information about the chapter, not legal advice. For the fence permit side of a pool project, the{' '}
                <a href="/tools/permit-checker" className="text-texas-terracotta underline underline-offset-2">
                  DFW fence permit checker
                </a>{' '}
                answers from your city&apos;s own published fence rules.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">The numbers that decide it</h2>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              {numbers.map((n) => (
                <div key={n.title} className="rounded-lg border border-secondary bg-white p-6">
                  <h3 className="text-xl font-semibold mb-3">{n.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{n.text}</p>
                </div>
              ))}
            </div>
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
              <h2 className="text-3xl font-bold text-center mb-4">Barrier falling short?</h2>
              <p className="text-center text-muted-foreground mb-8">
                Describe the property once. Your contractor will call within one business day to schedule the visit, confirm the barrier reading for your address, and quote the work in writing.
              </p>
              <CalculatorFunnel city="Dallas Fort Worth" />
            </div>
          </div>
        </section>
      </main>

      <ToolsNav current="/tools/pool-compliance" />
      <Footer />
    </>
  );
};

export default ToolsPoolCompliancePage;
