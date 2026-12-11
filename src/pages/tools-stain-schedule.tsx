import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToolsNav from '@/components/ToolsNav';
import CalculatorFunnel from '@/components/CalculatorFunnel';
import StainScheduleCalculator from '@/components/StainScheduleCalculator';

// Landing page for the fence stain schedule calculator (embed wave
// 2, Dec 1, 2026). The model is the one published in the how often
// to stain guide at /guides/how-often-stain-cedar-fence-texas: stain
// type sets the clock, sun exposure moves the fence within and
// against it, and the water test overrides every date. Copy
// discipline mirrors the guide: no single interval presented as a
// rule, no prices, and the bead test named as the final word.

const ranges = [
  {
    title: 'Transparent and clear: one to two years',
    text: 'Clear finishes carry the least pigment, and pigment is what blocks ultraviolet light. They keep the fresh wood color homeowners bought, and the price of that look is frequency: on a Texas fence in real sun, renewal on roughly a one to two year rhythm.',
  },
  {
    title: 'Semi-transparent: two to three years',
    text: 'The middle path most Dallas Fort Worth fences wear: enough pigment to slow the graying meaningfully, enough clarity to show the grain. Two to three years is the honest working range in mixed sun, with the sun blasted faces landing at the early edge of it.',
  },
  {
    title: 'Solid: three years and beyond',
    text: 'Solid stain carries the most pigment and runs the longest between coats, commonly three years and beyond. It also reads as paint, hides the grain, and fails by peeling rather than fading, which makes the eventual recoat a bigger prep job.',
  },
  {
    title: 'The water test overrules all of it',
    text: 'Flick water onto a board on the sunniest run. Beading means the finish is still shedding water. Water that darkens the board and soaks in within a minute means the finish has quit, and the fence is due whatever the calendar says. Test the base of the boards too, where sprinklers keep the wood wettest.',
  },
];

const faqs = [
  {
    q: 'Why will this calculator not just give me a number of years?',
    a: 'Because a single number would be a lie of precision. The honest answer has three parts: what kind of stain is on the fence, how much Texas sun that fence actually takes, and what the wood does when you test it. A shaded cedar fence under oaks and a cedar fence baking on a treeless west facing lot are on different clocks, sometimes years apart. The calculator shows you a window and the drivers behind it, which is the most any honest schedule can offer.',
  },
  {
    q: 'My fence was stained two years ago. Is it due?',
    a: 'It depends on the finish and the sun, which is what the calculator sorts out. Two years on a clear sealer in full sun is past due. Two years on a semi-transparent stain in mixed sun is the middle of the window. Two years on a solid stain in shade is early. Run the water test on the sunniest run and you will know which of those your fence is, whatever the date says.',
  },
  {
    q: 'When does a new fence get its first stain?',
    a: 'On its own rule. New wood needs to dry and weather briefly before it will take stain evenly: staining too early traps moisture and blotches, and too late lets the graying start. The working window is a matter of weeks to a few months after the build, judged by the same water test: when water stops beading on the new boards as if they were waxed and starts wetting them evenly, the wood is ready. The calculator handles a never stained fence on exactly this logic.',
  },
  {
    q: 'Does the whole fence need staining at once?',
    a: 'No. A fence is several clocks, not one. A south or west facing run in full afternoon sun can need renewal a full cycle before the shaded east side of the same yard, and sprinkler zones shorten the clock at the base of the boards they soak. Recoat by zone when the fence asks unevenly, keeping the same product and color so the faces match.',
  },
  {
    q: 'When is staining the wrong answer?',
    a: 'When the wood itself is failing. Stain protects sound wood; it does not rebuild it. Boards going soft at the base, posts that fail a push, sections starting to lean: that fence has moved past the finish conversation into the repair or replace one, and staining over structural problems just colors them. Our repair or replace checker walks that assessment in order.',
  },
];

const ToolsStainSchedulePage = () => {
  return (
    <>
      <Helmet>
        <title>Fence Stain Schedule Calculator: When Is Yours Due? | Fences Texas</title>
        <meta
          name="description"
          content="Wood, finish, sun exposure, and the last stain date in; a restain window and the reasons behind it out. Built on the ranges in the Fences Texas stain guide, with the water test as the final word. Free, no signup."
        />
        <link rel="canonical" href="https://fencestexas.com/tools/stain-schedule" />
      </Helmet>

      <Navbar />

      <main>
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                When is your fence due for stain?
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Ask five fence pages and you will get five different intervals, each stated like a law of nature. The truth is a range with reasons: the finish on the fence sets the clock, the Texas sun speeds it up or slows it down, and a cup of water settles the argument in a minute.
              </p>
              <p className="text-muted-foreground">
                This calculator runs on the same model as our stain guide. Tell it the wood, the finish, the sun the fence takes, and when it was last stained, and it returns the restain window with every driver shown, so you can see exactly why your fence lands where it lands.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">Build your schedule</h2>
            <StainScheduleCalculator />
            <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto mt-8">
              The same calculator is free for other Dallas Fort Worth websites to embed. See the{' '}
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
              <h2 className="text-3xl font-bold mb-6">How the schedule is built</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Three inputs do the work. The stain type sets the base clock, because pigment is what blocks ultraviolet light and the clearer the finish, the faster the sun gets through it to the wood. The sun exposure moves your fence within and against that range: full afternoon sun pulls the window earlier, real shade pushes it later. And the date of the last coat, or the build year standing in for it, says where on that clock your fence is standing today.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Two things the calculator will never do. It will not hand you a single year count and call it the rule, because the guide it is built on refuses one and the calculator inherits the refusal. And it will not let the calendar have the last word: every result prints the water test alongside the window, because a finish that still beads water in month thirty is protecting the fence, and a finish that drinks water in month fourteen is not, whatever either date was supposed to mean.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The full reasoning lives in the{' '}
                <a href="/guides/how-often-stain-cedar-fence-texas" className="text-texas-terracotta underline underline-offset-2">
                  how often to stain a cedar fence guide
                </a>
                , and the application job itself, prep through final coat, is in the{' '}
                <a href="/guides/how-to-stain-a-fence" className="text-texas-terracotta underline underline-offset-2">
                  how to stain a fence guide
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10">The ranges the schedule runs on</h2>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              {ranges.map((r) => (
                <div key={r.title} className="rounded-lg border border-secondary bg-white p-6">
                  <h3 className="text-xl font-semibold mb-3">{r.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-10">Questions the calculator always raises</h2>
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
              <h2 className="text-3xl font-bold text-center mb-4">Rather hand the staining off?</h2>
              <p className="text-center text-muted-foreground mb-8">
                Staining is work a contractor can simply do. Describe it as a stain job on an existing fence, and your contractor will call within one business day to schedule the visit and quote it in writing.
              </p>
              <CalculatorFunnel city="Dallas Fort Worth" />
            </div>
          </div>
        </section>
      </main>

      <ToolsNav current="/tools/stain-schedule" />
      <Footer />
    </>
  );
};

export default ToolsStainSchedulePage;
