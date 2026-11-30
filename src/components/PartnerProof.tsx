import React from 'react';
import { Star } from 'lucide-react';

/**
 * Partner proof: real customer reviews of Fence Fanatics, the DFW
 * installation partner that performs the work for Fences Texas leads.
 *
 * Reviews are verbatim from the Birdeye profile that Fence Fanatics' own
 * website links to (reviews.birdeye.com/fence-fanatics-165628445836480),
 * read live Nov 30, 2026. They are reviews OF Fence Fanatics, never of
 * Fences Texas, and the section labels them that way. Aggregate as stated
 * on that profile: 4.8 stars with 65 reviews (63 Google, 2 BBB). The
 * aggregate includes the profile's negative reviews; the three reviews
 * showcased here are its 5 star reviews. Extraction record:
 * fence-rebuild/partner-reviews-extraction.md (Birdeye addendum).
 */

const BIRDEYE_URL = 'https://reviews.birdeye.com/fence-fanatics-165628445836480';

interface PartnerReview {
  name: string;
  source: string;
  text: string;
}

const REVIEWS: PartnerReview[] = [
  {
    name: 'Drew L',
    source: 'BBB review',
    text: "Fence Fanatics built a beautiful board-on-board wood fence for me. It has a retaining wall and is absolutely perfect. These guys are super fast, friendly, and efficient. They do what they say 100%. Love 'em. You've found a winner.",
  },
  {
    name: 'Ben Frazer',
    source: 'Google review',
    text: 'Carl and his team are absolutely a credit to Fence Fanatics. I am very proud of how it looks and to the value it ads my property.',
  },
  {
    name: 'Jordan Yenne',
    source: 'Google review',
    text: 'Enjoyed working with the guys. Quality work and good service.',
  },
];

function FiveStars() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-5 h-5 text-amber-500" fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

function AggregateStars() {
  // Partial fill row: 4.8 out of 5 = 96% of the five star row.
  return (
    <div className="relative inline-flex" aria-label="Rated 4.8 out of 5 stars">
      <div className="flex gap-0.5 text-gray-300">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-6 h-6" fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <div className="absolute inset-0 overflow-hidden" style={{ width: '96%' }}>
        <div className="flex gap-0.5 text-amber-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-6 h-6 shrink-0" fill="currentColor" strokeWidth={0} />
          ))}
        </div>
      </div>
    </div>
  );
}

const PartnerProof: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Installed by Fence Fanatics, our DFW installation partner
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Fences Texas connects you with one local contractor. In DFW that contractor is
            Fence Fanatics, the crew that measures your yard, writes your quote, and builds
            your fence. These are real reviews from their customers.
          </p>
          <div className="mt-6 flex flex-col items-center gap-2">
            <AggregateStars />
            <p className="text-lg font-semibold text-foreground">
              Fence Fanatics carries 4.8 stars from 65 reviews on Birdeye
            </p>
            <p className="text-sm text-muted-foreground">
              Birdeye reviews of Fence Fanatics, collected from Google and the BBB.{' '}
              <a
                href={BIRDEYE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-texas-terracotta hover:text-texas-earth"
              >
                Read them on Birdeye
              </a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {REVIEWS.map((review) => (
            <figure key={review.name} className="bg-white rounded-lg p-6 shadow-sm border border-secondary flex flex-col">
              <FiveStars />
              <blockquote className="text-muted-foreground leading-relaxed mt-4 flex-1">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="mt-4">
                <span className="font-semibold text-foreground">{review.name}</span>
                <span className="block text-sm text-muted-foreground">
                  {review.source} of Fence Fanatics, via Birdeye
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
          Every review above is a review of Fence Fanatics, our installation partner.
          Fences Texas is the matching service, not the installer.
        </p>
      </div>
    </section>
  );
};

export default PartnerProof;
