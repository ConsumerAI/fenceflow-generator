
import React from 'react';
import { Calculator, PhoneCall, ClipboardCheck, Construction } from 'lucide-react';

// Copy rewritten Dec 8, 2026 (funnel fix): the old block promised online
// appointment booking and credited Fences Texas with permit filing,
// installation, and quality checks. None of that is ours to claim. The
// contractor measures, permits, installs, and walks the job; this block
// now says exactly that. Layout, styling, and placement are unchanged;
// only the words (and the step icons that go with them) changed.
const PlanToPickets = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/30 to-secondary/5 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-texas-terracotta/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-texas-earth/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block px-6 py-2 bg-texas-terracotta/10 rounded-full text-texas-terracotta text-sm font-medium mb-4">
            Our Proven Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-texas-earth to-texas-terracotta bg-clip-text text-transparent">
            Our "Plan to Pickets" Process
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Four steps between you and a finished fence. Only the first one happens on this website.
            Your contractor handles the measuring, the permits, the build, and the final walkthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Step 1 */}
          <div className="bg-white backdrop-blur-sm bg-opacity-80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 relative overflow-hidden group border border-white/20 transform hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-texas-terracotta/10 rounded-bl-full -mr-12 -mt-12 transition-all duration-500 group-hover:bg-texas-terracotta/20 group-hover:scale-110"></div>
            <div className="w-20 h-20 rounded-full bg-texas-terracotta/20 flex items-center justify-center mb-6 text-texas-terracotta group-hover:bg-texas-terracotta/30 transition-all duration-300">
              <Calculator size={36} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-2 text-9xl font-bold text-gray-100 select-none group-hover:text-gray-200 transition-colors duration-300">1</div>
              <h3 className="text-2xl font-bold mb-3 relative">See your estimate</h3>
              <p className="text-muted-foreground relative">
                Draw your fence in the calculator and get one price at the rate shown, before you share
                any contact information. Not a drawer? Request a free measurement instead and skip
                straight to the call.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white backdrop-blur-sm bg-opacity-80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 relative overflow-hidden group border border-white/20 transform hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-texas-terracotta/10 rounded-bl-full -mr-12 -mt-12 transition-all duration-500 group-hover:bg-texas-terracotta/20 group-hover:scale-110"></div>
            <div className="w-20 h-20 rounded-full bg-texas-terracotta/20 flex items-center justify-center mb-6 text-texas-terracotta group-hover:bg-texas-terracotta/30 transition-all duration-300">
              <PhoneCall size={36} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-2 text-9xl font-bold text-gray-100 select-none group-hover:text-gray-200 transition-colors duration-300">2</div>
              <h3 className="text-2xl font-bold mb-3 relative">Your contractor calls</h3>
              <p className="text-muted-foreground relative">
                One local contractor calls within one business day to schedule your free measurement
                and confirm the project. Your details go to that one contractor only, never to a list
                of companies.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white backdrop-blur-sm bg-opacity-80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 relative overflow-hidden group border border-white/20 transform hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-texas-terracotta/10 rounded-bl-full -mr-12 -mt-12 transition-all duration-500 group-hover:bg-texas-terracotta/20 group-hover:scale-110"></div>
            <div className="w-20 h-20 rounded-full bg-texas-terracotta/20 flex items-center justify-center mb-6 text-texas-terracotta group-hover:bg-texas-terracotta/30 transition-all duration-300">
              <ClipboardCheck size={36} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-2 text-9xl font-bold text-gray-100 select-none group-hover:text-gray-200 transition-colors duration-300">3</div>
              <h3 className="text-2xl font-bold mb-3 relative">Review your written quote</h3>
              <p className="text-muted-foreground relative">
                After he measures your fence line, your contractor sends a written, itemized quote with
                gates, removal, and any required permit on their own lines. You decide whether to hire
                him. The number is yours to keep either way.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white backdrop-blur-sm bg-opacity-80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 relative overflow-hidden group border border-white/20 transform hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-texas-terracotta/10 rounded-bl-full -mr-12 -mt-12 transition-all duration-500 group-hover:bg-texas-terracotta/20 group-hover:scale-110"></div>
            <div className="w-20 h-20 rounded-full bg-texas-terracotta/20 flex items-center justify-center mb-6 text-texas-terracotta group-hover:bg-texas-terracotta/30 transition-all duration-300">
              <Construction size={36} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-2 text-9xl font-bold text-gray-100 select-none group-hover:text-gray-200 transition-colors duration-300">4</div>
              <h3 className="text-2xl font-bold mb-3 relative">Installation and walkthrough</h3>
              <p className="text-muted-foreground relative">
                Your contractor handles the permits, the build, and the schedule. When the work is done,
                he walks the finished fence with you and makes sure it is right before the job closes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanToPickets;
