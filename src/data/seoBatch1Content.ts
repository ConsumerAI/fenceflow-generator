// SEO queue batch 1 (Nov 30, 2026): near-me hub rebuild, commercial hub
// rebuild, and the fence repair cost guide. Copy drafted to the locked v5
// standard (samples-v5 + claims register), then given a dedicated
// uniqueness rewrite pass (8-word shingle overlap vs the v5 Dallas and
// Sherman pages and between the three pieces: all pairs under 1.5 percent,
// remaining overlap is the registered one-call and warranty lines only).
// Drafts and pass record: ~/workspace/fence-rebuild/seo-batch-1-content/.
// This file was re-encoded from the corrected drafts after the Nov 30, 2026
// correction pass (commercial fit framing removed, commercial welcomed at
// full scale); the drafts in seo-batch-1-content/ are the source of truth.
// One deliberate deviation from the near-me draft, carried from the original
// encoding: the coverage FAQ does not state a city count (the draft says
// "the 100 cities"), because the claims register bans count claims; the
// page does link all 100 city pages. See seo-batch-1-report.md.

import type { ContentBlock } from './wave1Content';
import { ServiceType } from '../lib/types';

export interface LinksBlock {
  type: 'links';
  items: { label: string; href: string; text: string }[];
}

export type SeoBlock = ContentBlock | LinksBlock;

export interface SeoSection {
  heading: string;
  blocks: SeoBlock[];
}

export interface SeoLinkGroup {
  label: string;
  links: { label: string; href: string }[];
}

export interface SeoPage {
  /** Canonical path without the leading slash. */
  slug: string;
  breadcrumbLabel: string;
  metaTitle: string;
  metaDescription: string;
  businessDescription: string;
  schemaService: { name: string; description: string };
  leadCity: string;
  serviceType?: ServiceType;
  showPartnerProof: boolean;
  /**
   * ISO publication date for guide pages, from the batch header record
   * at the top of the defining content file (the date the copy shipped).
   * Drives the Article node in SeoPageLayout; absent on non-guide pages.
   */
  datePublished?: string;
  sections: SeoSection[];
  linkGroups?: { heading: string; groups: SeoLinkGroup[] };
}

export const nearMeHub: SeoPage = {
  slug: 'fence-companies-near-me',
  breadcrumbLabel: 'Fence Companies Near Me',
  metaTitle: 'Fence Companies Near Me in Dallas Fort Worth | Fences Texas',
  metaDescription:
    'Searching fence companies near me in Dallas Fort Worth? Skip the ads and the call centers. Run the estimate, send one form, and get a free itemized quote from a local contractor. No obligation.',
  businessDescription:
    'Fences Texas matches Dallas Fort Worth homeowners with a local fence contractor. You describe the job once, he measures and quotes it in writing, and you decide.',
  schemaService: {
    name: 'Fence Installation',
    description:
      'Fence installation matching across Dallas Fort Worth. Run your footage through the calculator for one price, then send the form. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.',
  },
  leadCity: 'Dallas Fort Worth',
  showPartnerProof: true,
  sections: [
    {
      heading: 'Fence companies near you in Dallas Fort Worth',
      blocks: [
        {
          type: 'p',
          text: 'Type "fence companies near me" into a search engine anywhere in Dallas Fort Worth and you get the page everybody gets: a row of ads, a couple of national lead sellers dressed up as local companies, and a map lottery. Some of the names on that page do good work. Finding out which ones, one phone call at a time, can eat a week of evenings.',
        },
        {
          type: 'p',
          text: 'Fences Texas is a shorter way through that page. You describe the job once, run your footage through the estimate calculator first if you want one price, and get matched with a local contractor who already works your part of the metroplex. He measures the real job, quotes it in writing, and you decide whether to hire him.',
        },
        {
          type: 'p',
          text: 'One form. One contractor. Your phone number is not auctioned to a call list.',
        },
        {
          type: 'cta',
          label: 'Estimate my fence cost',
          micro: 'Rough footage is fine. No phone number needed for the estimate.',
        },
      ],
    },
    {
      heading: 'What happens after you send the form',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'Start with the estimate, then send the form.',
              text: 'Your footage, whether it is a new fence or a replacement, and the address. Your price comes back before you owe anybody a phone number.',
            },
            {
              title: 'Your contractor calls to schedule the measurement.',
              text: 'Your contractor will call within one business day to schedule your free measurement. It is the contractor himself on the line, not a call center, and the call ends with a measurement visit on the calendar.',
            },
            {
              title: 'The written quote lands after he measures.',
              text: 'Tear-out, gates, and the permit each get their own line, so nothing hides inside one lump number. Sign off if it works for you. Pass if it does not. Either way the quote was free, and it is yours to keep.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Start with your city',
      blocks: [
        {
          type: 'p',
          text: '"Near me" only means something if the contractor actually works your side of the metroplex. A crew based in Fort Worth is not near a backyard in Wylie, whatever the map pin says. The city pages below are the working coverage map: every city listed is one where the network takes jobs, and each page carries the local detail that changes the work, from Dallas alley lots sitting on black clay to the brand new subdivisions in Celina and Prosper where the fence is the first thing a house needs after closing.',
        },
        {
          type: 'p',
          text: 'Find your city to see what a fence there involves, or skip the reading and start with the estimate. Either way the form routes by your address, so the contractor who calls is the one who works your streets.',
        },
      ],
    },
    {
      heading: 'What a fence costs around DFW, and how to pin yours down',
      blocks: [
        {
          type: 'p',
          text: 'What moves the number is not a mystery. It is mostly the length of the fence line, and after that the material you pick: cedar runs about double the per-foot cost of pine, iron prices between the two, and pool mesh is its own category. Two things sneak up on people. Gates, because a fence with three gates is really three small machines hung on one long wall. And tear-out, because a replacement job starts by taking the old fence down and hauling it away.',
        },
        {
          type: 'p',
          text: 'The calculator turns your footage and material into one price in about a minute. Your contractor verifies the measurements on site, at the same rate. It cannot see the old fence that has to come out, or the permit your city requires, and those are exactly the lines the contractor prices when he measures. His written quote puts each one on its own line, so how the quote sits against your price is something you can point at, line by line.',
        },
        {
          type: 'cta',
          label: 'Estimate my fence cost',
          micro: 'Rough footage is fine. No phone number needed for the estimate.',
        },
      ],
    },
    {
      heading: 'More than backyards: the other ways in',
      blocks: [
        {
          type: 'p',
          text: 'The city pages above are built around backyard fences. The same network takes the work that hangs off a fence line too, commercial work included, and each of these pages covers one of those jobs in depth.',
        },
        {
          type: 'links',
          items: [
            {
              label: 'Residential fencing',
              href: '/residential-fencing',
              text: 'Privacy fences, full replacements, and first fences for new builds, covered city by city.',
            },
            {
              label: 'Commercial fencing',
              href: '/commercial-fencing',
              text: 'Perimeter, security, and frontage fencing for businesses, facilities, and managed properties.',
            },
            {
              label: 'Automatic gates',
              href: '/automatic-gates',
              text: 'Driveway gates and operators, installed with the fence or added to one you already have.',
            },
            {
              label: 'Access control',
              href: '/access-control',
              text: 'Keypads, card readers, and controlled entry for homes, gates, and commercial sites.',
            },
            {
              label: 'Sports courts',
              href: '/sports-courts',
              text: 'Backyard courts and pickleball builds, a specialty that started in Grapevine and spread.',
            },
            {
              label: 'Fence repair cost guide',
              href: '/guides/fence-repair-cost',
              text: 'Not sure you need a new fence at all? Start with what repair involves and what drives its price.',
            },
          ],
        },
      ],
    },
    {
      heading: 'The paperwork layer is handled',
      blocks: [
        {
          type: 'p',
          text: 'Every city in the metroplex keeps its own fence rules: height limits, front yard restrictions, pool barrier codes, and an HOA approval packet waiting on top of all of it in half the suburbs. Your contractor deals with that layer. The permit, when your city requires one, gets pulled as part of the job. Before digging starts, the locate through 811 gets called in, so nobody finds a utility line with a post hole digger. On a replacement, the old fence comes down and gets hauled off as part of the quoted work, not left as your weekend project.',
        },
        {
          type: 'p',
          text: 'Every matched contractor backs the work with a one-year workmanship warranty in writing.',
        },
      ],
    },
    {
      heading: 'Questions people ask before they send the form',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: 'How does the matching work, and what does it cost me?',
              a: 'It costs you nothing. One form describes the job, the network matches it to a contractor who works your city, and he comes out, measures, and quotes it free. The only money that ever moves is between you and the contractor you hire, for the fence itself. If his price misses, you simply do not hire him.',
            },
            {
              q: 'Do I get bids from several companies?',
              a: 'No, and that is deliberate. You get one local contractor and one itemized quote you can actually study, instead of your number handed to a list of callers. If his number does not work for you, the quote is yours to keep and shop against anyone you like.',
            },
            {
              q: 'How fast will I hear from somebody?',
              a: 'Your contractor will call within one business day to schedule your free measurement. No robocalls, and your number is never sold to a call center.',
            },
            {
              q: 'How accurate is the online estimate?',
              a: 'It is one price built from the footage and material you enter, nothing else. It cannot price whether an old fence has to come out, or any required permit. Your contractor verifies measurements on site before work starts; if the measured footage differs, the total adjusts at that same rate, nothing else changes.',
            },
            {
              q: 'What areas do you cover?',
              a: 'The cities across Dallas Fort Worth linked on this page, from Sherman and Denison down to Cleburne and Ennis. If your town is not on the list, send the form anyway and say so in the details. Jobs of every size and type are welcome through the same form.',
            },
            {
              q: 'Can I get part of a fence replaced, or just repaired?',
              a: 'Yes. Partial replacements and repairs are normal jobs. Say what is failing in the form. If you are weighing repair against replacement, the repair cost guide on this site walks through how that decision usually breaks.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Get your fence priced',
      blocks: [
        {
          type: 'p',
          text: 'Run the estimate first. Everything after it is just deciding, with a written number in front of you instead of a guess.',
        },
        {
          type: 'cta',
          label: 'Estimate my fence cost',
          micro: 'Rough footage is fine. No phone number needed for the estimate.',
        },
      ],
    },
  ],
  linkGroups: {
    heading: 'Fence installation by city',
    groups: [
      {
        label: 'Dallas and the east side',
        links: [
          { label: 'Dallas', href: '/dallas' },
          { label: 'Garland', href: '/garland' },
          { label: 'Mesquite', href: '/mesquite' },
          { label: 'Richardson', href: '/richardson' },
          { label: 'Rowlett', href: '/rowlett' },
          { label: 'Rockwall', href: '/rockwall' },
          { label: 'Sachse', href: '/sachse' },
          { label: 'Wylie', href: '/wylie' },
          { label: 'Forney', href: '/forney' },
          { label: 'Sunnyvale', href: '/sunnyvale' },
          { label: 'Terrell', href: '/terrell' },
          { label: 'Seagoville', href: '/seagoville' },
          { label: 'Kaufman', href: '/kaufman' },
          { label: 'Royse City', href: '/royse-city' },
          { label: 'Fate', href: '/fate' },
          { label: 'Heath', href: '/heath' },
          { label: 'Greenville', href: '/greenville' },
          { label: 'Hutchins', href: '/hutchins' },
        ],
      },
      {
        label: 'Fort Worth and the west side',
        links: [
          { label: 'Fort Worth', href: '/fort-worth' },
          { label: 'Arlington', href: '/arlington' },
          { label: 'Grand Prairie', href: '/grand-prairie' },
          { label: 'Mansfield', href: '/mansfield' },
          { label: 'Burleson', href: '/burleson' },
          { label: 'Benbrook', href: '/benbrook' },
          { label: 'Crowley', href: '/crowley' },
          { label: 'Azle', href: '/azle' },
          { label: 'Lake Worth', href: '/lake-worth' },
          { label: 'White Settlement', href: '/white-settlement' },
          { label: 'Saginaw', href: '/saginaw' },
          { label: 'Forest Hill', href: '/forest-hill' },
          { label: 'River Oaks', href: '/river-oaks' },
          { label: 'Everman', href: '/everman' },
          { label: 'Kennedale', href: '/kennedale' },
          { label: 'Haltom City', href: '/haltom-city' },
          { label: 'Richland Hills', href: '/richland-hills' },
          { label: 'Joshua', href: '/joshua' },
          { label: 'Keene', href: '/keene' },
          { label: 'Alvarado', href: '/alvarado' },
          { label: 'Springtown', href: '/springtown' },
          { label: 'Rhome', href: '/rhome' },
          { label: 'Aledo', href: '/aledo' },
          { label: 'Decatur', href: '/decatur' },
          { label: 'Bridgeport', href: '/bridgeport' },
        ],
      },
      {
        label: 'The northern suburbs',
        links: [
          { label: 'Plano', href: '/plano' },
          { label: 'Frisco', href: '/frisco' },
          { label: 'McKinney', href: '/mckinney' },
          { label: 'Allen', href: '/allen' },
          { label: 'Prosper', href: '/prosper' },
          { label: 'Celina', href: '/celina' },
          { label: 'The Colony', href: '/the-colony' },
          { label: 'Little Elm', href: '/little-elm' },
          { label: 'Lewisville', href: '/lewisville' },
          { label: 'Flower Mound', href: '/flower-mound' },
          { label: 'Anna', href: '/anna' },
          { label: 'Melissa', href: '/melissa' },
          { label: 'Princeton', href: '/princeton' },
          { label: 'Fairview', href: '/fairview' },
          { label: 'Lucas', href: '/lucas' },
          { label: 'Murphy', href: '/murphy' },
          { label: 'Aubrey', href: '/aubrey' },
          { label: 'Pilot Point', href: '/pilot-point' },
          { label: 'Ponder', href: '/ponder' },
          { label: 'Sanger', href: '/sanger' },
          { label: 'Corinth', href: '/corinth' },
          { label: 'Lake Dallas', href: '/lake-dallas' },
          { label: 'Highland Village', href: '/highland-village' },
          { label: 'Trophy Club', href: '/trophy-club' },
          { label: 'Roanoke', href: '/roanoke' },
          { label: 'Justin', href: '/justin' },
          { label: 'Argyle', href: '/argyle' },
          { label: 'Lavon', href: '/lavon' },
        ],
      },
      {
        label: 'Mid-Cities and the airport corridor',
        links: [
          { label: 'Irving', href: '/irving' },
          { label: 'Carrollton', href: '/carrollton' },
          { label: 'Farmers Branch', href: '/farmers-branch' },
          { label: 'Coppell', href: '/coppell' },
          { label: 'Grapevine', href: '/grapevine' },
          { label: 'Southlake', href: '/southlake' },
          { label: 'Colleyville', href: '/colleyville' },
          { label: 'Euless', href: '/euless' },
          { label: 'Bedford', href: '/bedford' },
          { label: 'Hurst', href: '/hurst' },
          { label: 'North Richland Hills', href: '/north-richland-hills' },
          { label: 'Keller', href: '/keller' },
          { label: 'Watauga', href: '/watauga' },
        ],
      },
      {
        label: 'North and south edges',
        links: [
          { label: 'Denton', href: '/denton' },
          { label: 'Sherman', href: '/sherman' },
          { label: 'Denison', href: '/denison' },
          { label: 'Gainesville', href: '/gainesville' },
          { label: 'Waxahachie', href: '/waxahachie' },
          { label: 'Midlothian', href: '/midlothian' },
          { label: 'Cedar Hill', href: '/cedar-hill' },
          { label: 'Duncanville', href: '/duncanville' },
          { label: 'DeSoto', href: '/desoto' },
          { label: 'Lancaster', href: '/lancaster' },
          { label: 'Ennis', href: '/ennis' },
          { label: 'Cleburne', href: '/cleburne' },
          { label: 'Granbury', href: '/granbury' },
          { label: 'Red Oak', href: '/red-oak' },
          { label: 'Glenn Heights', href: '/glenn-heights' },
          { label: 'Venus', href: '/venus' },
        ],
      },
    ],
  },
};

export const commercialHub: SeoPage = {
  slug: 'commercial-fencing',
  breadcrumbLabel: 'Commercial Fencing',
  metaTitle: 'Commercial Fencing in Dallas Fort Worth | Fences Texas',
  metaDescription:
    'Commercial fencing across Dallas Fort Worth: perimeters, security fencing, enclosures, and frontage, quoted by a local contractor after a site walk. One form, a written itemized quote, free and no obligation.',
  businessDescription:
    'Fences Texas connects Dallas Fort Worth property owners and managers with a local fence contractor. You describe the property once, he walks the site and quotes it in writing, and you decide.',
  schemaService: {
    name: 'Commercial Fencing',
    description:
      'Commercial fencing across Dallas Fort Worth: perimeters, security fencing, enclosures, and frontage. Describe the property once and your contractor will call within one business day to schedule your free site walk. After he walks the site, you get a written, itemized quote and you decide.',
  },
  leadCity: 'Dallas Fort Worth',
  serviceType: ServiceType.CommercialFencing,
  showPartnerProof: false,
  sections: [
    {
      heading: 'Commercial fencing in Dallas Fort Worth',
      blocks: [
        {
          type: 'p',
          text: 'A commercial fence is not a bigger backyard fence. It is a perimeter that controls who gets in, a frontage that has to look like the business behind it, and a line that has to stay straight across a few hundred feet of Texas clay. And when it fails, it fails in public: a sagging gate at the loading entrance, a cut panel behind the warehouse, a lot that anyone can wander into after hours.',
        },
        {
          type: 'p',
          text: 'Fences Texas connects commercial property owners and managers across Dallas Fort Worth with a local fence contractor. You describe the property and the problem once. He walks the site, measures the real job, and quotes it in writing. You decide whether to hire him.',
        },
        {
          type: 'cta',
          label: 'Get my free quote',
          micro: 'Free. No obligation. Your contractor will call within one business day to schedule the site walk.',
        },
      ],
    },
    {
      heading: 'What commercial work usually looks like',
      blocks: [
        {
          type: 'p',
          text: 'Commercial jobs that come through here run from a single enclosure to full facility scale, and most take a few common shapes. Perimeter chain link for industrial yards, warehouses, and storage facilities, where the job is a controlled boundary and a gate that closes every time. Ornamental steel or aluminum for retail, office, and multifamily frontage, where the fence is part of how the property reads from the street. Enclosures for dumpsters, mechanical yards, and equipment, which many DFW cities require to be screened from view. And the repair work nobody plans for: a vehicle through a panel, a gate operator that quit on a Friday, a section down after a storm, with tenants asking when it will be handled.',
        },
        {
          type: 'p',
          text: 'Access is usually half the job. A perimeter is only as good as its gates, and commercial gates carry the traffic: slide gates, swing gates, operators, keypads, and card readers. These pages cover that side in depth.',
        },
        {
          type: 'links',
          items: [
            {
              label: 'Access control',
              href: '/access-control',
              text: 'Keypads, card readers, and controlled entry points for commercial properties and gated sites.',
            },
            {
              label: 'Automatic gates',
              href: '/automatic-gates',
              text: 'Gate systems and operators for driveways, yards, and facility entrances.',
            },
            {
              label: 'Security fencing',
              href: '/security-fencing',
              text: 'Security fencing services for properties where the fence has to discourage entry, slow a forced attempt, and control the gates.',
            },
            {
              label: 'Fence companies near me',
              href: '/fence-companies-near-me',
              text: 'The hub for every city and service the network covers across Dallas Fort Worth.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How a commercial quote works',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'You describe the property once.',
              text: 'Address, rough footage if you have it, what the fence has to do, and anything with a date on it: a lease signing, an inspection, a break-in. The form takes a couple of minutes.',
            },
            {
              title: 'Your contractor calls to schedule the site walk.',
              text: 'Your contractor will call within one business day to schedule your free measurement. On commercial work that visit is a site walk: gates, grades, utility runs, and where the trucks actually turn.',
            },
            {
              title: 'You get the itemized quote.',
              text: 'Materials, footage, gates and operators, tear-out, and permit on their own lines, in writing. Route it through your approval process, compare it against anyone, and hire only if it wins.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What drives a commercial price',
      blocks: [
        {
          type: 'p',
          text: 'Footage is the first lever, and commercial footage adds up fast. That cuts both ways: long straight runs are efficient work, while corners, grade changes, and gate openings are where the hours go. Material is the second lever. Chain link is the working perimeter standard. Ornamental metal costs more and reads better from the street. Height changes everything downstream, because a taller fence needs heavier posts set deeper to stand up to wind. Gates and operators are their own line, and on many properties they are the biggest single item after the fence itself. Tear-out of a failed fence, drilling into concrete, and working around an operating business all move the number too.',
        },
        {
          type: 'p',
          text: 'There is no honest way to price that from a web page, which is why this page has no calculator on it. The site walk is the estimate. It is free, and the quote that follows it is itemized in writing, so you can see exactly what the scope includes before you commit to anything.',
        },
      ],
    },
    {
      heading: 'Permits, codes, and the annoying parts',
      blocks: [
        {
          type: 'p',
          text: 'Commercial fencing runs into city rules fast: height limits, screening requirements for equipment and dumpsters, clear sight lines at driveways, and pool barrier codes for multifamily and hospitality properties. The permit is pulled as part of the job, and before the first post hole is dug, the utility locate through 811 gets called in. The fence gets built to the rules for your property. If your site sits in an overlay district or a planned development with its own standards, say so in the form so the site walk accounts for it.',
        },
      ],
    },
    {
      heading: 'Commercial work is core work here',
      blocks: [
        {
          type: 'p',
          text: 'From schools to stadiums, and every fence line in between, we handle it all.',
        },
        {
          type: 'p',
          text: 'Commercial fencing is not a side line for the installation partner behind this network. It is core work, and it runs to full scale: the completed commercial work includes large scale projects, up to and including a stadium project. A single dumpster enclosure and a full facility perimeter get the same treatment here. You describe the job once, the site walk is free, and the quote comes back itemized in writing.',
        },
        {
          type: 'p',
          text: 'That includes the big end of the work, and it is worth saying out loud instead of leaving it implied. Long runs measured in tens of thousands of linear feet are wanted here. Barbed wire strung at scale across ranch and agricultural land. Pipe fence running along highway frontage and property lines, miles of fence line at a stretch. Full facility perimeters that take days just to walk. If your project is the kind most fence companies quietly hope never lands in their inbox, it is exactly the kind this page exists for.',
        },
        {
          type: 'p',
          text: 'There is no size line to clear and no project type that gets waved off. Commercial inquiries of every size are wanted, and every one of them runs through the same flow as everything else on this site: one form, a call back within one business day, a free site walk, and a written quote you can route through your approval process.',
        },
      ],
    },
    {
      heading: 'Commercial fencing questions',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: 'What types of commercial fencing can I get quoted?',
              a: 'Chain link perimeters, ornamental steel and aluminum frontage, enclosures for dumpsters and mechanical equipment, pool fencing for multifamily and hospitality properties, and repairs to existing commercial fences. Gates and access hardware can be quoted with the fence or on their own. Projects of any size can be quoted, from a single enclosure to a full facility perimeter, and large scale commercial work is welcome.',
            },
            {
              q: 'My project is very large. Does the process change?',
              a: 'No. A very large job follows the same path as a small one: describe the property in the form, your contractor calls within one business day to schedule the site walk, and the quote comes back itemized in writing. There is no separate track and no extra gatekeeping for big work. The site walk on a large project covers more ground, and the conversation includes staging, material delivery, and phasing where the scope needs it, but the steps themselves do not change.',
            },
            {
              q: 'Do you work with property managers and management companies?',
              a: 'Yes. Describe the property in the form and note who the quote needs to go to. The written quote is itemized by scope, materials, and permit, which is the shape an approval process wants to see.',
            },
            {
              q: 'Can you quote a repair instead of a full replacement?',
              a: 'Yes. Storm damage, vehicle strikes, and failed gates are normal commercial calls. Say what happened in the form. If the damage is one section, the quote covers one section.',
            },
            {
              q: 'What about permits and code requirements?',
              a: 'The permit is part of the job, pulled by the contractor, and the work is built to your property\'s rules: height limits, screening requirements, and pool barrier codes where they apply. Locates through 811 get called in before any digging, every time.',
            },
            {
              q: 'How long does a commercial job take?',
              a: 'It depends on footage, material lead times, and permitting, in that order for most jobs. Scheduling gets set from the real scope after the site walk, not guessed at from this page. If your job carries a hard date, put it in the form so it shapes the quote conversation.',
            },
            {
              q: 'What does the quote cost?',
              a: 'Nothing. The site walk and the written quote are free, with no obligation. You pay only the contractor you hire, and only for the work.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Get the property priced',
      blocks: [
        {
          type: 'p',
          text: 'One form, a site walk, and a written number you can route through whoever approves things on your end. Start with the form, and decide from there.',
        },
        {
          type: 'cta',
          label: 'Get my free quote',
          micro: 'Free. No obligation. Your contractor will call within one business day to schedule the site walk.',
        },
      ],
    },
  ],
  linkGroups: {
    heading: 'Commercial fencing by city',
    groups: [
      {
        label: 'City commercial pages',
        links: [
          { label: 'Dallas', href: '/dallas/commercial-fencing' },
          { label: 'Fort Worth', href: '/fort-worth/commercial-fencing' },
          { label: 'Arlington', href: '/arlington/commercial-fencing' },
          { label: 'Plano', href: '/plano/commercial-fencing' },
          { label: 'Irving', href: '/irving/commercial-fencing' },
          { label: 'Grand Prairie', href: '/grand-prairie/commercial-fencing' },
          { label: 'Garland', href: '/garland/commercial-fencing' },
          { label: 'Denton', href: '/denton/commercial-fencing' },
          { label: 'Frisco', href: '/frisco/commercial-fencing' },
          { label: 'McKinney', href: '/mckinney/commercial-fencing' },
        ],
      },
    ],
  },
};

export const repairCostGuide: SeoPage = {
  slug: 'guides/fence-repair-cost',
  datePublished: '2026-11-30',
  breadcrumbLabel: 'Fence Repair Cost Guide',
  metaTitle: 'How Much Does Fence Repair Cost? | Fences Texas',
  metaDescription:
    'Fence repair cost depends on what actually failed: posts, pickets, rails, or the gate. Learn how to tell which repair you have, what drives the price, and when replacement beats another repair.',
  businessDescription:
    'Fences Texas matches Dallas Fort Worth homeowners with a local fence contractor. You describe the job once, he measures and quotes it in writing, and you decide.',
  schemaService: {
    name: 'Fence Repair',
    description:
      'Fence repair in Dallas Fort Worth: what failed, what the fix involves, and what drives the price. Describe the damage once and your contractor will call within one business day to schedule your free measurement. After he sees the fence, you get a free, written, itemized quote and you decide.',
  },
  leadCity: 'Dallas Fort Worth',
  showPartnerProof: true,
  sections: [
    {
      heading: 'How much does fence repair cost?',
      blocks: [
        {
          type: 'p',
          text: 'The honest answer is that fence repair is not one job, so it does not have one price. Replacing a few storm-broken pickets and resetting a leaning run both get called fence repair, and they have almost nothing in common. What your repair costs depends on what actually failed, and the good news is that you can usually work that out from your own yard in about five minutes.',
        },
        {
          type: 'p',
          text: 'This guide walks through fence failure the way a contractor sees it: what is broken, what the fix actually involves, and what makes one repair cheap and the next one not. No national averages and no made-up price table. By the end you will know which repair you have, whether it is worth doing at all, and how to get an exact number for your yard.',
        },
      ],
    },
    {
      heading: 'First, find out what actually failed',
      blocks: [
        {
          type: 'p',
          text: 'Fences fail in a short list of ways, and each failure has a tell you can check yourself.',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'The lean.',
              text: 'A run of fence tilting as one piece, usually toward the alley or the street. The pickets are often fine. The posts have moved, and in Dallas Fort Worth that usually means the soil has been at work: the black clay under most of the metroplex swells when it soaks and shrinks hard when it dries, and a post set shallow gets walked out of line a season at a time.',
            },
            {
              title: 'The soft post.',
              text: 'Push a post at ground level. If it gives, or the wood at the soil line feels soft, crumbly, or holed, that post is rotting where you cannot see it. Ground-line rot is the most common fence killer in Texas, and it does not heal. A rotted post gets replaced, not straightened.',
            },
            {
              title: 'The broken boards.',
              text: 'Pickets cracked or warped, a board kicked in by a mower or a storm-blown limb, rails split where the fasteners pulled through. This is the surface layer of the fence, and it is the cheapest layer to fix, because nothing structural has failed.',
            },
            {
              title: 'The gate that quit.',
              text: 'Gates fail more than fences do, because gates move. Hinges sag, latches stop catching, the frame racks out of square, or the gate post, the hardest-working post in the line, starts to lean. Most gate trouble is hardware and one post, not a whole new gate.',
            },
            {
              title: 'The storm hit.',
              text: 'A section down or flattened after wind. Storm damage often looks worse than it is, because panels fail at their fasteners while the posts stand. It can also be the moment an old fence tells the truth about its posts. The checks above sort out which one you got.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What the fixes actually involve',
      blocks: [
        {
          type: 'p',
          text: 'Post work is the heart of most repair bills. Resetting a post that leaned but is still sound means digging it out, standing it plumb again, and setting it in concrete. Replacing a rotted post means all of that, plus hauling the old one off and rehanging the sections on both sides. That is why one question predicts a fence\'s future better than any other:',
        },
        {
          type: 'pull',
          text: 'How deep do the posts go, and set in what? A repair that resets a post shallow is a repair you will buy again.',
        },
        {
          type: 'p',
          text: 'Picket and rail work is carpentry, plain and simple: off with the broken boards, on with new ones, fasteners where they belong. The judgment call is the match. New cedar or pine beside ten-year-old weathered boards will not match on day one, and anybody who promises otherwise is selling something. Sun and weather close most of the gap over a season, and stain can close more of it, but a repaired section reads as repaired until it weathers in.',
        },
        {
          type: 'p',
          text: 'Gate work is mostly hardware and geometry. Hinges, a latch, and a frame squared back up fix most gates. When the gate post itself has gone, the fix is a post replacement with the gate rehung, a bigger job than the gate makes it look. If your gate runs on an operator, faults in the operator or its wiring are their own specialty. The sagging, dragging, and not-latching problems are fence work.',
        },
      ],
    },
    {
      heading: 'What drives the price of a repair',
      blocks: [
        {
          type: 'p',
          text: 'Six things move a repair quote, and you can count most of them from your own yard.',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'How many posts are involved.',
              text: 'Posts are the expensive unit in any repair. One post is a small job. Four posts in a row is a project, and at that point the quote starts competing with replacement math.',
            },
            {
              title: 'Replacement versus reset.',
              text: 'A sound post that leaned can sometimes be reset. A rotted post cannot. Replacement costs more because it is more digging, more material, and more disposal, and it is also the only version that lasts.',
            },
            {
              title: 'How much surface comes with it.',
              text: 'Pickets and rails add up board by board, and a post replacement usually takes the boards on both sides down and puts them back. A long damaged run carries a long board count.',
            },
            {
              title: 'What the old fence is made of.',
              text: 'Wood repairs are carpentry. Iron repairs can mean welding or a panel built in a shop. Chain link has its own parts and its own labor. The material decides the trade, and the trade shapes the bill.',
            },
            {
              title: 'Access and ground.',
              text: 'A repair on an open side yard is quick work. The same repair behind a pool, on a slope, or down a tight alley easement takes longer. Digging in dry summer clay is slower than digging after a rain, and old concrete footings sometimes have to come out before new posts can go in.',
            },
            {
              title: 'Tear-out and haul-off.',
              text: 'Broken sections and rotted posts have to go somewhere. A quote that includes hauling reads higher than one that leaves the debris stacked by your curb, and it is usually the better deal anyway.',
            },
          ],
        },
        {
          type: 'p',
          text: 'Notice what is not on that list: your ZIP code used as a pricing weapon, the size of your house, or how desperate a company thinks you are. A repair quote should read as a list of posts, boards, hardware, and labor. If yours does not, ask for it in that shape. The contractors matched through this site quote repairs itemized, in writing, after seeing the fence.',
        },
      ],
    },
    {
      heading: 'When repair stops making sense',
      blocks: [
        {
          type: 'p',
          text: 'Every fence reaches the point where repair money is better spent on a new fence, and the posts tell you when. If one post rotted, its neighbors were set the same day, in the same dirt, at the same depth. A fence with three or four failed posts is not unlucky. It is at the end of its posts\' service life, and replacing those posts one storm at a time can cost more over two years than a new fence costs once, with none of the new fence\'s lifespan to show for it.',
        },
        {
          type: 'p',
          text: 'The working rule: repair when the damage is local. A storm hit, a gate post, one bad side where the rest of the line stands sound. Replace when the failure is general: posts going along the whole run, rails rotting where they meet the posts, a lean that comes back every spring no matter who straightens it.',
        },
        {
          type: 'p',
          text: 'Price the two honestly against each other before you decide. The written repair quote is one side. The calculator on this site gives you one price for a new fence on the same footage in about a minute, and it is the right yardstick to hold a repair quote against.',
        },
        {
          type: 'cta',
          label: 'Estimate a new fence instead',
          micro: 'Rough footage is fine. No phone number needed for the estimate.',
        },
      ],
    },
    {
      heading: 'Fix it yourself, or hire it out?',
      blocks: [
        {
          type: 'p',
          text: 'Some of this is honest do-it-yourself work. Swapping broken pickets, replacing a latch, rehanging a gate on fresh hinges: a Saturday, basic tools, and parts from any hardware store. If boards and hardware are the whole problem, that is a job you can honestly handle yourself, and it is also a normal job to send through the form if you would rather spend the Saturday on something else.',
        },
        {
          type: 'p',
          text: 'Post work is where do-it-yourself repairs go to die. Digging out a concrete-set post in August clay, setting the new one deep and plumb, then rehanging two sections so the line runs straight is heavy, exact work, and a post set wrong announces itself within a year. Gate posts, doubly so. There is no shame line here, just a practical one: hire out the posts, and feel free to keep the pickets for yourself.',
        },
      ],
    },
    {
      heading: 'How to get an exact number for your yard',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'Describe what failed.',
              text: 'The form asks what the job is. Say what you found: two posts leaning on the alley side, a gate that will not latch, a section down after the storm. A plain description works fine.',
            },
            {
              title: 'Your contractor calls.',
              text: 'Your contractor will call within one business day to schedule your free measurement. Repairs get the same visit as new fences: he pushes on the posts, counts the boards, and tells you straight if he thinks replacement beats repair.',
            },
            {
              title: 'You get the itemized quote.',
              text: 'Posts, boards, hardware, and haul-off on their own lines, in writing. If the number works, he gets started. If it does not, you paid nothing for the quote, and you still know exactly what your fence needs.',
            },
          ],
        },
        {
          type: 'p',
          text: 'If that visit turns into a new fence instead, the new work carries a one-year workmanship warranty in writing.',
        },
        {
          type: 'links',
          items: [
            {
              label: 'Fence companies near me',
              href: '/fence-companies-near-me',
              text: 'The hub for every city and service the network covers, if your job turns out bigger than a repair.',
            },
            {
              label: 'Automatic gates',
              href: '/automatic-gates',
              text: 'When the problem is the gate itself: operators, hardware, and gates that drag, sag, or will not close.',
            },
            {
              label: 'Commercial fencing',
              href: '/commercial-fencing',
              text: 'Repair and replacement for business properties, rentals, and managed sites.',
            },
            {
              label: 'Residential fencing',
              href: '/residential-fencing',
              text: 'The new fence side of the decision, if the yardstick math points that way.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Fence repair questions',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: 'Can you repair just one side of my fence?',
              a: 'Yes. Partial repairs and single-side replacements are normal jobs, and shared lines are common across Dallas Fort Worth. Mention in the form if the side is shared with a neighbor. A quote can be structured so each owner sees their part of it.',
            },
            {
              q: 'Will the new boards match my old fence?',
              a: 'Not on day one. Weathered wood carries years of sun, and new boards read lighter and cleaner against it. The gap closes as the new wood weathers, and staining the fence after a repair closes more of it. A contractor who promises an invisible repair on old wood is not being straight with you.',
            },
            {
              q: 'Do I need a permit for a fence repair?',
              a: 'It depends on the city and on the scope. Repairs that keep the same fence standing in the same place are handled differently from new construction in most DFW cities, but the rules are local and they do change. Your contractor checks what your city requires for your job as part of the quote, and any required permit gets pulled as part of the work.',
            },
            {
              q: 'How long does a repair take?',
              a: 'Small repairs, a few pickets, a latch, one post, are short jobs once they are scheduled. Multi-post work takes longer, because more of the line has to come apart and go back together. The quote visit produces a schedule for your actual fence instead of a guess from a web page.',
            },
            {
              q: 'My fence is leaning but the wood looks fine. Is that even a repair?',
              a: 'Usually yes, and it is the best kind to have. Sound posts walked out of line by clay movement can often be reset and set properly this time. The push test tells you which case you are in: solid at the ground line points to a reset, soft points to replacement, of the posts or possibly of the whole fence.',
            },
            {
              q: 'Should I repair a fence before selling the house?',
              a: 'A leaning or broken fence is one of the first things a buyer notices, and it reads as a sign of what else got let go. A sound repair with an itemized receipt is also a document you can hand over at closing. If the posts are gone, though, a new fence is the better spend, and it presents as one.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Get your fence looked at',
      blocks: [
        {
          type: 'p',
          text: 'Start with the push test, then send the form. Worst case, you get a written number and a straight opinion on whether your fence is worth saving, and both of those are free.',
        },
        {
          type: 'cta',
          label: 'Get my free fence quote',
          micro: 'Free. No obligation. Your contractor will call within one business day to schedule your free measurement.',
        },
      ],
    },
  ],
  linkGroups: {
    heading: 'Local fence pages for the repair decision',
    groups: [
      {
        label: 'City pages',
        links: [
          { label: 'Dallas', href: '/dallas' },
          { label: 'Fort Worth', href: '/fort-worth' },
          { label: 'Arlington', href: '/arlington' },
          { label: 'Plano', href: '/plano' },
          { label: 'Frisco', href: '/frisco' },
          { label: 'McKinney', href: '/mckinney' },
          { label: 'Garland', href: '/garland' },
          { label: 'Irving', href: '/irving' },
          { label: 'Lewisville', href: '/lewisville' },
          { label: 'North Richland Hills', href: '/north-richland-hills' },
          { label: 'Keller', href: '/keller' },
          { label: 'Allen', href: '/allen' },
        ],
      },
    ],
  },
};

export const seoPages: Record<string, SeoPage> = {
  nearMeHub,
  commercialHub,
  repairCostGuide,
};
