import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToolsNav from '@/components/ToolsNav';
import CalculatorFunnel from '@/components/CalculatorFunnel';
import RepairReplaceChecker from '@/components/RepairReplaceChecker';

// Landing page for the repair or replace decision tool (Dec 1, 2026).
// The tool and this page are built only from the framework in the live
// guide at /guides/repair-or-replace-fence: posts first, then the damage
// pattern, then age and material, then the repair history. No universal
// percentage is stated anywhere, because the guide refuses one and the
// tool inherits the refusal.

const framework = [
  {
    title: 'Start with the posts. They are the fence.',
    text: 'A fence is posts with boards hung on them, and the two halves age on completely different clocks. Boards gray, warp, and crack, and get replaced cheaply one at a time. Posts are structural, buried, and expensive to change. The screwdriver test at the ground line is the single most informative ten seconds in the whole decision: sound wood resists, rotten wood swallows the tip like a cake.',
  },
  {
    title: 'Read the damage pattern, not the damage',
    text: 'One broken board is an accident. The same failure in five places is a diagnosis. Local damage has an address, a limb, a gate, a corner, and repair exists for it. Systemic damage has a theme: every post soft at the ground line, a lean running the length of a side, boards failing in sequence down a fence that all went in the same year. Repair the accident. Replace the pattern.',
  },
  {
    title: 'Age and material set the ceiling',
    text: 'The same rotted post is a defect worth fixing in a six year old cedar fence and an installment plan in a fence deep into its expected life. Cedar and iron carry enough replacement value that substantial repairs often make sense late. An economy pine fence near the end of its run flips the math: the repair bill approaches a meaningful share of a modest replacement cost, and the new fence resets the clock entirely.',
  },
  {
    title: 'The middle is a real answer',
    text: 'The fork is not always binary. Fences age unevenly, the shaded side rotting while the sunny side stands fine, so replacing the failed side and repairing the sound ones is a legitimate, common job. And a sound repair this spring that buys a planned replacement time to be planned, on your schedule instead of a storm\u2019s, is a strategy, not a failure.',
  },
];

const faqs = [
  {
    q: 'What share of a fence has to be failing before replacement wins?',
    a: 'There is no universal percentage, and any page that hands you one is guessing with your money. The working test is the pattern: scattered failures in sound posts argue for repair at almost any count, while post rot or a running lean argues for replacement even when the visibly broken part is small. The two written quotes settle it with your fence\u2019s actual numbers.',
  },
  {
    q: 'Can I replace just the posts and keep my boards?',
    a: 'Sometimes, and it is the right call when the boards are young cedar on dead posts. It is rarely the right call on an old fence, because the labor of stripping, saving, and rehanging tired boards approaches the cost of new ones. Your contractor will tell you plainly which side of that line your fence sits on after he sees the boards come off a rail.',
  },
  {
    q: 'Does a repaired fence get a warranty?',
    a: 'Repairs are warranted for the work the quote describes, and the quote states it. The one-year workmanship warranty in writing attaches to new installations. If your quote covers a full side replacement, that new work carries the new work warranty; a patch carries the patch\u2019s terms, in the same writing.',
  },
  {
    q: 'The fence is shared with my neighbor. Who decides?',
    a: 'Texas treats a shared line fence as a shared responsibility in most neighbor arrangements, but there is no single statute that assigns the bill, so the practical answer is a conversation backed by numbers. Get the replacement quoted, show your neighbor the itemized figure and the assessment, and the split conversation goes better with a document than with an opinion.',
  },
  {
    q: 'How fast does this need to happen?',
    a: 'Safety and legality set the real deadlines: a pool barrier that does not latch, a fence leaning over a sidewalk, or a city notice each move the job to now. Everything else moves at the speed of your budget and your tolerance for looking at it.',
  },
];

const ToolsRepairReplacePage = () => {
  return (
    <>
      <Helmet>
        <title>Repair or Replace Your Fence? Run the Check | Fences Texas</title>
        <meta
          name="description"
          content="Six questions built on the screwdriver post test, the damage pattern, and the fence's age. Get a repair, replace, or repair now verdict with the reasoning shown. Free."
        />
        <link rel="canonical" href="https://fencestexas.com/tools/repair-or-replace" />
      </Helmet>

      <Navbar />

      <main>
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Repair it or replace it? Let the fence answer.
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Every aging fence reaches the same fork. One more repair, or stop patching and replace the whole thing? Homeowners usually make this call on a feeling, after a storm, staring at a lean. Feelings are bad estimators.
              </p>
              <p className="text-muted-foreground">
                This checker runs the same assessment as our repair or replace guide, in the same order: the posts, the damage pattern, the lean, the age, the repair history, the material. Answer six questions and it gives you the verdict the guide&apos;s framework gives, with the reasoning shown, including the honest middle answer when that is where your fence lands.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">Run the checker</h2>
            <RepairReplaceChecker />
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
            <h2 className="text-3xl font-bold text-center mb-10">The framework behind the verdict</h2>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              {framework.map((s) => (
                <div key={s.title} className="rounded-lg border border-secondary bg-white p-6">
                  <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mt-10 leading-relaxed">
              The full walk through, including storm damage sequencing and the insurance question, lives in the{' '}
              <a href="/guides/repair-or-replace-fence" className="text-texas-terracotta underline underline-offset-2">
                repair or replace guide
              </a>
              . What drives a repair price, failure by failure, is in the{' '}
              <a href="/guides/fence-repair-cost" className="text-texas-terracotta underline underline-offset-2">
                fence repair cost guide
              </a>
              .
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-10">Questions the decision always raises</h2>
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
              <h2 className="text-3xl font-bold text-center mb-4">Get the decision priced instead of guessed</h2>
              <p className="text-center text-muted-foreground mb-8">
                Both paths can be quoted, and asking for both is a normal request. Your contractor will call within one business day to schedule your free measurement, walk the line with you, and price the repair, the replacement, or both side by side.
              </p>
              <CalculatorFunnel city="Dallas Fort Worth" />
            </div>
          </div>
        </section>
      </main>

      <ToolsNav current="/tools/repair-or-replace" />
      <Footer />
    </>
  );
};

export default ToolsRepairReplacePage;
