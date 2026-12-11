import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CalculatorFunnel from '@/components/CalculatorFunnel';
import CityGrid from '@/components/CityGrid';
import ServiceCard from '@/components/ServiceCard';
import ImageCarousel from '@/components/ImageCarousel';
import PlanToPickets from '@/components/PlanToPickets';
import { ServiceInfo } from '@/lib/types';
import {
  buildGraph,
  businessNode,
  webSiteNode,
  webPageNode,
  serviceNode,
  BUSINESS_DESCRIPTION_DFW,
  SITE_URL,
} from '@/lib/schema';
import { Button } from '@/components/ui/button';
import { CalendarDays, ClipboardList, Fence, PartyPopper } from 'lucide-react';
import PartnerProof from '@/components/PartnerProof';

// Service data
const services: ServiceInfo[] = [{
  title: "Residential Fencing",
  description: "Beautiful, durable fencing solutions for homes across DFW, enhancing privacy, security, and property value.",
  icon: "/images/residential-board-on-board.webp",
  benefits: ["Classic wood fences with Texas craftsmanship", "Elegant iron and aluminum designs", "Privacy fences with premium materials", "Pool enclosures meeting safety codes", "Custom gates with optional automation"]
}, {
  title: "Commercial Fencing",
  description: "Secure, professional fencing for businesses, industrial sites, and commercial properties throughout the metroplex.",
  icon: "/images/commercial-fencing.webp",
  benefits: ["High-security perimeter fencing", "Decorative commercial frontage", "Industrial-grade materials", "Property line demarcation", "Code-compliant installations"]
}, {
  title: "Athletic Courts and Sports Facilities",
  description: "Specialized fencing for tennis courts, basketball courts, and other recreational areas with durability in mind.",
  icon: "/images/pickleball-complex.webp",
  benefits: ["Ball containment systems", "Wind screens and privacy panels", "Custom heights and configurations", "Specialized gates for easy access", "Weather-resistant materials"]
}, {
  title: "Access Control",
  description: "Custom gate solutions for controlled entry points, enhancing security while adding aesthetic appeal.",
  icon: "/images/automatic-gate-star.webp",
  benefits: ["Custom entry gates", "Pedestrian access points", "Matching fence-gate combinations", "Heavy-duty commercial gates", "Decorative and functional designs"]
}, {
  title: "Automatic Gates",
  description: "Sophisticated automated gate systems for convenient access control with remote operation and smart features.",
  icon: "/images/automatic-gate-star.webp",
  benefits: ["Remote control operation", "Keypad and card reader integration", "Smartphone connectivity options", "Safety sensors and features", "Battery backup systems"]
}];

// FAQ data for the homepage. Copy rebuilt Dec 1, 2026 to the claims
// register: no coverage counts, the real one-year written workmanship
// warranty, and the published timeline lines from the rebuilt city pages.
const homepageFaqs = [{
  question: "What areas of DFW do you serve?",
  answer: "The cities linked on this page, across the Dallas Fort Worth metroplex: Dallas, Fort Worth, Plano, Arlington, Frisco, Irving, and the rest of the list below. Open your city for its own page, its permit rules, and its estimate."
}, {
  question: "What types of fences do you install?",
  answer: "Wood privacy fences in cedar and pine, ornamental iron, chain link, vinyl, pool mesh, automatic gates, and athletic court fencing, for homes and for businesses. The calculator prices cedar, pine, iron, pipe, and pool mesh. For the other materials, your contractor prices the job at the free measurement."
}, {
  question: "How long does a typical fence installation take?",
  answer: "Most fences are finished within 2 to 3 weeks of the quote visit, and most backyard fences go up in 1 to 2 days once the crew starts. Larger commercial and court projects take longer, and the timeline is part of the quote conversation."
}, {
  question: "Do you offer free estimates?",
  answer: "Yes. The online estimate is free and needs no phone number, and the measurement visit and the written quote are free too, with no obligation. You pay only the contractor you hire, and only for the work."
}, {
  question: "What warranties do you offer on fence installations?",
  answer: "Every matched contractor backs the work with a one-year workmanship warranty in writing. Material coverage varies by product, and your quote spells out what applies to yours."
}];
const Index = () => {
  // Function to handle smooth scrolling to the quote form with shake animation
  const scrollToQuote = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    const quoteElement = document.getElementById('quote');
    if (quoteElement) {
      // Update URL with hash for page reloads
      window.location.hash = 'quote';
      quoteElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      // Add and remove shake class to trigger animation
      quoteElement.classList.add('animate-shake');
      setTimeout(() => {
        quoteElement.classList.remove('animate-shake');
      }, 2000);
    }
  };
  const handleQuoteClick = () => {
    // Implementation of handleQuoteClick function
  };
  return <>
      <Helmet>
        <title>Fences Texas | Get a Price for Your DFW Fence</title>
        <meta name="description" content="Draw your fence on your yard and see one price in about a minute, no phone number needed. Then one local contractor calls within one business day to schedule your free measurement and write the itemized quote." />
        {/* Claims-safe structured data (schema-spec, src/lib/schema.ts).
            The legacy GeoCircle LocalBusiness block was deleted: its "#1"
            description, 100 mi radius and self-referencing sameAs all fail
            the claims register. No FAQPage node is emitted for the
            homepage: that stays a separate decision, even though the
            visible FAQ copy was rebuilt to the register on Dec 1, 2026. */}
        <script type="application/ld+json">
          {buildGraph([
            businessNode(BUSINESS_DESCRIPTION_DFW),
            webSiteNode(),
            webPageNode(`${SITE_URL}/`, 'Fences Texas | Get a Price for Your DFW Fence'),
            ...services.map((s) =>
              serviceNode({
                pageUrl: `${SITE_URL}/`,
                name: s.title,
                description: s.description,
                idSuffix: `service-${s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
              })
            ),
          ])}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main>
          {/* Hero Section */}
          <section className="py-20 bg-secondary/10">
            <div className="container mx-auto px-4 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 animate-page-transition">
                  <div className="inline-block px-4 py-1 bg-texas-terracotta/10 rounded-full text-texas-terracotta text-sm font-medium">
                    Free online fence estimates for Dallas Fort Worth
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                    Get a price for your
                    <span className="text-texas-terracotta"> DFW fence</span>
                  </h1>
                  <p className="text-muted-foreground mt-4 max-w-3xl text-lg">
                    Fence leaning, gate dragging, or a bare yard and a dog on a leash? Enter your address and we fly to your house. Trace the fence line on your actual yard, try cedar, pine, or iron, and see your estimate update as you build. If the number works, send the form, and one local contractor calls to schedule your measurement and write the itemized quote. No phone number needed for the estimate, and no list of companies calling you after.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                    <a href="/fence-calculator" className="inline-flex items-center justify-center w-full sm:w-[240px] h-[48px] rounded-md text-base font-medium bg-texas-terracotta text-white hover:bg-texas-earth transition-colors">
                      Design Your Fence
                    </a>
                    <a href="#quote" onClick={scrollToQuote} className="inline-flex items-center justify-center w-full sm:w-auto h-[48px] px-6 rounded-md text-base font-medium border border-texas-terracotta text-texas-terracotta hover:bg-texas-terracotta/10 transition-colors">
                      Rather just talk to someone?
                    </a>
                  </div>
                  <p className="text-sm text-muted-foreground">No sign up. No email. No phone number. See your estimate.</p>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-6">
                    <div className="flex items-center gap-2 px-4 py-2 bg-texas-terracotta/10 rounded-full">
                      <svg className="w-5 h-5 text-texas-terracotta" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-sm font-medium text-texas-terracotta whitespace-nowrap">One contractor call within one business day</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-texas-terracotta/10 rounded-full">
                      <svg className="w-5 h-5 text-texas-terracotta" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-sm font-medium text-texas-terracotta whitespace-nowrap">Free measurement and itemized quote</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-texas-terracotta/10 rounded-full">
                      <svg className="w-5 h-5 text-texas-terracotta" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-sm font-medium text-texas-terracotta whitespace-nowrap">One-year workmanship warranty in writing</span>
                    </div>
                  </div>

                  <figure>
                    <img
                      src="/images/residential-board-on-board.webp"
                      alt="Board-on-board cedar privacy fence with trim and cap rail on a stone base in a suburban backyard"
                      className="w-full rounded-lg shadow-md object-cover"
                      loading="lazy"
                    />
                    <figcaption className="text-sm text-muted-foreground mt-2">
                      Board-on-board cedar privacy fence with trim and cap, built on a stone base.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:ml-auto w-full max-w-lg animate-fade-in">
                  <CalculatorFunnel />
                </div>
              </div>
            </div>
          </section>

          {/* Fence calculator: draw the fence on your actual yard */}
          <section className="py-16 bg-texas-terracotta/5">
            <div className="container mx-auto px-4 md:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Draw your fence. See your estimate.</h2>
                <p className="text-muted-foreground text-lg mb-4">
                  Enter your address and we fly to your house. Trace the fence line on your actual yard, try cedar, pine, or iron, place your gates, and see your estimate update as you build.
                </p>
                <p className="text-muted-foreground mb-8">
                  Your drawing becomes your estimate: footage, materials, and gates, priced line by line. No sign up, no email, and no phone number to see it.
                </p>
                <a href="/fence-calculator" className="inline-flex items-center justify-center gap-2 rounded-md bg-texas-terracotta px-8 py-4 text-lg font-medium text-white hover:bg-texas-earth transition-colors">
                  Design Your Fence
                </a>
              </div>
            </div>
          </section>

          {/* One price, and what sets it */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 md:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-4">One price, set by what you draw and what you pick</h2>
                <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
                  The calculator gives you one price, not a range. It prices what you draw: footage, material, and gates, each at its own rate, line by line on the estimate card. These are the choices and conditions that set it.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-secondary/20 rounded-lg p-6">
                    <h3 className="font-semibold mb-3">What keeps the price lower</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>Pine instead of cedar. Pine runs about half the per-foot cost of cedar, and for a fence you plan to stain and keep, it is a fair budget answer.</li>
                      <li>A straight, level run with easy access for the crew and materials.</li>
                      <li>A brand new line, with no old fence to tear out and haul off.</li>
                      <li>Ground that cooperates: no slope to step, no roots or rock in the post line.</li>
                    </ul>
                  </div>
                  <div className="bg-secondary/20 rounded-lg p-6">
                    <h3 className="font-semibold mb-3">What raises the price</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>Cedar, board-on-board, with trim and cap: the premium backyard build, and the priciest of the wood options.</li>
                      <li>Gates. Every gate is its own line item, and wide or automated gates add hardware and labor.</li>
                      <li>Tear-out and haul-off of the old fence on a replacement job.</li>
                      <li>DFW clay that swells and shrinks, sloped lots, and tight alley access that slows the crew down.</li>
                    </ul>
                  </div>
                </div>
                <p className="text-muted-foreground text-center max-w-2xl mx-auto mt-10">
                  Your estimate is priced at the rate shown on the card. Your contractor verifies measurements on site before work starts; if the measured footage differs, the total adjusts at that same rate, nothing else changes. The written quote after the measurement carries tear-out, gates, and permit on their own lines, so you can see exactly where the money goes.
                </p>
              </div>
            </div>
          </section>

          {/* Lead photo: partner's real court work (wave 1 photo library) */}
          <section className="bg-secondary/10 pb-16 pt-16">
            <div className="container mx-auto px-4 md:px-8">
              <figure>
                <img
                  src="/images/pickleball-complex.webp"
                  alt="Pickleball court complex with blue playing surfaces, black chain-link enclosures, and LED court lighting"
                  width={1600}
                  height={1200}
                  className="w-full rounded-lg shadow-md object-cover"
                  loading="lazy"
                />
                <figcaption className="text-sm text-muted-foreground mt-2">
                  Multi-court pickleball complex with LED lighting and chain-link enclosures.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Plan to Pickets Process Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <div className="inline-block px-4 py-1 mb-4 bg-red-100 text-texas-terracotta rounded-full text-sm">
                  How it works
                </div>
                <h2 className="text-4xl font-bold mb-4">From Plan to Pickets</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  A price first, then one call, then a written quote. That is the whole process.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center bg-white rounded-lg p-6 shadow-sm">

                  <div className="w-8 h-8 bg-texas-terracotta rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">1</div>
                  <h3 className="font-semibold mb-2">Run your estimate</h3>
                  <p className="text-muted-foreground">Footage, material, and gates get you one real price in about 60 seconds. No phone number needed for the estimate.</p>
                </div>

                <div className="text-center bg-white rounded-lg p-6 shadow-sm">

                  <div className="w-8 h-8 bg-texas-terracotta rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">2</div>
                  <h3 className="font-semibold mb-2">Send the form</h3>
                  <p className="text-muted-foreground">Your address and your timeline, which is always your pick. Your details go to one contractor, not a list of companies.</p>
                </div>

                <div className="text-center bg-white rounded-lg p-6 shadow-sm">

                  <div className="w-8 h-8 bg-texas-terracotta rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">3</div>
                  <h3 className="font-semibold mb-2">Your contractor calls</h3>
                  <p className="text-muted-foreground">Within one business day, he calls to schedule your free measurement. That one call is the only call in the process.</p>
                </div>

                <div className="text-center bg-white rounded-lg p-6 shadow-sm">

                  <div className="w-8 h-8 bg-texas-terracotta rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">4</div>
                  <h3 className="font-semibold mb-2">Measure, quote, decide</h3>
                  <p className="text-muted-foreground">He measures the line, writes the itemized quote, and you decide. Hire him if the number works. If it does not, that is the end of it.</p>
                </div>
              </div>

              <div className="mt-8 text-center max-w-3xl mx-auto">
                <p className="text-muted-foreground mb-8">
                  The estimate, the measurement, and the quote are all free, with no obligation. No robocalls, no selling your number to a call center, no pressure to sign anything.
                </p>
              </div>

              <div className="mt-10 flex justify-center">
                <Button onClick={scrollToQuote} className="bg-texas-terracotta text-white hover:bg-texas-earth transition-colors text-lg px-8 py-6 h-auto">
                  Estimate my fence cost
                </Button>
              </div>

              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-2 bg-texas-terracotta/10 text-texas-terracotta px-6 py-3 rounded-lg">
                  <span className="font-semibold">Good to know:</span>
                  <span>Rough footage is fine. Your contractor measures the fence line at the free visit, and your written quote is built from the real number, not a guess.</span>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Projects Section */}
          <section className="py-16 md:py-24 bg-gray-50">
            <div className="container mx-auto px-4">
              <h2 className="text-4xl font-bold text-center mb-4">
                Real Fence Work, Real Photos
              </h2>
              <p className="text-gray-600 text-center mb-12">
                Every photo in this gallery is a real job by our DFW installation partner. No stock photos, and no borrowed galleries.
              </p>

              <ImageCarousel />

              <div className="mt-10 flex justify-center">
                <Button onClick={scrollToQuote} className="bg-texas-terracotta text-white hover:bg-texas-earth transition-colors text-lg px-8 py-6 h-auto">
                  Estimate my fence cost
                </Button>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">Our Fence Installation Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
              </div>
            </div>
          </section>

          {/* Commercial Section */}
          <section className="py-16 bg-secondary/10">
            <div className="container mx-auto px-4 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <figure>
                  <img
                    src="/images/commercial-fencing.webp"
                    alt="Black ornamental steel picket fence enclosing a playground in front of a brick institutional building"
                    className="w-full rounded-lg shadow-md object-cover"
                    loading="lazy"
                  />
                  <figcaption className="text-sm text-muted-foreground mt-2">
                    Ornamental steel commercial fencing on a concrete block retaining wall.
                  </figcaption>
                </figure>
                <div>
                  <h2 className="text-3xl font-bold mb-4">Commercial fencing is core work here</h2>
                  <p className="text-muted-foreground mb-4">
                    Fences Texas is not a backyard-only operation, and neither is our installation partner. Commercial work is core work: retail frontage, industrial perimeters, school and facility fencing, and long runs measured in thousands of linear feet. Completed commercial work includes large scale projects, up to and including a stadium project.
                  </p>
                  <p className="text-muted-foreground mb-6">
                    There is no minimum job and no top end. A single enclosure and a full facility perimeter take the same path: send the form, get one call within one business day, walk the site for free, and read an itemized written quote before you commit to anything.
                  </p>
                  <a href="/commercial-fencing" className="inline-flex items-center justify-center gap-2 rounded-md bg-texas-terracotta px-6 py-3 text-base font-medium text-white hover:bg-texas-earth transition-colors">
                    See commercial fencing
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* About Us Section */}
          <section className="py-16 bg-texas-terracotta/5">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">About Fences Texas</h2>
                <div className="prose prose-lg mx-auto">
                  <p className="text-center mb-6">
                    Fences Texas is the estimate desk for fence work across Dallas Fort Worth. You run your fence through the calculator, send one form, and one local contractor calls within one business day to schedule the free measurement. Installations are built by our DFW installation partner.
                  </p>
                  <p className="text-center mb-6">
                    No auction for your phone number, no call center, and no selling your details to a list of companies. Your form goes to that one contractor only. After he measures, the quote comes back itemized in writing, with tear-out, gates, and permit on their own lines, so you can see exactly where the money goes.
                  </p>
                  <p className="text-center mb-6">
                    Backyard privacy fences, front-yard iron, pool enclosures, automatic gates, sports courts, and full commercial perimeters all run through the same door. Every installation is backed by a one-year workmanship warranty in writing.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Cities Section */}
          <section className="py-16 md:py-24 texas-section">
            <div className="container mx-auto px-4 md:px-8">
              <div className="text-center mb-12 md:mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Serving Cities Across Dallas Fort Worth</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  From Dallas and Fort Worth out to the suburbs and the edges of the metroplex, every city below has its own page, its own permit rules, and the same free estimate. Find yours.
                </p>
              </div>

              <CityGrid />

              <div className="mt-16 text-center flex justify-center">
                <Button onClick={scrollToQuote} className="bg-texas-terracotta text-white hover:bg-texas-earth transition-colors text-lg px-8 py-6 h-auto">
                  Estimate my fence cost
                </Button>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Get answers to common questions about our fence installation services.
                </p>
              </div>

              <div className="max-w-3xl mx-auto">
                <div className="space-y-6">
                  {homepageFaqs.map((faq, index) => <article key={index} className="bg-secondary/20 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-3">{faq.question}</h3>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </article>)}
                </div>
              </div>

              <div className="mt-10 flex justify-center">
                <Button onClick={scrollToQuote} className="bg-texas-terracotta text-white hover:bg-texas-earth transition-colors text-lg px-8 py-6 h-auto">
                  Estimate my fence cost
                </Button>
              </div>
            </div>
          </section>

          {/* Partner proof: real installation partner reviews, after the main
              content sections and before the final call to action */}
          <PartnerProof />

          {/* Call to Action Section */}
          <section className="py-16 md:py-24 bg-texas-terracotta/10" id="quote">
            <div className="container mx-auto px-4 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold">Ready to price your fence?</h2>
                  <p className="text-lg text-muted-foreground">
                    Start with the free estimate. If the price works for you, send the form, and your contractor calls within one business day to schedule the free measurement.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>Free online estimate in about 60 seconds</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>One contractor call within one business day</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>Free measurement and an itemized written quote</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>One-year workmanship warranty in writing</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:ml-auto w-full max-w-lg">
                  <CalculatorFunnel city="DFW" variant="cta" className="shadow-xl border border-white/30" />
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>;
};
export default Index;
