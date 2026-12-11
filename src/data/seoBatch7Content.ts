// SEO queue batch 7 (Dec 1, 2026): the next demand-ordered pages from the
// keyword map reservoir (keyword-universe.csv), after batch 6. One rebuild
// of interim city by service copy (North Richland Hills commercial fencing)
// plus three new city fence repair pages (Saginaw, Sanger, Carrollton),
// ranked by the queue scoring method: proven GSC impressions x striking
// distance factor x page gap factor (NRH commercial 200, Saginaw repair
// 144, Sanger repair 141, Carrollton repair 135).
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// then given a dedicated uniqueness rewrite pass (8-word shingle overlap
// vs the v5 pages, batches 1 to 6, and within the batch: all pairs under
// 5 percent; worst pair Carrollton vs Saginaw at 3.71 percent, worst
// reference Saginaw vs Red Oak at 3.29 percent after the rewrite pass).
// Drafts and pass record: ~/workspace/fence-rebuild/seo-batch-7-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const nrhCommercial: SeoPage = {
  slug: "north-richland-hills/commercial-fencing",
  breadcrumbLabel: "Commercial Fencing in North Richland Hills",
  metaTitle: "Commercial Fencing in North Richland Hills, TX | Fences Texas",
  metaDescription: "Commercial fencing in North Richland Hills, TX for retail frontage, service yards, and established business properties, with back lot perimeters, enclosures, and gates quoted in writing after a free site walk.",
  businessDescription: "Fences Texas connects North Richland Hills property owners and managers with a local fence contractor. You describe the property once, he walks the site and quotes it in writing, and you decide.",
  schemaService: {
    name: "Commercial Fencing in North Richland Hills",
    description: "Commercial fencing in North Richland Hills, Texas: frontage, back lot perimeters, enclosures, screening, and gates. Describe the property once and your contractor will call within one business day to schedule your free site walk. After he walks the site, you get a written, itemized quote and you decide.",
  },
  leadCity: "North Richland Hills",
  serviceType: ServiceType.CommercialFencing,
  showPartnerProof: false,
  sections: [
    {
      heading: "Commercial fencing in North Richland Hills, Texas",
      blocks: [
        {
          type: 'p',
          text: "With 69,917 residents counted in the 2020 Census and roughly 70,843 estimated in 2025, North Richland Hills is a largely built out city in northeastern Tarrant County. Its working frontage runs along Boulevard 26 and across the south side on Interstate 820, with Davis Boulevard, Rufe Snow Drive, and Precinct Line Road carrying strips of retail, offices, and service businesses in between. Around the Iron Horse and Smithfield TEXRail stations, near the NRH Centre and NRH2O, most properties are established sites.",
        },
        {
          type: 'p',
          text: "That changes what commercial fencing usually means here. Most calls are not about fencing an empty lot. They are about a shopping center rear line that no longer closes off the service area, a yard that needs its back lot under control, a dumpster in plain view of the drive, or a frontage fence gone tired. Neighborhoods such as Smithfield and HomeTown sit close behind the strips, so a business fence here often has homes on the other side of it.",
        },
        {
          type: 'p',
          text: "Fences Texas matches North Richland Hills owners and managers with a local fence contractor who handles commercial work. You send one description of the site, he walks it with you, and the price comes back in writing.",
        },
        {
          type: 'cta',
          label: "Get my site quoted",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Three steps from form to written quote",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Describe the site on the form.",
              text: "Give the address, the kind of business operating there, and the job as you understand it today: a new perimeter, a replacement line, an enclosure, a gate problem, or a mix. Note anything time sensitive, plus any landlord rules the finished fence has to satisfy.",
            },
            {
              title: "One scheduling call, then a full site walk.",
              text: "The contractor phones you to set the appointment, then walks the entire property rather than just the stretch you named. He checks frontage, rear lot lines, gate openings, service drives, slopes, and the condition of whatever fence is standing now.",
            },
            {
              title: "A written quote, itemized for approval.",
              text: "The quote arrives broken into clear lines you can forward to a partner or ownership group as is: fence runs, gates, enclosures, and old fence removal each on their own line. New installations carry a one year workmanship warranty in writing.",
            },
          ],
        },
      ],
    },
    {
      heading: "Fence types North Richland Hills businesses order",
      blocks: [
        {
          type: 'p',
          text: "Chain link remains the default answer for the back of a commercial property. It closes a yard, keeps a boundary obvious, and runs a long rear line without much fuss, which is why service lots and employee parking behind Boulevard 26 storefronts so often end up in chain link with a wide gate at the drive. One local rule shapes where it can go, though. North Richland Hills does not allow chain link, or V mesh and diamond mesh, forward of the principal building or along any street frontage. The working split is chain link where customers do not look, and something with more finish where they do.",
        },
        {
          type: 'p',
          text: "Ornamental iron and steel take the front. Along the retail corridors and around the station districts, a frontage fence is part of how the property presents itself, and iron delivers a finished line that still lets drivers see into the lot.",
        },
        {
          type: 'p',
          text: "Enclosures handle the parts of a property nobody wants on display. Dumpsters, compactors, HVAC units, tanks, and stored equipment all need a screened area with a gate the service truck can actually use. The walk sizes the enclosure to the service path as well as the pad, so a hauler equipment change does not turn it into a daily fight.",
        },
        {
          type: 'p',
          text: "Screening is the fourth category, and here it is partly a code question. The screening rules reach new construction and any project replacing half or more of an existing screen, fence, or wall, so a simple swap may carry standards with it.",
        },
      ],
    },
    {
      heading: "Sand on top, clay underneath",
      blocks: [
        {
          type: 'p',
          text: "North Richland Hills sits in the East Cross Timbers, with the Woodbine formation cropping out at the surface. The topsoil reads easy: sandy ground, mostly Rader, Gasil, and Crosstell fine sandy loams that dig clean and drain quickly. Underneath sits clay subsoil with high shrink and swell in its lower horizons, and about 62 percent of the city rates high for shrink swell potential.",
        },
        {
          type: 'p',
          text: "Long lines cross more soil variation than short ones, so posts set to one uniform habit can behave differently along the same fence. The sandy top gives a post less grip than it appears to promise, while the clay below swells when wet and shrinks back when dry, working on the footing season after season. Gates feel it first: a post that leans a fraction takes the latch out of alignment.",
        },
        {
          type: 'p',
          text: "Bring ground questions to the site walk. How deep do line posts go here, and how much deeper do corner and gate posts go? What does the footing look like in the sandy layer? A contractor who works Tarrant County clay country will answer in terms of your lot.",
        },
        {
          type: 'cta',
          label: "Start with a free site walk",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Permits and the local fence code",
      blocks: [
        {
          type: 'p',
          text: "A building permit is required to install a fence in North Richland Hills, and applications go through the city's online portal. The rule worth knowing early is that the city holds the owner responsible for making sure the contractor obtains that permit, so confirm at the quote stage that it is part of the job.",
        },
        {
          type: 'p',
          text: "Height runs to a citywide maximum of 8 ft. Masonry columns may rise up to 8 inches past that limit, and where a fence crosses a slope of 10 percent grade or more, the line may step in 8 ft horizontal sections rather than slant with the ground. Some materials are simply off the list: sheet and corrugated metal, plywood, and CMU block not designed for fence construction are all prohibited.",
        },
        {
          type: 'p',
          text: "Placement details matter on busier streets. A wood fence next to a collector or arterial street has to show its finished, smooth side to the street, with posts facing into the lot. Corner lots carry visibility sight triangles that must stay clear, which can trim where a fence may sit. Pools carry their own rule: a 6 ft fence with a self closing, self latching gate.",
        },
        {
          type: 'p',
          text: "The last rule is ongoing. Owners must keep fences in good repair, and a dilapidated fence has to be repaired or replaced.",
        },
        {
          type: 'pull',
          text: "In North Richland Hills the permit duty sits with the owner on paper, so the sensible move is confirming your contractor has the permit in hand before the first post hole gets dug.",
        },
      ],
    },
    {
      heading: "Gates and access for trucks, crews, and customers",
      blocks: [
        {
          type: 'p',
          text: "A commercial fence succeeds or fails at its openings. Deliveries back in, haulers need room to work the enclosure, and customers should never have to guess which entrance is theirs.",
        },
        {
          type: 'p',
          text: "Swing gates fit openings where the ground is level and the swing arc can stay empty, and they keep hardware simple for entries that open a handful of times a day. Slide gates earn their place at wide truck entries and tight yards, because the leaf travels along the fence line instead of eating turning or parking space, and they avoid the clearance problems a swinging leaf runs into on sloped entries.",
        },
        {
          type: 'p',
          text: "Operators layer on top of that choice. A yard that opens in the morning and locks at night may need nothing more than a stout manual gate. A site with deliveries arriving across the day, or several tenants sharing one entry, usually wants an operator with keypad, remote, or phone based entry, each priced as its own line so pieces can be kept or cut freely.",
        },
      ],
    },
    {
      heading: "Any size job, handled the same way",
      blocks: [
        {
          type: 'p',
          text: "There is no minimum job in North Richland Hills, and there is no top end either. A single dumpster enclosure behind a Boulevard 26 restaurant, a replacement side line for a small office on Rufe Snow, or a gate that finally latches are all legitimate reasons to send the form. At the other end, a full facility perimeter, a long rear run behind a retail center, or a multi gate property near Loop 820 goes through the exact same path: one description, one scheduling call, one walk, one written quote.",
        },
        {
          type: 'p',
          text: "Treating small work seriously is deliberate. Established properties get their fence needs one problem at a time: a storm damaged section, a new enclosure ahead of an inspection, screening added when a neighboring use changes.",
        },
        {
          type: 'cta',
          label: "Quote a job of any size",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Questions from North Richland Hills commercial buyers",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Who is responsible for the fence permit, me or the contractor?",
              a: "Both, in different ways. The contractor obtains the permit through the city's online portal as part of the job, but the city holds the owner responsible for making sure that happens.",
            },
            {
              q: "Can we put chain link across the front of our property?",
              a: "No. City rules do not permit chain link, or V mesh and diamond mesh, forward of the principal building or along any street frontage. Chain link stays available for rear lines and back lot perimeters, while the street side calls for ornamental iron, steel, or wood.",
            },
            {
              q: "We are replacing an old fence. Does anything change at the halfway point?",
              a: "Yes. The screening and fencing standards apply to all new construction, and to any job where 50 percent or more of an existing screen, fence, or wall is being replaced. Cross that line and the replacement must meet current screening rules.",
            },
            {
              q: "Can the work be phased so our business stays open?",
              a: "In most cases, yes. Jobs are routinely sequenced around operating hours: gates and entries stay usable, work areas close in stages, and the quote covers which openings must remain live each day.",
            },
            {
              q: "What warranty comes with a new commercial installation?",
              a: "New installations come with a one year workmanship warranty in writing. Material and operator warranties come from their manufacturers and are separate.",
            },
            {
              q: "How small is too small, and how large is too large?",
              a: "Neither end is a problem. A single enclosure, one failing gate, or a short replacement section can be quoted on its own, and a complete facility perimeter is equally welcome.",
            },
          ],
        },
      ],
    },
    {
      heading: "Get a written price for your property",
      blocks: [
        {
          type: 'p',
          text: "Tell us about the site once, walk it with the contractor, and make the decision from an itemized number on paper instead of a guess over the phone.",
        },
        {
          type: 'cta',
          label: "Request my free quote",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "what drives the price of fixing a section, a leaning post, or a damaged gate.",
            },
            {
              label: "North Richland Hills fencing overview",
              href: "/north-richland-hills",
              text: "the main city page for fence work here.",
            },
            {
              label: "Residential fencing in North Richland Hills",
              href: "/north-richland-hills/residential-fencing",
              text: "fence options and rules for homes in the city.",
            },
            {
              label: "Fence permits in North Richland Hills",
              href: "/north-richland-hills/fence-permits",
              text: "how the permit process and local fence code work here.",
            },
            {
              label: "Commercial fencing hub",
              href: "/commercial-fencing",
              text: "commercial fence types, gates, and enclosures across the service area.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "how to compare local fence companies before hiring.",
            },
          ],
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Commercial fencing around North Richland Hills",
    groups: [
      {
        label: "Neighboring cities served by the same local contractors",
        links: [
          { label: "Hurst", href: "/hurst" },
          { label: "Keller", href: "/keller" },
          { label: "Colleyville", href: "/colleyville" },
          { label: "Watauga", href: "/watauga" },
          { label: "Haltom City", href: "/haltom-city" },
          { label: "Bedford", href: "/bedford" },
          { label: "Euless", href: "/euless" },
          { label: "Richland Hills", href: "/richland-hills" },
        ],
      },
    ],
  },
};

export const saginawRepair: SeoPage = {
  slug: "saginaw/fence-repair",
  breadcrumbLabel: "Fence Repair in Saginaw",
  metaTitle: "Fence Repair in Saginaw, TX | Fences Texas",
  metaDescription: "Fence repair in Saginaw, TX for leaning runs, soft posts, worn boards and tired gates, plus the over 6 foot permit trigger and the key lot rule explained plainly.",
  businessDescription: "Fences Texas matches Saginaw homeowners with a local fence contractor. You describe the job once, he measures and quotes it in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Saginaw",
    description: "Fence repair in Saginaw, Texas: posts, pickets, rails, and gates, diagnosed at the fence line. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Saginaw",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Saginaw, Texas",
      blocks: [
        {
          type: 'p',
          text: "Saginaw is a small, largely built out city of about 7.5 square miles, surrounded by Fort Worth. It counted 23,890 people in the 2020 Census, an estimated 26,706 by July 2025, and roughly 89 percent of its parcels are single family homes. Much of that housing dates from the 1980s through the early 2000s, so much of its fencing is now at the age where posts loosen.",
        },
        {
          type: 'p',
          text: "Knowles holds 1980s and 1990s stock under mature trees. Newer subdivisions run along Bailey Boswell Road north and Blue Mound Road, FM 156, east, from the 1990s through today, including Willow Creek Estates, the Commons at Willow Creek, the Courts of Willow Creek, Creekwood, Rancho North, and Highland Station. Old Town Saginaw follows the rail corridor.",
        },
        {
          type: 'p',
          text: "This page stays local: why Saginaw fences give out, what a crew does about each failure, and which permit details can complicate a small job. Two companion guides take up the broader questions, one on what drives fence repair cost, the other on weighing a fix against starting over. Saginaw Boulevard, US 287, is the spine, with Old Decatur Road west. Eagle Mountain Saginaw ISD is the largest employer in a city that calls itself Train and Grain, with Union Pacific and BNSF lines through town.",
        },
        {
          type: 'cta',
          label: "Get my free repair quote",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "How fences wear out in Saginaw",
      blocks: [
        {
          type: 'p',
          text: "Start underground. Saginaw sits in northwest Tarrant County on expansive clay, part of the Houston Black clay family, the regional Vertisol. It swells when wet, then shrinks as it dries, and a post lives inside that cycle for decades.",
        },
        {
          type: 'p',
          text: "The whole line tipping. One section starts, then its neighbor follows, until a full side sits at an angle visible from the street. Wet clay heaves at the footing, dry clay opens a gap around it, and each cycle leaves the post less upright. The pickets may still be sound.",
        },
        {
          type: 'p',
          text: "A post gone punky at the base. Test a post low, where wood meets soil. If it gives under your thumb or sheds pieces, rot is working at the point that carries the load. Clay holds moisture against that spot, which speeds it along. Once the base is soft, the post is finished.",
        },
        {
          type: 'p',
          text: "Pickets giving out. Boards crack along the fastener line, cup and twist through hot summers, or break when a limb drops from a mature Knowles tree. This is surface wear, and the simplest layer to fix, though it can hide the real question: what the posts behind them are doing.",
        },
        {
          type: 'p',
          text: "A gate that will not catch. A gate must land in the same place thousands of times, so it reports trouble early. The latch misses by a fraction, then an inch, until you lift the gate every time. Sometimes the hardware is worn. More often the gate post shifted in the clay, or the frame racked out of square.",
        },
        {
          type: 'p',
          text: "When weather takes a section. A solid privacy fence presents a flat face to the wind, and a run with loosened posts has little left to resist with. After a storm, the pattern is familiar: one or two sections down or badly racked, the rest standing. Contained damage is what repair handles best.",
        },
      ],
    },
    {
      heading: "What each fix involves",
      blocks: [
        {
          type: 'p',
          text: "On a leaning run, the crew starts at ground level, because the base of each post decides what happens next. Where a post still feels solid down low, the crew digs around it, walks it back to upright, and sets it again the right way. Where rot has done its work, the sequence runs longer: sections on either side come down first, the old post and its footing come out, a hole gets dug to full depth, and a fresh post goes in, packed solid in concrete, before those sections go back up.",
        },
        {
          type: 'p',
          text: "Pickets and rails are the straightforward layer. Cracked boards get pulled, replacements get cut to match and fastened in place, and a rail that has split or begun to sag gets changed out before it can pull a section out of line. Fresh lumber stands out bright against grayed wood at first, then blends in.",
        },
        {
          type: 'p',
          text: "With a gate, everything hinges on what moved. When its post has not budged and still tests firm, the work stays at the surface: hinges replaced, the frame brought back to square, the latch lined up with its catch again. When that post has gone punky or wandered, hardware alone buys only a short reprieve, so the crew puts in a fresh post, anchored firmly, and hangs the gate from it again.",
        },
      ],
    },
    {
      heading: "Saginaw permit rules that touch a repair",
      blocks: [
        {
          type: 'p',
          text: "Most like for like repairs stay simple, but Saginaw has triggers worth knowing first. The city fence and retaining wall permit application lists permit types as fences over 6 feet, key lot fences, decorative fences, and retaining walls, and requires a site plan with measurements. The master fee schedule, Ordinance 2026-25, carries separate categories for fences over 6 feet and key lot fences. So height over 6 feet and key lot status are the triggers. This page states no general maximum height for rear and side yards, because that figure could not be verified.",
        },
        {
          type: 'p',
          text: "The key lot is the rule that surprises people. A key lot backs or sides onto another lot front yard, so the fence along the side of one house can face the street frontage of the house behind it. Saginaw gives that fence its own permit category, so two identical fences a short walk apart can be treated differently purely because of lot layout.",
        },
        {
          type: 'pull',
          text: "On a key lot in Saginaw, the fence beside your house may answer to a different permit category than the same fence one street over, because your side yard faces a neighbor front yard.",
        },
        {
          type: 'p',
          text: "Front fences carry specific limits. A decorative front fence is capped at 3 feet maximum, with pickets separated by six inches or more, an openness rule on the permit form itself. Plan any front rebuild around both numbers.",
        },
        {
          type: 'p',
          text: "The contractor side is not yours to carry. All contractors must be registered with the city and hold general liability insurance with the city as certificate holder before a permit is released, so that side is handled by a registered contractor. Footing depth also gets scrutiny on masonry fences in this clay. Newer subdivisions along Bailey Boswell and Blue Mound are HOA communities, while older Knowles era stock mostly predates heavy HOA coverage, so check your HOA documents if you have them. For pools, this page states no Saginaw pool height, as none was verified. Before any pool fence work gets quoted, have the contractor check which height requirement currently applies to your property.",
        },
      ],
    },
    {
      heading: "Repair or replace, the short version",
      blocks: [
        {
          type: 'p',
          text: "Stand at the fence line and ask two questions. First: is the trouble in one spot, or is it everywhere I look? A single storm flattened run with straight fencing around it, or one rotted gate post on a line that otherwise has good years in it, points toward repair, and a focused fix protects whatever life the fence has left.",
        },
        {
          type: 'p',
          text: "Second: what does new cost, set beside the cost of fixing? Put your footage into the calculator on this site, get one price for a brand new fence on this yard, and place the repair quote next to that figure. The two guides linked above walk through that comparison in full. The pattern arguing for starting over looks like this: post after post testing soft down the whole line, a lean that keeps coming back a season after each reset, rails failing at one joint and then another. Then the fence is aging out as a whole, and each fix returns less service than the one before it. Should the numbers point to replacement, that is where the warranty sits: one year on workmanship, in writing, covering new installations only. Repair work does not carry that warranty as new work would.",
        },
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "what drives repair pricing.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "the fuller comparison.",
            },
            {
              label: "Saginaw city page",
              href: "/saginaw",
              text: "fencing in Saginaw at a glance.",
            },
            {
              label: "Saginaw residential fencing",
              href: "/saginaw/residential-fencing",
              text: "new fence options for homes.",
            },
            {
              label: "Saginaw fence permits",
              href: "/saginaw/fence-permits",
              text: "the local permit picture.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "the hub for local fence help.",
            },
          ],
        },
      ],
    },
    {
      heading: "What a repair quote here is made of",
      blocks: [
        {
          type: 'p',
          text: "A quote starts with a walk of the fence. Each post gets pushed and felt at the soil line, because post condition decides more of the job than anything above ground. Boards and rails that must come off around post work get counted, and the gate is assessed separately.",
        },
        {
          type: 'p',
          text: "Expect the result written and itemized: post work, board and rail work, gate work, hardware, crew time, and debris removal on separate lines, not one lump figure. Any permit trigger, such as a section over 6 feet or a key lot fence, belongs in that conversation too, along with the site plan the application requires.",
        },
      ],
    },
    {
      heading: "Fix it yourself or hire it out",
      blocks: [
        {
          type: 'p',
          text: "Some Saginaw work is doable on a Saturday: a single cracked picket, a worn latch, fresh hinges on a gate hanging from a solid post. That same small work is also a normal job to send through the form on this page.",
        },
        {
          type: 'p',
          text: "Post work is the hire out line. Pulling a concrete set post out of expansive clay, setting the new one deep and plumb, and rebuilding both adjoining sections so the line runs true is heavy and exact work.",
        },
      ],
    },
    {
      heading: "How getting a repair priced works",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Describe the damage.",
              text: "Which run tips, which post rocks, the gate you lift to latch, the stretch a storm flattened.",
            },
            {
              title: "Take the call and book the visit.",
              text: "Your contractor will call within one business day to schedule your free measurement, when post condition and any permit trigger get checked.",
            },
            {
              title: "Decide from written numbers.",
              text: "The quote is free and itemized, so you can approve the repair, stage it, or weigh replacement.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Saginaw homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Do I need a permit to repair my fence in Saginaw?",
              a: "Most like for like repairs raise no permit question. The triggers are fences over 6 feet and key lot fences, both listed permit types on the city application, which also requires a site plan with measurements. If a rebuild crosses either line, treat it as permitted work, handled by a registered contractor.",
            },
            {
              q: "What is a key lot?",
              a: "A lot that backs or sides onto another lot front yard. Saginaw gives key lot fences their own permit category, so a side fence facing a neighbor front yard can be regulated differently from an identical fence elsewhere. It gets sorted out at the measurement.",
            },
            {
              q: "Can you fix just my gate?",
              a: "Yes. Gate only work is common. Hinges, a squared frame, and a latch that catches again fix most gates on sound posts. If the post itself has rotted or shifted, the durable route is a fresh post set firmly, with the gate hung from it again.",
            },
            {
              q: "Why does the lean return after wet weather?",
              a: "The clay moves. It swells as it takes on water and shrinks as it dries, working a post a little further from plumb each cycle, and wet weather makes the change visible at once. A post that is still solid can go back in plumb, one that has rotted at the base needs swapping out, and when every section leans the same way, the talk turns from fixing to replacing.",
            },
            {
              q: "What if I rebuild a front fence section?",
              a: "The decorative front fence rule applies: 3 feet maximum height, with pickets separated by six inches or more, so the fence stays open rather than solid. Decorative fences are a listed permit type too, so plan on the permit and site plan.",
            },
            {
              q: "Does a repair come with a warranty?",
              a: "No, not as new work. The one year workmanship warranty in writing applies to new fence installations only. A repair stands on its written, itemized scope.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Get my free repair quote",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Saginaw",
    groups: [
      {
        label: "Neighboring cities served by the same local contractors",
        links: [
          { label: "Fort Worth", href: "/fort-worth" },
          { label: "Haltom City", href: "/haltom-city" },
          { label: "Watauga", href: "/watauga" },
          { label: "Keller", href: "/keller" },
          { label: "North Richland Hills", href: "/north-richland-hills" },
          { label: "Blue Mound", href: "/blue-mound" },
          { label: "Haslet", href: "/haslet" },
          { label: "Lake Worth", href: "/lake-worth" },
        ],
      },
    ],
  },
};

export const sangerRepair: SeoPage = {
  slug: "sanger/fence-repair",
  breadcrumbLabel: "Fence Repair in Sanger",
  metaTitle: "Fence Repair in Sanger, TX | Fences Texas",
  metaDescription: "Fence repair in Sanger, TX: a permit rule covering fence construction of any kind, clay that moves posts in town and on acreage, and gates that stop closing. Get a free itemized repair quote.",
  businessDescription: "Fences Texas matches Sanger homeowners with a local fence contractor. You describe the job once, he measures and quotes it in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Sanger",
    description: "Fence repair in Sanger, Texas: posts, pickets, rails, and gates, diagnosed at the fence line. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Sanger",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Sanger, Texas",
      blocks: [
        {
          type: 'p',
          text: "Sanger holds three kinds of fences side by side. In town, Quail Run and Willowood have older lines worn by many wet and dry cycles. Toward Lake Ray Roberts, acreage fences run long and take weather head on. In Sanger Circle, Lane Ranch, and Sable Creek, the fences are new, but the ground testing them is not.",
        },
        {
          type: 'p',
          text: "That ground is the common thread. Sanger sits in northern Denton County on Blackland Prairie soil, Houston Black clay with a strong shrink and swell habit. It loosens posts, tips runs, and works gates out of square.",
        },
        {
          type: 'p',
          text: "This page covers what goes wrong here, what each fix involves, and the city rules that shape a repair. The wider repair cost guide and repair or replace guide are linked below. Sanger ISD reports more than 12,500 future lots planned across the district, so many more fences are coming.",
        },
        {
          type: 'cta',
          label: "Get my free repair quote",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "How fences give out in Sanger",
      blocks: [
        {
          type: 'p',
          text: "Most calls trace back to a short list of problems, in town, on acreage off FM 455, or near Sanger Crossing at FM 455 and I-35.",
        },
        {
          type: 'p',
          text: "The whole run tipping. A full stretch leans as a unit, or develops a slow wave down the line. Wet soil pushes posts out, dry soil pulls back and opens gaps, and each post shifts differently. The boards may still be sound while the line loses its shape.",
        },
        {
          type: 'p',
          text: "A post gone loose at the ground. Push a post low, near the dirt. If it rocks or feels soft at the base, the footing has lost its hold, because soil shrank away, water sat there, or the original set was never solid enough.",
        },
        {
          type: 'p',
          text: "Boards splitting, cupping, and pulling loose. Pickets crack near fasteners, bow in the sun, or come away from a softened rail. One bad board is one thing. Boards failing in several places usually mean weather is working on the whole section.",
        },
        {
          type: 'p',
          text: "When the gate stops closing. The gate drags at the bottom corner, the latch starts missing, or you lift the handle side to shut it. Sometimes the frame has racked. Often its post has shifted and taken the opening with it.",
        },
        {
          type: 'p',
          text: "Wind damage across open ground. Much of the land along I-35, which runs through Sanger, is still open, and wind off the Lake Ray Roberts side leaves exposed lots with little shelter. A storm can flatten a loose section, tear boards off a weak rail, or leave an acreage run sagging at a brace.",
        },
      ],
    },
    {
      heading: "What the fixes involve",
      blocks: [
        {
          type: 'p',
          text: "A post that tipped but stayed solid can often be reset: dug around, brought back to plumb, and set again in a footing built for this clay. A rotted or cracked post gets replaced, and its section is hung again true.",
        },
        {
          type: 'p',
          text: "Board and rail work is carpentry. Split pickets come off, new ones go on, and softened rails get swapped so boards have something firm to hold. Fresh wood looks brighter than its neighbors at first, then tones down in the sun.",
        },
        {
          type: 'p',
          text: "Gate work splits two ways. If the gate post is firm, hinges, a squared frame, and a reset latch usually do it. If that post moved, hardware alone will not hold. The lasting fix is a new gate post, with the gate rehung square on it.",
        },
        {
          type: 'p',
          text: "Acreage work belongs here too. Long runs, pipe and wire fencing on the rural edge get repaired as well, from a sagging stretch to a damaged brace. Big or small, in town or out on land, every fence job is welcome.",
        },
      ],
    },
    {
      heading: "Sanger rules that shape a repair",
      blocks: [
        {
          type: 'p',
          text: "Sanger states its permit rule plainly. Article 3.2000 makes it unlawful to construct a fence of any kind on any lot without first obtaining a building permit from City Hall. The text carries no small repair carve out, stricter on paper than most Denton County neighbors.",
        },
        {
          type: 'p',
          text: "The ordinance speaks to constructing a fence, so expect the permit question in any real repair conversation. Do not assume a written exemption covers your job. Your contractor confirms and handles what the city requires for your scope. Secondary summaries also describe a completion inspection in the Sanger fence process.",
        },
        {
          type: 'pull',
          text: "In Sanger, Article 3.2000 makes it unlawful to construct a fence of any kind on any lot without first obtaining a building permit from City Hall, so the permit question belongs in every repair plan from the start.",
        },
        {
          type: 'p',
          text: "Height and materials come from the same article. No fence may exceed eight feet. Fences must be built of wood, masonry, wrought iron, chain link, vinyl, or another material approved by the building official, and posts must be wood or metal.",
        },
        {
          type: 'p',
          text: "The easement line matters during a repair. No part of a fence, including guy wires and braces, may be built on or protrude over a city easement or public property. When a tipping fence is rebuilt on its old line, check that line first.",
        },
        {
          type: 'p',
          text: "In parts of Sanger, planned development standards can require wood fences to be stained, with metal posts anchored in concrete. A repair in a newer development may need to match that standard.",
        },
        {
          type: 'p',
          text: "Association rules can sit on top of city rules. Sanger Circle has an HOA, and Lane Ranch, Sable Creek, and other new subdivisions can set standards for color, stain, and style. Sable Creek has no MUD or PID, but that says nothing about association rules, so check yours first.",
        },
        {
          type: 'p',
          text: "No Sanger pool barrier height has been verified, so none is stated here. If a repair touches a pool fence or gate, your contractor confirms the current rule for your address. Treat a pool gate that will not latch on its own as the first fix.",
        },
      ],
    },
    {
      heading: "Repair it or replace it, the short version",
      blocks: [
        {
          type: 'p',
          text: "Start with spread. One tipped post, a few split boards, or a gate needing a new post are contained problems, and contained problems usually earn a repair. Trouble in run after run says the fence as a system is wearing out.",
        },
        {
          type: 'p',
          text: "Use this site calculator as a yardstick. Price a new fence for the same yard and set that figure beside your repair quote. The guides below work through the comparison in depth.",
        },
        {
          type: 'p',
          text: "Coverage has one clear boundary. The one year workmanship warranty, given in writing, applies to new installations only. A repair does not pick it up, and repaired work is not warrantied as new work.",
        },
        {
          type: 'links',
          items: [
            {
              label: "Repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "what drives the price of common repairs, part by part.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "telling a fence worth fixing from one worth starting over.",
            },
            {
              label: "Sanger city page",
              href: "/sanger",
              text: "fencing in Sanger overall, from new installs to local rules.",
            },
            {
              label: "Sanger residential fencing",
              href: "/sanger/residential-fencing",
              text: "options for homes, acreage, and new subdivision lots.",
            },
            {
              label: "Sanger fence permits",
              href: "/sanger/fence-permits",
              text: "a closer look at permits under Article 3.2000.",
            },
            {
              label: "Near me hub",
              href: "/fence-companies-near-me",
              text: "comparing fence companies serving this part of Denton County.",
            },
          ],
        },
      ],
    },
    {
      heading: "What a repair quote here is made of",
      blocks: [
        {
          type: 'p',
          text: "Walk your line and you can rough out most of a quote. Count posts first: which rock, tip, or feel soft at the base, since post work is usually the biggest piece. Then count boards and rails to replace, including sections opened to reach a post.",
        },
        {
          type: 'p',
          text: "Price the gate separately. Hardware and squaring cost one thing when its post is solid; a new post and rehang cost another. Around those counts sit the extras: access, lot exposure, hauling old material away, and any permit handling the city requires.",
        },
        {
          type: 'p',
          text: "The written quote should arrive itemized, with parts, crew time, and disposal on their own lines, not folded into one lump number.",
        },
      ],
    },
    {
      heading: "Fix it yourself or hire it out",
      blocks: [
        {
          type: 'p',
          text: "Some Sanger repairs fit a weekend: swapping one broken picket, tightening a hinge, or adjusting a latch on a gate whose post has not moved. Those same small jobs are also normal work to send through the form.",
        },
        {
          type: 'p',
          text: "Post work is the usual hire it out line. Digging out a failed footing in Houston Black clay, setting a post to stay plumb through the next wet and dry cycle, and rehanging a gate true is heavy, exact work. Done wrong, it usually gets done twice.",
        },
        {
          type: 'p',
          text: "The permit rule is another reason the contractor route stays simple. A larger repair can carry a city step a contractor already knows how to confirm and handle.",
        },
      ],
    },
    {
      heading: "How a Sanger repair quote comes together",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Describe the damage.",
              text: "A run tipping toward a neighbor, a post loose in your hand, boards down after a storm, or a gate you lift to close.",
            },
            {
              title: "Get the call and book the measurement.",
              text: "Your contractor will call within one business day to schedule your free measurement, walk the line, and confirm what the city requires.",
            },
            {
              title: "Read the written, itemized quote.",
              text: "Parts and labor are broken out, with any permit handled inside the job, so you can approve the repair or compare it against replacement.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Get my free repair quote",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Common questions about fence repair in Sanger",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does Sanger really require a permit, and how does that touch a repair?",
              a: "As written, yes for fence construction. Article 3.2000 makes it unlawful to construct a fence of any kind on any lot without first obtaining a building permit from City Hall, and the text names no small repair carve out. Let your contractor confirm and handle what the city requires for your scope.",
            },
            {
              q: "Can you fix just my gate?",
              a: "Yes, gate only work is welcome. If the gate post stands firm, hinges, a squared frame, and a reset latch usually solve it. If that post shifted in the clay, the durable fix is a new gate post with the gate rehung on it.",
            },
            {
              q: "Why does the lean come back after wet weather?",
              a: "The ground moves with the water. Houston Black clay swells when wet and shrinks as it dries, so a post gets pushed, then left loose in a wider hole. A reset without a footing suited to this soil often leans again next cycle.",
            },
            {
              q: "Can a fence be rebuilt taller while it is being repaired?",
              a: "Only up to the city limit. Sanger caps every fence at eight feet, so a rebuild can go taller only if the finished fence stays at or under that cap. Materials must come from the approved list, posts must be wood or metal, and development or association standards can set a lower limit.",
            },
            {
              q: "My rear line sits near an easement. Does that affect a rebuild on the same line?",
              a: "It can. No part of a fence, including guy wires and braces, may be built on or protrude over a city easement or public property. At the measurement, confirm where the fence can stand before a leaning rear or shared line is rebuilt in place.",
            },
            {
              q: "Does a repair come with a warranty?",
              a: "No. The one year workmanship warranty, provided in writing, is scoped to new installations only, and a repair is not covered as new work. Your protection on a repair is the itemized written scope you approved.",
            },
          ],
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Sanger",
    groups: [
      {
        label: "Neighboring cities served by the same local contractors",
        links: [
          { label: "Denton", href: "/denton" },
          { label: "Krum", href: "/krum" },
          { label: "Pilot Point", href: "/pilot-point" },
          { label: "Aubrey", href: "/aubrey" },
          { label: "Valley View", href: "/valley-view" },
          { label: "Gainesville", href: "/gainesville" },
          { label: "Justin", href: "/justin" },
          { label: "Ponder", href: "/ponder" },
        ],
      },
    ],
  },
};

export const carrolltonRepair: SeoPage = {
  slug: "carrollton/fence-repair",
  breadcrumbLabel: "Fence Repair in Carrollton",
  metaTitle: "Fence Repair in Carrollton, TX | Fences Texas",
  metaDescription: "Fence repair in Carrollton, TX: leaning runs in clay, tired posts, dragging gates, and the city rule that measures a repair in feet, not boards. Get a free itemized repair quote.",
  businessDescription: "Fences Texas matches Carrollton homeowners with a local fence contractor. You describe the job once, he measures and quotes it in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Carrollton",
    description: "Fence repair in Carrollton, Texas: posts, pickets, rails, and gates, diagnosed at the fence line. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Carrollton",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Carrollton, Texas",
      blocks: [
        {
          type: 'p',
          text: "Carrollton is a large, mostly built out city, and many of its fences went up within the same few decades. The Census counted 133,434 people here in 2020, with an estimate of about 134,562 by July 2025, and the median home dates to 1988. Owner occupied homes make up 58.5 percent of the stock, most of it built between the 1960s and the 1990s. Whole neighborhoods of same age fences are now reaching the same problems in the same years.",
        },
        {
          type: 'p',
          text: "The city also spreads across three counties, Dallas, Denton, and Collin, but one city building department permits fence work throughout Carrollton. Established neighborhoods carry the repair load: Josey Ranch, Indian Creek, Nob Hill, Rosemeade, Old Town, the Hebron corridor, and Prestonwood among them.",
        },
        {
          type: 'p',
          text: "This page covers the failures, the fixes, and the city rule that decides whether a repair needs a permit, a rule measured in feet rather than boards or height.",
        },
        {
          type: 'cta',
          label: "Get my free repair quote",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "How Carrollton fences wear out",
      blocks: [
        {
          type: 'p',
          text: "Most of the city sits on Blackland Prairie clay, mainly the Houston Black and Austin series, soils that swell when wet and pull back as they dry. The west side runs sandier, on Woodbine soils, where posts drain faster and shift for different reasons. That east to west split is a citywide pattern, not a promise about any single lot.",
        },
        {
          type: 'p',
          text: "The sideways drift. Instead of one post failing, an entire run gradually leaves vertical, each post tipped a little further than the one beside it. Wet clay heaves against the footings, dry clay shrinks away and leaves voids, and the line walks with every cycle.",
        },
        {
          type: 'p',
          text: "The post that gives at the ground line. Push a post where it enters the soil. A failing one feels loose in its hole, or the wood at the soil line has gone fibrous and soft.",
        },
        {
          type: 'p',
          text: "Boards that split, cup, and let go. Pickets crack through their fasteners, bow in the summer heat, or come down when a limb drops in a storm.",
        },
        {
          type: 'p',
          text: "The gate that has to be lifted. When a gate starts dragging or needing a hip bump to close, the cause is usually worn hardware, or a gate post that has drifted or softened and taken the opening out of square.",
        },
        {
          type: 'p',
          text: "Weather damage. Spring storms test every weak post at once. Sections with tired footings fold, sections with sound posts stand, and occasionally a run loses its boards while its posts stay upright.",
        },
      ],
    },
    {
      heading: "What each fix actually involves",
      blocks: [
        {
          type: 'p',
          text: "A post that has drifted but is still sound wood can often be reset: the footing is dug out, the post brought back to plumb, and the concrete set again. A post gone soft at the ground line comes out entirely, a new post goes in, and the sections on either side are rebuilt onto it.",
        },
        {
          type: 'p',
          text: "Board and rail work is plain carpentry by comparison. Broken pickets come off and new ones go on, split or sagging rails get swapped, and loose fasteners get renewed.",
        },
        {
          type: 'p',
          text: "Gate work divides by cause. If the gate post stands firm, the fix lives in the hardware and frame: heavier hinges, a latch that meets its catch squarely, bracing tightened. If the post itself has moved or rotted, hardware alone will not hold, and the durable repair is a new gate post set solid, with the gate rehung on it.",
        },
      ],
    },
    {
      heading: "Carrollton's rules for fence repair, in plain language",
      blocks: [
        {
          type: 'p',
          text: "Carrollton measures repair work in feet of length. A fence permit is required for any new fence longer than 20 ft, and the same line applies to existing fences: relocating a fence, or repairing more than 20 ft of one, requires a permit. Replacing boards and posts up to 20 ft does not require a permit, so a couple of failed posts and their boards are usually a straightforward repair.",
        },
        {
          type: 'p',
          text: "When a permit is required, the application goes through the CityServe Portal with a site plan showing where the fence sits on the lot, and an inspection is required on completion. The contractor also has to hold a current Carrollton contractor registration, renewed annually.",
        },
        {
          type: 'p',
          text: "Not needing a permit is not permission to block anything. No fence belongs in a drainage easement, or in a visibility, access, or maintenance easement, unless the City Manager or a designee authorizes it, and the city does not authorize encroachments into utility easements.",
        },
        {
          type: 'p',
          text: "Where a fence meets a screening wall and stands taller, it steps down to the wall height over at least 20 ft of run. A fence on or through a retaining wall, when the work needs a permit, requires a Professional Engineer's approval. Along arterial streets, the finished side faces outward, with posts and rails turned into the lot.",
        },
        {
          type: 'p',
          text: "Rear and side yard fences may go up to 8 ft. Front yards are far more restricted: 36 inches at most, and no more than 50 percent opaque, so no solid privacy fence across the front of a lot. Decorative embellishments may add up to 2 ft above the fence itself.",
        },
        {
          type: 'pull',
          text: "In Carrollton, measure the repair in feet before anything else. Past 20 ft of repair work, the job needs a permit, and that kind of job deserves a written, itemized quote before the first post hole opens.",
        },
      ],
    },
    {
      heading: "Repair or replace: the short version",
      blocks: [
        {
          type: 'p',
          text: "Repair is the right call when the damage stays local: a storm folded one run while the rest of the line stands straight, one gate post softened on a fence with years left in it, a stretch of boards failed while every post behind them still pushes back hard.",
        },
        {
          type: 'p',
          text: "Replacement becomes the honest answer when the failure runs the full length: posts soft one after another, a drift that returns after every reset, rails splitting at joint after joint.",
        },
        {
          type: 'p',
          text: "Use the calculator on this site as the yardstick: run your yard's footage through it for one price for a new fence, then hold the repair quote against that price. If the numbers land on replacement, the warranty line belongs to that side of the decision: new installations carry a one year workmanship warranty in writing. Repairs are not warrantied as new work.",
        },
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "what drives the price of a repair, line by line.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "the full fix versus rebuild decision framework.",
            },
            {
              label: "Carrollton city page",
              href: "/carrollton",
              text: "fencing in Carrollton as a whole, materials, styles, and neighborhoods.",
            },
            {
              label: "Carrollton residential fencing",
              href: "/carrollton/residential-fencing",
              text: "what a new residential fence here involves when replacement is the answer.",
            },
            {
              label: "Carrollton fence permits",
              href: "/carrollton/fence-permits",
              text: "the permit rules in full, length trigger, site plan, and inspection.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "how the matching works and what to expect from a contractor visit.",
            },
          ],
        },
      ],
    },
    {
      heading: "What a repair quote here is made of",
      blocks: [
        {
          type: 'p',
          text: "A Carrollton repair quote starts with a walk of the line. Each post gets a push and a check at the soil line, because post condition decides more of the final number than board count does. The damaged footage gets measured in feet, which also answers the permit question, since 20 ft is the line the city draws. Board, rail, gate, and haul off work each belong on the quote as their own lines.",
        },
        {
          type: 'p',
          text: "The city code writes the post specification down, a concrete question to ask any bidder. For wood fences over 4 ft, the spec calls for galvanized steel posts at least 2 3/8 inches in diameter and 15 gauge, or cedar posts at least 4x4, in concrete footings at least 8 inches in diameter. Spacing and depth step with height: fences under 7 ft get posts no more than 8 ft apart with footings at least 24 inches deep, while fences 7 ft or taller get posts no more than 6 ft apart with footings at least 36 inches deep. Ask which post, footing diameter, and depth a quote assumes.",
        },
      ],
    },
    {
      heading: "Fix it yourself, or hire it out?",
      blocks: [
        {
          type: 'p',
          text: "Plenty of Carrollton fence work is genuinely within a homeowner's Saturday. Swapping a few broken pickets, fitting a new latch, or hanging fresh hinges on a gate whose post stands solid are all manageable with basic tools. That same small work is also a normal job to send through the form on this page.",
        },
        {
          type: 'p',
          text: "Post work is where the line sits. Pulling a concrete set post out of expansive clay and setting its replacement at the depth and spacing the code describes is heavy, exact work. Keep the permit rule in view: board and post work up to 20 ft sits under the line, and anything past it is permitted work.",
        },
      ],
    },
    {
      heading: "How getting a repair priced works",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Describe the damage.",
              text: "Say which run has drifted, which post rocks when you push it, and roughly how many feet of fence are involved.",
            },
            {
              title: "Take the call and book the measurement.",
              text: "Your contractor will call within one business day to schedule your free measurement. At the fence, posts get checked by hand, the footage gets measured, and any permit question gets flagged.",
            },
            {
              title: "Work from the written quote.",
              text: "The quote comes itemized in writing, with any permit the footage triggers handled inside the job.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Get my free repair quote",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Questions Carrollton homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Do I need a permit to repair my fence in Carrollton?",
              a: "The trigger is length: repairing or relocating more than 20 ft of an existing fence requires a permit, while replacing boards and posts up to 20 ft does not. Permitted work goes through the CityServe Portal with a site plan, with an inspection on completion, handled by the contractor as part of the job.",
            },
            {
              q: "Can you repair just a gate?",
              a: "Yes. Worn hinges, a latch that no longer meets, a frame pulled out of square, or a gate post replaced with the gate rehung on it covers most gate complaints.",
            },
            {
              q: "Why does the lean come back after wet weather?",
              a: "Because of the ground the posts stand in. Most of Carrollton sits on Blackland Prairie clay that swells as it takes on water and shrinks as it dries, and that cycle works every footing a little further out of line each year.",
            },
            {
              q: "What should I ask a bidder about posts?",
              a: "Ask which post and footing specification the quote is built on, because Carrollton's code states one: for wood fences over 4 ft, galvanized steel posts at least 2 3/8 inches in diameter and 15 gauge, or cedar posts at least 4x4, in concrete footings at least 8 inches across.",
            },
            {
              q: "My pool gate no longer latches. What does Carrollton require there?",
              a: "Pool, spa, and hot tub enclosures here must stand at least 4 ft high on the exterior side, with the barrier safety features set out in the city's published fence material, and a separate fence permit is required for the enclosure unless the fence runs under 20 ft.",
            },
            {
              q: "Does a repair come with a warranty?",
              a: "Not as new work. The one year workmanship warranty in writing applies to new fence installations, and a repair stands on its written, itemized scope instead. If your project turns into a replacement, the new installation carries the warranty.",
            },
          ],
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Carrollton",
    groups: [
      {
        label: "Neighboring cities served by the same local contractors",
        links: [
          { label: "Farmers Branch", href: "/farmers-branch" },
          { label: "Addison", href: "/addison" },
          { label: "Coppell", href: "/coppell" },
          { label: "Lewisville", href: "/lewisville" },
          { label: "The Colony", href: "/the-colony" },
          { label: "Plano", href: "/plano" },
          { label: "Richardson", href: "/richardson" },
          { label: "Irving", href: "/irving" },
        ],
      },
    ],
  },
};
