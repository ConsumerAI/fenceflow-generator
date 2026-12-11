// SEO queue batch 20 (Dec 11, 2026): the next demand-ordered pages from
// the keyword map reservoir (keyword-universe.csv), after batch 19. One new
// page (Denison fence repair, score 44) and two rebuilds of interim copy
// (Carrollton automatic gates 44, Irving automatic gates 36), ranked by
// the queue scoring method: proven GSC impressions x striking distance
// factor x page gap factor.
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// with 8-word shingle uniqueness checked against the batches 1 to 19
// corpus and within the batch: all pairs under 5 percent.
// Drafts and pass record:
// ~/workspace/fence-rebuild/seo-batch-20-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const carrolltonGates: SeoPage = {
  slug: "carrollton/automatic-gates",
  breadcrumbLabel: "Automatic Gates in Carrollton",
  metaTitle: "Automatic Gates in Carrollton, TX | Fences Texas",
  metaDescription: "Automatic gates in Carrollton, TX for creek basin lots, three county neighborhoods, and highway frontage businesses, covering the city fence permit, the possible separate electrical permit, motor conversions, and repairs on gates installed by anyone.",
  businessDescription: "Fences Texas matches Carrollton property owners with a local gate contractor. You describe the entry once, he measures the opening and quotes it in writing, and you decide.",
  schemaService: {
    name: "Automatic Gate Installation in Carrollton",
    description: "Automatic gate installation in Carrollton, Texas, for creek basin lots, three county neighborhoods, and highway frontage businesses, with the city fence permit, the possible separate electrical permit, and address level checks for the exact property. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Carrollton",
  serviceType: ServiceType.AutomaticGates,
  showPartnerProof: true,
  sections: [
    {
      heading: "Automatic gates in Carrollton, Texas",
      blocks: [
        {
          type: 'p',
          text: "Many Carrollton entrances already exist and already frustrate the households using them, opened by hand in rain, heat, and winter darkness.",
        },
        {
          type: 'cta',
          label: "Start my Carrollton gate plan",
          micro: "Free, and no obligation. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Start with the form, because the form starts with gates",
      blocks: [
        {
          type: 'p',
          text: "Anyone applying for a fence permit here is asked outright whether a gate will cross the driveway or the entrance, and then whether that gate will work by hand, run on solar, or operate automatically. The form also warns that an automatic gate may require a separate electrical permit, and it asks who will handle the electrical side, the property owner or an electrical contractor.",
        },
        {
          type: 'p',
          text: "Two other questions on that form deserve attention before design work begins. One asks whether a swimming pool occupies the yard, and another asks whether a retaining wall forms part of the project, both answers shaping design and grades.",
        },
        {
          type: 'p',
          text: "The wider permit picture comes from Chapter 154 of the city Code of Ordinances, adopted on August 20, 2013 under the title Fence Regulations. Under that chapter, putting up a fence, swapping one out, or replacing any portion of one calls for a fence permit obtained beforehand from the Development Services Department.",
        },
        {
          type: 'p',
          text: "What the chapter calls a repair is much narrower than everyday usage. Routine upkeep counts only when it swaps out less than twenty feet of material, leaves the scope, location, and size untouched, and uses material matching the original as closely as possible. Cross that boundary, perhaps by replacing an entire panel or section, or by accumulating more than twenty feet of replacement inside a six month window, and the job returns to permit territory.",
        },
        {
          type: 'p',
          text: "Paperwork here is visual. The code expects a survey, or a plot plan drawn to scale, covering the entire parcel and showing exactly where the fence line will run. Development Services reviews that drawing and stamps it, and the installation is then expected to follow the stamped version rather than drifting in the field. City submittal guidance describes a similar packet: the plan or survey, accompanied by drawings or a written description detailed enough to explain the proposed design. One concession exists for replacement fencing on interior lots, where a clear satellite view marking the section being replaced may stand in for the formal plan. Filings and contractor registration move through the CityServe Portal, with registration renewed annually, and whether a separate electrical permit applies gets confirmed for the exact address.",
        },
      ],
    },
    {
      heading: "Where Carrollton sits, and why three counties share one permit desk",
      blocks: [
        {
          type: 'p',
          text: "Ask where Carrollton is and the short answer involves three county names. The Texas State Historical Association locates the city on Interstate Highway 35 East, fourteen miles north of downtown Dallas, spread across Dallas, Denton, and Collin counties.",
        },
        {
          type: 'p',
          text: "The same historical entry groups Carrollton with Addison, Coppell, and Farmers Branch under the Metrocrest name, a cluster of neighboring suburbs sharing a chamber. Belt Line Road and Sandy Lake Road carry traffic through older districts, and gate use follows that commuter rhythm.",
        },
      ],
    },
    {
      heading: "A built out city, in numbers",
      blocks: [
        {
          type: 'p',
          text: "The Census Bureau recorded 133,434 people on April 1, 2020, and its estimate for July 1, 2025 stood at 134,562. QuickFacts lists the land area as 36.66 square miles in the 2020 count. Looking across the 2020 to 2024 span, owner occupants held 58.5 percent of housing units, the household total reached 51,995, an average household contained 2.56 people, and 89.2 percent of people age one or older remained in the same home they had occupied twelve months earlier.",
        },
        {
          type: 'p',
          text: "Translate those statistics into gate enquiries and a pattern emerges. Stable households in established neighborhoods rarely call about a first entrance on empty land, although those projects are gladly taken on. They call because an existing entrance no longer suits the household.",
        },
        {
          type: 'p',
          text: "Carrollton contains many planned communities, and any of them may operate a private design approval process for exterior changes. What applies at a given home gets checked for that specific address, on a track running beside the city process rather than inside it. City permission does not satisfy an association, association permission does not satisfy the city, and assuming either one covers the other is how projects stall after money has been spent.",
        },
      ],
    },
    {
      heading: "Water has a map here, and the map is being redrawn",
      blocks: [
        {
          type: 'p',
          text: "Four drainage basins organize floodplain work across Carrollton: Dudley Branch, Furneaux Creek, Hutton Branch, and Indian Creek. Along the western edge runs the Elm Fork of the Trinity River.",
        },
        {
          type: 'p',
          text: "City staff briefed the council in December 2024 on a floodplain remapping effort, reporting that revised mapping for Furneaux Creek and for Upper Indian Creek had been approved and would take effect during May 2025. Dudley Branch mapping had wrapped up back in 2021. Work on Lower Indian Creek and on Hutton Branch remained under way at the time of that briefing.",
        },
        {
          type: 'p',
          text: "Chapter 154 converts flood awareness into hard placement limits. No fence may occupy ground reserved as a drainage, visibility, access, or maintenance easement unless the city gives authorization. No fence may stand inside a floodway depicted on the FEMA map. No fence may reshape a drainage swale that runs between neighboring lots. Because a driveway gate forms part of the fence line, those limits govern its hinge posts, its sliding track, and its operator pad just as surely as they govern a static panel.",
        },
        {
          type: 'p',
          text: "It describes Special Flood Hazard Areas as land alongside a channel that faces flooding with a one percent probability of being exceeded during any single year, as mapped on Flood Insurance Rate Maps produced by FEMA. It also cautions that each stream and each closed depression possesses a floodplain, that FEMA mapping captures only the larger water bodies, and that a water body absent from those maps may still require evaluation. For construction in or next to a floodplain, the general expectation places the lowest floor no less than two feet above the design flood elevation.",
        },
      ],
    },
    {
      heading: "The front yard rule that redesigns entrances",
      blocks: [
        {
          type: 'p',
          text: "Around the rear and sides of a single family or duplex lot, a fence may climb to eight feet, taking the measurement from finished grade up to the top of the fence body. Decorative touches may rise as much as two feet beyond that body, while posts and finials may poke only four inches past it.",
        },
        {
          type: 'p',
          text: "A residential fence in a front yard may stand no taller than thirty six inches. It may block no more than half of what passes behind it, meaning opacity stays at or below fifty percent. It must keep clear of the visibility triangle. Its posts and its gates may extend no more than four inches above the fence line itself.",
        },
        {
          type: 'p',
          text: "Design therefore adapts. Front entrances tend toward open patterned leaves that preserve sight lines. Some projects move the entrance to a side or rear line, where the eight foot framework governs instead. Others take a specific layout to the city for confirmation on that lot before metal gets cut. Two unusual lot conditions receive their own paragraphs in the chapter. On a key lot, an open fence built from tubular steel or wrought iron, less than half opaque and up to eight feet in height, may approach within five feet of the side property boundary, whereas a more solid fence must respect the front setback line. And where a taller fence runs into a screening wall, the fence must taper down until it matches the wall height across a twenty foot stretch. Corner parcels add the visibility triangle on top of everything else, so a swinging leaf gets checked not only where it rests but also across the arc it travels, since a gate that complies while closed can still intrude while opening.",
        },
      ],
    },
    {
      heading: "What the code says about posts, and why gate posts get extra respect",
      blocks: [
        {
          type: 'p',
          text: "Gate posts work harder than fence posts beside them, since every cycle levers a moving leaf against its footing, so they are sized and set at least to the code pattern for the fence height involved, placed on ground the easement and swale rules leave available, and checked for plumb before an operator is blamed for poor travel.",
        },
        {
          type: 'p',
          text: "Section 154.14 addresses wood fences taller than four feet and calls for posts of galvanized steel measuring at least two and three eighths inches across and fifteen gauge in thickness, or alternatively posts of four by four cedar. Each post sits in a concrete footing at least eight inches across. Spacing and depth then respond to height. Below seven feet, posts may stand as far as eight feet apart, with footings reaching at least twenty four inches down. At seven feet and beyond, spacing tightens to six feet at most and footings deepen to at least thirty six inches. The section also lifts wood clear of the ground, either through a concrete strip running between posts or through a gap of roughly two inches beneath the pickets, a gap a kick board may then cover.",
        },
        {
          type: 'p',
          text: "Texas designated Houston Black as its state soil, and the profile published by the Texas Water Development Board describes a Blackland Prairie series that developed in marls and calcareous clays under grassland cover, spread over roughly one and a half million acres running from north of Dallas down toward San Antonio. The clays in that series expand aggressively. They take in water rapidly while dry and fissured, then admit it only slowly once damp. Swelling and shrinking follow each moisture swing, and the profile flags that very high shrink swell tendency as a known limitation on building sites where the series occurs.",
        },
        {
          type: 'p',
          text: "No honest page can pin a named soil series onto an individual Carrollton address, and parcels near the creek corridors may behave quite unlike upland parcels a few streets away. Tilt a post by a small amount and geometry magnifies the error at the far edge of the leaf: a latch begins missing its catch, a lower edge starts grazing the drive, an operator strains against a load it was never meant to carry.",
        },
      ],
    },
    {
      heading: "Two ways for a leaf to move, tested against real driveways",
      blocks: [
        {
          type: 'p',
          text: "Hinges anchor the leaf to a post, and the leaf sweeps inward through an arc that must be drawn against whatever actually occupies the drive. A curved approach can intersect that arc. So can a garage apron doubling as parking for another vehicle, planting hugging the drive edge, or a slope climbing toward the house that rises to meet the underside of the leaf midway through its swing. Paired leaves meeting at the center halve that arc and suit broad openings where one long leaf would strain its hinges.",
        },
        {
          type: 'p',
          text: "Sliding answers different constraints. The leaf travels sideways, running alongside the fence rather than across the drive, and it demands a straight, unobstructed run roughly matching the width of the opening itself. That run may not cross a drainage swale. It may not borrow an easement strip the city has not authorized. It may not displace shrubs, bins, or vehicles that already live there. When a site genuinely offers that run, the payoff is considerable: the interior of the drive stays open for turning, a climbing drive stops being an obstacle, and a single leaf can cover a generous opening. Rear and alley facing entrances get drawn the same way.",
        },
      ],
    },
    {
      heading: "Electricity, sunlight, and the business of letting people in",
      blocks: [
        {
          type: 'p',
          text: "Entrances on established Carrollton lots tend to sit within a manageable run of the house, so a buried cable fed from the house panel is the default route. That trench has to thread past irrigation lines, established planting, and finished paving without wrecking any of them, and it appears in the quotation as a line of its own rather than being folded invisibly into other figures. Solar takes over where digging would slice through a completed drive, or where the entrance stands far enough from a panel that trenching stops making sense. Panel sizing then considers how heavy and wide the leaf is, how much wind a solid face catches, and how often the gate cycles each day, short winter daylight included.",
        },
        {
          type: 'p',
          text: "Households typically hand remotes to family drivers. A keypad carrying a code that can be changed serves children returning from school, regular cleaners, and delivery drivers who should not receive a permanent credential. App based control and telephone entry help owners admit visitors while away. Sensors watch the leaf path, battery reserve rides through outages, and every regular driver learns the manual release.",
        },
      ],
    },
    {
      heading: "When a pool shares the yard with a driveway",
      blocks: [
        {
          type: 'p',
          text: "A pool demands barrier thinking of its own, distinct from the thinking applied to a vehicle entrance, and nobody should casually assume that a big powered leaf built for cars can double as one side of the pool barrier. The walk through gate, the fence run completing the enclosure, and their hardware get planned together, with pool mesh available for barrier work.",
        },
        {
          type: 'p',
          text: "Under Texas state law, pool barriers across Texas stand at least four feet tall, and their gates close by themselves and latch by themselves. Anything Carrollton itself requires at a particular address gets confirmed for that address while the permit proceeds. Mention the pool at the first conversation, since it can change hardware, fence runs, and the permit packet.",
        },
      ],
    },
    {
      heading: "Entrances that work for a living, and entrances that do not",
      blocks: [
        {
          type: 'p',
          text: "Drive the highway frontage and the older service streets and another Carrollton appears: delivery yards cycling gates from morning to evening, offices and storage sites, schools, churches, and retail frontage taking a constant stream of arrivals. Operators there must be selected for the duty cycle the site will genuinely impose, entry must work by keypad, card, or telephone system for people who arrive without a household remote, and the groundwork must tolerate heavy vehicles swinging across the threshold day after day.",
        },
        {
          type: 'p',
          text: "None of that scale is required to qualify for help, and the quieter end of the spectrum receives the same welcome. One office driveway. A church entrance that bustles twice a week and rests for five days. An agricultural opening at the edge of town. A family gate on a cul de sac, or a gate only project with no fence attached, counts equally. Each starts with a measurement visit at no charge and ends with a written quotation for that entrance alone, and no entrance gets turned away for being small, plain, or worn.",
        },
      ],
    },
    {
      heading: "Putting a motor on what you have, and rescuing what has stopped",
      blocks: [
        {
          type: 'p',
          text: "A large share of Carrollton enquiries open with a leaf already hanging in place. Fitting a motor to a manual gate that remains sound is routine, welcomed work, and the assessment begins with the leaf itself rather than with any equipment brochure. Does it hang level? Does it run true inside its frame? Do its hinges move it freely? Have its posts stayed firm despite years of clay shifting beneath them? A leaf answering yes can generally take an operator, safety devices, and controls as it stands, while a shortcoming gets corrected and priced before machinery is ordered, since motorizing a leaning leaf merely automates the lean.",
        },
        {
          type: 'p',
          text: "Standalone gate work needs no accompanying fence purchase. An entrance may be constructed, converted, or mended entirely on its own. Nor does repair work ask who originally installed the equipment. Gear from this site, from another installer, or from an installer nobody can name all gets the same diagnostic visit, tracing symptoms like dry weather dragging or a drifting latch through hang, posts, and footings before electronics are blamed.",
        },
        {
          type: 'p',
          text: "New gate installations include a one year workmanship warranty in writing. Operators and materials carry the terms their manufacturers provide, and the written quotation maps which term covers which part. Repairs sit apart from that arrangement, since repair work is excluded from the warranty covering new installations and instead carries whatever terms its own quote sets down in writing.",
        },
      ],
    },
    {
      heading: "How the process runs, from enquiry to written figure",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us what stands at the drive today.",
              text: "State whether the opening sits empty, holds a hand operated gate, or relies on powered gear that has become unreliable, and locate it for us: a lot near a creek basin, a corner parcel, a home governed by a planned community, or a working entrance along a busy corridor.",
            },
            {
              title: "Talk it through and set the visit.",
              text: "Your contractor calls within one business day to schedule your free measurement. During that visit the crew records the opening, tests swing and slide options against grade, easements, and sight lines, traces where power could run, and opens the city and association checks attached to that particular address.",
            },
            {
              title: "Decide using a written, itemized quotation.",
              text: "Leaf, operator, electrical or solar work, and groundwork each occupy a separate line, allowing approval of the complete project or staging of its parts. Neither the visit nor the quotation carries a charge.",
            },
          ],
        },
      ],
    },
    {
      heading: "What the written figure is built from",
      blocks: [
        {
          type: 'p',
          text: "Width and height taken on site, the condition of the posts expected to carry the leaf, and the concrete supporting those posts, including the footing logic the city code itself spells out. Every build earns its figure from its own site rather than from any citywide average, because no such verified average appears on this page.",
        },
        {
          type: 'p',
          text: "Five materials, and only five, feed the calculator: cedar, iron, pipe, pine, and pool mesh. Iron suits an open leaf that keeps views passing through the entrance, a quality the front yard and key lot provisions frequently reward. Pipe suits a plain, sturdy leaf guarding a working or agricultural opening. Mounting cedar or pine on a steel frame pairs comfortably with the wood fence lines common across Carrollton. Pool mesh performs the barrier role covered earlier.",
        },
        {
          type: 'p',
          text: "Machinery completes the build: an operator class matched to the leaf and its workload, safety sensors, battery reserve, whichever entry controls suit the household or business, and the route power follows, by trench or by solar panel at the gate line.",
        },
      ],
    },
    {
      heading: "Keep reading around the site",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Carrollton fencing overview",
              href: "/carrollton",
              text: "fences, gates, and repairs in the city.",
            },
            {
              label: "Residential fencing in Carrollton",
              href: "/carrollton/residential-fencing",
              text: "yards, corners, and creek basin lots.",
            },
            {
              label: "Fence permits in Carrollton",
              href: "/carrollton/fence-permits",
              text: "permit triggers, the plot plan packet, and the electrical question.",
            },
            {
              label: "Automatic gates across the region",
              href: "/automatic-gates",
              text: "layouts, operators, and power choices.",
            },
            {
              label: "Choosing a fence company",
              href: "/fence-companies-near-me",
              text: "what an itemized quotation separates out.",
            },
            {
              label: "Commercial fencing in Carrollton",
              href: "/carrollton/commercial-fencing",
              text: "frontages, yards, and busy entrances.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Carrollton owners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Could our powered entrance end up needing electrical approval on top of the fence permit?",
              a: "Possibly. The application form itself warns that an automatic gate may require a separate electrical permit, and it asks whether the electrical work will be handled by the owner or by an electrical contractor. The permit combination applying to your project gets confirmed for your exact address as the track proceeds.",
            },
            {
              q: "Why can we not simply place a tall solid gate across our front drive?",
              a: "Because the front yard provisions cap a residential fence at thirty six inches, limit opacity to fifty percent, and protect the visibility triangle, while rear and side yards are allowed to reach eight feet. Front entrances consequently take open styles, relocate to a side or rear line, or go to the city for confirmation before fabrication begins.",
            },
            {
              q: "Last spring we swapped out a handful of damaged boards. Should that have been permitted?",
              a: "In all likelihood not, provided the job matched the chapter definition of a repair: under twenty feet of material replaced, no alteration to scope, location, or size, and replacement material matching what was there before. Anything larger belongs in permit territory.",
            },
            {
              q: "Our hand operated gate is sturdy but hard work to move. Is conversion realistic?",
              a: "Yes, and conversion work is welcomed. The leaf needs to hang true on sound hinges, travel straight within its frame, and rest on posts that ground movement has not loosened. Any shortcoming gets identified during the measurement and priced before an operator is ordered.",
            },
            {
              q: "The firm that installed our gate years ago is unknown to us. Does that block a repair?",
              a: "No. Repair visits cover gates supplied through this site, gates fitted by a different installer, and gates whose installer nobody can identify anymore. A repair follows the terms written into its own quote, distinct from the one year workmanship warranty in writing that applies to new gate installations.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Start my Carrollton gate plan",
          micro: "Free, and no obligation. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why no price appears on this page",
      blocks: [
        {
          type: 'p',
          text: "Contrast a lone leaf sitting a short trench away from the house panel with paired leaves spanning a wide frontage. Add a solar slider routed clear of a drainage easement, a straightforward motor conversion, and a commercial entrance cycling throughout the working day. Those are five separate builds wearing one label. Run your own numbers through the calculator, picking from the five materials it handles, to develop one price for your fence. The measurement visit then verifies the measurements for a written figure built around your opening and your ground.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Automatic gates around Carrollton",
    groups: [
      {
        label: "Gate work in the towns around Carrollton",
        links: [
          { label: "Coppell", href: "/coppell/automatic-gates" },
          { label: "Farmers Branch", href: "/farmers-branch/automatic-gates" },
          { label: "Addison", href: "/addison/automatic-gates" },
          { label: "Dallas", href: "/dallas/automatic-gates" },
          { label: "Irving", href: "/irving/automatic-gates" },
          { label: "Lewisville", href: "/lewisville/automatic-gates" },
          { label: "Plano", href: "/plano/automatic-gates" },
          { label: "Richardson", href: "/richardson/automatic-gates" },
          { label: "Grapevine", href: "/grapevine/automatic-gates" },
          { label: "The Colony", href: "/the-colony/automatic-gates" },
        ],
      },
    ],
  },
};

export const denisonRepair: SeoPage = {
  slug: "denison/fence-repair",
  breadcrumbLabel: "Fence Repair in Denison",
  metaTitle: "Fence Repair in Denison, TX | Fences Texas",
  metaDescription: "Denison, TX fence repair for cracking clay, chalk that shortens post holes, and lines draining toward Lake Texoma and the Red River. The 20 foot permit trigger, the 8 foot ceiling, and the front fence rule checked for your address.",
  businessDescription: "Fences Texas matches Denison property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Denison",
    description: "Fence repair in Denison, Texas, for cracking clay, chalk that shortens post holes, and lines draining toward Lake Texoma and the Red River, with the 20 foot permit trigger, the 8 foot ceiling, and the front fence rule checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Denison",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Denison, Texas",
      blocks: [
        {
          type: 'p',
          text: "Up in Grayson County, hard against Oklahoma and the Red River, Denison grew up as a railroad town and is adding people again. Lake Texoma sits northwest, held back by Denison Dam. Inside town, plenty of lines have stood for years on settled lots. Toward the edges, younger fences on fresh ground are already learning what local soil does.",
        },
        {
          type: 'p',
          text: "According to the Texas Department of Transportation, its US 75 effort covers both US 75 and US 82 through Sherman and Denison here in Grayson County. Shops and work yards cluster along those corridors, though most repair calls come from yards behind houses.",
        },
        {
          type: 'cta',
          label: "Book my Denison repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why water movement matters before any board comes off",
      blocks: [
        {
          type: 'p',
          text: "Start with the reservoir, because its scale explains the terrain. Records from the Texas Water Development Board say Texoma came into being when Denison Dam was built across the Red River, with the structure touching Bryan County in Oklahoma and Grayson County in Texas, right along the state border. Planners placed the dam roughly five miles northwest of town. Measured along the river, that spot lies 726 miles upstream from where the Red finally empties.",
        },
        {
          type: 'p',
          text: "Crews began work on the dam, its spillway, and its outlet works in August 1939 and finished in February 1944. Flood control operations had begun a month earlier, in January 1944.",
        },
        {
          type: 'p',
          text: "Throughout the year, the conservation pool moves between 615 and 619 feet above mean sea level. A 2002 survey put conservation storage at 2,516,232 acre feet, spread across 74,686 acres at an elevation of 617 feet. Behind the dam, the controlled drainage basin covers roughly 39,719 square miles.",
        },
        {
          type: 'p',
          text: "Closer to town, Texas Parks and Wildlife describes Eisenhower State Park as sitting northwest of Denison along the Texoma shoreline. The agency notes the site covers 463.1 acres, was secured in 1954 by lease from the Army Corps of Engineers, and welcomed visitors starting in 1958. Anyone who has walked its rocky bluffs has seen a hint of the hard material waiting below some local yards.",
        },
        {
          type: 'p',
          text: "That shows up lot by lot. Where runoff lingers, lower boards stay wet long after a storm, posts sit in softened earth, and flowing water scours bases and deposits soil against boards downhill. The person measuring a job therefore traces how each run sheds water, because rebuilding along the same drainage path usually brings the same failure back.",
        },
      ],
    },
    {
      heading: "High ground first: chalk that stops a hole short",
      blocks: [
        {
          type: 'p',
          text: "On a ridge lot, digging can change character within a couple of feet. Federal soil scientists describe the Howe series as moderately deep and well drained, with moderate permeability. It developed in weakly cemented chalk layered with marl dating to the Upper Cretaceous, on uplands ranging from gently sloping to strongly sloping.",
        },
        {
          type: 'p',
          text: "Local roots run deep for this series. Its type location sits in Grayson County, southeast of Sherman. Surveyors formally established Howe here in 1977. Across a typical profile, the solum extends only 20 to 40 inches. Clay makes up somewhere between 30 and 45 percent of the material overall.",
        },
        {
          type: 'p',
          text: "Depth to chalk is the detail fence crews care about most. In the profile scientists use as typical, weakly cemented platy chalk appears near 26 inches down. Dry, that layer feels hard. Add moisture and a spade can slice through it. Go deeper still and it turns more solid, with fewer fractures to work through.",
        },
        {
          type: 'p',
          text: "A post set into that profile bottoms out early, not from laziness but because chalk intervened, leaving a shallow socket with limited grip. Wind and repeated gate swings gradually tip the assembly. A sound fix must earn holding power differently, working into fractured material or shaping a footing suited to what is actually there.",
        },
      ],
    },
    {
      heading: "Low ground next: clay that opens up as it dries",
      blocks: [
        {
          type: 'p',
          text: "Drop off the ridge and another profile takes over. The Sanger series, as the United States Department of Agriculture outlines it, is very deep and well drained, yet permeability is very slow. It formed from clayey marine sediments spread across broad uplands. From surface to bottom, texture stays clay or silty clay.",
        },
        {
          type: 'p',
          text: "Clay accounts for 40 to 60 percent of Sanger material, and its solum runs from 60 inches to well beyond 80 inches thick. Movement here comes from the clay itself as moisture comes and goes.",
        },
        {
          type: 'p',
          text: "Dry spells make that movement visible. Federal notes record surface cracks measuring one to three inches across, running deeper than 20 inches when conditions turn dry. Slickensides, the polished surfaces left by soil shifting against itself, begin somewhere between 16 and 24 inches down. Rain behaviour flips with moisture too. Cracked and dry, the ground takes water in quickly. Wet and swollen shut, it accepts water very slowly.",
        },
        {
          type: 'p',
          text: "Homeowners see that cycle each summer. Spring moisture swells clay tight around a post, heat dries the profile and shrinkage opens a gap beside the footing, and seasons of that motion make looseness permanent. Gates stop meeting latches, corners drift out of plumb, and a run straight in March can look wavy by August. A lasting reset shapes the new footing with that seasonal movement in mind, rather than reusing the loose hole.",
        },
        {
          type: 'p',
          text: "Sometimes both stories meet on a single property. The low rear line may sit in deep, cracking clay while a high corner hits chalk at spade depth. Quoting those stretches as though the ground were identical would hide the real work. A written estimate therefore breaks the job apart by stretch, matching method and figure to the soil under each part.",
        },
        {
          type: 'pull',
          text: "One Denison street can hold two opposite headaches, clay pulling away from posts down low and chalk cutting holes short up high, which is why the fix changes from one end of a fence to the other.",
        },
      ],
    },
    {
      heading: "A city adding people while most neighbours stay",
      blocks: [
        {
          type: 'p',
          text: "Population numbers frame who owns these fences. The Census Bureau recorded 24,479 people living in Denison on April 1, 2020. By July 1, 2025, its estimate had climbed to 26,822. Compared with the April 1, 2020 estimates base, that represents growth of 9.6 percent.",
        },
        {
          type: 'p',
          text: "Housing figures add texture. Between 2020 and 2024, the city counted 10,386 households. Owner occupied units made up 58.6 percent of housing during that same span. Land area in the 2020 count totalled 28.61 square miles. Stability stands out in another line: 83.8 percent of residents age one and older had remained in the same home as the year before.",
        },
        {
          type: 'p',
          text: "Two groups emerge from those statistics. Long term owners renew one side this year and a gate the next as their lines age. Newer arrivals on the growing fringe own younger fences meeting first post and gate failures. A proper inspection covers the entire perimeter either way, because neighbouring sections often share soil, age, and exposure.",
        },
      ],
    },
    {
      heading: "How an inspection reads a tired fence",
      blocks: [
        {
          type: 'p',
          text: "Attention goes first to the hidden zone at grade, where soil, moisture, and wood meet. Fingers probe each post base for fibres gone soft and crumbly, a shoulder shove tests resistance, and any separation between timber and earth gets noted.",
        },
        {
          type: 'p',
          text: "Rails come next, squeezed for hidden softness and sighted for bowing that lets pickets wander. Pickets are assessed near the end, checked for splits, warping, and decay near their bottom tips where sprinklers hit and leaves pile up.",
        },
        {
          type: 'p',
          text: "Corners deserve separate treatment, since each corner anchors runs pulling in two directions and weakness there distorts everything attached. Posts below a grade break shoulder extra load, and angle points gather stress. Each suspect spot gets tested and noted, letting a quote distinguish a fence needing only boards from one whose skeleton must be rebuilt first.",
        },
      ],
    },
    {
      heading: "Counting feet decides whether Denison wants a permit",
      blocks: [
        {
          type: 'p',
          text: "City rules here hinge on length, not on what share of a fence you touch. Guidance from Denison Planning and Zoning says a permit is needed in three situations: building a fence for the first time, replacing one that already exists, and repairing an existing fence when the work involves 20 feet or more. Getting that permit means filing a permit application plus a site plan. That plan shows where the fence sits and gives dimensions tying it to property lines and to other structures nearby.",
        },
        {
          type: 'p',
          text: "A second city source approaches the boundary from below. The Building Inspection Division list explains that building or replacing a fence does need a permit, while a permit is not needed for alterations, additions, or changes covering a section measuring 20 feet or less. Put side by side, the two statements leave a small overlap right at the 20 foot mark, so nobody should guess from a web page alone.",
        },
        {
          type: 'p',
          text: "Swapping a handful of boards or fixing one gate will frequently fall short of the threshold. Add a complete side, a long back run, and a second damaged area, and combined footage can push past it. Since the tally depends on total feet involved, the free visit measures all runs and does the arithmetic for your address before digging starts.",
        },
      ],
    },
    {
      heading: "Height limits, plus a stricter rule up front",
      blocks: [
        {
          type: 'p',
          text: "Those same city answers cap how tall any fence may stand. Eight feet is the overall maximum height allowed. Location changes the answer near the street. Any fence extending past the front of a house or a business faces a tighter ceiling: four feet at most, and its design must remain 50 percent open.",
        },
        {
          type: 'p',
          text: "Repairs can stumble into a violation unintentionally. Levelling a stepped run by its highest panel, matching a taller neighbouring fence, or closing in a front section that used an open pattern can leave rebuilt work too tall or too solid for its position. Finished height and front openness are therefore checked against real ground level before work is approved.",
        },
        {
          type: 'p',
          text: "One gap deserves honesty. Beyond those city answers, this page makes no claim about a Denison material schedule, because no fuller official material text covering Denison, Texas was verified while preparing it. If an old patch turns out to be something never meant for fencing, the measurement will flag it and the written figure will substitute a legitimate fence material. No city rule gets invented to justify that swap.",
        },
      ],
    },
    {
      heading: "Pool gates are safety hardware, not decoration",
      blocks: [
        {
          type: 'p',
          text: "Add a swimming pool to a Denison yard and the surrounding barrier takes on a legal job. State law across Texas sets the baseline. A pool barrier must reach at least four feet in height. Its gates must close on their own and latch on their own.",
        },
        {
          type: 'p',
          text: "That standard exposes faults a glance misses. A gate someone must drag shut fails, as does a latch catching only after the leaf is lifted into alignment, even when panels look tidy. Calls about pool gates, worn hinges, tired latches, and torn mesh panels therefore form a distinct category, and any one can constitute the whole job.",
        },
      ],
    },
    {
      heading: "Gate failures follow the post, not the handle",
      blocks: [
        {
          type: 'p',
          text: "Look at enough Denison gates and patterns repeat, though each has its own cause. On level clay lots, the familiar complaint is sag, traced back to a hinge post loosened by shrinking soil. On sloping ground, wide driveway leaves twist out of square and start to bind or gap. Out on bigger parcels heading toward the lake, long entry gates drag across the ground because the post carrying them went in shallow above chalk and gradually leaned under repeated swinging.",
        },
        {
          type: 'p',
          text: "Fixing them happens in causal order. Hardware gets inspected first and worn pieces called worn, but adjusting hardware bolted to a moving post accomplishes little, so that post is made solid before the leaf is touched. Then the frame is squared, bracing snugged, and latch realigned so the leaf shuts under its own weight and stays shut.",
        },
        {
          type: 'p',
          text: "Scale is no barrier to booking such work. A narrow side gate counts. So does a double driveway arrangement, a pool entry, or a broad commercial entrance. Each one qualifies for a free measurement and a figure put in writing.",
        },
      ],
    },
    {
      heading: "Plenty of jobs never touch a wooden picket",
      blocks: [
        {
          type: 'p',
          text: "Denison repair work extends well past cedar and pine boards. Metal runs protect business frontage along the highways, guard lots backing onto open land, and surround pools where visibility is preferred. Cause matters: a cracked weld needs one remedy, a joint pulled apart by heaving clay another, and a section shoved out of line by a vehicle a third.",
        },
        {
          type: 'p',
          text: "Larger edge parcels bring another familiar sight: pipe construction dividing pasture, forming holding pens, and marking long boundaries where gates open daily. Bent pipe, a post surrendering its grip, or a gate hanging crooked on a pipe line all fall squarely within ordinary repair work, judged on their own merits. Mesh panels around pools also tear or go slack, and replacing just one damaged panel can be the entire assignment. For the online estimator, the material list stays deliberately short, covering cedar, iron, pipe, pine, and pool mesh, with nothing beyond those five.",
        },
      ],
    },
    {
      heading: "When an association or the county also gets a vote",
      blocks: [
        {
          type: 'p',
          text: "City approval is not always the only approval in play. Certain addresses answer to a homeowners association on top of municipal rules. Other properties near the city edge fall under Grayson County jurisdiction instead of Denison. Community level rules vary so much from street to street that this page names no internal standard for any specific neighbourhood.",
        },
        {
          type: 'p',
          text: "The measurement instead sorts it out address by address, verifying which jurisdiction controls that property and whether association review applies. That mirrors the city Building Inspection Division, which directs owners to check with their association about deed restrictions and covenants.",
        },
      ],
    },
    {
      heading: "Three scopes cover almost every decision",
      blocks: [
        {
          type: 'p',
          text: "Homeowners usually end up choosing among three sizes of job. Smallest is a targeted fix, appropriate when supports remain solid and harm stays confined to one spot: a corner clipped by a vehicle, a brief cluster of split pickets, or a lone gate leaf that has dropped out of square.",
        },
        {
          type: 'p',
          text: "Middle ground is rebuilding a single side. That fits when one exposure has deteriorated faster than the rest, perhaps because it stands in the wettest soil on the lot or because its posts were set shallow where chalk rises. Largest is complete replacement, which enters the discussion once post trouble appears repeatedly along the whole perimeter. Hanging fresh boards on supports that keep shifting merely postpones the expense, producing a brief improvement followed by another bill.",
        },
        {
          type: 'p',
          text: "Paperwork draws one more line between those paths. New fence installations carry a promise that repair work does not: a workmanship warranty lasting one year, provided in writing, covering the new installation. Repair jobs sit outside that coverage, plainly excluded from it, and instead rely on whatever terms appear in their individual written quote. If the decision feels close, a single visit can put figures for both repairing and replacing in front of you for comparison.",
        },
      ],
    },
    {
      heading: "Businesses and small household jobs both belong here",
      blocks: [
        {
          type: 'p',
          text: "Commercial callers receive the same welcome as homeowners. Along US 75, US 82, and the feeder streets connecting them, companies depend on yards that stay secured overnight, service gates cycling open and closed through the workday, and frontage fencing that shapes what customers think before they reach the door. One crushed yard panel, a gate refusing to lock at closing time, or a perimeter run knocked out of line all qualify as routine assignments, whether the job involves one gate or an entire perimeter.",
        },
        {
          type: 'p',
          text: "Household work keeps equal footing. One board can be the job, as can a brief section, a gate only visit, or a single mesh panel by a pool. Size never disqualifies a project, and neither does commercial use.",
        },
      ],
    },
    {
      heading: "Keep reading before you book",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Denison city page",
              href: "/denison",
              text: "the full range of fence services available across the city, collected together.",
            },
            {
              label: "Denison residential fencing",
              href: "/denison/residential-fencing",
              text: "planning brand new fences for houses in Denison.",
            },
            {
              label: "Denison fence permits",
              href: "/denison/fence-permits",
              text: "municipal permit rules explored on a dedicated page.",
            },
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "factors that move a repair estimate up or down.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "ways to compare providers serving this metro.",
            },
            {
              label: "Denison commercial fencing",
              href: "/denison/commercial-fencing",
              text: "fencing and gate work tailored to Denison companies.",
            },
          ],
        },
      ],
    },
    {
      heading: "How a Denison repair moves from call to written figure",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us what you are seeing.",
              text: "Maybe a leaf scraping its apron, a gap appearing beside a post during dry weather, a corner tilting downhill, or storm debris scattered along one run.",
            },
            {
              title: "Talk through timing on the callback.",
              text: "Your contractor calls within one business day to schedule your free measurement. During that visit every run gets measured, each post base gets tested, soil and drainage get noted stretch by stretch, and permit footage plus height questions get resolved for your address.",
            },
            {
              title: "Choose using a document, not a pitch.",
              text: "Figures arrive in writing, organised by category of work, leaving the decision entirely with you: tackle everything together, handle the failed portion first and stage the remainder, or compare a repair total against a replacement total gathered on the same visit.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Denison fence owners put to us",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Will my repair carry a warranty?",
              a: "It will not carry the new installation warranty. That coverage, a workmanship promise of one year given in writing, attaches only when a fence is newly installed, and repair work is excluded from it. Your repair instead follows the terms spelled out in its own quote, with that exclusion shown openly on the document before you sign off.",
            },
            {
              q: "What opened the space beside my post during summer?",
              a: "Blame the Sanger cycle if your lot sits on that clay. Federal documentation for the series puts clay content at 40 to 60 percent and describes dry season cracks one to three inches wide plunging beyond 20 inches. Soil pulls back from the post while drying, then swells inward again once moisture returns, and seasons of that motion loosen the fit. Resetting the post with a footing designed around that movement is the remedy.",
            },
            {
              q: "Pale rock stopped my digger early. Should I worry my lot is odd?",
              a: "Ridge properties run into this routinely. Howe, the series federal surveyors established in Grayson County in 1977 for these chalk uplands, typically meets weakly cemented platy chalk near 26 inches, beneath soil only 20 to 40 inches deep. Shallow holes there leave posts with weak purchase. Remedies focus on gaining depth within fractured chalk or building a footing that grips the material actually present.",
            },
            {
              q: "At what point does Denison require a permit for repair work?",
              a: "Length controls the answer. City guidance requires permits when building new fencing, when replacing an existing fence, and when repairing an existing fence across 20 feet or more. Applicants submit a permit application together with a site plan marking fence location and dimensions relative to property lines and nearby structures. Brief jobs often remain below the threshold, yet total feet involved govern, so every run gets measured and the calculation is done for your address.",
            },
            {
              q: "What height limits apply if part of my fence gets rebuilt?",
              a: "City answers set eight feet as the maximum for fences generally. Move past the front of a house or business and the ceiling drops to four feet, with the fence required to stay 50 percent open. Raising a section to match a neighbour or rebuilding a front portion as a solid panel could breach the rule governing that spot, which is why height and openness get verified against actual grade and position during the visit.",
            },
            {
              q: "Could one gate alone justify a visit?",
              a: "Absolutely. A side gate by itself qualifies, as does a driveway gate whose post needs resetting before its leaf can be squared, a pool gate that no longer latches unaided, one lone board, a brief section, or a single mesh panel. Every such job starts with a free measurement and finishes with figures in writing.",
            },
            {
              q: "Are business properties handled too?",
              a: "Yes, whatever the scale. Enclosures for delivery yards along the highway corridors, service gates opening throughout the day, metal runs across a storefront, and complete commercial perimeters all count as standard repair work, measured at no charge and quoted in writing just as residential jobs are.",
            },
            {
              q: "Which materials can the online estimator price?",
              a: "The estimator handles five materials in total: cedar, iron, pipe, pine, and pool mesh. During the visit the contractor confirms which option suits your existing fence, your soil conditions, and any city standards affecting your property.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my Denison repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "What shapes the number on a Denison repair",
      blocks: [
        {
          type: 'p',
          text: "You will find no total printed here, deliberately. Photographs alone cannot reveal the conditions that determine a Denison figure, so publishing a number would amount to dressing a guess up as a commitment. Support work dominates the maths. Extracting a failed post, resetting it to resist clay shrinkage, or coaxing a footing down through chalk all demand labour that swapping surface boards never involves. Soil type widens the spread further, since a footing wrestled into fractured chalk and one rebuilt inside deep clay represent very different amounts of effort under the same label.",
        },
        {
          type: 'p',
          text: "Matching material already standing affects the total. Gate work costs more when a leaf needs reframing or a post resetting than when a latch tweak suffices. Gradient, drainage fixes, footage reaching the 20 foot permit zone, and debris removal also enter the calculation.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Denison",
    groups: [
      {
        label: "Repair pages for the towns around Denison",
        links: [
          { label: "Nearby communities with their own repair pages include Sherman", href: "/sherman/fence-repair" },
          { label: "Pottsboro", href: "/pottsboro/fence-repair" },
          { label: "Howe", href: "/howe/fence-repair" },
          { label: "Van Alstyne", href: "/van-alstyne/fence-repair" },
          { label: "Whitesboro", href: "/whitesboro/fence-repair" },
          { label: "Gainesville", href: "/gainesville/fence-repair" },
          { label: "Tioga", href: "/tioga/fence-repair" },
          { label: "Gunter", href: "/gunter/fence-repair" },
          { label: "Collinsville", href: "/collinsville/fence-repair" },
          { label: "Bells", href: "/bells/fence-repair" },
        ],
      },
    ],
  },
};

export const irvingGates: SeoPage = {
  slug: "irving/automatic-gates",
  breadcrumbLabel: "Automatic Gates in Irving",
  metaTitle: "Automatic Gates in Irving, TX | Fences Texas",
  metaDescription: "Powered gates for Irving homes and work sites, from older streets south of Irving Boulevard to Las Colinas in the north and yards near the airport, with conversions of hand operated gates and repair visits for equipment installed by any firm, verified for your own address.",
  businessDescription: "Fences Texas matches Irving property owners with a local gate contractor. You describe the entry once, he measures the opening and quotes it in writing, and you decide.",
  schemaService: {
    name: "Automatic Gate Installation in Irving",
    description: "Automatic gate installation in Irving, Texas, for older streets south of Irving Boulevard, Las Colinas in the north, and yards near the airport, with the city fence handout rules on gate drawings, swing direction, and sliding gate placement checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Irving",
  serviceType: ServiceType.AutomaticGates,
  showPartnerProof: true,
  sections: [
    {
      heading: "Automatic gates in Irving, Texas",
      blocks: [
        {
          type: 'p',
          text: "Two forks of the Trinity River frame this city. The Elm Fork runs along one edge, the West Fork along another, and State Highways 183 and 114 cross the ground in between. Within those boundaries a powered entrance might guard a modest house drive, a lot beside a Las Colinas canal, a busy corner, or a service yard that opens before dawn. Calling all four by the same name hides how different they are. Good planning ignores the label and studies the opening itself: its width, its slope, the soil holding its posts, and the city paperwork tied to that parcel.",
        },
        {
          type: 'cta',
          label: "Book my Irving gate measure",
          micro: "No charge and no commitment. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "A settled population in a big footprint",
      blocks: [
        {
          type: 'p',
          text: "Federal counters recorded 256,684 Irving residents at the Census taken on April 1, 2020. Five years later the Census Bureau put the figure at 257,076 in its July 1, 2025 estimate, barely higher, spread over a land area the Census lists at 66.98 square miles. Owner occupied homes made up 38.1 percent of housing across the 2020 to 2024 Census figures, households numbered 94,845, and the average household held 2.69 persons. For gate work, flat growth in a large city points one way: plenty of entrances already exist, and owners ask about fixing, motorizing, or replacing them about as often as building from bare ground.",
        },
        {
          type: 'p',
          text: "Scale arrived in a single decade. The Texas State Historical Association notes that Dallas Fort Worth Airport took shape along the western edge of Irving during the 1970s, while work began in the same period on Las Colinas, a planned community of homes and businesses on the northern side. Airport activity filled the west with yards and service drives that cycle their gates constantly. Las Colinas added planned streets, water features, and a layer of association review on top of the city file.",
        },
      ],
    },
    {
      heading: "Heights first, then drawings, then what the fence may be built from",
      blocks: [
        {
          type: 'p',
          text: "Most owners ask about height before anything else, so start there. Irving ordinance excerpts, taken from ordinance 2018-10044 and reproduced in the city handout, set the front yard ceiling at forty eight inches, and a front fence must also let at least fifty percent visibility pass through it. Behind the front yard line the limits loosen: eight feet in rear and side yards within a residential district, ten feet where the district is non residential. A leaf inherits the rule for the yard it stands in, which pushes tall solid designs toward the back of the lot. Owners of reverse frontage lots face an extra setback, because where a side yard borders a street and adjoins a neighbour front yard, the fence line has to sit fifteen feet or more from the side property line, enough to shift where a side drive entrance can go.",
        },
        {
          type: 'p',
          text: "Two further figures come from secondary summaries of the same code chapter rather than from the handout itself, so treat them as planning figures to confirm for your address. Those summaries say posts and gate tops may project no higher than six inches beyond the fence top. They also describe the corner vision triangle, formed where two street right of way lines meet and running thirty five feet along each one, with fencing inside it limited to thirty inches and held to the same fifty percent visibility standard.",
        },
        {
          type: 'p',
          text: "Drawings come next. The Inspections Department residential fence handout, updated in June 2025, opens with two requirements: any new fence or replacement fence needs a permit, and whoever contracts the work has to be registered with the city. Its submission list includes an application, plus a site plan marking where fencing will sit and showing nearby street intersections, roads, highways, alleys, and driveways, together with the corner visibility range whenever one applies. Elevations must state fence height and name the materials. Where footings are involved, structural plans with sections and footing details join the set.",
        },
        {
          type: 'p',
          text: "Within that set, gates get individual attention. Each gate location appears on the site plan. For a driveway gate the plan records how far the leaf stands from the property line and, if the leaf swings, which direction it travels. Two siting rules follow. Nothing may push into the city right of way, whether fence or gate. A sliding leaf belongs inside the fence line rather than on the alley side, and existing encroachments have to come out. Once building ends, somebody calls for the closing check: the contractor or the homeowner requests the final inspection.",
        },
        {
          type: 'p',
          text: "Materials close out the city file. Wood fencing, new or replacement, stands on metal posts in Irving. The only exception lets a replacement fence keep wood posts if intermediate metal posts reinforce them. On a gate this rule works in the owner favour, since the hinge post absorbs both leaf weight and operator push, and metal handles that duty well. Masonry brings its own conditions: above four feet tall it follows a design from a registered engineer or a registered architect. Overall fence thickness stops at twenty four inches, and no column or post may be wider than twenty four inches. Somewhere along the line there must also be a gate or other opening at least three feet wide. Then there is the banned list, and it is long: rope and string, wire products like chicken wire and hog wire, barbs, broken glass, chain, netting, corrugated metal panels the city has not approved, galvanised sheet metal, plywood, fiberglass panels, anything manufactured for some purpose other than fencing, anything that electrifies a fence, slats woven into chain link, and mesh screening fixed to residential fencing. Association review is a different matter. This page assigns no rule to Las Colinas or to any other community by name. What governs your lot gets confirmed address by address, and a city permit leaves any association approval as a separate question.",
        },
        {
          type: 'pull',
          text: "Irving asks for gate position, clearance from the property line, and swing direction on the permit drawing itself, which is why layout decisions happen on paper long before digging starts.",
        },
      ],
    },
    {
      heading: "Lines you cannot cross, water you cannot ignore, and soil that will not sit still",
      blocks: [
        {
          type: 'p',
          text: "Placement limits hide in the ordinance excerpts and they catch projects late when nobody reads them early. Public property is off limits completely: no fence, post, brace, or guy wire may sit on it or jut over it. A fence line may not block utility lines, and it may not disturb normal drainage either. Putting masonry, or any pier supported fence, inside a utility easement takes written permission from the city engineer first. Even with permission, the owner carries the risk, because if the utility company later wants the fence gone, removal happens at owner expense. Walking the easements during the measurement visit costs little; discovering one with a crew on site costs plenty.",
        },
        {
          type: 'p',
          text: "Water runs through the planning picture too. Reporting from the city stormwater program explains that four Flood Control Districts between them have master planned the majority of Irving for fully developed flows, and that floodplain along both river forks keeps being converted into park land. Creeks feed that network, Bear Creek among them in the southern part of the city, and parcels near those channels tend to hold moisture longer and carry drainage easements behind rear fences that look ordinary from the street. Wet ground rarely cancels a project. It decides post placement, it can trigger the city engineer permission described above, and it determines whether the pad under an operator stays solid after a soggy spring.",
        },
        {
          type: 'p',
          text: "Underneath everything sits the soil question. Houston Black, the Texas State Soil, gets its profile from the Texas Water Development Board: calcareous clays and marls formed beneath prairie grass, dark from the surface down through the subsoil. Cracked and dry, it drinks water fast through the fissures. Wet, it seals itself, swelling until water barely moves at all. Soil scientists worldwide treat this series as the classic Vertisol, and the profile warns that very high shrink swell potential commonly limits building sites across the metropolitan areas where the soil occurs. Irving stands near the western margin of that prairie belt, with river deposited ground layered along its forks, so upland parcels deserve a moving clay assumption until the visit proves otherwise, while low parcels near creeks add damp soil and drainage checks to the same visit.",
        },
      ],
    },
    {
      heading: "Alleys, short runs, and picking a travel pattern that fits",
      blocks: [
        {
          type: 'p',
          text: "Older Irving streets often serve houses from an alley at the back, and the city sliding rule suits that pattern neatly, provided the run exists. A slider needs clear space inside the lot roughly equal to the opening width, free of the garage wall, stored bins, and any pedestrian gate crossing its path. Swinging leaves at an alley opening ask for something else: an arc inside the yard that stays empty, with swing direction marked on the permit plan. When a lot offers neither a clean run nor a clean arc, the answer is usually geometric. Split the opening between two shorter leaves, or shift the gate line to a wider part of the drive.",
        },
        {
          type: 'p',
          text: "Front drives bring different trade offs. Sliding travel handles width gracefully, keeps vehicles out of any swing path, and copes with a drive rising away from the street, since the leaf rolls sideways instead of climbing. Swinging travel wins where side space is spoken for and the ground inside the arc lies flat enough for a leaf to pass without scraping. Wind deserves a mention either way. A solid leaf catches weather like a sail, so hinge strength, post sizing, and operator capacity all need specifying with that full face in mind.",
        },
      ],
    },
    {
      heading: "Feeding power to an entrance far from the panel",
      blocks: [
        {
          type: 'p',
          text: "Distance decides how hard the electrical work gets. Compact older lots may place the panel a short cable run from the drive. Sprawling lots and working yards can strand an entrance far from the nearest building. Because routes differ so much, the electrical path gets measured along the ground it will actually cross and quoted as a line of its own, instead of being buried inside an operator price. Buried cable stays simple while the route crosses diggable ground; every slab of concrete along the way adds work.",
        },
        {
          type: 'p',
          text: "Solar earns consideration exactly where trenching hurts most: an alley gate far from the house panel, or a working entrance with no handy building to draw from. There, a panel at the gate charges batteries, and the operator lives off stored energy. Sizing that setup means counting daily cycles honestly and planning for short winter days, not for a bright week in summer.",
        },
        {
          type: 'p',
          text: "Two safeguards apply whatever feeds the operator. Sensing equipment must halt the leaf, or send it backward, when a person, a pet, or a vehicle enters its path. Reserve power must carry the gate through outages, and a manual release must let people move the leaf by hand, demonstrated to regular users before the crew leaves.",
        },
      ],
    },
    {
      heading: "A motor for the gate standing there today",
      blocks: [
        {
          type: 'p',
          text: "Hand operated gates went up all over Irving decades before powering them crossed any mind. Adding a motor to one is routine work, gladly taken on, and it begins by judging the gate as a piece of structure. Look at how the leaf hangs: level or sagging. Look at the hinges: carrying the weight cleanly or straining. Push hard on the posts: solid or giving. Check the latch: meeting its keeper or drifting past it. In soil that moves, post creep announces itself at the latch first.",
        },
        {
          type: 'p',
          text: "Failing one check rarely ends the conversation. Correct the fault, price the correction openly, and the gate can usually take power afterward. What a motor cannot do is straighten a lean; it will repeat that lean thousands of times. Replacement projects get help from the city rulebook here, because swapping a wood fence means its gate posts go metal anyway. And none of this requires a fence project alongside it. Gate only work stands alone: build an entrance, convert one, or repair one, with no other work attached.",
        },
      ],
    },
    {
      heading: "Faults that start underground, and how repair visits sort them",
      blocks: [
        {
          type: 'p',
          text: "Repair calls in a settled city follow a recognisable script. The leaf that floated clear all winter starts grinding once dry months shrink the ground. A slider shudders halfway through its travel. A latch that met for a decade begins missing, and the miss grows. An operator labours, gives up, or runs while the leaf stays put.",
        },
        {
          type: 'p',
          text: "Controls can cause any of those symptoms. So can a shifted post, tired footing, or a heaved drive surface, and Irving clay makes the underground explanation common enough to check early. Diagnosis therefore works in a set order: how the leaf hangs, then post and footing condition, then the path it travels, then operator and controls last. Fitting fresh machinery over a moved post hands the old fault new parts to wear out, which is why repair quotes list groundwork apart from machinery. Who installed the gate originally changes nothing. Repair visits are open to gates from any installer, including gates whose installer nobody remembers, and each job is covered by the terms its own written quote sets out.",
        },
        {
          type: 'p',
          text: "New installations carry different cover. Fitting workmanship on a brand new gate installation is warranted in writing for one year. Operators and materials sit outside that promise, each covered instead by the terms its own manufacturer publishes, and the quote identifies which cover applies to which component. Repairs stand apart from the new installation warranty completely.",
        },
      ],
    },
    {
      heading: "The pool gate answers to state law, not just to the yard",
      blocks: [
        {
          type: 'p',
          text: "Many Irving backyards hold a pool, and once a gate forms part of the pool enclosure it carries legal duties beyond closing a yard. Stated here purely as Texas state law, the rule runs like this: the barrier must reach at least four feet in height, and gates within it must swing shut on their own and latch on their own. City paperwork adds a local layer, since the handout requires fencing around a swimming pool, hot tub, or spa to satisfy both the building code and the city chapter covering public swimming pools and spas. In practice a powered driveway leaf seldom makes a good pool barrier; a side entrance into the pool area wants a closer and latch selected for that job.",
        },
      ],
    },
    {
      heading: "House drives, truck yards, farm entrances: all of them belong here",
      blocks: [
        {
          type: 'p',
          text: "Working entrances turn up across the whole map of this city. Think of service yards along the airport corridor and the highway frontages, hotels and offices in Las Colinas and along State Highway 114, churches and schools on the older street grid, apartment properties, storage yards, and bigger parcels at the edges where trailers pass through the same gate as family cars. Entrances like those cycle far more often than a house drive, carry heavier traffic, and frequently manage entry through a keypad, a card reader, or a telephone entry system rather than a simple remote.",
        },
        {
          type: 'p',
          text: "Every one of those projects is welcome, whatever its size. A lone house drive, a church entrance, an apartment gate cycling from morning to night, a yard gate passing trucks, a farm style entrance built for trailers: each begins identically, with a visit that costs nothing, a measured opening, and a quotation broken into clear lines. Residential work, commercial work, and agricultural work all sit under the same service, and no entrance gets turned away for being tiny, huge, plain, tired, or heavily used.",
        },
        {
          type: 'steps',
          items: [
            {
              title: "Start by describing the opening.",
              text: "A few lines will do. Say what is there now: bare drive, hand operated gate, or powered gear that misbehaves. Say where it sits: a drive off Irving Boulevard, an alley entrance on the older grid, a canal side parcel in Las Colinas, a corner near a highway frontage, or a yard in the airport corridor.",
            },
            {
              title: "Talk it over, then book the visit.",
              text: "Your contractor calls within one business day to schedule your free measurement. At the property, measuring the opening comes first. After that, swing and sliding options get tested against the city rules covering swing direction, slider placement, and right of way limits, easements and drainage get reviewed, the power route gets walked, and city plus association checks for that address begin.",
            },
            {
              title: "Decide from figures on paper.",
              text: "The quote separates leaf, operator, electrical work, and groundwork into individual lines, so approval can cover everything at once or follow a staged order of your choosing. Neither the visit nor the quote costs anything.",
            },
          ],
        },
      ],
    },
    {
      heading: "Measurements that have to happen before figures mean anything",
      blocks: [
        {
          type: 'p',
          text: "Nobody should price a gate from the kerb. Width and height get taped at the gate line itself. Material planning works from a short fixed set, the calculator five: cedar, iron, pipe, pine, and pool mesh. Where front yard limits demand a low, half open leaf, iron fits the brief naturally. Pipe suits working yards and broad agricultural style openings, bringing plain looks and genuine strength. Cedar or pine on a steel frame pairs with a wood fence line, and the city metal post requirement governs the posts regardless. Pool mesh exists for the barrier job described earlier. Choices outside those five are not forbidden; they get examined and priced at the visit, beyond the range the calculator can model.",
        },
        {
          type: 'p',
          text: "After materials comes the machinery list: an operator matched to leaf weight and daily cycle count, path sensors guarding the travel line, a reserve battery, and whichever controls the household or the business will genuinely use. Power finishes the list, either buried cable or a solar arrangement chosen because digging the route would cause more damage than it solves. Trust the figure that arrives in writing after someone has stood at your entrance and measured it.",
        },
      ],
    },
    {
      heading: "Keep reading around this topic",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Irving overview",
              href: "/irving",
              text: "fences, gates, and repair work across the city, gathered on one page.",
            },
            {
              label: "Irving homes and yards",
              href: "/irving/residential-fencing",
              text: "grid lots, planned community parcels, and roomy edge properties.",
            },
            {
              label: "Irving fence permit guidance",
              href: "/irving/fence-permits",
              text: "what triggers a filing, height limits, allowed materials, and per address checks.",
            },
            {
              label: "How powered entrances work",
              href: "/automatic-gates",
              text: "travel styles, operator choices, and supply options region wide.",
            },
            {
              label: "Choosing a fencing company",
              href: "/fence-companies-near-me",
              text: "lines a proper quote should separate, plus questions to put to any bidder.",
            },
            {
              label: "Irving business fencing",
              href: "/irving/commercial-fencing",
              text: "yards, offices, and entrances that stay busy all day.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Irving owners put to us about powered gates",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Only the gate is being replaced, not the whole fence. Does Irving still want a permit?",
              a: "According to the city handout, yes. Any new fence or replacement fence requires one, and the drawings must mark every gate location, including driveway distance from the property line and swing direction where the leaf swings. The firm doing the work must hold city registration, and somebody requests the final inspection once building wraps up.",
            },
            {
              q: "What does the front yard rule allow for a gate near the street?",
              a: "Forty eight inches is the maximum height, and at least half the leaf must let visibility through. Rear and side yards allow more: eight feet under residential zoning, ten feet under non residential zoning. Secondary summaries of the code chapter also cap fencing inside a corner vision triangle at thirty inches, holding that same half open standard.",
            },
            {
              q: "Our rear gate would slide open toward the alley. Where must the leaf sit?",
              a: "Inside your fence line. The handout places sliding gates there and forbids putting them on the alley side, and it also bars any fence or gate from encroaching into the city right of way. The visit walks the interior run for your lot and confirms the layout before final figures are promised.",
            },
            {
              q: "The wood fence is coming out. What will the new gate posts be made of?",
              a: "Metal, under the city rule. New and replacement wood fences in Irving stand on metal posts, and a replacement may retain wood posts only where intermediate metal posts reinforce them. The quote lists gate post work separately, and that metal hinge post is a structural plus for a powered leaf, not merely a code box ticked.",
            },
            {
              q: "Nobody can find the firm that fitted our gate years ago. Can it still be fixed or powered?",
              a: "Certainly. Provenance does not matter, whether the gate arrived through this site, through a rival installer, or through hands nobody can trace now. Repair cover follows the terms in its own written quote. New work cover differs: fitting workmanship on a fresh installation carries one year in writing, while operators and materials follow manufacturer terms.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my Irving gate measure",
          micro: "No charge and no commitment. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why this page carries no printed price",
      blocks: [
        {
          type: 'p',
          text: "Printing a figure here would mislead more than it helped, so this page prints none. Compare the jobs hiding behind one label: a compact leaf on an older lot, a street facing entrance shaped by the four foot, half open front rule, a slider tucked inside an alley fence line, a motor bolted to a healthy manual gate in Las Colinas, a yard entrance passing trucks hour after hour. Beyond the label, they share almost nothing. Use the calculator first with cedar, iron, pipe, pine, or pool mesh to sketch one price for your fence. The figure worth acting on arrives after the free measurement, in writing, for your opening alone.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Automatic gates around Irving",
    groups: [
      {
        label: "Gate work in the towns around Irving",
        links: [
          { label: "Dallas", href: "/dallas/automatic-gates" },
          { label: "Coppell", href: "/coppell/automatic-gates" },
          { label: "Carrollton", href: "/carrollton/automatic-gates" },
          { label: "Grand Prairie", href: "/grand-prairie/automatic-gates" },
          { label: "Farmers Branch", href: "/farmers-branch/automatic-gates" },
          { label: "Euless", href: "/euless/automatic-gates" },
          { label: "Bedford", href: "/bedford/automatic-gates" },
          { label: "Grapevine", href: "/grapevine/automatic-gates" },
          { label: "Lewisville", href: "/lewisville/automatic-gates" },
          { label: "Arlington", href: "/arlington/automatic-gates" },
        ],
      },
    ],
  },
};
