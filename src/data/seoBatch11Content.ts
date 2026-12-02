// SEO queue batch 11 (Dec 2, 2026): the next demand-ordered pages from the
// keyword map reservoir (keyword-universe.csv), after batch 10. One rebuild
// of interim copy (Southlake commercial fencing) and two new city repair
// pages (Roanoke, Mesquite), ranked by the queue scoring method: proven
// GSC impressions x striking distance factor x page gap factor (Southlake
// commercial 91, Roanoke repair 70, Mesquite repair 70).
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// then given dedicated uniqueness rewrite passes (8-word shingle overlap
// vs the batches 1 to 10 corpus and within the batch: all pairs under 5
// percent; worst pair Southlake commercial vs Frisco commercial at 1.96
// percent). Drafts and pass record:
// ~/workspace/fence-rebuild/seo-batch-11-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const southlakeCommercial: SeoPage = {
  slug: "southlake/commercial-fencing",
  breadcrumbLabel: "Commercial Fencing in Southlake",
  metaTitle: "Commercial Fencing in Southlake, TX | Fences Texas",
  metaDescription: "Commercial fencing in Southlake, TX: corridor frontage, service yard perimeters, and enclosures along SH 114 and Southlake Boulevard, with the city's commercial permit rule, height and variance limits, and tree staging worked in from the start.",
  businessDescription: "Fences Texas connects Southlake property owners and managers with a local fence contractor. You describe the property once, he walks the site and quotes it in writing, and you decide.",
  schemaService: {
    name: "Commercial Fencing in Southlake",
    description: "Commercial fencing in Southlake, Texas: SH 114 and Southlake Boulevard frontage, service yard perimeters, screening enclosures, gates, and repairs, planned around the city rule that all commercial fencing is permitted work. Describe the property once and your contractor will call within one business day to schedule your free site walk. After he walks the site, you get a written, itemized quote and you decide.",
  },
  leadCity: "Southlake",
  serviceType: ServiceType.CommercialFencing,
  showPartnerProof: false,
  sections: [
    {
      heading: "Commercial fencing in Southlake, Texas",
      blocks: [
        {
          type: 'p',
          text: "Southlake is a small city with its commerce gathered onto a few corridors. The Census counted 31,265 residents in 2020 and estimates 31,175 for 2025, and most of the commercial ground sits where the highways put it. SH 114 runs across the city, and Southlake Town Square, on SH 114, is the civic and retail center. FM 1709, signed as Southlake Boulevard, runs east to west through the middle of the city, carrying retail pads, offices, restaurants, and service businesses on both sides. Davis Boulevard, FM 1938, serves the west side. DFW International Airport sits just southeast of the city and Grapevine Lake lies to the north, so frontage on those corridors works as advertising whether an owner plans it that way or not.",
        },
        {
          type: 'p',
          text: "That concentration shapes the fencing work. A Southlake commercial fence is usually one of three jobs: a frontage fence on a corridor lot that has to present the business and satisfy the city in the same run, a working perimeter behind the building that closes service yards, parking, and delivery ground, or an enclosure that screens the parts of a property customers were never meant to see. Each one runs into the same Southlake starting point, the fact that organizes this page: in this city, all commercial fencing is permitted work.",
        },
        {
          type: 'cta',
          label: "Start my free quote",
          micro: "No cost, no obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "How a Southlake commercial quote gets built",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Begin with the lot and its corridor.",
              text: "Is this SH 114 frontage that shoppers read as they pass, back of house ground along Southlake Boulevard that trucks use daily, or a screened enclosure a landlord inspects? What the fence must accomplish, plus any lease standards and any fixed opening date, gets settled before materials enter the conversation.",
            },
            {
              title: "Then the site gets walked in person.",
              text: "Expect a call from your contractor within one business day to schedule your free measurement. On site he measures the corridor face, every drive cut, each gate opening, and the rear service ground as one connected job, because a change to any one of them moves the price of the rest.",
            },
            {
              title: "Figures arrive itemized, line by line.",
              text: "The fence run itself is priced apart from its gates. Operators, removal of an old line, and city permit costs each sit on a line of their own, so nothing hides inside one combined total. Coverage on new work: a one year workmanship warranty in writing on new installations.",
            },
          ],
        },
      ],
    },
    {
      heading: "All commercial fencing is permitted work here",
      blocks: [
        {
          type: 'p',
          text: "Southlake puts this in plain language in its fence guidelines: commercial jobs, every one of them, need a fence permit of their own, filed through the city's online portal. There is no small commercial job in this city that slips under that requirement. Permits here are not paperwork tacked on after pricing. They belong at the top of the quote, and that is where this process puts them.",
        },
        {
          type: 'p',
          text: "On top of that blanket rule sit further triggers, and a typical commercial project trips more than one of them in a single design. Masonry work pulls its own trigger once a fence or retaining wall stands 48 inches or taller, measured from the footing's base up to its cap, and masonry at that scale also needs an engineered design with a seal on it. Brick or stone columns trigger a permit by themselves. So does a barrier around a pool. So does any run planned taller than 7 feet. Picture a corridor frontage dressed with masonry columns: the approvals stack up fast, a commercial permit underneath, the column trigger above it, engineering behind the masonry work. Pricing that frontage as though it were a plain fence order leaves real parts of the job uncounted.",
        },
        {
          type: 'p',
          text: "That is why the measurement sorts the whole property against the trigger list before a single figure is written: how tall each run will stand, whether any enclosure doubles as pool protection, where masonry or columns enter the drawings, and whether that 48 inch masonry line drags engineering into the filing. The answers decide what the city receives, and they get decided up front, not in a hallway conversation with an inspector once posts are already standing.",
        },
      ],
    },
    {
      heading: "Height depends on where the fence stands",
      blocks: [
        {
          type: 'p',
          text: "Height law in Southlake holds a surprise most owners do not expect: the ceiling changes depending on where on the lot a fence sits. Build along the perimeter and pass 8 feet, and the city asks for a variance, a decision made by its Zoning Board of Adjustment. Pull that same fence into the rear yard instead, ten feet or more inside the boundary, and it may climb as high as 14 feet with no variance needed at all. Moving a line inward, by itself, raises what the city permits it to be.",
        },
        {
          type: 'p',
          text: "Test that against a working service yard. Owners often want a tall screen right on the boundary, something that hides loading bays and outdoor storage completely. At the line, that screen crosses eight feet and starts a variance case, hearings and waiting included. Shift the identical screen inward and the height becomes available outright, paid for only with the strip of yard surrendered between fence and boundary. A deep lot can spare that strip and keep its screen. A shallow one may guard every usable foot, accept the variance route, or cap the design at a height needing neither.",
        },
        {
          type: 'p',
          text: "Up front, presentation sets the height instead. Corridor faces generally stay low and open, built in iron, so shoppers can still see storefront glass and signs past them, while the tall screening belongs behind and beside the building, exactly where Southlake's placement rule leaves an owner the most headroom.",
        },
        {
          type: 'pull',
          text: "In Southlake, every commercial fence starts with a permit, and the tallest legal fence on a lot may be the one set 10 feet inside its own line.",
        },
      ],
    },
    {
      heading: "The working side: yards, enclosures, and gates",
      blocks: [
        {
          type: 'p',
          text: "Corridor faces get the attention, but they are not where most Southlake commercial footage runs. The bulk of it stands behind the buildings, in pipe and iron: yards where service crews work, lots where employees and overflow park, aprons where deliveries turn, and storage ground that must stay shut between truck visits. Deep commercial lots stretch those runs to hundreds of feet. Their gates earn their keep daily. Each one has to swing or slide clear for the vehicles assigned to it, open and close through every working day without complaint, and still travel straight years later, after the surrounding fence has settled into the ground. So width, post sizing, and how deep footings go all get chosen at the walk, matched to the traffic that yard really handles rather than to a catalog default.",
        },
        {
          type: 'p',
          text: "Enclosure work comes next in volume. Screening a dumpster pad or a bank of mechanical equipment means satisfying city permitting and whatever standards the property itself imposes, simultaneously, while doing an unglamorous job properly: keeping containers and machinery out of sight, admitting collection trucks and repair technicians without a fight, and holding a straight line season after storm season. Where a solid face is what an enclosed yard needs, cedar or pine does that work. Where sight lines must stay open, iron is the fit. Pool enclosures round out the category for hotels and apartment communities here, and they carry double permitting, once because the work is commercial, and again because pool barriers sit under their own permit requirement, with barrier rules drawn from the 2021 code for swimming pools and spas that the questions further down lay out.",
        },
        {
          type: 'p',
          text: "Repair work threads through every category above. Each failing run gets assessed and priced on what is actually wrong with it. And when a fence has reached the point where fixing it no longer makes sense, the walk says so directly, then puts a replacement figure beside the repair figure so the owner can compare the two.",
        },
      ],
    },
    {
      heading: "Ground, trees, and weather on commercial lots",
      blocks: [
        {
          type: 'p',
          text: "The city sits in the northeast corner of Tarrant County. Its ground belongs to the Eastern Cross Timbers, clay underneath with sandy loam on top, and a soil risk map of the DFW area built from federal survey data rates that ground at moderate risk, a clear step below the ground farther east, where shrinking and swelling run very high. One long commercial perimeter can cross several soil behaviors inside a single property line, so footings get sized and posts sunk for the poorest stretch that run will cross, and the walk reads a long line in segments instead of assuming uniform ground. Southlake publishes no depth rule for posts of its own, which makes setting practice a question worth putting to any contractor before signing a quote.",
        },
        {
          type: 'p',
          text: "Then there are the trees, which Southlake law treats as a construction condition in their own right. Under the city's Tree Preservation Ordinance, a protected tree gets temporary fencing placed out at its drip line, the edge of its canopy, while building work goes on nearby. Older corridor properties often carry mature canopy along their back boundaries, so that single rule decides where a crew may stack material and how carefully sections beside a protected trunk must be handled. Roots working near a fence line create a slower problem, shoving posts off plumb over time and throwing nearby gates out of square. Weather delivers the sudden version. Quarter size hail and radar indicated gusts reaching 60 miles per hour accompanied the Southlake storm that the National Weather Service office in Fort Worth warned residents about on May 22, 2024. A screen that has loosened quietly over several seasons meets a storm of that kind all at once, and what decides whether it stands is the condition of its posts, not how its face looks from the parking lot.",
        },
      ],
    },
    {
      heading: "The private layer: restrictions the city will not enforce",
      blocks: [
        {
          type: 'p',
          text: "Here is the trap in an otherwise clean Southlake approval: a project can clear the city completely and still break rules the city never mentioned. Its fence guidelines are blunt about why. Restrictions in deeds, and regulations imposed by a homeowners association, bind owners privately. The city signed none of them, holds no power to police them, and treats learning what they demand, then living up to them, as each owner's own job. Commercial lots carry equivalents of their own, restrictions recorded against the parcel itself and standards written into a lease by a landlord, and a permit review at city hall will surface none of those.",
        },
        {
          type: 'p',
          text: "So those private documents get read early, during the measurement visit, and the filing sent to the city describes a design that already complies with them. Checking at that stage costs almost nothing. Checking after the posts stand costs a great deal.",
        },
      ],
    },
    {
      heading: "One process, several tempos",
      blocks: [
        {
          type: 'p',
          text: "Commercial owners in Southlake do not all buy the same way, and the paperwork adapts to the buyer. One property manager might be assembling numbers an out of state owner, a landlord, and a corporate office each have to approve, with permit and engineering costs shown separately for every reviewer. The family run shop down Southlake Boulevard might want a single clear total and a date work can begin. Each of them receives the same itemized breakdown underneath, and jobs of every size are welcome here, whether that is one dumpster enclosure, one gate, or a complete perimeter fitted with powered entry.",
        },
      ],
    },
    {
      heading: "Where to go next on this site",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Commercial fencing in Dallas Fort Worth",
              href: "/commercial-fencing",
              text: "the metroplex wide overview, running through fence styles for business properties, how a site walk proceeds, and what a written quote ought to contain.",
            },
            {
              label: "Access control",
              href: "/access-control",
              text: "keypads, card readers, and the other entry hardware that runs the gates along a business fence line.",
            },
            {
              label: "Automatic gates",
              href: "/automatic-gates",
              text: "motor driven entries, and the operators behind them, for service yards, office sites, and apartment communities.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "begin with the city your property sits in, and the quote form sends the job to the right place.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Southlake commercial buyers ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a commercial fence in Southlake need a permit?",
              a: "Without exception, yes. City guidelines make commercial work permit work in every case, with a filing of its own sent in online. Beyond that baseline, permits also attach to masonry fences and retaining walls once they reach 48 inches measured from footing to top, to fences carrying columns of brick or stone, to barriers guarding a pool, and to anything planned over 7 feet tall. Masonry at that 48 inch scale needs engineering too, a sealed design. Your property gets checked against each of those triggers during the walk, before pricing starts.",
            },
            {
              q: "How tall can a commercial fence be in Southlake?",
              a: "Placement answers that question here. Along a property perimeter, going past 8 feet means seeking a variance, which the Zoning Board of Adjustment decides. Set a rear yard fence back inside the line by 10 feet or more, though, and the ceiling rises to 14 feet before any variance enters the picture. Separately, height past 7 feet always brings a permit with it. At the walk, your lot gets measured and the right path for a tall screen gets mapped before anything is filed.",
            },
            {
              q: "Which fence types can a Southlake business get priced?",
              a: "Start with the corridor face: iron for frontage that must stay open to shoppers. Pipe handles the hard use ground, the service yards and work areas out back. Solid screening in cedar or pine wraps dumpster pads and mechanical equipment. Around hotel and apartment pools, pool mesh and other barrier builds do the guarding. Repair work is available across every one of those categories. A gate can be priced with its fence or entirely on its own, and powered operators plus entry controls can ride along in that same quote or stand as a separate one, whatever the size of the job.",
            },
            {
              q: "Our property has protected trees along the fence line. Does that change the job?",
              a: "Staging changes, mainly. The Tree Preservation Ordinance in Southlake says protected trees stand behind temporary fencing during construction, placed out where the canopy ends. Crews plan around that from day one: material stacks go elsewhere, equipment stays clear, and post locations get chosen with trunks and roots in mind rather than discovered against them.",
            },
            {
              q: "Our fence forms part of a pool barrier. What applies?",
              a: "Expect two layers of permitting, the commercial filing itself, plus the separate permit owed by any fence doing pool barrier duty. The barrier standards come from the 2021 International Swimming Pool and Spa Code, in the form the city publishes. For mesh, the barrier must sit back from the water by 20 inches at minimum. Gates swing outward, away from the water, and carry a locking device. Openings stay small enough that a 4 inch sphere cannot get through. And the barrier's top edge must reach 48 inches or higher, measured from the ground on the face opposite the pool.",
            },
            {
              q: "What warranty comes with a new Southlake commercial installation?",
              a: "New installations carry a one year workmanship warranty in writing. In plain terms, it stands behind the workmanship itself: whether footings were set as specified, whether the line was built straight and true, whether gates were hung so they move and latch the way they should. Cover for the materials themselves, and for gate operators, comes from their own manufacturers, and your written quote identifies which cover applies to which line. Repair jobs are different by nature: each one is defined and priced by its own written scope of repair work.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Start my free quote",
          micro: "No cost, no obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Price the Southlake property",
      blocks: [
        {
          type: 'p',
          text: "Use the quote form to start. From there the sequence is simple: first someone walks the property and measures it, then the numbers come back to you in writing, organized so whoever has to approve the spend can do it without chasing down missing pieces.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Commercial fencing around Southlake",
    groups: [
      {
        label: "Neighboring cities with commercial pages",
        links: [
          { label: "Frisco", href: "/frisco/commercial-fencing" },
          { label: "Plano", href: "/plano/commercial-fencing" },
          { label: "The Colony", href: "/the-colony/commercial-fencing" },
          { label: "North Richland Hills", href: "/north-richland-hills/commercial-fencing" },
          { label: "Grapevine", href: "/grapevine/commercial-fencing" },
        ],
      },
    ],
  },
};

export const roanokeRepair: SeoPage = {
  slug: "roanoke/fence-repair",
  breadcrumbLabel: "Fence Repair in Roanoke",
  metaTitle: "Fence Repair in Roanoke, TX | Fences Texas",
  metaDescription: "Roanoke, TX fence repair for aging subdivision lines built after 2000 and patched fences in the historic core: leaning posts, tired boards, stubborn gates, and pool enclosures, plus a plain look at when this city wants a permit and when an association wants a say.",
  businessDescription: "Fences Texas matches Roanoke homeowners with a local fence contractor. You describe the job once, he measures and quotes it in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Roanoke",
    description: "Fence repair in Roanoke, Texas: posts, boards, gates, and pool barrier repairs on Houston Black clay, with the city permit triggers and subdivision review checked for your address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Roanoke",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Roanoke, Texas",
      blocks: [
        {
          type: 'p',
          text: "Roanoke repair calls tend to arrive in two very different shapes. One is the subdivision fence in Fairway Ranch, Seventeen Lakes, Briarwyck, or Highlands Glen, where the median Roanoke home dates to 2008 and the original backyard lines are now old enough to be failing in clusters rather than one board at a time. The other is the older in town line near Oak Street and Byron Nelson Boulevard, on the smaller lots of the historic core, where fences have been patched across several owners and the question is which parts are still worth patching.",
        },
        {
          type: 'p',
          text: "The town around those fences is small and specific. The 2020 Census counted 9,665 people here, with an estimate of 10,931 by July 2025, and Highways 114 and 170 and US 377 all meet inside it. Roanoke is known across the metroplex for the locally owned restaurants packed along Oak Street, a dining strip the Texas House of Representatives recognized with the Unique Dining Capital of Texas title. Houses a couple of streets off that strip sit in an older streetscape, and a fence there gets read against older homes, not against a new build standard.",
        },
        {
          type: 'p',
          text: "What follows is a Roanoke specific account of why these fences fail, what fixing each part really entails, and the paperwork that trails a local address, including a wrinkle most owners never see coming: a Roanoke mailing address does not always mean City of Roanoke rules. Money is deliberately left to two other pages on this site, a guide that unpacks repair pricing and a separate guide that weighs fixing a fence against starting over.",
        },
        {
          type: 'cta',
          label: "Price my Roanoke repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "How Roanoke fences wear out",
      blocks: [
        {
          type: 'p',
          text: "Start underground, because Roanoke sits in southern Denton County where the Blackland Prairie meets the Cross Timbers, and the Houston Black clay family that dominates the wider DFW area is a Vertisol with high shrink swell potential. Wet clay swells and pushes. Dry clay shrinks and pulls away. A fence post stands in that cycle for its whole life, and the hole around it widens a little with every pass, until a post that was set plumb starts to rock in ground that no longer grips it.",
        },
        {
          type: 'p',
          text: "Age is the second force, and in Roanoke it runs on a schedule. So much of the single family stock went up after 2000, in Seventeen Lakes from 2007 onward and across the other master planned sections, that whole streets share fences of the same vintage, built by the same crews out of the same lumber. When one rear line on the street starts leaning, the neighbors are usually a season or two behind it, because nothing about the exposure or the materials was different.",
        },
        {
          type: 'p',
          text: "Water decides which end of the line goes first. Seventeen Lakes is named for the seventeen ponds and lakes woven through it, and lots near that water hold moisture in the soil longer after rain. Fairway Ranch lots back onto fairways and green space, so rear fences there stand open to weather on the golf course side with no neighboring fence or structure breaking it. In the historic core the pattern flips: smaller lots, older shade trees, and fences that stay damp on the shaded side and rot quietly at the soil line while the street side still looks serviceable.",
        },
        {
          type: 'p',
          text: "Gates report all of it early. A gate is the only moving part of a fence, hung off one post, swung thousands of times, and the first component to announce that a post has shifted or a frame has racked. By the time a Roanoke gate needs lifting by its handle to latch, the post behind it has usually been moving for a while.",
        },
      ],
    },
    {
      heading: "The repairs themselves, one by one",
      blocks: [
        {
          type: 'p',
          text: "Post work anchors nearly every Roanoke repair. Each post gets tested at ground level and lands in one of three groups. Posts that are sound wood in a loosened hole can be dug around, brought back to plumb, and reset so the ground grips them again. Posts that have gone soft at the soil line come out completely, old footing included, and a fresh post takes their place before the adjoining sections are rebuilt against it. Posts standing where the clay has stayed wettest, near pond edges and low corners, sometimes get repositioned slightly into firmer ground, with the section rebuilt to suit.",
        },
        {
          type: 'p',
          text: "Board and rail repairs on the subdivision stock are matching work. The post 2000 communities were built with consistent profiles, and a replacement board that differs in width or finish reads as a patch from the street. New boards go in matched to the existing run in dimension, knowing fresh lumber shows lighter than weathered wood for a season before it settles in. Where boards have failed because rails behind them have softened, the rail is part of the repair, not an extra discovered later.",
        },
        {
          type: 'p',
          text: "Gate repairs divide by the post. If the hinge post tests firm, the fix is carpentry and hardware: hinges renewed, the frame squared, the latch brought back into line with its strike. If the post has wandered, the gate comes off and goes back onto a new post set deep and plumb, because adjusting hardware against a post that keeps moving is money spent on a problem that returns. Gate only repairs are ordinary work here, whether the gate is a side yard walk gate in Briarwyck or a wide entry gate on an in town lot.",
        },
        {
          type: 'p',
          text: "Pool barrier repairs carry their own rules and get planned as their own category from the start, which the permit section below covers.",
        },
      ],
    },
    {
      heading: "Roanoke's permit triggers, and the address trap",
      blocks: [
        {
          type: 'p',
          text: "The City of Roanoke building packet draws the permit lines in specific places. A separate fence permit is required for fences over 7 feet high, for swimming pool barriers, and for a masonry fence or column over 4 feet high, and that masonry work also requires engineering. Retaining walls over 4 feet require engineering as well. None of those triggers is hit by routine work on an ordinary wood fence that keeps its current height and has nothing to do with a pool.",
        },
        {
          type: 'p',
          text: "Scale can pull a repair into permit territory on its own. A fence contractor summary of Roanoke rules reports that a permit is required to build a fence or to repair 25 percent or more of the existing fence footage on a lot. That threshold matters in the subdivisions, where a failing rear line plus a side line can add up to a quarter of the total footage faster than an owner expects. Height ambition matters too: a secondary permitting guide reading the city fee schedule and zoning reports that a fence over 8 feet needs a zoning variance. This page states no single maximum residential height, because the contractor confirms the height rule for your specific address before anything is filed.",
        },
        {
          type: 'p',
          text: "Then there is the address trap. The 76262 ZIP code also covers parts of Fort Worth, Northlake, Trophy Club, and Westlake, so the city named on your mail is not proof of which rules govern your lot. A repair near the city edge can sit under a neighboring city's requirements while carrying a Roanoke address. Confirming which jurisdiction the lot actually falls in is part of the measurement, done before permit questions get answered rather than after.",
        },
        {
          type: 'p',
          text: "Pool work is permitted work, every time. The city's pool permit packet sets the barrier requirement as a fence at least four feet minimum in height, with access gates that are self closing, fitted with a self latching device, and locked when not in use. Temporary fencing during excavation must also stand at least four feet. A repair that touches any part of a pool barrier gets planned against those requirements from the first visit.",
        },
      ],
    },
    {
      heading: "The association layer in the newer subdivisions",
      blocks: [
        {
          type: 'p',
          text: "Most newer Roanoke subdivisions, including Fairway Ranch, Seventeen Lakes, Briarwyck, and Highlands Glen, are described in real estate sources as HOA communities with architectural review. That review is a private process between the owner and the association, separate from the city permit, and neither approval stands in for the other. A like for like repair that changes nothing visible may pass without a conversation. A repair that restains a run, changes a profile, or rebuilds a street facing line in a new material can need association approval even when the city asks for nothing.",
        },
        {
          type: 'p',
          text: "The older in town streets near Oak Street often carry no association at all, which makes the historic core the simpler paperwork case and the harder matching case, since the fences there answer to the look of an older streetscape rather than a community standard. Either way, the association question gets asked at the measurement, off the address, before boards come off.",
        },
      ],
    },
    {
      heading: "Repair or replace, the short version",
      blocks: [
        {
          type: 'p',
          text: "For a Roanoke fence built after 2000, the border between the two calls is mostly a post count. A handful of failed posts in a line that otherwise tests solid points to repair, and repairing also preserves the uniform profile the subdivision was built with. A wet side where post after post yields at the soil line points the other way: every successive fix on ground like that returns less service than the fix before, and one planned replacement, with its permit and any association review handled a single time, closes the pattern out. When a line lands close to that border, both options get priced during the measurement, leaving the decision to rest on numbers in writing rather than on a hunch.",
        },
      ],
    },
    {
      heading: "More reading for Roanoke fence owners",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "each cost driver behind a repair figure, taken one at a time.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "the point where patching stops making financial sense, with the case made both ways.",
            },
            {
              label: "Roanoke city page",
              href: "/roanoke",
              text: "every kind of fence work in this city, collected in a single place.",
            },
            {
              label: "Roanoke residential fencing",
              href: "/roanoke/residential-fencing",
              text: "what a brand new fence can look like once a line is beyond saving.",
            },
            {
              label: "Roanoke fence permits",
              href: "/roanoke/fence-permits",
              text: "the local permit triggers, all on a single page.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "a starting point that covers the whole metroplex.",
            },
          ],
        },
      ],
    },
    {
      heading: "How a Roanoke repair quote is built",
      blocks: [
        {
          type: 'p',
          text: "No figure gets written until somebody has walked the entire fence, because on clay ground the panel lying in the yard is seldom the only problem. Posts get pushed at the soil line, one after another. Extra attention goes to the places Roanoke lots hide damage: runs beside the Seventeen Lakes ponds, lines facing the Fairway Ranch fairways, and shaded stretches on the older in town lots, all inspected board by board. The notes from that walk also capture the gates, the footage total measured against the 25 percent repair threshold, which jurisdiction an edge of town lot really sits in, and whether an association review applies.",
        },
        {
          type: 'p',
          text: "What the owner receives afterward is an itemized document rather than one lump figure. Post work appears as a separate entry, board and rail work as another, and gate work, hardware, labor, and removal of the old material each carry their own entry as well. Because the entries stand apart, the owner can choose the sequencing, taking the failed run now and leaving a merely tired run for next season, and that choice stays with the owner.",
        },
      ],
    },
    {
      heading: "What Roanoke owners usually fix themselves, and where they stop",
      blocks: [
        {
          type: 'p',
          text: "Plenty of local owners happily spend a Saturday on the small end of the list: one split picket, a latch that needs swapping, new hinges hung on a gate whose post is still solid. The call tends to come when the work reaches the posts. Breaking a dead post and its concrete out of clay, setting its replacement deep and plumb, then rebuilding the sections flanking it so the whole run sits straight again is slow and heavy going, and the long rear lines in the subdivisions multiply that effort fast. Keeping a replacement board profile consistent across an entire run points the same way, toward handing the whole job to a crew.",
        },
      ],
    },
    {
      heading: "How a Roanoke repair moves from first contact to a written price",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us what is failing.",
              text: "A rear run starting to lean, a gate you have to lift by its handle before it will latch, a shaded side line nobody has inspected closely in years, a pool gate that will not swing shut by itself.",
            },
            {
              title: "Expect a call, then a visit.",
              text: "Within one business day, your contractor calls to schedule the free measurement. That visit is where the condition of the posts, the local permit triggers, the jurisdiction check for edge of town lots, and any association review get worked out for your address.",
            },
            {
              title: "Decide using an itemized quote.",
              text: "Every part of the job carries its own priced entry, so you can approve the full scope, split the work across seasons, or ask what a complete replacement would cost instead, all based on numbers in front of you.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Roanoke homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "When does a repair in Roanoke cross into permit territory?",
              a: "Small jobs usually stay clear of it. Under the city's building packet, a separate fence permit applies once a fence goes over 7 feet high, whenever a swimming pool barrier is involved, and when a masonry fence or column rises over 4 feet high, with engineering required for that masonry work. A contractor summary of city rules adds another trigger: repairing 25 percent or more of the fence footage on a lot. Before any work starts, your job gets checked against that list, along with a confirmation of which city your lot actually sits in.",
            },
            {
              q: "My mailing address says Roanoke. Does that settle which rules apply?",
              a: "Not always. The 76262 ZIP code also covers parts of Fort Worth, Northlake, Trophy Club, and Westlake, so a Roanoke address can sit inside a neighboring city's limits. Which jurisdiction governs the lot gets confirmed at the measurement, and the permit answers follow from that, not from the ZIP code.",
            },
            {
              q: "Part of my fence encloses our pool. How does that affect fixing it?",
              a: "It puts the job in permitted territory. Roanoke treats pool barriers as permitted work, and the city's pool permit packet sets the standard: a barrier fence standing at least four feet minimum in height, access gates that close on their own, a self latching device on those gates, and gates kept locked when the pool is not in use. Even temporary fencing during excavation has to stand at least four feet. Any repair that touches part of the barrier gets planned around those rules from the first visit onward.",
            },
            {
              q: "Will the association in my subdivision need to sign off on a repair?",
              a: "In the newer subdivisions, frequently yes. Fairway Ranch, Seventeen Lakes, Briarwyck, and Highlands Glen are described as HOA communities with architectural review, and that private approval stands apart from city permitting entirely. Repairs that alter a visible profile or change a finish are the ones most likely to need it. The question gets answered at the measurement, using your address, before any boards come off.",
            },
            {
              q: "While the rear fence is being fixed, can we rebuild it taller?",
              a: "Height changes the paperwork fast. Crossing 7 feet brings in a separate fence permit, and a secondary permitting guide reports that going over 8 feet calls for a zoning variance. No single maximum height is stated on this page, because the height rule for your specific address gets confirmed by the contractor before a taller rebuild gets designed.",
            },
            {
              q: "Can you come out just to fix a gate?",
              a: "Yes. Gate only jobs are routine here, from a walk gate in Briarwyck to a wide entry gate on an in town lot. When the hinge post is still sound, fresh hinges, a frame brought back to square, and a latch lined up with its strike handle most cases. When that post has rotted at the base or drifted in the clay, replacing it deep and plumb and rehanging the gate from the new post is the fix that lasts.",
            },
            {
              q: "What warranty covers a fence repair?",
              a: "A repair does not carry the warranty that new work does, and repairs are expressly not warrantied as new work. The one year workmanship warranty in writing applies to new fence installations only. What stands behind a repair is its itemized written scope. And when the walk turns up a fence where replacement is the more honest recommendation, you will hear that directly, with pricing for both routes in front of you.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my Roanoke repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Roanoke",
    groups: [
      {
        label: "Roanoke area repair pages",
        links: [
          { label: "Southlake", href: "/southlake/fence-repair" },
          { label: "Keller", href: "/keller/fence-repair" },
          { label: "North Richland Hills", href: "/north-richland-hills/fence-repair" },
          { label: "Lewisville", href: "/lewisville/fence-repair" },
          { label: "Allen", href: "/allen/fence-repair" },
          { label: "Saginaw", href: "/saginaw/fence-repair" },
          { label: "Sanger", href: "/sanger/fence-repair" },
          { label: "Carrollton", href: "/carrollton/fence-repair" },
          { label: "Argyle", href: "/argyle/fence-repair" },
          { label: "Colleyville", href: "/colleyville/fence-repair" },
          { label: "Grand Prairie", href: "/grand-prairie/fence-repair" },
          { label: "Midlothian", href: "/midlothian/fence-repair" },
          { label: "White Settlement", href: "/white-settlement/fence-repair" },
        ],
      },
    ],
  },
};

export const mesquiteRepair: SeoPage = {
  slug: "mesquite/fence-repair",
  breadcrumbLabel: "Fence Repair in Mesquite",
  metaTitle: "Fence Repair in Mesquite, TX | Fences Texas",
  metaDescription: "Fence repair in Mesquite, TX for leaning posts and storm hit panels on Blackland Prairie clay, with the city's 50 percent permit line, height limits, and pool barrier rules explained clearly.",
  businessDescription: "Fences Texas matches Mesquite homeowners with a local fence contractor. You describe the job once, he measures and quotes it in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Mesquite",
    description: "Fence repair in Mesquite, Texas: leaning lines, posts, boards, and gates on Houston Black clay, with the city 50 percent permit line and material rules explained plainly. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Mesquite",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Mesquite, Texas",
      blocks: [
        {
          type: 'p',
          text: "A Mesquite fence rarely fails all at once. One rear corner starts to lean after a wet spring. A gate that closed cleanly in March needs a lift by August. A few pickets loosen along the alley, then a storm pushes a section over and the repair stops being a someday item. Underneath most of those calls sits the same ground: Blackland Prairie clay that moves with the seasons and works on every post in the yard.",
        },
        {
          type: 'p',
          text: "The housing stock adds its own timing. The median Mesquite home was built in 1983, and about four in ten homes here predate 1980. Brick ranch houses fill the older streets around Galloway Avenue, Town East, and Casa View Heights, while newer subdivisions such as Creek Crossing, Falcon's Lair, and Solterra on the south side carry younger fences and active associations. A repair visit here might mean nursing an older wood line through a few more years, resetting posts the clay has started to tilt, or rebuilding a pool barrier to the measurements the city publishes.",
        },
        {
          type: 'p',
          text: "This page walks through why Mesquite fences lean and rack, what each repair involves, and the rule that catches owners off guard: whether a repair needs a permit often turns on how much of the fence is replaced, what material goes back, and whether the line moves.",
        },
        {
          type: 'cta',
          label: "Get a price for my Mesquite repair",
          micro: "No charge and no obligation. Within one business day your contractor calls to set up the free measurement at your house.",
        },
      ],
    },
    {
      heading: "Why Mesquite fences lean, crack, and give way",
      blocks: [
        {
          type: 'p',
          text: "Start with the soil, because the soil starts most of the trouble. Mesquite sits on Houston Black clay, named in state materials as the Texas State Soil. It is a Vertisol with very high shrink and swell potential, and city level mapping built from federal soil survey data rates most ground inside the city as high or very high for that movement across the top three feet. Houston Black is the largest single soil here, with Heiden and Trinity clays behind it. Trinity is a deep flood plain clay, mapped as frequently flooded across much of Mesquite, so low yards hold water longer.",
        },
        {
          type: 'p',
          text: "The cycle is hard on fences. Rain soaks in and the clay expands against footings. Summer heat pulls moisture out and the clay shrinks away, opening gaps that let the next rain reach deeper. In a dry stretch, cracks in Houston Black can run more than twenty inches down and stay open for weeks. A post that stood plumb for years begins to travel a fraction at a time.",
        },
        {
          type: 'p',
          text: "Wood that stays damp at the base softens where the post meets the soil, the point that carries the load in a gust. Pickets cup and split through cycles of soaking and baking: Mesquite averages a little under forty one inches of precipitation a year on federal climate normals, May is the wettest month, and July highs sit in the mid nineties. Storms then collect on what the ground and water have weakened. Dallas County severe weather records are dominated by hail and thunderstorm wind, and the practical risk here is spring straight line wind arriving while the clay is saturated. The panel that blows down in April was often ready to go in February, and panels still standing deserve a push test each.",
        },
        {
          type: 'p',
          text: "One local rule shapes how a lean gets fixed: a leaning fence has to be brought back plumb, and propping it from outside with a brace is not an allowed fix. A proper repair resets or replaces the posts.",
        },
      ],
    },
    {
      heading: "What each Mesquite repair actually involves",
      blocks: [
        {
          type: 'p',
          text: "Post work decides most Mesquite repair quotes. A post that is sound but loose in moving clay can be excavated, brought back to plumb, and reset in a fresh footing. A post soft at the soil line cannot be saved by a straighter hole. That one comes out, footing and all, and a new post goes in before the neighboring sections are hung back. Mixing the two calls up is where repair money gets wasted, so each post gets tested on its own.",
        },
        {
          type: 'p',
          text: "Picket and rail work follows the posts. Broken pickets, a rail split at a fastener, and a short stretch of storm damaged boards are all ordinary repairs, at almost any count. Replacement boards are matched to the profile on the line, and fresh lumber grays toward the weathered wood in time. Where rot has taken picket bottoms along a wet stretch, the fix includes looking at why that stretch stays wet.",
        },
        {
          type: 'p',
          text: "Gate repairs get their own diagnosis, because a gate can fail three ways: the frame racks out of square, the hardware wears or pulls loose from softening wood, or the hinge post travels in the clay and takes the gate with it. The first two are carpentry and hardware work. The third is a post job with a gate attached. Gate only repairs are normal work here, for a backyard, driveway, pool enclosure, or commercial entry.",
        },
        {
          type: 'p',
          text: "Storm panel work sits between those poles: a blown down section with sound posts is a rebuild of boards and rails, while a section that took its posts with it is post work plus panel work, priced item by item. Commercial repairs follow the same logic at larger scale, from a leaning run behind a retail building near Town East to a damaged enclosure at an apartment property or a warehouse. Scale changes staging and schedule, not whether the work is welcome.",
        },
      ],
    },
    {
      heading: "The 50 percent line: Mesquite permit rules for repair work",
      blocks: [
        {
          type: 'p',
          text: "Mesquite draws its repair line in a place most owners would not guess. In the city's own Building Inspection answers, replacing less than 50 percent of a total fence with the same material and in the same location does not need a permit. Each part of that carries weight. Same material. Same location. Less than half the fence.",
        },
        {
          type: 'p',
          text: "Change any one of those and the answer flips. Moving any portion of the fence requires a permit application. Changing the material requires one too, even on a small job. The code summary, in Chapter 5, Article V of the city code, adds the other triggers: a permit is required for any fence over two feet tall, when replacing 50 percent or more of the fencing on a lot, when a repair uses a different material, when a fence is raised so it passes two feet, and when a fence is relocated. That two foot trigger is the quiet trap, far below any normal privacy fence height, while a like for like repair under the halfway mark stays outside it.",
        },
        {
          type: 'p',
          text: "Height limits govern what a permitted rebuild can look like. The code summary sets eight feet as the maximum along a rear yard or alley line, and eight feet on a side yard line up to the building line of the house. In front, the maximum is three and a half feet from the front building line to the parkway, with at least 50 percent through vision, so a solid privacy fence cannot be built in front. Corner lots carry added limits where a rear line meets a neighbor's side line.",
        },
        {
          type: 'p',
          text: "Materials matter here too. The code summary lists approved materials including chain link, vinyl, composite, brick, stone, stucco, concrete, and wood pickets. Plywood, corrugated steel, and fiberglass panels are not allowed, and privacy slats or mesh added to chain link are not allowed either. A finished fence is inspected, and the city issues a card of acceptance if it passes. The fence article sets no post depth, size, or spacing rule, so post depth in this clay is a contractor judgment call. Building Inspection sits at 1515 N. Galloway Ave., open Monday to Friday, 8 a.m. to 5 p.m.",
        },
      ],
    },
    {
      heading: "Associations, deed restrictions, and the newer subdivisions",
      blocks: [
        {
          type: 'p',
          text: "A city permit, or an answer that none is needed, settles only the city's side. The code summary makes the second layer plain: a city permit does not override deed restrictions, so association rules still apply where a neighborhood has them.",
        },
        {
          type: 'p',
          text: "That layer is real in the newer parts of the city. The state association registry lists many Mesquite associations by name, including The Villages of Falcons Lair, Hillside at Falcons Lair, Pecan Creek, Ridge Ranch Mesquite, Solterra Community Association, and The Hills at Tealwood. Those subdivisions sit mostly on the east and south sides, where the associations are active.",
        },
        {
          type: 'p',
          text: "Older Mesquite tells a different story. Streets built in the 1960s through the 1980s, in places such as Skyline, Edgemont Park, Original Town, Northridge, Rollingwood Hills, and Pasadena Gardens, often carry deed restrictions without an active association. The restrictions still count, and the owner may be the only person who checks them before a repair changes a material or a height. The measurement is the right moment for that check.",
        },
      ],
    },
    {
      heading: "Repair or replace, the short version",
      blocks: [
        {
          type: 'p',
          text: "If the damage lives in a handful of posts and a section or two of boards, a like for like repair under half the fence is usually the clean path: no permit, matched materials, and a line that tests sound everywhere else. If the walk finds post after post loose or soft along both side lines and the rear, the repair list approaches half the fence anyway, and a planned replacement, permitted once and built to current height and material rules, can make more sense than a string of repairs.",
        },
        {
          type: 'p',
          text: "Replacement also reframes the calculator conversation. The estimate tool works in cedar, iron, pipe, pine, and pool mesh, so an owner can price a new fence in those materials while the repair figure sits beside it in writing. Staging remains an option: fix the failing rear run now, replace a tired side line later.",
        },
      ],
    },
    {
      heading: "Other pages on this site worth opening",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "a plain breakdown of the things that push a Mesquite repair estimate up or down.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "both sides of the call on whether patching an aging line still pays.",
            },
            {
              label: "Mesquite city page",
              href: "/mesquite",
              text: "every kind of fence job in this city, collected under one roof.",
            },
            {
              label: "Mesquite residential fencing",
              href: "/mesquite/residential-fencing",
              text: "what a brand new fence here can look like when the old one is done.",
            },
            {
              label: "Mesquite fence permits",
              href: "/mesquite/fence-permits",
              text: "the local triggers that turn a job into permitted work, all in one spot.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "a starting point that covers the whole metroplex, not just Mesquite.",
            },
          ],
        },
      ],
    },
    {
      heading: "How a Mesquite repair estimate is built",
      blocks: [
        {
          type: 'p',
          text: "Nobody prices the panel that fell and calls it done. The measurement walks every foot of fence on the lot. Posts get pushed by hand down at the soil line to find the loose and the soft ones. Boards along the low ground get looked at for rot starting at the bottom. Gates get opened, closed, and latched. Sections a storm left leaning but upright still go on the list. The notes also record two things owners rarely think to ask: what share of the total fence the proposed work covers, measured against that 50 percent line, and whether a deed restriction or an association has anything to say about it.",
        },
        {
          type: 'p',
          text: "What comes back to the owner is a sheet in writing, broken into its parts. Resetting or swapping posts sits on its own lines. Pickets and rails sit apart from that. Gate labor, any new hinges or latches, the crew time, and hauling the broken material off the property each show up separately as well. From there the owner decides: approve everything at once, do the worst stretch this season and the rest later, or compare the whole thing against the cost of starting over. Size does not change the treatment. One stubborn gate, a few feet of fence behind a small shop, an entire back line in Creek Crossing, and a torn up enclosure at a business all get priced the same careful way.",
        },
        {
          type: 'pull',
          text: "In Mesquite, the permit question is not how big the repair feels. It is how much of the fence it touches, what goes back, and whether the line moves.",
        },
      ],
    },
    {
      heading: "Doing it yourself in Mesquite: where the line sits",
      blocks: [
        {
          type: 'p',
          text: "Plenty of people in this city fix the small stuff on a weekend. Replacing a single split picket is an hour of work. So is swapping a worn latch, or tightening a hinge that still bites into solid wood. None of that prepares an owner for what waits underground. Digging a dead post and the concrete around it out of Houston Black in late summer, after weeks of heat have baked the clay hard, is slow and punishing. Digging the same hole in a soaked March yard is miserable in an entirely different way. And the replacement has to stand perfectly straight through both kinds of ground, or a gate hung off it will latch in one season and miss in the other.",
        },
        {
          type: 'p',
          text: "Mesquite adds a paperwork trap to the physical one. A Saturday job has a way of growing. A few extra boards come off, a different material goes back up because it was sitting in the garage, and somewhere in that drift the project quietly became the kind that needs a permit. Owners cross that line without ever knowing it was there.",
        },
      ],
    },
    {
      heading: "From reading this page to a number you can approve",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us what is failing.",
              text: "The back corner that leans a little further each spring. The stretch the last storm laid flat. The gate you have to lift with a hip to get it latched. The alley side where the picket bottoms have gone soft.",
            },
            {
              title: "Expect a phone call inside one business day.",
              text: "That call books the free measurement at your lot, and the visit is where the real answers come from: which posts still have life in them, whether your job lands under or over the 50 percent permit line, what the material rules allow, and whether an association or a deed restriction needs a say.",
            },
            {
              title: "Decide with the paperwork in front of you.",
              text: "Every part of the job arrives as its own priced line in writing, so you can say yes to the whole list, split the work across seasons, or ask what a complete replacement would run instead, and base the call on actual figures either way.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Mesquite homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Will my Mesquite fence repair need a permit?",
              a: "It depends on size, material, and location. Replacing less than 50 percent of a total fence with the same material in the same location does not need a permit, in the city's own Building Inspection answers. Moving any portion, changing the material, or replacing 50 percent or more does require a permit application. The contractor confirms which side of the line your job falls on before work starts.",
            },
            {
              q: "Can I brace my leaning fence from the outside instead of resetting the posts?",
              a: "No. A leaning fence in Mesquite has to be brought back plumb, and an outside brace is not an allowed repair. The sound job resets a post that still tests solid, or replaces one softened at the base, so the line stands on its own again.",
            },
            {
              q: "Why do posts keep loosening in Mesquite yards?",
              a: "The ground moves. Houston Black clay expands when wet and shrinks and cracks open when dry, and that cycle works footings loose a little at a time. A replacement post needs a footing set with that movement in mind, a contractor judgment the city fence article does not set a depth for.",
            },
            {
              q: "My fence doubles as the enclosure around my pool. What does Mesquite require there?",
              a: "The city's pool handout for permanently installed above ground pools requires fencing of not less than five feet, with an exception allowing four feet for a pool 42 inches or less in depth. Openings may be no larger than four inches measured horizontally, the gap under the fence no more than three inches, and doors must be self closing and self latching, with latches at 45 inches above grade. The city also recommends a lock on pool gates.",
            },
            {
              q: "Can I patch a section with corrugated metal or plywood?",
              a: "Those materials are not allowed on a Mesquite fence. The code summary lists approved materials including chain link, vinyl, composite, brick, stone, stucco, concrete, and wood pickets, and excludes plywood, corrugated steel, and fiberglass panels. Privacy slats or mesh added to chain link are not allowed either.",
            },
            {
              q: "We want the front fence rebuilt taller and solid for privacy. Can a repair do that?",
              a: "The front yard rules say otherwise. The maximum in front is three and a half feet, with at least 50 percent through vision, so a tall solid fence is not an option there. Rear and alley lines allow up to eight feet, and side yards allow eight feet up to the building line of the house.",
            },
            {
              q: "Will my homeowners association need to sign off before a Mesquite repair starts?",
              a: "Maybe, and the city has no part in that answer. Getting a permit, or learning that none is required, does not cancel out a deed restriction. The state registry names associations covering subdivisions such as Falcon's Lair, Pecan Creek, Ridge Ranch, Solterra, and Tealwood, and those groups can have their own say. In the older parts of town the restrictions often outlive any active association, so nobody sends the owner a reminder. Checking falls to the owner, and the measurement is a good moment to do it.",
            },
            {
              q: "What warranty, if any, covers a repaired fence?",
              a: "Repairs do not carry the warranty that new work carries. New fence installations come with a one year workmanship warranty in writing, and repair work is expressly not warrantied as new work under it. What backs a repair is the written scope itself, line by line, showing exactly what was done. And when the walk around a yard makes it clear that rebuilding beats patching, the owner hears that plainly at the visit, because a new installation is the path that carries the warranty.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my Mesquite repair",
          micro: "Free, with nothing owed for asking. Your contractor will phone you within one business day about setting up the free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair in the cities near Mesquite",
    groups: [
      {
        label: "Repair pages for nearby cities",
        links: [
          { label: "White Settlement", href: "/white-settlement/fence-repair" },
          { label: "Midlothian", href: "/midlothian/fence-repair" },
          { label: "Grand Prairie", href: "/grand-prairie/fence-repair" },
          { label: "Colleyville", href: "/colleyville/fence-repair" },
          { label: "Argyle", href: "/argyle/fence-repair" },
          { label: "Carrollton", href: "/carrollton/fence-repair" },
          { label: "Sanger", href: "/sanger/fence-repair" },
          { label: "Saginaw", href: "/saginaw/fence-repair" },
          { label: "Allen", href: "/allen/fence-repair" },
          { label: "Lewisville", href: "/lewisville/fence-repair" },
          { label: "North Richland Hills", href: "/north-richland-hills/fence-repair" },
          { label: "Keller", href: "/keller/fence-repair" },
          { label: "Southlake", href: "/southlake/fence-repair" },
        ],
      },
    ],
  },
};
