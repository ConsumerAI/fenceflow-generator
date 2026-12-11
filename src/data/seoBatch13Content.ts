// SEO queue batch 13 (Dec 4, 2026): the next demand-ordered pages from the
// keyword map reservoir (keyword-universe.csv), after batch 12. Three
// rebuilds of interim copy (Grapevine automatic gates, Lake Worth
// automatic gates, Farmers Branch commercial fencing), ranked by the
// queue scoring method: proven GSC impressions x striking distance
// factor x page gap factor (Grapevine gates 65, Lake Worth gates 64,
// Farmers Branch commercial 64).
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// with 8-word shingle uniqueness checked against the batches 1 to 12
// corpus and within the batch: all pairs under 5 percent; within
// batch worst pair Grapevine gates vs Lake Worth gates at 0.93
// percent, corpus worst pair Farmers Branch commercial vs Argyle
// commercial at 3.88 percent. Drafts and pass record:
// ~/workspace/fence-rebuild/seo-batch-13-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const grapevineGates: SeoPage = {
  slug: "grapevine/automatic-gates",
  breadcrumbLabel: "Automatic Gates in Grapevine",
  metaTitle: "Automatic Gates in Grapevine, TX | Fences Texas",
  metaDescription: "Automatic gates in Grapevine, TX: low open iron work at the street, tall rear drive gates, wide lake lot openings, plus repairs to gates and operators, each job shaped by the permit, front yard, historic district, and lake easement rules tied to your address, with pricing put in writing.",
  businessDescription: "Fences Texas matches Grapevine property owners with a local gate contractor. You describe the entry once, he measures the opening and quotes it in writing, and you decide.",
  schemaService: {
    name: "Automatic Gate Installation in Grapevine",
    description: "Automatic gate installation in Grapevine, Texas, for open iron front entries under the city front yard rule, lake lot drives near the Corps flowage easement line, and historic district and association reviewed entries. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Grapevine",
  serviceType: ServiceType.AutomaticGates,
  showPartnerProof: true,
  sections: [
    {
      heading: "Automatic gates in Grapevine, Texas",
      blocks: [
        {
          type: 'p',
          text: "Grapevine gate work starts with a rule that surprises people from other DFW cities. In the front yard here, a fence can stand no taller than 36 inches and must stay at least 50 percent through vision. A street facing gate here is not a solid privacy panel on a motor. By law it is open work, iron or picket, low enough to see over and open enough to see through, and design begins there, not with a catalog picture of a tall solid leaf.",
        },
        {
          type: 'p',
          text: "Behind that front line, the city opens up. Rear and side yards can carry fences up to 8 feet, so a gate at a rear drive, a side entry, or a backyard parking pad can be built for real privacy. That split, low and open at the street, tall and private behind the house, is the grammar of Grapevine gate work. Add a permit required for any fence, historic districts around Main Street where outside work needs approval first, and a federal lake easement that can cross a back lot line without showing up on a deed or a plat, and the measuring visit matters more than the brochure. The work sorts into familiar kinds: composed entries in Silverlake and Stone Bridge, gates for older lake side streets in Timberline and Lakewood Hills, wide openings for custom homes along Dove Road and in Grapevine Estates, careful work on the historic streets, and repairs and motorizing everywhere, because a town where the median house was built in 1993 has many gates hung long ago.",
        },
        {
          type: 'cta',
          label: "Price my Grapevine gate",
          micro: "Free, and no obligation. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "From first call to a gate that cycles",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us about the driveway you have today.",
              text: "Start with what stands there now: nothing at all, a gate that still runs, or one that leans, drags, or sticks. Then place it: front entry, rear or side drive, lake lot, historic street, or a business drive.",
            },
            {
              title: "That conversation sets up the site visit.",
              text: "Your contractor calls within one business day to schedule your free measurement. Once at the house, he takes the width of the opening, traces where a swinging leaf would travel or where a sliding one would roll, looks at routes for getting power out to the operator, and sorts the permit, front yard, easement, and review questions that attach to that address.",
            },
            {
              title: "Then the numbers arrive in writing, broken apart.",
              text: "Leaf, operator, power run, and ground work sit on separate lines of an itemized quote, so the whole job can move at once or in stages, and getting that quote costs nothing.",
            },
          ],
        },
      ],
    },
    {
      heading: "What Grapevine entries look like",
      blocks: [
        {
          type: 'p',
          text: "Front entries are open work first. Iron carries most of it, strong while staying see through, with vertical pickets or a framed open design. Picket designs do the same job where a picket line already runs across the front yard. If front privacy is the whole point, the honest conversation is about what the rule allows and where a taller, more private gate can lawfully stand, often at a rear or side drive.",
        },
        {
          type: 'p',
          text: "Rear and side entries have a wider palette. With an 8 foot ceiling there, a back drive gate can match a tall privacy fence and close a yard completely. Cedar and pine leaves on steel frames, iron where a more open look is wanted, and pipe framed gates on larger lots all appear there, chosen by the fence to match, the width to span, and the daily workload.",
        },
        {
          type: 'p',
          text: "Lake lots add width. In Timberline, Lakewood Hills, the Stone Bridge sections, Grapevine Estates, and Silver Lake Estates, drives run longer and boats and trailers need clean passage. Paired swing leaves and long slide gates both serve that work, sized by what has to pass through. On the historic streets, College, Wall, Hudgins, and Church, the scale runs the other way: narrower drives, older homes, and gates that belong on a street predating automatic operators.",
        },
      ],
    },
    {
      heading: "The front yard rule, and what it does to a design",
      blocks: [
        {
          type: 'p',
          text: "The front yard rule is plain: 36 inches or less, and at least half through vision. A gate is part of that fence line where it crosses the drive, so it inherits both limits. That is why front gates here are picket and iron rather than solid panels, and why a tall solid gate copied from a photo in another city will not pass.",
        },
        {
          type: 'p',
          text: "There is one narrow exception. Lots zoned R-20 larger than 50,000 square feet may go to 48 inches, still with at least 50 percent through vision. That helps a few large lot owners toward the lake and along Dove Road, changing height without changing character: even at 48 inches the front gate stays open work. The visit confirms zoning and lot size before anyone relies on it.",
        },
        {
          type: 'p',
          text: "Corner lots carry a wrinkle. On a reverse frontage corner lot, no fence can sit closer than 15 feet to the side property line in the specified side yard area, or stand over 8 feet there. A corner drive that looks obvious on a map can sit inside that setback, moving the gate line, changing the swing arc, and sometimes deciding swing against slide.",
        },
      ],
    },
    {
      heading: "Permits, easements, and the lake line",
      blocks: [
        {
          type: 'p',
          text: "Any fence in Grapevine requires a construction permit, and it is unlawful to erect one without one. A gate built as part of a fence line follows that path, and the contractor pulls the permit. One carve out helps repair work: replacing less than 50 percent of a legal fence, with no change in location or height, needs no permit. It does not cover a new gate in a new place, or a taller gate where a shorter one stood.",
        },
        {
          type: 'p',
          text: "Easements set the next limit. No fence can be built over public property or over easements, with one exception: utility easements may be fenced. A gate line crossing a public strip or a non utility easement has to move, and moving it on paper is cheaper than moving posts in concrete.",
        },
        {
          type: 'p',
          text: "Grapevine Lake adds a federal layer no city desk controls. It is a Corps of Engineers reservoir on Denton Creek, impounded in 1952, covering 6,684 surface acres, and the Corps holds a perpetual flowage easement around it up to elevation 572 feet. Written Corps permission is required to place a structure or do work within it. The hard part is that the line may not appear on seller deeds or plats, so clean paperwork can still hide a back fence line, and a gate on it, inside the easement. For lake lots, that line gets answered before design.",
        },
        {
          type: 'pull',
          text: "In Grapevine the front gate is low and open by law, the back gate can be tall and private, and on a lake lot a third map, held by the Corps, can cross your back line without ever appearing on your deed.",
        },
      ],
    },
    {
      heading: "Historic districts and association review",
      blocks: [
        {
          type: 'p',
          text: "Grapevine has three National Register historic districts, Commercial, Cotton Belt Railroad Industrial, and Original Town, plus local design guideline districts. Exterior work on a landmark or district property needs a Certificate of Appropriateness before work proceeds, and a new gate, a replacement gate that changes a frontage, and tied columns or fencing can all count. On College, Wall, Hudgins, Church, and streets around Historic Main Street, that step comes first and the design is drawn to the guidelines from the start. Most of those streets carry no formal homeowners association, so district review is the main approval layer there.",
        },
        {
          type: 'p',
          text: "Newer communities work the other way. Silverlake, a master planned community with community pools and trails, the Stone Bridge sections in the northwest near the lake, and Silver Lake Estates in the west with lake views and larger lots, all work through association review for visible work like a front gate. The order is the same in both worlds: design approved by whoever reviews your street, then the city permit, then the build.",
        },
        {
          type: 'p',
          text: "Traffic shapes these choices too. Homes near Historic Main Street and the TEXRail Main Street station, Gaylord Texan, Grapevine Mills, and DFW Airport at the southeast edge see guest and delivery traffic a quiet interior street never sees. A gate there earns its keep as a control point, with keypad and remote access and a clear manual release.",
        },
      ],
    },
    {
      heading: "Swing, slide, and the ground under the posts",
      blocks: [
        {
          type: 'p',
          text: "Level drives, which covers most of Grapevine, take a swing gate comfortably: one leaf across an ordinary drive, two meeting in the middle across a broad one. What a swinging leaf demands is room to travel, an arc kept free of parked cars, planting beds, and rising ground. When the drive climbs, when vehicles crowd the entry, or when a wide lake lot opening would force leaves too long to hang well, sliding is usually the stronger answer. A slide gate rolls sideways along the fence, so it needs straight, unobstructed ground beside the opening at least equal to the opening width, space beyond that for its operator, and it carries its weight on wheels and a track instead of asking hinges to bear it all.",
        },
        {
          type: 'p',
          text: "Grapevine sits in the Eastern Cross Timbers, where soils run sandy to loam and acidic to neutral, a sharp contrast with heavy Blackland soils elsewhere in the metroplex. Along the Grapevine corridor, sandy Woodbine soils show up with clayey subsoils on some lots, and expansive risk rates moderate rather than high. Moderate does not mean none. A post in clayey subsoil can still move enough to drop a leaf, bind a latch, or strain an operator. Post depth, footing size, and drainage get decided at the actual posts, because two lots on one street can sit on different ground. On older lake side streets, mature tree roots can also limit trench and post placement.",
        },
      ],
    },
    {
      heading: "Operators, power, repairs, and motorizing",
      blocks: [
        {
          type: 'p',
          text: "Choosing an operator starts from the leaf itself: how heavy it is, how wide, how many times a day it will cycle, and whether wind pushes against it. An open iron front leaf lets air pass and is gentle on machinery. A solid rear leaf catches wind and asks more of both the operator and its posts, and the quote reflects that. Every base build includes battery backup for outages, plus photo eyes and sensing edges, the devices that halt a moving leaf and send it back when a person, a pet, or a car is in the way.",
        },
        {
          type: 'p',
          text: "Getting power to the operator is simple on most interior lots, where the house panel sits a short trench away. Long lake lot drives are another matter. Cable can be trenched out to the gate, however far that is, or a solar charged operator can run the gate where trenching makes little sense. Whichever route fits, it appears as a separate line in the quote. Controls get decided in the same conversation: hand remotes, a keypad for family and regular visitors, and app based or telephone entry for owners who need to admit someone while away from home.",
        },
        {
          type: 'p',
          text: "Repair work stands on its own here. The usual calls involve a leaf scraping the drive after the ground shifted, hinges giving way under a sagging gate, an operator laboring or dead, a slide track out of level, or controls, keypads and remotes alike, gone silent. The visit hunts down the real fault first, and the repair quote is written against that fault. When shifting ground started the trouble, fixing the symptom alone will not hold, so the post work is quoted openly, apart from operator parts. Big or small, repair calls are welcome, whether the gate is one of ours or one another company put in.",
        },
        {
          type: 'p',
          text: "Adding a motor to a manual gate works by the same test. Provided the leaf hangs plumb, the frame has stayed true, and the posts have held their ground, automation can usually go onto the gate where it stands. When the visit turns up a leaning post or a frame racked out of square, you will hear about it plainly, and putting the gate straight will be priced as its own item, apart from the automation. Bolting a sound operator to a failing gate just gives the failure a motor.",
        },
      ],
    },
    {
      heading: "Pool gates, association amenities, and business drives",
      blocks: [
        {
          type: 'p',
          text: "Silverlake centers daily life on community pools and trails, and private pools are common across the lake side neighborhoods, so some gate work here doubles as pool enclosure work. For Grapevine, this page states no pool barrier height and no hardware number, because the right specification for your address belongs in the permit conversation for that property. If a gate will close off a pool, say so on the form, and the visit will confirm the requirements for your address before the gate is built. Pool mesh is one of the materials the quote form prices.",
        },
        {
          type: 'p',
          text: "Business drives take gates here too, at whatever scale the property needs: retail and service entries around Historic Main Street and Grapevine Mills, hotel service drives near Gaylord Texan, office and warehouse drives, church and school drives in GCISD neighborhoods, and yard gates for trades. Commercial gates can be swing or slide, open iron or solid, controlled by keypad, card, or telephone entry, and built for far more daily cycles than a house asks for. Chain link work is welcome, priced at the measurement rather than through the quote form. No job is turned away for size or for being commercial rather than residential.",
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
              label: "Automatic gates in Dallas Fort Worth",
              href: "/automatic-gates",
              text: "start here for the wider picture, gate styles across the metroplex, operator types, and the ways power reaches a gate.",
            },
            {
              label: "Gate installation cost guide",
              href: "/guides/gate-installation-cost",
              text: "a plain breakdown of where money goes on a gate job, part by part, and what tends to drive the total.",
            },
            {
              label: "Fence installation in Grapevine",
              href: "/grapevine",
              text: "fence work all over town, running from Silverlake and the historic streets out to the lake lots.",
            },
            {
              label: "Access control",
              href: "/access-control",
              text: "letting the right people in, with keypads, card readers, and telephone entry fitted to gates new and old.",
            },
          ],
        },
      ],
    },
    {
      heading: "What drives a Grapevine gate quote",
      blocks: [
        {
          type: 'p',
          text: "Begin with the opening. Its width and height set the size of the leaf, the posts, and the footings under them, and a broad sliding opening on a lake lot is a very different machine from a low single leaf at a front curb. Next comes the front yard rule, because a gate capped at 36 inches with at least 50 percent through vision is constructed nothing like a rear gate free to climb to 8 feet and close up solid. Then the material: iron wherever open work is required, cedar or pine hung on a steel frame where the rear gate should match a privacy fence, pipe for a large lot that wants a strong working gate, and pool mesh when the quote includes a pool enclosure. The site calculator prices exactly five materials: cedar, iron, pipe, pine, and pool mesh.",
        },
        {
          type: 'p',
          text: "Machinery and ground work round out the total. The operator class tracks the leaf and its daily cycles, backup power and safety devices are already in, controls add their portion, and power adds a short trench on most lots, or a longer trench, or a solar setup, on a long drive. Questions about historic review, association approval, easements, or the Corps can add days to the schedule even when they add little to the construction, so the quote keeps that paperwork apart from the building work. What counts in the end is the written, itemized figure produced after the measuring visit, when your contractor verifies the measurements on site at the same rate.",
        },
      ],
    },
    {
      heading: "Questions Grapevine gate buyers ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does an automatic gate in Grapevine need a permit?",
              a: "In the normal case, yes. Grapevine requires a construction permit for any fence, building one without a permit is unlawful, and a gate that forms part of a fence line goes through that same process, with your contractor obtaining the permit as part of the job. One exception can matter for repairs: swapping out less than 50 percent of a legal fence, without moving it or changing its height, needs no permit.",
            },
            {
              q: "Why can my front gate not be tall and solid like the one in a photo I saved?",
              a: "Because front yard fences are limited to 36 inches or less and at least 50 percent through vision, so front gates here are open iron and picket by law, not solid privacy panels. R-20 lots over 50,000 square feet may reach 48 inches, still at least half through vision. A taller, solid gate usually belongs at a rear or side drive, where the limit is 8 feet.",
            },
            {
              q: "My lot backs toward Grapevine Lake. Is there anything extra to check?",
              a: "Yes. The Corps holds a perpetual flowage easement around the lake up to elevation 572 feet, written Corps permission is required to place a structure or do work within it, and the line may not appear on deeds or plats. A back gate line can sit inside it without the paperwork showing it, so the visit raises it early.",
            },
            {
              q: "I live near Main Street in a historic district. What approval do I need?",
              a: "Exterior work on a landmark or district property needs a Certificate of Appropriateness before work proceeds. Grapevine has three National Register districts, Commercial, Cotton Belt Railroad Industrial, and Original Town, plus local design guideline districts. The design is drawn to those guidelines and the certificate comes before the permit and the build.",
            },
            {
              q: "Can you motorize the manual gate I already have, and will you repair a gate another company installed?",
              a: "Yes, and yes. Automation can usually be added right onto a manual gate whose leaf hangs plumb, whose frame has stayed true, and whose posts are sound. Repair work is open to every gate, no matter who put it in, and the repair quote is written against whatever fault the visit uncovers. Where a post has shifted or a frame has racked, putting it straight is quoted on its own line, out in the open.",
            },
            {
              q: "What warranty comes with a new gate installation?",
              a: "A one year workmanship warranty, in writing, comes with every new gate installation. It covers the installation work itself: posts, footings, hanging, and alignment. Coverage for the operator and the electronics runs the other way, through the manufacturers, under manufacturer terms. The quote lays out which promise covers which part, so there is no guessing later.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my Grapevine gate",
          micro: "Free, and no obligation. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "What a Grapevine gate costs, in plain terms",
      blocks: [
        {
          type: 'p',
          text: "There are no prices in this page, on purpose. A low open iron front leaf, a tall solid rear gate, a long slide gate on a lake lot, and a high cycle commercial gate are four different machines, and one figure without a measurement would mislead all four buyers. What you get is a free measurement, an itemized written quote, and one price from the site calculator ahead of time.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Automatic gates around Grapevine",
    groups: [
      {
        label: "Gate work in the towns around Grapevine",
        links: [
          { label: "Southlake", href: "/southlake" },
          { label: "Colleyville", href: "/colleyville" },
          { label: "Flower Mound", href: "/flower-mound" },
          { label: "Coppell", href: "/coppell" },
          { label: "Irving", href: "/irving" },
        ],
      },
    ],
  },
};

export const lakeWorthGates: SeoPage = {
  slug: "lake-worth/automatic-gates",
  breadcrumbLabel: "Automatic Gates in Lake Worth",
  metaTitle: "Automatic Gates in Lake Worth, TX | Fences Texas",
  metaDescription: "Lake Worth, TX automatic gates for lake cottages and in town homes: new driveway gates, repairs to operators, and motorizing, shaped by the permit, height, and pool barrier rules in Article 3.12, with every quote put in writing.",
  businessDescription: "Fences Texas matches Lake Worth property owners with a local gate contractor. You describe the entry once, he measures the opening and quotes it in writing, and you decide.",
  schemaService: {
    name: "Automatic Gate Installation in Lake Worth",
    description: "Automatic gate installation in Lake Worth, Texas, for lake cottage drives, alley entries, and six foot pool barrier gates that self close and self latch under the city fence code. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Lake Worth",
  serviceType: ServiceType.AutomaticGates,
  showPartnerProof: true,
  sections: [
    {
      heading: "Automatic gates in Lake Worth, Texas",
      blocks: [
        {
          type: 'p',
          text: "Lake Worth is a small city tucked inside the west side of Fort Worth, built around the lake it is named for. Many drives belong to casino era and mid century lake cottages built for weekends and later converted into year round homes. Others belong to later in town houses near the SH 199 corridor. Both sit under one of the more detailed fence codes in this part of Tarrant County.",
        },
        {
          type: 'p',
          text: "That code, Article 3.12, does things neighboring codes do not. It sets a minimum fence height as well as a maximum. It requires a pool barrier taller than the pool minimums in nearby cities. It bans a popular shortcut for turning chain link into a privacy fence. What it changes is the order of operations: permit and placement first, design second, machinery third, so the finished gate passes inspection instead of drawing a red tag from the city building official.",
        },
        {
          type: 'cta',
          label: "Get my Lake Worth gate priced",
          micro: "Your contractor calls within one business day to schedule the free measurement. Free, and no obligation.",
        },
      ],
    },
    {
      heading: "From first call to a gate that cycles",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Start with the driveway you have.",
              text: "Tell us whether a gate already hangs there and misbehaves, whether one works fine, or whether the drive stands open, and mention if the property touches the lake, sits on a corner, or backs onto an alley.",
            },
            {
              title: "The measuring visit gets booked on one return call.",
              text: "Your contractor calls within one business day to schedule the free measurement. Once at the property, he takes the width of the opening, traces the arc a swing leaf would travel or the run a slider would need, compares the fence line with what the code allows, and follows the route power would take to reach the operator.",
            },
            {
              title: "Then a quote arrives in writing, split into parts.",
              text: "Gate leaf, operator, electrical route, and work in the ground are priced on separate lines, nothing bundled into one lump sum, so you can say yes to everything at once or approve the job in stages, and the quote costs nothing.",
            },
          ],
        },
      ],
    },
    {
      heading: "What Lake Worth entries look like",
      blocks: [
        {
          type: 'p',
          text: "The cottage streets set the tone for much of the residential work. A gate on a converted lake cottage has to respect a modest drive, an older fence line, and a house close to the street, so the design tends toward a clean single leaf in ornamental metal or wood on a steel frame, sized to the opening that exists.",
        },
        {
          type: 'p',
          text: "In town, away from the water, drives widen and the work broadens. Paired swing gates serve wider openings, slide gates serve drives where the swing arc would cross a slope, a parked car, or a tight turn, and wood privacy gates serve yards backing onto alleys. Lake edge lots add their own brief: a gate open to wind off the water needs a leaf, hinges, and an operator chosen for that exposure, not for a sheltered street.",
        },
        {
          type: 'p',
          text: "Commercial drives form the third kind of work, along and off SH 199 and on service yards around town. Those gates are working machinery first, built for repeated cycles, delivery traffic, and controlled access after hours.",
        },
      ],
    },
    {
      heading: "Permit first in Lake Worth",
      blocks: [
        {
          type: 'p',
          text: "Article 3.12 is plain about where a project starts: no person may build, erect, or maintain a new fence without first obtaining a permit from the city, and a gate built as part of a new fence line rides that same rule. Rebuilding a nonconforming fence also needs a permit first.",
        },
        {
          type: 'p',
          text: "Repairs sit in a different place. No permit is required to repair or reconstruct a conforming fence, in whole or in part, as long as the rebuilding does not increase the original perimeter. Minor repairs of a nonconforming fence also need no permit, provided they involve no more than 25 percent of the above ground area on any straight line.",
        },
        {
          type: 'p',
          text: "Every new or materially rebuilt fence is subject to city inspection at any time, and work without a permit can be red tagged by the building official. The measurement visit settles which side of the permit line your project falls on before anything is ordered, and where a permit is required, it is pulled as part of the job. Deed restrictions, where a lot carries them, are checked at the address level at the same visit, since no citywide pattern covers them.",
        },
      ],
    },
    {
      heading: "A floor as well as a ceiling",
      blocks: [
        {
          type: 'p',
          text: "Lake Worth is the rare city that tells you how short a fence may be, not only how tall. In residential districts a fence may rise to a maximum of 8 feet, and it must stand at least 4 feet tall. In nonresidential districts the maximum is also 8 feet, and the minimum rises to 6 feet. For planning purposes a gate counts as part of the fence line it closes, so a low decorative gate that would be fine elsewhere can fall short here, and a tall privacy gate has a ceiling it cannot cross.",
        },
        {
          type: 'p',
          text: "Placement rules are just as specific. In the front yard, no fence may be built nearer to the street the main house faces than the main house itself. A front yard driveway gate therefore lives behind the face of the house, not out at the curb. Side and rear fences may run up to and including the property line, so a rear gate onto an alley can sit right on the line it serves.",
        },
        {
          type: 'p',
          text: "Corner lots carry a sight triangle rule. No fence may extend into the triangular area formed at 25 feet from the intersection of a street and an alley, or 45 feet from the intersection of two streets. A corner gate has to be placed and swung with that triangle in mind. The code also requires at least one gate to give access into the fenced area, with a gate route to any adjoining alley.",
        },
        {
          type: 'pull',
          text: "Other cities cap how tall a fence may stand. Lake Worth sets a floor too, and that single extra rule reshapes more gate designs here than anything else in Article 3.12.",
        },
      ],
    },
    {
      heading: "Swing, slide, and ground that moves",
      blocks: [
        {
          type: 'p',
          text: "Cottage drives are often short and level enough for a swing gate, single where the opening is modest and paired where it is wide. The arc is the test: the leaf needs a clear sweep that does not cross a rising drive, clip a fence corner, or force the household to park around its own gate. Where the arc fails, a slide gate usually answers, running along the fence line instead of sweeping through the drive.",
        },
        {
          type: 'p',
          text: "The ground under every Lake Worth gate deserves respect. West Tarrant County sits on Blackland Prairie clays, including Houston Black, which the USDA describes as 40 to 60 percent clay with very high shrink swell potential. That soil swells when wet and shrinks and cracks in dry spells. A post set shallow in moving clay will walk, the leaf will drop out of level, and the latch and operator will start missing and straining. Footing depth and post setting are therefore part of the quote, based on what the visit finds at the actual posts.",
        },
        {
          type: 'p',
          text: "Low lots near the lake add a second ground rule, in the code itself: no fence may be built in a floodplain or a drainage easement in a way that alters or impedes the flow of water. A gate line crossing a low swale or an easement has to be placed so water still moves as it moved before the fence arrived.",
        },
      ],
    },
    {
      heading: "Operators, power, repairs, and motorizing",
      blocks: [
        {
          type: 'p',
          text: "Matching an operator to a gate starts with three questions: how heavy is the leaf, how wide is it, and how many times a day will it run? Exposure counts too, because a tall leaf standing open to wind off the lake pushes back against the machinery in a way a sheltered in town gate never does. Sensing edges and photo eyes that halt a moving leaf and send it back when something crosses its path go in from the start, and a battery backup carries the gate through an outage.",
        },
        {
          type: 'p',
          text: "Where the electricity comes from gets decided during the visit, not guessed from the office. Most in town properties keep the gate a short distance from the house panel, so the trench or conduit out to the operator becomes one clearly priced piece of the job. A gate standing well away from any power source is a different case, and there a solar charged operator may honestly be the better fit, priced just as openly so both routes can be compared in the quote.",
        },
        {
          type: 'p',
          text: "When a gate breaks, the repair side of this work stands on its own rather than riding along as an afterthought. Leaves that drag as the soil shifted, gates that close but refuse to latch, motors that groan or give up, and remotes and keypads that stopped responding are each traced to the fault behind the symptom and quoted on that basis. Adding power to a gate you already own is the other request that comes up constantly. Provided the existing gate hangs plumb and its posts remain sound, an operator, its controls, and a power feed can usually be fitted to it right where it stands. When the clay has moved a post or the frame has racked out of square, you will hear that plainly at the visit, and whatever straightening is needed gets its own price, kept separate from the price of automating. New builds, repairs, and motorizing are all welcome, at homes and at businesses, whatever the size of the gate.",
        },
      ],
    },
    {
      heading: "The pool gate problem, Lake Worth edition",
      blocks: [
        {
          type: 'p',
          text: "Pool barriers are where the Lake Worth code gets serious, and an automatic gate in a pool enclosure has to be designed as a barrier first and a convenience second. Every swimming pool must be enclosed with an approved fence at least 6 feet tall. That is taller than the 4 foot pool minimums in neighboring codes, and it changes the machinery, because a 6 foot powered leaf is a heavier, taller machine than the low pool gates sold elsewhere. The barrier must be built so children cannot crawl under it, and it may have no opening, other than doors and gates, larger than four square inches.",
        },
        {
          type: 'p',
          text: "The gate itself must be self closing and self latching, in good working condition, with the latching device in the top one third of the gate. Locking a gate that is not self closing and self latching does not satisfy the rule. For a powered pool gate that means the operator and closing system have to bring the leaf fully home and latch it, every cycle, without anyone pushing it the last few inches. That behavior is specified and tested as part of the build.",
        },
      ],
    },
    {
      heading: "Materials the code allows, and a few it does not",
      blocks: [
        {
          type: 'p',
          text: "Article 3.12 lists what a Lake Worth fence may be built from, and the list is broad: brick, stone, and masonry, natural and treated woods, ornamental metal, PVC, metal tubing, wrought iron, decorative aluminum or metal with a factory matte finish, and chain link. A gate leaf is chosen from the same family as the fence it closes, and stone columns can carry a metal leaf between them.",
        },
        {
          type: 'p',
          text: "The prohibited list matters too. Plywood, corrugated metal panels, and chicken wire are among the materials the code bars, so a corrugated metal gate face is not a Lake Worth option. Metal posts are allowed on wood fences.",
        },
        {
          type: 'p',
          text: "One prohibition deserves its own paragraph because it undoes a plan lake country homeowners reach for all the time: no slats may be woven through a chain link fence to make a screening fence in a residential district. Chain link itself is allowed, and a chain link gate is a sound build for side yards, alleys, and commercial lots, priced at the measurement like other work outside the standard quote form. What you cannot do is weave slats through it and call the result a privacy fence. If privacy is the goal, the honest routes are a wood gate and fence, an ornamental metal gate with a privacy design, or another allowed material built to the height the code sets.",
        },
      ],
    },
    {
      heading: "Business drives and nonresidential gates",
      blocks: [
        {
          type: 'p',
          text: "Nonresidential Lake Worth follows the same code with taller minimums: a fence there stands at least 6 feet and no more than 8 feet, and a gate in that line is built to the same band. The work is practical: service yard gates that open for trucks all day, slide gates on storage and contractor lots, controlled entries for churches, schools, and small commercial sites along SH 199, and repairs on gates that have cycled for years. Scale is not a filter. A single pedestrian gate and a wide powered slide gate both start with the same form, the same free measurement, and the same itemized written quote, under the same permit and inspection rules.",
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
              label: "Automatic gates in Dallas Fort Worth",
              href: "/automatic-gates",
              text: "the metroplex wide starting point for styles, operator choices, and ways to power a gate.",
            },
            {
              label: "Gate installation cost guide",
              href: "/guides/gate-installation-cost",
              text: "a breakdown of what each piece of a gate job tends to cost, and where the money usually concentrates.",
            },
            {
              label: "Fence installation in Lake Worth",
              href: "/lake-worth",
              text: "fencing work all over Lake Worth, covering lake cottage lots, in town streets, and business properties.",
            },
            {
              label: "Access control",
              href: "/access-control",
              text: "telephone entry, card readers, and keypads, fitted to gates already standing as well as gates being built.",
            },
          ],
        },
      ],
    },
    {
      heading: "What drives a Lake Worth gate quote",
      blocks: [
        {
          type: 'p',
          text: "Machinery is only one slice of the number. The opening itself sets the scale of the job, since its width and height determine the leaf, the posts, and their footings, and here height is never just a taste question: the code band runs 4 feet to 8 feet for homes and 6 feet to 8 feet for other properties. Where the gate stands matters next. Putting a front yard gate behind the face of the house, keeping a corner gate out of the sight triangle, and steering a line clear of floodplain and drainage easements can each change the ground work. Only then does the build material come into it. On the site calculator you can frame one price using cedar, iron, pipe, pine, or pool mesh, while chain link and the other builds the code allows get priced when someone is standing at the opening. Last comes the machinery package: which operator class the leaf demands, backup power, the safety eyes and edges, the controls your household will use, and how power reaches the gate, usually a short run in town and sometimes a solar setup where a gate sits far from the house. The written, itemized figure that follows the visit is the one that counts, because by then the opening, the ground, and the permit path are all known.",
        },
      ],
    },
    {
      heading: "Questions Lake Worth gate buyers ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does Lake Worth require a permit before I put in an automatic gate?",
              a: "If the gate comes with a new fence, yes. The code bars building a new fence until a permit has been obtained first, and a nonconforming fence being rebuilt needs one first as well. Repairs follow a separate track: work on a conforming fence needs no permit provided the original perimeter does not grow, and minor work on a nonconforming fence needs none either when it stays at or under 25 percent of the above ground area along any straight line. Which track yours falls into gets confirmed at the visit, and any required permit is pulled as part of the job.",
            },
            {
              q: "Is there really a minimum gate height here, and what is the maximum?",
              a: "Yes, there really is a floor. Homes may build as low as 4 feet and as high as 8 feet, while nonresidential properties start at 6 feet and also top out at 8 feet. A gate planned as part of that line can fail at either end, too low or too tall.",
            },
            {
              q: "What changes if my automatic gate also guards a pool?",
              a: "The enclosure rules take over. Around the pool there must be an approved fence at least 6 feet tall, constructed so a child cannot crawl beneath it, with no opening apart from doors and gates exceeding four square inches. The gate has to close and latch on its own, stay in good working condition, and carry its latch in the top one third, and simply locking a gate that lacks that self closing, self latching behavior does not meet the rule. A powered gate gets specified so the operator seats it fully closed and latched on every cycle.",
            },
            {
              q: "Can I weave slats through a chain link fence for privacy?",
              a: "Not in a residential district. The code expressly prohibits weaving slats through chain link to make a screening fence there. Chain link itself is allowed, and if privacy is the goal, the visit will price an allowed build that delivers it, such as wood or a privacy design in metal.",
            },
            {
              q: "I already have a manual gate. Can a motor be added to it?",
              a: "Usually, yes. When a gate hangs plumb and its posts are still sound, the operator, the controls, and the power feed can be fitted to it in place. Should the visit turn up a post the clay has shifted or a frame that has twisted, you will be shown that, and the cost of putting the gate right will be quoted apart from the cost of motorizing it.",
            },
            {
              q: "My gate or operator is broken. Will you repair it rather than replace it?",
              a: "Yes, and the quote follows the fault that is actually found: it might be a leaf that drags, an operator under strain, a keypad or remote that has failed, or a latch that no longer catches. When clay movement under the posts turns out to be the underlying cause, the repair pricing deals with that cause instead of only treating the symptom.",
            },
            {
              q: "What warranty comes with a new gate installation?",
              a: "A one year workmanship warranty, provided in writing, comes with every new gate installation and covers alignment, hanging, footings, and posts. The operator and the electronics carry their own coverage under manufacturer terms instead, and before anything is signed the quote makes clear which promise applies to which part of the job.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Get my Lake Worth gate priced",
          micro: "Your contractor calls within one business day to schedule the free measurement. Free, and no obligation.",
        },
      ],
    },
    {
      heading: "A short note on price",
      blocks: [
        {
          type: 'p',
          text: "No honest gate price can be given from a web page, because the number turns on the opening, the ground, the power route, and in Lake Worth on where the code lets the gate stand and how tall it has to be. The quote form can frame one price, and the free measurement then verifies the measurements for an itemized written quote with leaf, operator, power, and ground work on separate lines. Staged approval is fine where a project needs splitting into parts, and each stage is quoted in writing before it starts.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Automatic gates around Lake Worth",
    groups: [
      {
        label: "Gate work in the towns around Lake Worth",
        links: [
          { label: "Fort Worth", href: "/fort-worth" },
          { label: "Azle", href: "/azle" },
          { label: "Springtown", href: "/springtown" },
          { label: "White Settlement", href: "/white-settlement" },
          { label: "Benbrook", href: "/benbrook" },
        ],
      },
    ],
  },
};

export const farmersBranchCommercial: SeoPage = {
  slug: "farmers-branch/commercial-fencing",
  breadcrumbLabel: "Commercial Fencing in Farmers Branch",
  metaTitle: "Commercial Fencing in Farmers Branch, TX | Fences Texas",
  metaDescription: "Commercial fencing in Farmers Branch, TX for office and retail ground along the Tollway and LBJ corridors, yards toward I-35E, and multifamily and club properties, with Ordinance 3787 permit, height, and gate rules confirmed for your address.",
  businessDescription: "Fences Texas connects Farmers Branch property owners and managers with a local fence contractor. You describe the property once, he walks the site and quotes it in writing, and you decide.",
  schemaService: {
    name: "Commercial Fencing in Farmers Branch",
    description: "Commercial fencing in Farmers Branch, Texas: Tollway and LBJ corridor frontage, service yard perimeters toward I-35E, screening enclosures, multifamily and club properties, and Mercer Crossing commercial ground, planned around Ordinance No. 3787. Describe the property once and your contractor will call within one business day to schedule your free site walk. After he walks the site, you get a written, itemized quote and you decide.",
  },
  leadCity: "Farmers Branch",
  serviceType: ServiceType.CommercialFencing,
  showPartnerProof: false,
  sections: [
    {
      heading: "Commercial fencing in Farmers Branch, Texas",
      blocks: [
        {
          type: 'p',
          text: "Farmers Branch packs a lot of working property into a small footprint. The city covers about 12 square miles, 11.79 square miles in the Census figure, and calls itself the City in a Park, with more than 30 parks threaded through office buildings, retail pads, service yards, apartment communities, and older neighborhoods. Almost none of that ground is empty. Commercial projects here usually begin on an occupied property, and the job is to replace, extend, screen, or secure a line without shutting the place down.",
        },
        {
          type: 'p',
          text: "Three highways frame the city. I-35E runs down the west side. I-635 crosses the north and cuts through the middle distance. The Dallas North Tollway corridor stands to the east, and the DART Green Line stops at Farmers Branch Station on Denton Drive. A site can sit close to regional traffic and still back onto a creek, a park edge, or a residential street, which is why local rules shape design here.",
        },
        {
          type: 'p',
          text: "Housing completes the picture. The 2020 Census counted 35,991 residents, and only 42.4 percent of housing units are owner occupied, so apartments and rentals form a large share of the city and generate steady demand for perimeter lines, entry gates, enclosures, and pool barriers. South of I-635 the single family stock is mostly 1950s and 1960s brick ranches, and near Brookhaven it runs to 1960s and 1970s homes.",
        },
        {
          type: 'p',
          text: "The recurring jobs follow from that mix: frontage and side lines for offices and shops along the Tollway and LBJ corridors, secure yards and drive gates toward I-35E, dumpster and equipment screening, multifamily perimeter and pool work, boundary and service area fencing for club and institutional sites such as Brookhaven Country Club and the ground near Farmers Branch Historical Park, and new commercial fencing inside Mercer Crossing.",
        },
        {
          type: 'cta',
          label: "Start my free quote",
          micro: "No cost, no obligation. Your contractor calls within one business day to schedule the free measurement.",
        },
      ],
    },
    {
      heading: "How a Farmers Branch commercial quote gets built",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Map the operation before the fence.",
              text: "Visitor parking at an office, truck movements at a service yard, trash pickup at a retail pad, and resident entry at an apartment community all place different demands on a line. Hours, vehicle sizes, delivery routines, and any lease or opening date are gathered up front, since each influences material, placement, and gate design.",
            },
            {
              title: "Measure the whole site in a single visit.",
              text: "Your contractor calls within one business day to schedule the free measurement. That walk covers frontage, side and rear boundaries, drive entrances, enclosure spots, and any easement or drainage feature on the lot, and it surfaces the permit, height, and gate questions Ordinance No. 3787 raises for that address before pricing begins.",
            },
            {
              title: "Price the job in writing, line by line.",
              text: "Runs, gates, operators, tear out of an old line, and permit related items are listed apart from one another, so whoever approves the spend can follow each charge. New installations carry a one year workmanship warranty in writing, with materials and operators covered on manufacturer terms.",
            },
          ],
        },
      ],
    },
    {
      heading: "Permits, heights, and materials under Ordinance No. 3787",
      blocks: [
        {
          type: 'p',
          text: "Farmers Branch writes its fence rules in Ordinance No. 3787, and they are specific enough to quote directly. A permit is required to construct any type of fence or retaining wall in the city. Repair sits in a narrow carve out: work in a single calendar year on less than 20 linear feet of the same existing fence needs no permit, and the ordinance defines repair as construction, repair, or replacement of less than 20 linear feet of an existing fence. Which category a project falls into decides the filing path, so the quote states it plainly.",
        },
        {
          type: 'p',
          text: "Placement and height are just as direct. Building a fence in any front yard is not allowed. In a rear yard, along a rear lot line, in a side yard, or along a side lot line, a fence may rise to 8 feet 6 inches at most, measured from the interior adjacent finished grade to the highest point. Corner lots carry an extra limit: nothing may be built or kept within a required side yard that has to meet the front yard setback of the street that side faces. On a commercial corner, that rule can shorten a return run or shift a drive entrance, so it gets checked during design.",
        },
        {
          type: 'p',
          text: "Material rules follow. Rear and side fences must use products made for fence construction, with chain link, wood planks and boards, masonry, and wrought iron or ornamental metal named as examples, and the build must stay uniform throughout. The prohibited list is long: rope, string, barbed wire and chicken wire and other wire products, chain, netting, corrugated metal panels, plywood, and products designed for other uses. On residential property, secondhand materials may not be used. Wood has to be stained, pressure treated, painted, or sealed. Masonry fences or columns over 6 feet need a foundation designed by a Texas licensed professional engineer, with signed and sealed plans submitted with the application, an engineering step that belongs in the schedule from the start.",
        },
        {
          type: 'pull',
          text: "Ordinance No. 3787 answers the permit, height, and material questions in writing, so a Farmers Branch quote can be built around the actual rules for your lot.",
        },
      ],
    },
    {
      heading: "Gates, easements, drainage, and sight lines",
      blocks: [
        {
          type: 'p',
          text: "Gate placement here is regulated, not left to preference. Any fence stretch adjacent or parallel to a public right of way needs at least one gate at least 3 feet wide in it. If a utility easement lies inside the fenced ground, a gate has to provide access to it. Both rules are easiest to satisfy when gates enter the first site plan.",
        },
        {
          type: 'p',
          text: "Drive gates carry the rule with the widest effect on commercial design. A vehicular gate across a driveway must not swing outward into a street or alley right of way, nor into required front yard setbacks. On the compact lots common in this inner ring city, that frequently points the design toward a sliding gate, or an inward swing only where interior ground is deep enough for the leaf to travel without blocking parking or loading space. Gate width, turning room, operator position, and a pedestrian route get settled around that limit during the site walk.",
        },
        {
          type: 'p',
          text: "Easements bring paperwork of their own. No fence, brace, or post may encroach into a city or utility easement without prior written consent of the easement grantee, plus a hold harmless agreement delivered to the city covering repair or replacement if easement work damages the fence. Building without checking means a utility project can remove part of a fence on its own schedule.",
        },
        {
          type: 'p',
          text: "Three closing rules complete the site picture. Fences may not alter natural or planned drainage, electrically charged fences are prohibited, and no fence may obstruct driver vision at a street or alley intersection. Drainage most often redraws a line on low lying ground, since a solid run across a drainage path can send water toward a building.",
        },
      ],
    },
    {
      heading: "Frontage along the Tollway and LBJ corridors",
      blocks: [
        {
          type: 'p',
          text: "Offices and service businesses along the Dallas North Tollway and I-635 depend on how they look from the road and from their own parking lots. Clients decide whether a place looks cared for before they reach the lobby, and fencing forms part of that judgment wherever it edges parking, closes a side yard, or screens the rear of a building. Ornamental iron fits much of this ground: it marks the boundary, leaves signs and glass visible, and sits well beside mature landscaping.",
        },
        {
          type: 'p',
          text: "The ordinance frame still governs what can be drawn. Front yard fencing is off the table, corner side yards can be restricted, and intersection sight lines must stay clear. Within those limits, frontage work is mostly placement judgment: where a run begins and ends, how it meets a building corner or a masonry column, and how the required pedestrian gate serves people from the street side without sending them through a drive lane. At the back of the building, a solid cedar or pine run hides service doors and ground equipment.",
        },
      ],
    },
    {
      heading: "Yards and working perimeters toward I-35E",
      blocks: [
        {
          type: 'p',
          text: "West side ground near I-35E runs to industrial sites, contractor yards, fleet parking, and service operations, where the perimeter has a job to do before it has a look. Chain link handles much of this territory: the ordinance names it among fence materials, it lets an owner or a camera see into the yard, and screening can be added where a stretch faces a road or a neighbor. Where the need is to hide outdoor storage, solid wood runs or masonry elements take over that portion.",
        },
        {
          type: 'p',
          text: "Useful yard questions are plain ones. Which vehicle is the widest that uses each entrance, and how often does it move? Where do trucks turn, and would a swinging leaf or a slide track cross that path? What stays outside overnight? Which easements cross the yard, and does the plan give crews a gate onto each one? The answers set gate widths, post and footing sizes, and operator choices.",
        },
      ],
    },
    {
      heading: "Screening the back of the house",
      blocks: [
        {
          type: 'p',
          text: "Dumpsters, grease containers, mechanical units, tanks, and pallets keep a business running, and none of them help it look well run. A solid cedar or pine enclosure around a dumpster pad takes containers out of the customer sight line, gives the collection truck a defined working spot, and softens the boundary with whatever sits nearby. In a city that brands itself around parks, fitting the setting is practical, not decorative.",
        },
        {
          type: 'p',
          text: "Building an enclosure well is exact work. Its gates must open fully clear of parked cars, curbs, and the container, and any gate serving vehicles still answers to the ban on swinging outward into a right of way. The approach has to fit the truck that empties the container. Panels will be bumped and weathered in a corner nobody tends, and the wood there still has to be stained, pressure treated, painted, or sealed. Mechanical screening follows the same thinking, covering units while preserving the room a technician needs.",
        },
      ],
    },
    {
      heading: "Multifamily, club, and institutional ground",
      blocks: [
        {
          type: 'p',
          text: "Apartment and rental communities account for a large slice of commercial fencing demand here, which follows from the housing mix, with rentals forming such a large share of the stock at a 42.4 percent owner occupied rate. Community scale work repeats a familiar list: perimeter lines, vehicle entry gates with pedestrian gates beside them, trash and maintenance enclosures, and barriers around pools. Since residents stay in place during the work, the plan covers phasing, resident notice, parking control, and at least one usable entrance at every stage.",
        },
        {
          type: 'p',
          text: "Pool barrier language on this page is deliberately narrow. The ordinance requires pool barriers to comply with Article V of Chapter 22, defines a barrier as a fence, wall, building wall, or combination that completely surrounds the pool and obstructs access to it, and defines a pool as a structure for swimming or recreational bathing holding water over 24 inches deep. The ordinance text behind this page points to Article V without reproducing its dimensions, so no barrier height and no gate hardware figure is stated here. Those requirements get confirmed for the property during the permit work. Pool mesh, priced by the quote form, frequently forms part of that design.",
        },
        {
          type: 'p',
          text: "Club and institutional sites blend visibility and utility in a different ratio. Brookhaven Country Club anchors the established northern neighborhoods, and a campus of that kind needs service yards and working gates kept behind the scenes, with boundary fencing that reads as part of a maintained landscape. Farmers Branch Historical Park covers 27 acres and preserves buildings that include the 1856 Gilbert House, the oldest stone home in Dallas County on its original foundation. Churches, schools, and civic sites share the pattern. Work at every one of those scales is welcome.",
        },
      ],
    },
    {
      heading: "Mercer Crossing and new ground",
      blocks: [
        {
          type: 'p',
          text: "Mercer Crossing breaks the built out pattern. Spread over 370 acres on the southwest side, it combines homes, townhomes, apartments, retail, trails, and a lake, and it is where most new construction concentrates. Commercial sites there begin closer to new build conditions, with fresh pads and fence lines planned beside the rest of the site work.",
        },
        {
          type: 'p',
          text: "The trade off is an added reviewer. Mercer Crossing runs under a master association with architectural control over exterior changes, so association approval may be needed alongside the city permit, and its documents can govern materials, colors, heights, and screening in ways the ordinance does not. Reading those documents before design avoids a fence approved by one layer and rejected by the other. Landlord and brand standards elsewhere create the same two layer problem, solved the same way. Nearby, the 104 acre John F. Burke Nature Preserve on the Elm Fork adds drainage and easement questions a mid block pad never meets.",
        },
      ],
    },
    {
      heading: "Clay ground under Farmers Branch fences",
      blocks: [
        {
          type: 'p',
          text: "The city sits on Dallas County Blackland Prairie, on heavy clays, Houston Black and Trinity. Houston Black is a Vertisol with very high shrink swell behavior, swelling when wet and shrinking and cracking in dry weather. Trinity clay occupies low ground along the creeks, including Farmers Branch Creek, Rawhide Creek, and Cooks Creek, which drain west across the city. Every post stands in soil that moves seasonally.",
        },
        {
          type: 'p',
          text: "Movement shows itself first at posts and gates. A footing can loosen as the ground cycles, a line can drift out of plumb, and a gate leaf that once cleared the ground can begin to drag. Post depth, footing size, and concrete work are therefore chosen with clay movement in mind, and wet low stretches near creek ground get treated differently from higher, drier sections. When a line fails, post and footing condition usually decides between repairing a section and rebuilding it, and if rebuilding is the honest answer, the visit yields a replacement number alongside the repair number.",
        },
      ],
    },
    {
      heading: "Buyers, phasing, and work at any scale",
      blocks: [
        {
          type: 'p',
          text: "Scale is not a filter here. Jobs of every size are welcome, from a single enclosure gate or a short screening run to a complete perimeter with a powered drive gate for a large yard or community. Phased work is welcome. Repair work is welcome too, and a bent stretch of fence or a drive gate that will not close true gets judged on its actual condition. Modest jobs receive the same measurement, ordinance check, and written pricing as the largest ones.",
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
              text: "a wider look at business fencing across the metroplex, from site walks to the lines a complete written quote should carry.",
            },
            {
              label: "Access control",
              href: "/access-control",
              text: "keypads, card readers, and hardware for offices, yards, and communities that manage who comes through a gate.",
            },
            {
              label: "Automatic gates",
              href: "/automatic-gates",
              text: "powered gate systems and their operators, sized for commercial lots and gated business entrances.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "pick the city the property is in, and the form sends the job to the contractor covering that area.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Farmers Branch commercial buyers ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Is a permit required for a commercial fence in Farmers Branch?",
              a: "Yes. Ordinance No. 3787 requires a permit to construct any type of fence or retaining wall in the city. The only carve out is small repair work, meaning repairs within a single calendar year on less than 20 linear feet of the same existing fence, which is also how the ordinance defines repair. Your project is sorted into the right category during the measurement, so any filing is built into the quote. No permit fee is stated here.",
            },
            {
              q: "What height is allowed, and where on the lot can a fence go?",
              a: "Front yards are closed to fencing entirely. Side and rear yards, and side and rear lot lines, allow up to 8 feet 6 inches, measured from the interior adjacent finished grade to the highest point. Corner lots face one more limit, since no fence may occupy a required side yard that must meet the front yard setback of the street it faces. A masonry fence or masonry columns over 6 feet also need a foundation designed by a Texas licensed professional engineer, filed as signed and sealed plans.",
            },
            {
              q: "Which materials pass, and which are banned?",
              a: "Rear and side fences must use products made for fence construction, such as chain link, wood planks and boards, masonry, and wrought iron or ornamental metal, built uniformly throughout. Banned materials include rope, string, barbed wire and chicken wire and other wire products, chain, netting, corrugated metal panels, plywood, and products designed for other uses. Residential property may not use secondhand materials, and all wood must be stained, pressure treated, painted, or sealed.",
            },
            {
              q: "How do the gate and easement rules affect a drive gate design?",
              a: "A gate across a driveway must not swing outward into a street or alley right of way, nor into required front yard setbacks, which is why sliding gates, and inward swinging gates where interior room allows, dominate commercial planning here. A fence stretch adjacent or parallel to a public right of way also needs a gate at least 3 feet wide, and a gate must provide access where a utility easement lies inside the fenced ground. No fence, brace, or post may encroach into a city or utility easement without prior written consent of the easement grantee plus a hold harmless agreement delivered to the city covering repair or replacement if easement work damages the fence.",
            },
            {
              q: "What can the quote form price for a Farmers Branch business?",
              a: "The form prices cedar, iron, pipe, pine, and pool mesh: iron for open frontage, pipe for yard and utility ground, cedar and pine for solid screening and enclosures, and pool mesh within a pool barrier designed to the confirmed city rules. Chain link, named in the ordinance and common on yards and long perimeters, is discussed during the measurement and priced through the same written quote. Gates, operators, and access controls can be priced with a fence or on their own.",
            },
            {
              q: "What warranty covers a new commercial installation?",
              a: "A new installation carries a one year workmanship warranty in writing, covering footings set as specified, lines built straight and plumb, and gates hung to swing, slide, and latch as they should. Materials and gate operators are covered under manufacturer terms, and the quote shows which cover applies to each part. Repair work is scoped and priced by its own written description, a different basis from the warranty on new installations.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Start my free quote",
          micro: "No cost, no obligation. Your contractor calls within one business day to schedule the free measurement.",
        },
      ],
    },
    {
      heading: "Price the Farmers Branch property",
      blocks: [
        {
          type: 'p',
          text: "Begin with the quote form and a few property details. From there, the contractor calls within one business day to schedule the free measurement, walks the site, confirms the Ordinance No. 3787 requirements for the address, and returns a written quote with each part on its own line.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Commercial fencing in the cities near Farmers Branch",
    groups: [
      {
        label: "Neighboring cities with commercial pages",
        links: [
          { label: "Plano", href: "/plano/commercial-fencing" },
          { label: "Lewisville", href: "/lewisville/commercial-fencing" },
          { label: "Irving", href: "/irving/commercial-fencing" },
          { label: "Carrollton", href: "/carrollton/commercial-fencing" },
          { label: "Richardson", href: "/richardson/commercial-fencing" },
          { label: "Dallas", href: "/dallas/commercial-fencing" },
        ],
      },
    ],
  },
};
