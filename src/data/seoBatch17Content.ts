// SEO queue batch 17 (Dec 8, 2026): the next demand-ordered pages from the
// keyword map reservoir (keyword-universe.csv), after batch 16. One rebuild
// of interim copy (Rowlett commercial fencing, score 51) and two new pages
// (Cleburne fence repair 50, Prosper fence repair 50), ranked by the queue
// scoring method: proven GSC impressions x striking distance factor x page
// gap factor.
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// with 8-word shingle uniqueness checked against the batches 1 to 16
// corpus and within the batch: all pairs under 5 percent.
// Drafts and pass record:
// ~/workspace/fence-rebuild/seo-batch-17-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const rowlettCommercial: SeoPage = {
  slug: "rowlett/commercial-fencing",
  breadcrumbLabel: "Commercial Fencing in Rowlett",
  metaTitle: "Commercial Fencing in Rowlett, TX | Fences Texas",
  metaDescription: "Commercial fencing in Rowlett, TX for shops and service sites on Lakeview Parkway and Rowlett Road, yards near Interstate 30 and the President George Bush Turnpike, and apartment and institutional properties, with permit and Section 77-504 screening rules confirmed for your address.",
  businessDescription: "Fences Texas connects Rowlett property owners and managers with a local fence contractor. You describe the property once, he walks the site and quotes it in writing, and you decide.",
  schemaService: {
    name: "Commercial Fencing in Rowlett",
    description: "Commercial fencing in Rowlett, Texas: screening and service area rules under Section 77-504, dumpster and compactor enclosures, engineered masonry walls, Bayside district fencing, and lake side commercial ground on Houston Black clay. Describe the property once and your contractor will call within one business day to schedule your free site walk. After he walks the site, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Rowlett",
  serviceType: ServiceType.CommercialFencing,
  showPartnerProof: false,
  sections: [
    {
      heading: "Commercial fencing in Rowlett, Texas",
      blocks: [
        {
          type: 'p',
          text: "A fence on business ground in Rowlett rarely stands alone. Behind it there is usually a row of houses. Beside it there may be a creek corridor, a parking lot, or a stretch of Lake Ray Hubbard shoreline. The city spreads across 20.75 square miles in Dallas County and Rockwall County, and its shops, offices, and service properties cluster along corridors instead of filling one big industrial zone. That is why screening and drainage come up early on almost every commercial job here.",
        },
        {
          type: 'p',
          text: "Traffic sets the map. Lakeview Parkway, which carries State Highway 66, and Rowlett Road hold much of the retail trade. Interstate 30 crosses the south side. The President George Bush Turnpike serves the east. Downtown gathers near Main Street, the Rowlett Library, and the Downtown Green, with Downtown Rowlett Station at the end of the DART Blue Line giving a direct rail connection to downtown Dallas. Each corridor asks something different from a fence.",
        },
        {
          type: 'p',
          text: "Growth adds pressure to that map. The Census counted 62,535 people on April 1, 2020, and the estimate for July 1, 2025 put the population at 67,890. The 2020 to 2024 American Community Survey counted 24,216 housing units and 23,352 households. Owner occupied homes account for 75.2 percent of housing units, leaving 24.8 percent renter occupied, and detached single family homes make up 83.2 percent of the stock, with a median construction year of 1997. A city built mostly of houses still needs yards secured, loading areas hidden, and apartment perimeters kept working.",
        },
        {
          type: 'cta',
          label: "Price my Rowlett commercial fence",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "What Rowlett asks a commercial site to screen",
      blocks: [
        {
          type: 'p',
          text: "Start with Section 77-504 of the Rowlett Development Code, because that section shapes commercial design here more than any style preference does. Its general screening language prefers landscaping as the way to buffer one land use from another. The same language covers views of parking and storage areas, refuse collection, utility enclosures, and other service areas visible from a public street, an alley, or a pedestrian area. Fences and berms can join the planting, but planting comes first in the code thinking.",
        },
        {
          type: 'p',
          text: "One caution runs through that general language. Screening landscaping must not obstruct the visibility of motorists or pedestrians. A planting plan that hides a dumpster can still fail if it blinds a driver leaving a lot. Good design works in two directions at once, blocking views of service ground while keeping sight lines open where vehicles and people cross.",
        },
        {
          type: 'p',
          text: "Loading and service ground receives tighter treatment. Section 77-504 requires those areas to be screened from all public uses and from more restrictive conforming uses next door. They should not be visible from public streets to the maximum extent feasible, and visibility from a public street brings approval by the planning and zoning commission. No service or loading area may sit within 20 feet of a public street, a public sidewalk, or an internal pedestrian walkway, and service areas should fit into the overall design of the building and its landscaping.",
        },
        {
          type: 'p',
          text: "Height and method come next. Screening for service areas reaches at least eight feet, measured from the horizontal plane through the nearest point of the loading space or service area. The code allows a masonry wall built to the standards elsewhere in the section. It also allows an ornamental metal fence of at least six feet combined with a berm and solid landscape screening. One situation removes the choice. Loading spaces next to residentially zoned property or existing homes must use a masonry wall, a rule that matters often where commercial lots back onto neighborhoods.",
        },
        {
          type: 'pull',
          text: "In Rowlett the screen is part of the site design, not an add on, because Section 77-504 ties planting, walls, and loading areas together from the first drawing.",
        },
      ],
    },
    {
      heading: "Dumpsters, compactors, and the enclosure details",
      blocks: [
        {
          type: 'p',
          text: "Trash enclosures get their own subsection, Section 77-504(F)(3), and owners feel its effects weekly when the collection truck arrives. A dumpster sits inside walls on three sides. Those walls rise six feet, use masonry, and match the materials and finishes of the buildings on the site. The fourth side closes with a solid double metal gate, kept shut except for immediate access.",
        },
        {
          type: 'p',
          text: "Gate orientation carries its own condition. The opening should not face a public street or an access easement, or it gets screened from one. Compactors receive a taller enclosure, an eight foot wall built of the same materials and finishes as the buildings. Both rules push design toward the back of a site, where an enclosure serves the truck route without becoming the face customers see.",
        },
        {
          type: 'p',
          text: "The code also recognises ground that is already hidden. No screen is required for a dumpster in a nonresidential development when it sits in a service area already screened from public view by the buildings, a wing wall, or a screening wall. Documentation still applies. Dumpsters must appear on a site plan for developments that require one, with the screening requirements noted on the plan. On new construction, settling gate swing and truck approach during design beats correcting either after concrete has cured.",
        },
      ],
    },
    {
      heading: "When Rowlett requires a permit",
      blocks: [
        {
          type: 'p',
          text: "The Building Inspection Division answers the permit question directly. Building a fence needs a permit. Replacing a fence needs a permit. Against that clear starting point sits one narrow repair allowance. Repairing pickets on a section of fence 25 feet or less in length does not require a permit. A second trigger leaves no room for doubt, because a permit is always required once five or more fence posts are installed or replaced.",
        },
        {
          type: 'p',
          text: "Most commercial work crosses those lines quickly. Replacing a run, resetting posts, building an enclosure, or adding a perimeter will almost always belong on the permit side. Planning the filing at the first visit keeps it from becoming a late surprise, and the check during the measurement confirms which category a scope falls into.",
        },
        {
          type: 'p',
          text: "Neighbouring rules can add steps. Building or replacing a retaining wall taller than four feet, measured from the bottom of the footing to the top of the wall, also requires a permit. The city notes that a homeowners association may impose further requirements through deed restrictions and covenants, so association approval can run beside the city process rather than replace it. An approved site plan adds another layer, since screening commitments recorded there follow the property into later fence work.",
        },
      ],
    },
    {
      heading: "Masonry screening walls as engineered work",
      blocks: [
        {
          type: 'p',
          text: "A Rowlett masonry screening wall is built to standards in Section 77-504, and those standards treat the wall as a small structure rather than a garden feature. The wall must be reinforced. Its materials, color, and texture must match the primary structure on the site. Height sits in a defined band, at least six feet and no more than eight feet. Matching an existing building finish is different work from raising a plain block wall, and the estimate reflects that.",
        },
        {
          type: 'p',
          text: "Foundations bring professional sign off into the job. Reinforced concrete footings support the wall, and a structural engineer licensed in Texas designs and signs them. The wall plans and specifications travel with the civil plans and need approval from the city engineer. Scheduling should allow for that sequence, rather than fixing a crew date before engineering and review finish.",
        },
        {
          type: 'p',
          text: "Obligations continue after approval. Residential lots that abut a masonry screening wall must hold a maintenance easement of at least five feet. The wall may not encroach on an easement unless the city engineer approves. Water must drain under, through, and away from the wall, with no ponding permitted, and the footing or pier must be sized so movement stays within one inch over eight feet. Landscaping belongs along wall faces visible from public parking or public rights of way, and slip form walls are prohibited. A screening wall quote therefore itemises engineering and drainage alongside the masonry itself.",
        },
      ],
    },
    {
      heading: "Retail frontage on Lakeview Parkway and Rowlett Road",
      blocks: [
        {
          type: 'p',
          text: "Customers read a storefront before they read a sign. Along Lakeview Parkway and Rowlett Road, fencing sits inside that first impression wherever it edges a parking field, closes a side boundary, or separates a shop from the homes behind it. Ornamental iron suits much of this frontage. It draws a clear line, keeps glass and signage visible, and pairs naturally with the planting Section 77-504 prefers.",
        },
        {
          type: 'p',
          text: "Frontage decisions tend to be small and consequential. Where should a run stop so a corner stays open? How does a pedestrian gate meet the sidewalk without routing walkers through a drive lane? Which stretch should turn solid so service doors and ground equipment stay out of sight? Answers vary by lot, yet the code frame stays constant, with screening planting kept clear of driver and pedestrian sight lines.",
        },
        {
          type: 'p',
          text: "Many corridor properties end up speaking two languages. Open iron faces the street, where visibility helps trade. Solid cedar or pine, masonry elements, and the six foot masonry dumpster enclosure handle the rear, where the working parts of the business live. Each language answers a different audience, passing drivers in front and nearby residents behind.",
        },
      ],
    },
    {
      heading: "Service yards off Interstate 30 and the turnpike",
      blocks: [
        {
          type: 'p',
          text: "Move south and east, toward Interstate 30 and the President George Bush Turnpike, and the questions change. Contractor yards, fleet parking, storage ground, and light industrial sites need a perimeter that works hard every day. Gates cycle often, wide vehicles pass through in poor light, and equipment stays outside overnight. Appearance still counts where a stretch faces a road or a neighbour, but daily function decides most details.",
        },
        {
          type: 'p',
          text: "Pipe fencing earns its place on yard and utility ground, and chain link covers long runs where seeing into the yard has value. Solid runs or masonry take over where Section 77-504 screening duties attach, particularly where service or loading activity faces a street or sits beside homes. The North Shore area along the turnpike points to more of this work ahead. The city economic development profile describes North Shore as hundreds of acres of developable land intended for retail, dining, entertainment, office, medical, and corporate campus uses, so sites there will keep arriving as new builds.",
        },
        {
          type: 'p',
          text: "Four questions organise a yard walk. Which entrance takes the widest vehicle, and how often does it move? Where do trucks turn, and would a swing leaf or a sliding track cut across that path? What stays outside overnight, and does any of it sit inside a service area the code requires to be screened? Which easements cross the lot? Gate width, post sizing, and operator selection all follow from those answers.",
        },
      ],
    },
    {
      heading: "South of Interstate 30, the Bayside rules change",
      blocks: [
        {
          type: 'p',
          text: "One part of Rowlett plays by a different fence code. In the Form Based Bayside Special district, near Interstate 30 and Dalrock Road, city staff described Article 2.8.6.f.3.i of the Form Based Code in a report on a utility site request. Fences there top out at six feet. Permitted construction runs to masonry, metal picket, glass, or other approved materials. Wood and chain link are prohibited unless landscaping fully covers them.",
        },
        {
          type: 'p',
          text: "That same staff report records a separate point worth knowing. Section 78-313 lists razor wire as a prohibited fencing material. In the Bayside case, staff recommended approval of added height while recommending disapproval of razor wire, showing how height and material requests travel on separate tracks there. Any design south of the interstate should start from the Form Based Code list, treat departures as matters for the warrant process, and confirm the district for the address during the measurement.",
        },
      ],
    },
    {
      heading: "Apartments, churches, schools, and civic properties",
      blocks: [
        {
          type: 'p',
          text: "Renters hold 24.8 percent of Rowlett homes, so apartment communities generate a steady share of business fencing work. Downtown shows the pattern clearly. The city profile names The Village, Rowlett Station, Oasis Vista, and One90Main as multifamily developments anchoring downtown, close to the DART station and the Downtown Green. Communities of that kind ask for consistent perimeter lines, vehicle entry gates with a pedestrian gate alongside, trash enclosures built to the dumpster standard, service screening, and pool barriers.",
        },
        {
          type: 'p',
          text: "Occupied sites need choreography as much as construction. Residents remain in their homes while crews work, so phasing, advance notice, parking control, and keeping at least one entrance usable at every stage belong in the written plan. Pool work adds confirmed requirements for the property, checked during permit work for that address. Pool mesh, one of the materials the estimate tool prices, often forms part of a pool barrier design once those requirements are settled.",
        },
        {
          type: 'p',
          text: "Churches, schools, and civic sites repeat many of the same needs. Their buildings sit inside neighbourhoods, host visitors who may arrive only once a week, and still contain service ground that should stay out of public view. Boundary fencing there should guide foot traffic toward the right entrance, close off working yards, and present a maintained face to the street.",
        },
      ],
    },
    {
      heading: "Ground that moves: Rowlett clay",
      blocks: [
        {
          type: 'p',
          text: "Under nearly every Rowlett fence sits clay that moves with the weather. A synthesis of United States Department of Agriculture soil survey data inside the city limits maps Houston Black across 46 percent of the area, with Heiden at 11 percent, Ferris at 10 percent, Burleson at 9 percent, and Altoga at 7 percent. Clay accounts for 85 percent of mapped surface texture. At roughly 40 inches down, mapped soil averages 52 percent clay, and heavy clay lies under 99 percent of the city. Flood prone soils cover 7 percent, concentrated where Muddy Creek, Long Branch, Rowlett Creek, and Cottonwood Creek cross the fence plan.",
        },
        {
          type: 'p',
          text: "Houston Black explains much of that behaviour. The Texas Water Development Board describes it as the Texas state soil, a classic Vertisol formed under prairie vegetation in calcareous clays and marls across about 1.5 million acres of the Blackland Prairie, from north of Dallas down to San Antonio. Its clays are highly expansive, shrinking and swelling markedly as moisture changes, and its very high shrink swell potential commonly limits building site development. Rain enters it quickly while dry and cracked, then very slowly once moist.",
        },
        {
          type: 'p',
          text: "Posts and gates report that movement first. A footing loosens through repeated cycles. A straight line drifts. A gate that once swung clear begins to drag at the latch side. Builders answer with post depth, footing size, and concrete work chosen for moving ground, and with different treatment for wet low stretches near creeks than for higher sections of the same property. The city masonry rule points the same way, capping footing or pier movement at one inch over eight feet and refusing ponded water at the wall.",
        },
      ],
    },
    {
      heading: "Jobs large and small, phased or all at once",
      blocks: [
        {
          type: 'p',
          text: "Nothing in this page should read as a size threshold. A single enclosure gate matters to the shop that cannot secure its trash area. A short screening run matters to the office whose loading space faces homes. A full perimeter with a powered drive gate matters to the yard replacing everything at once. Small commercial jobs and large ones are equally welcome, and modest work receives the same measurement and written pricing as the biggest perimeter.",
        },
        {
          type: 'p',
          text: "Sequencing stays flexible for owners managing budgets or tenants. Screen the dumpster and service areas this season, then replace a tired perimeter next season. Repair work is welcome alongside new installation, and phased work is welcome alongside single phase projects. Walking the property and noting the condition of each stretch sets the order.",
        },
        {
          type: 'cta',
          label: "Price my Rowlett commercial fence",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "From first call to a written price",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us how the property runs day to day.",
              text: "Customer parking, truck movements, trash collection, and resident entry each place different demands on a fence line, so hours, vehicle sizes, and delivery routines come first. Those details steer material choice, line placement, and gate design before any measuring starts.",
            },
            {
              title: "Walk and measure the site together.",
              text: "Your contractor will call within one business day to schedule your free measurement. The visit covers frontage, boundaries, drive entrances, and enclosure locations, along with easements and drainage features, and it confirms the permit and Section 77-504 screening questions for that address before pricing begins.",
            },
            {
              title: "Receive a written quote broken into parts.",
              text: "Runs, gates, operators, removal of an old line, and permit related items each appear on their own line, so the person approving the spend can follow every part. New installations carry a one year workmanship warranty in writing, and materials and operators carry manufacturer cover.",
            },
          ],
        },
      ],
    },
    {
      heading: "More reading",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Commercial fencing overview",
              href: "/commercial-fencing",
              text: "how business fencing is scoped, measured, and quoted across the metroplex.",
            },
            {
              label: "Automatic gates",
              href: "/automatic-gates",
              text: "powered gates and operators for lots, yards, and community entrances.",
            },
            {
              label: "Access control",
              href: "/access-control",
              text: "keypads, readers, and gate hardware for properties that track entry.",
            },
            {
              label: "Rowlett city page",
              href: "/rowlett",
              text: "residential and commercial fence work across the city as a whole.",
            },
            {
              label: "Rowlett fence permits",
              href: "/rowlett/fence-permits",
              text: "permit triggers and related filings gathered on one page.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "choose the city for the property and the form routes the job to the contractor covering that area.",
            },
            {
              label: "Fence estimate calculator",
              href: "/calculator",
              text: "the tool that prices cedar, iron, pipe, pine, and pool mesh.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Rowlett commercial buyers ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Which materials can the quote form price for a business property?",
              a: "The form prices cedar, iron, pipe, pine, and pool mesh. Iron suits open frontage, pipe suits yard and utility ground, cedar and pine give solid screening, and pool mesh fits inside a pool barrier designed to the confirmed rules for the property. Masonry walls, chain link, gates, operators, and access controls are covered during the measurement and priced through the same free written itemized quote.",
            },
            {
              q: "What does Rowlett require around a dumpster or a compactor?",
              a: "Section 77-504(F)(3) calls for a dumpster enclosed on three sides by six foot masonry walls matching the materials and finishes of the buildings, with a solid double metal gate on the fourth side kept closed except for immediate access. The opening must not face a public street or access easement, or must be screened from one. A compactor needs an eight foot wall of the same materials and finishes. No screen is required where a dumpster already sits in a service area screened from public view by the buildings, a wing wall, or a screening wall.",
            },
            {
              q: "How are service and loading areas supposed to be screened?",
              a: "Section 77-504 requires screening from all public and more restrictive conforming adjacent uses, with visibility from public streets reduced to the maximum extent feasible and planning and zoning commission approval where a service area will be visible from a street. No service or loading area may sit within 20 feet of a public street, sidewalk, or internal pedestrian walkway. Screening stands at least eight feet tall, using a masonry wall or an ornamental metal fence of at least six feet with a berm and solid landscape screening, and loading spaces beside residential ground must use masonry.",
            },
            {
              q: "When does a Rowlett fence project need a permit?",
              a: "Building or replacing a fence requires a permit, according to the Building Inspection Division. Repairing pickets on a section of 25 feet or less does not, while installing or replacing five or more fence posts always does. Your scope is placed in the right category during the measurement, so any filing forms part of the quote. No permit fee is stated here.",
            },
            {
              q: "Do different rules apply in the Bayside district?",
              a: "Yes. Staff describing the Form Based Code for the Form Based Bayside Special district state that fences there reach a maximum of six feet and use masonry, metal picket, glass, or other approved materials, with wood and chain link prohibited unless fully covered by landscaping. Section 78-313 prohibits razor wire. District status for an address is confirmed during the measurement, before materials are priced.",
            },
            {
              q: "What standards govern a masonry screening wall itself?",
              a: "Section 77-504 calls for a reinforced wall matching the materials, color, and texture of the primary structure, standing between six feet and eight feet, on reinforced concrete footings designed and signed by a structural engineer licensed in Texas, with plans submitted alongside the civil plans and approved by the city engineer. The wall must not encroach on an easement unless the city engineer approves, must drain water under, through, and away without ponding, and must sit on a footing sized for no more than one inch of movement over eight feet.",
            },
            {
              q: "What warranty covers a new commercial installation?",
              a: "New installations carry a one year workmanship warranty in writing, covering footings set as specified, lines built straight and plumb, and gates hung to swing, slide, and latch as they should. Materials and operators are covered under manufacturer terms, and the quote identifies which cover applies to each part.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my Rowlett commercial fence",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Price the Rowlett property",
      blocks: [
        {
          type: 'p',
          text: "Use the quote form and share a few property details. Your contractor will call within one business day to schedule your free measurement, walk the site, confirm the permit and Section 77-504 requirements for the address, and return a free written itemized quote.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Commercial fencing in the cities near Rowlett",
    groups: [
      {
        label: "Neighboring cities with commercial pages",
        links: [
          { label: "Garland", href: "/garland/commercial-fencing" },
          { label: "Sachse", href: "/sachse/commercial-fencing" },
          { label: "Wylie", href: "/wylie/commercial-fencing" },
          { label: "Rockwall", href: "/rockwall/commercial-fencing" },
          { label: "Fate", href: "/fate/commercial-fencing" },
          { label: "Mesquite", href: "/mesquite/commercial-fencing" },
          { label: "Sunnyvale", href: "/sunnyvale/commercial-fencing" },
          { label: "Dallas", href: "/dallas/commercial-fencing" },
          { label: "Richardson", href: "/richardson/commercial-fencing" },
          { label: "Plano", href: "/plano/commercial-fencing" },
        ],
      },
    ],
  },
};

export const cleburneRepair: SeoPage = {
  slug: "cleburne/fence-repair",
  breadcrumbLabel: "Fence Repair in Cleburne",
  metaTitle: "Fence Repair in Cleburne, TX | Fences Texas",
  metaDescription: "Cleburne, TX fence repair for gates that scrape, posts loosened by shrinking clay, and panels down after storms. County seat rules on front yard openness, height, banned materials, and permits, checked address by address before any quote.",
  businessDescription: "Fences Texas matches Cleburne property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Cleburne",
    description: "Fence repair in Cleburne, Texas, for gates that drag, posts moving in Grand Prairie and Cross Timbers ground, front yard transparency rules, and permit questions confirmed for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Cleburne",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Cleburne, Texas",
      blocks: [
        {
          type: 'p',
          text: "A fence rarely announces its trouble all at once. One morning the side gate needs a shoulder to close. A month later the back corner sits visibly out of plumb, and boards that used to meet tightly have opened into thin slots of daylight. Each symptom points somewhere, often downward, and tracing that direction honestly separates a lasting fix from a patch that unravels by next season.",
        },
        {
          type: 'p',
          text: "Growth forms the backdrop here. Federal counters recorded 31,352 residents inside Cleburne on April 1, 2020. By July 1, 2025, the estimate had climbed to 39,942. Housing tells a parallel story: 11,519 households were tallied for 2020 to 2024, owner occupants held 60.4 percent of homes across that span, and the median structure dates to 1983. One street can therefore hold an original line beside a twice rebuilt one.",
        },
        {
          type: 'p',
          text: "Geography places the city, too. Cleburne serves as county seat for Johnson County. Drivers reach Dallas along US Highway 67, while Texas Highway 174 runs north through Joshua and Burleson toward Fort Worth. Southwest of town, off US 67, Lake Pat Cleburne spreads along the Nolan River, and downtown gathers around its courthouse square.",
        },
        {
          type: 'cta',
          label: "Price my Cleburne repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Start where the trouble shows first: the gate",
      blocks: [
        {
          type: 'p',
          text: "Panels tolerate drift quietly. Gates do not. A swinging leaf returns to identical hinge and latch points hundreds of times yearly, so even slight post movement registers fast. Scraping along the bottom edge, a widening seam beside the latch, or a catch that only seats after you hoist the leaf upward all qualify as early warnings.",
        },
        {
          type: 'p',
          text: "Diagnosis begins at the upright carrying the hinges. Suppose that upright remains solid and vertical. Then suspicion shifts onto the leaf itself, toward tired hinge hardware, a frame racked out of square, sagging that bracing can correct, or a latch sitting out of alignment with its strike. Suppose instead that the upright wobbles, leans, or shows rot where timber enters soil. Hardware swaps then accomplish little, because the support underneath keeps traveling. Durable work means lifting the leaf away, resetting or replacing the upright, and hanging the gate anew once its anchor holds steady.",
        },
        {
          type: 'p',
          text: "Broad driveway leaves place heavier loads and longer leverage onto their posts, and fittings such as drop rods and wheels deserve inspection alongside the posts. Pool gates add urgency, since a leaf that fails to swing shut and catch unaided leaves an enclosure unsecured.",
        },
        {
          type: 'pull',
          text: "A gate reports post movement sooner than any panel can, because its latch either meets cleanly or it does not, and that daily test exposes drift while panels still look passable.",
        },
      ],
    },
    {
      heading: "Openness, height, and sight lines at the front of a lot",
      blocks: [
        {
          type: 'p',
          text: "Rules for street facing fences shape many repair decisions here, so they belong early in planning. Cleburne places its residential standards inside Zoning Ordinance Section 155.4, subsection 4.02.C.9. Under that subsection, fencing within a front yard has to preserve a minimum of 50 percent transparency, whatever material goes up. Privacy boards packed tightly together therefore cannot simply replace an open front run, even if solid boards stood there previously.",
        },
        {
          type: 'p',
          text: "Height limits accompany the openness rule. Along the property line, a front yard fence tops out at 3 feet. Reaching 4 feet becomes possible only under a condition: each portion rising past 3 feet has to sit beyond the Sight Visibility Triangle, a zone the ordinance illustrates as Figure 19. Any wish to gain height during repair needs resolving before lumber gets ordered.",
        },
        {
          type: 'p',
          text: "Rear and side runs can trigger a related setback. Where such a run continues beside the front yard edge of a neighboring parcel, it must stay a minimum of 10 feet away from the right of way line at the point where that line meets the abutting lot. Corner properties feel this most sharply: rebuilding a collapsed corner stretch exactly where it fell does not automatically satisfy the triangle, so the footprint itself gets verified.",
        },
        {
          type: 'p',
          text: "Placement boundaries round out the picture: fencing belongs wholly inside private land, or along mutual property lines, never inside designated rights of way.",
        },
      ],
    },
    {
      heading: "Soil that swells, shrinks, and sometimes stops at rock",
      blocks: [
        {
          type: 'p',
          text: "Johnson County stretches across 740 square miles and divides into three distinct landscapes. Grand Prairie country occupies the western half, characterized by alkaline loam resting above limestone. Eastern Cross Timbers covers roughly a third, bringing acid soils: some loamy above clay beneath, others sandy above loamy material. Blackland Prairie fills the remaining eastern ground with alkaline soils that run deep and heavy with clay. Repair judgment formed on a western lot may mislead completely on an eastern one.",
        },
        {
          type: 'p',
          text: "Federal soil scientists describe two series that capture that spread. Sanger soils run very deep. Drainage is good, yet water moves through them very slowly, and they developed out of clayey marine sediments across the Grand Prairie country of north central Texas. Clay or silty clay dominates from top to bottom, with clay content between 40 and 60 percent, and the shrink swell rating is high.",
        },
        {
          type: 'p',
          text: "Dry Sanger ground literally pulls apart. Surface cracks measuring 1 to 3 inches across can penetrate beyond 20 inches deep. Slickensides, the polished shear faces left by repeated swelling and shrinking, start between 16 and 24 inches down. Rain enters parched, cracked profiles quickly, then barely penetrates once the clay wets up and seals. An upright can feel immovable during a wet spell, then develop looseness months later after surrounding clay contracts away from its footing. Corners tilt first. Latches miss.",
        },
        {
          type: 'p',
          text: "Bolar soils present an opposing headache. Profiles reach only moderate depth before hitting stone, drainage is good, and permeability is moderate. They formed where limestones alternate with calcareous marls, so clay loam typically overlies solid limestone, and that lithic contact arrives anywhere from 20 to 40 inches below grade. Excavation slows, achievable footing depth becomes a genuine design question, and a gate upright seated too shallow lacks grip against leverage.",
        },
      ],
    },
    {
      heading: "Supports before surface boards, always in that order",
      blocks: [
        {
          type: 'p',
          text: "Visitors to a damaged yard understandably tally visible casualties first: the cracked picket, the snapped rail, the panel lying flat after wind. Experienced eyes travel lower initially. Sound uprights that stand vertical give fresh boards and rails a stable skeleton, and work fastened onto them can serve for years. An upright that rocks inside its hole, or crumbles softly near grade, transfers future movement straight into whatever new material attaches to it.",
        },
        {
          type: 'p',
          text: "Damage also distributes unevenly. Shaded ground retaining moisture cycles differently than a sun baked stretch that dries hard between rains. Ten feet of line might demand complete upright replacement while the adjoining ten feet needs only one rail and several pickets. Walking the entire perimeter, testing each upright individually, captures those contrasts in a way a single snapshot never could.",
        },
      ],
    },
    {
      heading: "Timber parts: pickets, rails, and honest matching",
      blocks: [
        {
          type: 'p',
          text: "After support condition becomes clear, judging the wooden surface gets simpler. Pickets deteriorate through splitting, cupping, warping, and decay, most aggressively near their lower ends where dampness collects after rain. Rails hide behind those pickets, quietly losing strength, so a board that flexes under hand pressure sometimes signals a failing rail rather than a failing board. Wind events widen the inspection, because adjacent uprights and horizontal members absorbed forces alongside the section that visibly fell.",
        },
        {
          type: 'p',
          text: "Sound stock stays. Failed stock goes. Applying that principle honestly requires probing rails instead of assuming them, and replacing a spongy rail upfront instead of nailing crisp pickets onto weakness that will soon let them drift out of alignment. If probing shows rails and uprights remain firm, scope narrows to boards alone.",
        },
        {
          type: 'p',
          text: "Blending matters as well. New pickets cut to the same dimensions, in the same species, will age into the run instead of advertising the repair forever. The estimator offers two timber choices, cedar and pine, within a five material list completed by iron, pipe, and pool mesh.",
        },
      ],
    },
    {
      heading: "What Cleburne forbids, and what uniformity means for business property",
      blocks: [
        {
          type: 'p',
          text: "Certain materials cannot return to a residential fence here, even as replacement stock. Subsection 4.02.C.9 bars corrugated metal panels outright. Plastics are barred as well, with a carve out allowing mold resistant vinyl. Beyond named products, the ordinance bars anything endangering neighbors or passersby, giving examples such as loose nails, broken slats alongside exposed nails, broken glass, and razor wire.",
        },
        {
          type: 'p',
          text: "Older fences occasionally contain exactly those hazards, as original construction or as improvised patching accumulated over decades. Discovering corrugated panels in a storm damaged stretch changes the conversation from restoration toward compliant substitution. Measurement notes flag existing materials early, and any substitution appears in the written quote with its reason, before a homeowner approves the work.",
        },
        {
          type: 'p',
          text: "Business parcels operate under subsection 4.02.C.10, addressing nonresidential fencing. Appearance and material must remain uniform across such a fence, so a commercial fix treats the run as a single composition.",
        },
      ],
    },
    {
      heading: "The six foot permit trigger and where applications go",
      blocks: [
        {
          type: 'p',
          text: "Paperwork hinges largely on height. Cleburne publishes a Quick Guide to Residential Construction, dated October 7, 2025, and that guide places fences taller than 6 feet on its list of work needing a building permit, alongside retaining walls taller than 4 feet. Zoning language echoes the threshold: any fence exceeding 6 feet requires a Building Permit.",
        },
        {
          type: 'p',
          text: "Most repairs preserve existing height, which puts them in different territory than a taller rebuild. Rather than assuming an answer, the contractor examines the specific address, the proposed height, and the scope involved, then determines how permitting applies, well ahead of the first hole. Brand new construction follows a clearer path, since permit filing, whenever the city requires one, forms part of the contractor scope for a new installation.",
        },
        {
          type: 'p',
          text: "Applications move through the city online portal. The guide also points residents toward the Building Services Division, where the Building Official works out of 10 N. Robinson Street, Cleburne, Texas 76033.",
        },
        {
          type: 'p',
          text: "Two checks precede digging regardless of permit status. Buried utilities require locating before holes open, and boundaries plus easements require confirming before any line shifts. Separately, an association holding authority over a property conducts private review under its own documents, independently of the city, so clearing one never clears the other.",
        },
      ],
    },
    {
      heading: "Beyond timber: ironwork, pipe runs, and pool enclosures",
      blocks: [
        {
          type: 'p',
          text: "Metal and mesh fences fail through their own patterns. Iron suits perimeters, business sites, and spots where seeing through the boundary matters, including front yards subject to the transparency minimum described earlier. Trouble usually concentrates at connection points, at an upright that has drifted, or inside a panel bent by impact. Remedies follow the diagnosis: refasten what loosened, straighten or swap what bent, and reset or replace what no longer anchors the run.",
        },
        {
          type: 'p',
          text: "Pipe construction appears most often where land runs larger, out toward working properties and acreage edges, frequently paired with vehicle gates seeing daily cycles. A twisted stretch, an upright surrendering its grip, or an entrance gate hanging out of true all qualify as ordinary, welcome repair work.",
        },
        {
          type: 'p',
          text: "Pool mesh serves a protective role around swimming water, which elevates torn fabric or a misbehaving gate from cosmetic nuisance toward safety concern. Sections get repaired or replaced so the enclosure closes completely and its gate catches by itself. Together with cedar and pine, these three round out the estimator list: cedar, iron, pipe, pine, and pool mesh, five choices in total.",
        },
      ],
    },
    {
      heading: "Three Cleburne settings, three repair personalities",
      blocks: [
        {
          type: 'p',
          text: "Housing age explains much of what crews encounter, given that median construction year of 1983. Streets near the courthouse square downtown hold the oldest housing stock, mature shade trees, and fences assembled through successive partial repairs across decades. There, upright condition and careful matching dominate, because preserving a patched line takes more judgment than replacing it wholesale.",
        },
        {
          type: 'p',
          text: "Northward, recent building along the US 67 corridor and the Chisholm Trail Parkway side of town, plus subdivisions pushing toward Joshua and Burleson along Texas Highway 174, present a contrasting pattern. Tracts completed within narrow time windows tend to enter repair years within narrow windows too. Original builder fences on fresh clay lots begin leaning in clusters.",
        },
        {
          type: 'p',
          text: "Out toward the lake, parcels enlarge and boundaries lengthen. Wood still appears, but pipe and iron claim a larger share of the mileage, and vehicle entrances work harder. Landlords and property managers send work through the same channel as owner occupants.",
        },
      ],
    },
    {
      heading: "Knowing when patching stops paying",
      blocks: [
        {
          type: 'p',
          text: "Every fence reaches a crossover point, and uprights usually mark its location. A failed upright or two, isolated among otherwise sound supports, argues strongly for fixing what exists. Post after post yielding at grade along a continuous stretch argues the opposite, because boards mounted onto failing supports inherit the instability beneath them.",
        },
        {
          type: 'p',
          text: "Replacement reframes the problem. Design can respond directly to the soil profile at that lot from the first footing onward. Height can respect city limits, front sections can honor the openness minimum and the visibility triangle, and materials can come exclusively from what the ordinance permits at that address. Borderline cases need not be guesses: one measurement visit can yield two separate written figures, a repair figure and a replacement figure, both grounded in the same inspection.",
        },
        {
          type: 'p',
          text: "Warranty treatment separates those paths sharply. New installations only: a one year workmanship warranty, provided in writing, covers brand new work. Repairs are excluded from the warranty, so fixing an existing fence carries no such coverage, and the quote states that exclusion openly.",
        },
      ],
    },
    {
      heading: "Shops, service yards, working land, and jobs of one board",
      blocks: [
        {
          type: 'p',
          text: "Residential backyards represent only part of Cleburne repair demand. Companies need dumpster enclosures that stay shut, yards that remain secure overnight, and entrance gates that admit a delivery vehicle in the morning and lock reliably behind it at night. The ordinance even imposes a deadline on neglected business fencing: once the city issues written notice about a dilapidated nonresidential fence, perhaps one with panels missing or broken, or leaning beyond 3 degrees off center, the owner must complete repairs within 30 days, or within whatever period the notice itself specifies.",
        },
        {
          type: 'p',
          text: "Examples span widely. Consider a battered section behind a retail unit along US 67, a lengthy pipe boundary at a working site, or an iron entrance downtown that has stopped shutting properly. Each receives identical treatment to a household job: measurement without charge, permit questions resolved for that parcel, and a written price divided into categories.",
        },
      ],
    },
    {
      heading: "Fixes a homeowner can tackle, and the point where help pays",
      blocks: [
        {
          type: 'p',
          text: "Some maintenance genuinely suits a free Saturday. Replacing one split picket with a matching board is manageable. Tightening a loose picket against a rail that still probes solid is manageable. Rehanging a leaf on fresh hinges also qualifies, provided its supporting upright has not shifted.",
        },
        {
          type: 'p',
          text: "Upright work marks the usual dividing line. Extracting a failed post from its footing, through clay dried brick hard or through loam sitting over limestone, is punishing labor. Whether the repair endures depends on the reset itself: adequate depth, true plumb, a proper footing, and clean connections tying neighboring sections back into the new support. Many owners happily handle boards yet gladly hand over that excavation, particularly since arranging the free measurement beforehand costs nothing.",
        },
      ],
    },
    {
      heading: "Building a quote out of a walk, not a photograph",
      blocks: [
        {
          type: 'p',
          text: "Responsible pricing cannot rest on an image sent by phone. Cameras miss the decisive evidence: the amount of play an upright shows under pressure, the feel of a rail hidden behind pickets, the arc a gate travels through its swing, the gap dry soil has opened around a footing, or rock lurking just below digging depth. Hands and eyes at the fence line gather those facts, which is why measurement spans the whole boundary rather than the worst looking panel.",
        },
        {
          type: 'p',
          text: "Figures then arrive as a written, itemized quote, free of charge, organized by category instead of compressed into one lump figure. Upright work occupies its own category. Boards and rails occupy another. Gate work stands separately, hardware appears as its own line, and hauling away damaged material is accounted for openly. Owners retain genuine choice: proceed with everything, authorize only the failed stretch now and defer tired sections, or compare the repair total against a replacement total drawn from the identical walk.",
        },
      ],
    },
    {
      heading: "More reading for Cleburne fence owners",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "factors that move a repair estimate after the uprights have been tested.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "deciding whether a worn line deserves another fix or a fresh build.",
            },
            {
              label: "Cleburne city page",
              href: "/cleburne",
              text: "services, materials, and local rules gathered for this city in one spot.",
            },
            {
              label: "Cleburne residential fencing",
              href: "/cleburne/residential-fencing",
              text: "planning a brand new fence at a Cleburne home.",
            },
            {
              label: "Cleburne fence permits",
              href: "/cleburne/fence-permits",
              text: "height triggers and application routes explained separately.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "weighing local fence help when several providers serve your area.",
            },
          ],
        },
      ],
    },
    {
      heading: "Three moves between you and a firm figure",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Describe the change you noticed.",
              text: "A rear corner drifting as summer dried the clay, a leaf that must be lifted before its latch seats, a corner bay lying flat, a bent pipe stretch at a work site, or a pool enclosure section that no longer secures the yard.",
            },
            {
              title: "Expect our call, then watch the inspection.",
              text: "Your contractor will call within one business day to schedule your free measurement. On site, uprights get push tested one by one, material and height enter the notes, and permit, front yard, and association questions get settled for your parcel.",
            },
            {
              title: "Choose from the itemized breakdown.",
              text: "Figures arrive separated by category, so the decision stays yours: approve the full scope, stage the work, or set the repair number beside a replacement number.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Cleburne homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Will my repaired fence carry a warranty?",
              a: "No. Repairs are excluded from the warranty, plainly stated. Only new installations receive coverage, in the form of a one year workmanship warranty in writing, and that coverage never extends to work on an existing fence. Your quote repeats the exclusion before approval.",
            },
            {
              q: "Which materials does the online estimator handle?",
              a: "The estimator handles five: cedar, iron, pipe, pine, and pool mesh. During measurement, your contractor verifies which suits the fence already standing at your property and complies with city rules applying there.",
            },
            {
              q: "Can you repair a fence at a business address?",
              a: "Absolutely, at any scale. Assignments range from one battered enclosure bay to an extended pipe boundary, an iron perimeter, or a service entrance that refuses to lock. City standards require nonresidential fencing to stay uniform in appearance and material, and owners who receive written notice about a dilapidated fence must finish repairs within 30 days or follow the timeline their notice gives. Business clients follow the familiar route: measurement without charge, permit review for that parcel, and an itemized figure in writing.",
            },
            {
              q: "Is a job ever too small to book?",
              a: "No. One gate by itself constitutes a complete job, as does a modest board repair at a house, a wide driveway entrance, or the rear gate a company secures each evening. A few boards, one upright, a short loosening iron section, or a torn mesh panel each qualify, beginning with a free measurement and concluding with a written figure.",
            },
            {
              q: "My gate only latches if I lift it. What should I suspect?",
              a: "Suspect the hinge side upright before blaming the latch. Provided that upright stands solid and vertical, remedies concentrate on the leaf: fresh hinges, squaring the frame, bracing against sag, and aligning the catch. Provided it has shifted within shrinking soil or decayed near grade, the durable remedy involves removing the leaf, resetting or replacing the upright, and rehanging everything from a support that stays still. Gate only bookings are welcome, covering driveway leaves and pool gates.",
            },
            {
              q: "Which materials are off limits for a house in Cleburne?",
              a: "Zoning language prohibits corrugated metal panels on residential lots. It also prohibits plastic, apart from mold resistant vinyl, plus anything posing a danger to neighbors or the public, examples being loose nails, broken slats or exposed nails, broken glass, and razor wire. When a damaged older run contains any of those, simply reinstalling the same material is not the plan.",
            },
            {
              q: "How do height limits and front yard openness work here?",
              a: "Fences rising above 6 feet need a Building Permit, wherever they stand. At a front property line the cap is 3 feet, and 4 feet becomes permissible solely when all portions above 3 feet fall outside the Sight Visibility Triangle. Front yard construction must also preserve at least 50 percent transparency, irrespective of material. Your contractor confirms each limit at your address.",
            },
            {
              q: "Does repairing a fence require a city permit in Cleburne?",
              a: "Possibly, depending on scope. The Quick Guide to Residential Construction identifies fences over 6 feet tall as requiring a building permit, and zoning repeats that threshold. Work holding an existing height gets examined individually, weighing the address, height, and tasks planned, before digging begins. New fences differ, because permit filing, whenever required, sits within the contractor scope for those installations.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my Cleburne repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Cleburne",
    groups: [
      {
        label: "Cleburne area repair pages",
        links: [
          { label: "Joshua", href: "/joshua/fence-repair" },
          { label: "Burleson", href: "/burleson/fence-repair" },
          { label: "Alvarado", href: "/alvarado/fence-repair" },
          { label: "Keene", href: "/keene/fence-repair" },
          { label: "Godley", href: "/godley/fence-repair" },
          { label: "Crowley", href: "/crowley/fence-repair" },
          { label: "Rio Vista", href: "/rio-vista/fence-repair" },
          { label: "Granbury", href: "/granbury/fence-repair" },
          { label: "Fort Worth", href: "/fort-worth/fence-repair" },
          { label: "Venus", href: "/venus/fence-repair" },
        ],
      },
    ],
  },
};

export const prosperRepair: SeoPage = {
  slug: "prosper/fence-repair",
  breadcrumbLabel: "Fence Repair in Prosper",
  metaTitle: "Fence Repair in Prosper, TX | Fences Texas",
  metaDescription: "Fence repair in Prosper, TX for leaning lines, worn pickets, and gates out of square. The sixteen foot permit line, steel post rules, board on board street frontage, open fencing near trails, and Blackland clay checked for your address.",
  businessDescription: "Fences Texas matches Prosper property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Prosper",
    description: "Fence repair in Prosper, Texas, under Article 3.19: the sixteen foot permit line for repairs, galvanized steel post standards, board on board street frontage, open fencing near trails and open space, and Blackland clay that moves posts. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Prosper",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Prosper, Texas",
      blocks: [
        {
          type: 'p',
          text: "Repair calls in Prosper tend to sound young. A line put up when the house was new has started to lean at one corner. A gate that closed cleanly last spring now needs a shoulder to lift it home. Pickets along a trail facing run have grayed and opened gaps. Yet the fix still begins where it always does: with the posts and the ground below them.",
        },
        {
          type: 'p',
          text: "Prosper sits across western Collin County and eastern Denton County, organized around US 380, Preston Road, and the Dallas North Tollway corridor. The town covers 25.20 square miles according to the Census Bureau, and nearly every repair address sits in a recent subdivision, on ground that was prairie not long before the streets went in.",
        },
        {
          type: 'cta',
          label: "Price my Prosper repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "A young town where whole streets reach repair age together",
      blocks: [
        {
          type: 'p',
          text: "The Census counted 30,174 people in Prosper on April 1, 2020. The estimate for July 1, 2025 reached 45,605, a rise the Bureau puts at 51.2 percent from the 2020 estimates base. Households numbered 11,239 for 2020 to 2024, and the owner occupied rate was 87.9 percent, so the person calling about a fence here is the owner behind it.",
        },
        {
          type: 'p',
          text: "The median year a home in Prosper was built is 2014, from the American Community Survey for 2020 to 2024. Houses arrived in the same building waves, their fences went up in the same seasons, and those fences now share an age. A subdivision can move from brand new lines to widespread post, rail, and gate attention within a short span, because everything was built at once.",
        },
      ],
    },
    {
      heading: "The sixteen foot line that decides the permit question early",
      blocks: [
        {
          type: 'p',
          text: "Prosper answers the permit question for small repairs directly. Article 3.19 requires a fence permit from the building inspection division before installation, covering alterations, additions, and changes as well. It then carves out an exception: a permit is not required if repairs do not exceed 16 linear feet of the fence over a 12 month period.",
        },
        {
          type: 'p',
          text: "That sentence sorts many jobs early. Swapping a short run of storm damaged pickets inside that limit sits on one side of the line. Rebuilding a long side yard, moving a boundary, or replacing posts along an extended stretch sits on the other, and belongs in the permit process from the start.",
        },
        {
          type: 'p',
          text: "Applications go through the town online permitting portal, under the EnerGov submittal type for fences. The town submittal sheet at 250 W. First Street, phone 972-346-3502, asks for a site plan based on the survey, with easements marked, plus a construction plan with images of the proposed material. A property on septic also needs an OSSF permit from Collin County Development Services. For a brand new fence, filing sits inside the contractor scope of work. For repairs, the contractor checks the scope against the sixteen foot rule for the exact address before digging.",
        },
        {
          type: 'p',
          text: "Easements carry their own limits. No fence may run lengthwise within a public easement, sit in the floodplain or the public right of way, or cross property lines, and none may be built inside a drainage easement unless the Town Engineer has first advised the Building Official in writing that it will probably not interfere with the natural flow of water. An association review, where a subdivision has one, runs on a separate track from the town permit, confirmed for the exact address during the measurement.",
        },
      ],
    },
    {
      heading: "What Prosper asks of a wooden fence",
      blocks: [
        {
          type: 'p',
          text: "Under the town wooden fence standards, vertical posts on a wooden fence must be galvanized steel, at least 16 gauge, spaced no more than eight feet on center, and set in a concrete footing. Wooden posts remain allowed only for picket, split rail, ranch style or agricultural fences, and other open decorative fences approved by the Building Official or a designee.",
        },
        {
          type: 'p',
          text: "Pickets must be at least one half inch thick. The wood itself must be insect resistant, with cedar and pressure treated yellow pine named in the code as examples. Spruce is not a permitted wood material in Prosper, which matters when a repair tries to match boards bought off a general lumber rack. All wood material must also be stained, pressure treated, painted, or adequately sealed against decay.",
        },
        {
          type: 'p',
          text: "Orientation is written down as well. The back side of the fence, the side showing exposed posts or rails, must face away from view from the adjacent street or right of way, so the finished face looks outward. Ground contact gets its own rule: the bottom of the fence must keep wood off the soil, either with a concrete strip between the supports or by raising the pickets at least three inches off the ground. A two inch by six inch kick board may cover that gap and may touch the ground.",
        },
        {
          type: 'p',
          text: "Street visible wood fences carry one more requirement: board on board with a top rail. A side by side pattern that is fine along an interior line may not satisfy the rule on the street side, so the measurement notes which runs face a street before materials are ordered. In the online estimate, the material choices are cedar, iron, pipe, pine, and pool mesh.",
        },
        {
          type: 'pull',
          text: "In Prosper the permit question has a number on it, sixteen linear feet in twelve months, and the wood fence rules name the post, the species, and the spacing before a single board comes off.",
        },
      ],
    },
    {
      heading: "Black clay underneath, even under new sod",
      blocks: [
        {
          type: 'p',
          text: "New landscaping can hide old geology. Prosper sits on the Blackland Prairie, the dark clay belt running from north of Dallas south toward San Antonio. A synthesis of federal soil survey data for the town puts Houston Black clay at about 42 percent of mapped soil, Austin silty clay at about 14 percent, Heiden clay at about 9 percent, and Branyon clay at about 8 percent, with roughly three quarters of the town rated high or very high for shrink swell.",
        },
        {
          type: 'p',
          text: "The Texas Water Development Board describes Houston Black as occurring on about 1.5 million acres in the Blackland Prairie, formed under prairie vegetation in calcareous clays and marls. Because of its highly expansive clays, these soils are recognized as classic Vertisols, shrinking and swelling markedly as moisture changes. Water enters quickly when the soil is dry and cracked, then very slowly once moist. The series was established in 1902.",
        },
        {
          type: 'p',
          text: "For a fence, that behavior shows up as seasonal movement around a footing. Wet periods swell the clay and grip a post tightly. Long dry stretches shrink it, cracks open, and play develops around the base. A corner that stood plumb in spring can lean by late summer without any storm to blame. Irrigation sharpens the effect: a side yard kept green moves on a different cycle from a back line that bakes between rains, which is why one stretch can need post work while the next only needs boards. Ferris clay belongs in the same regional Blackland family across Collin and Denton counties, though the town synthesis quantified Houston Black, Austin, Heiden, and Branyon instead. Expansive ground is the default assumption in Prosper, and footing and spacing get planned with movement in mind.",
        },
      ],
    },
    {
      heading: "Open fencing where yards meet trails, parks, and open ground",
      blocks: [
        {
          type: 'p',
          text: "Many Prosper lots back onto something other than another backyard. Where a fence stands next to public or private open space, a park, a hike and bike trail, or a thoroughfare or collector street shown on the town Thoroughfare Plan, the open fencing requirements apply. Those fences must be ornamental metal, tubular steel, or split rail, with at least 50 percent through vision. The town submittal sheet says the same in shorter form for lots beside open space, trails, and parks: wrought iron is required there.",
        },
        {
          type: 'p',
          text: "Wooden fences legally installed on or before October 7, 2015 may be replaced with a wooden fence that meets the current standards. That date can decide whether a like for like wood rebuild is available near a trail or whether the run needs to change to an open style, so the contractor confirms the category for that lot before quoting.",
        },
        {
          type: 'p',
          text: "Repair on an iron run beside a trail looks different from picket work. Sections loosen at connections, a post drifts, or a panel takes damage. The scope is targeted: secure what loosened, reset or replace the post that moved, and address the damaged panel.",
        },
      ],
    },
    {
      heading: "Height, front yards, and key lots",
      blocks: [
        {
          type: 'p',
          text: "The town submittal sheet sets the general ceiling: fencing and screening walls may not exceed eight feet measured from grade. The code adds a narrow exception for tennis courts, where fencing may go above eight feet but not above 15 feet. A repair that adds height is therefore a code question, not a carpentry choice, settled before posts are ordered.",
        },
        {
          type: 'p',
          text: "Front yards follow an approval path of their own. A fence or low wall in the required front yard needs Town Manager approval, requested on a form from the Department of Development Services, with an appeal to the Town Council if denied. Front yard fences must keep at least 50 percent through vision. Low solid walls there may not exceed three feet and must be clay fired brick, natural stone, or manufactured stone. Chainlink is not permitted in a required residential front yard at all.",
        },
        {
          type: 'p',
          text: "Key lots, where a side yard faces a side street, have a placement rule: fences on key lots cannot cross the building line adjacent to the side street unless built of wrought iron. Every fenced enclosure also needs at least one gate at least three feet wide. Fence arms may not be constructed, and the prohibited list bars barbed wire, fiberglass panels, and corrugated steel or sheet iron, with agricultural parcels handled under their own provision.",
        },
      ],
    },
    {
      heading: "Gates get the hardest daily workout in a new suburb",
      blocks: [
        {
          type: 'p',
          text: "A fixed panel can hide a small shift. A gate announces it. The leaf swings through the same arc and meets the same latch daily, so a hinge post that has moved even slightly shows up as dragging, rubbing, or a latch that only catches when lifted.",
        },
        {
          type: 'p',
          text: "Diagnosis starts at that post. When it still stands firm and plumb, the work stays on the leaf: worn hinges replaced, a frame brought back to square, the latch realigned. When the post has loosened in clay that shrank away from its footing, hardware alone will not hold. The durable sequence takes the gate down, resets or replaces the post in concrete, and rehangs the leaf.",
        },
        {
          type: 'p',
          text: "Gate only work stands on its own here. A pedestrian gate in Star Trail, a wide double gate on an estate lot near Gentle Creek, a service gate at a business along US 380 that has to lock every night: each can be the whole job, and a gate that will not latch is a containment and security problem, not a cosmetic annoyance.",
        },
      ],
    },
    {
      heading: "Reading a line in order: supports first, then rails, then boards",
      blocks: [
        {
          type: 'p',
          text: "Homeowners count what catches the eye, which is usually pickets. A measurement walks the line in the opposite order. Supports come first, because everything fastened to a moving post inherits that movement. Each post gets a push test, and any softness, rocking, or lean gets noted before a board is counted.",
        },
        {
          type: 'p',
          text: "Rails come second. A rail that has lost strength behind the pickets lets boards wander even when the boards are sound. Only after supports and rails are graded do pickets get their count: split, cupped, warped, or rotted at the bottom edge.",
        },
        {
          type: 'p',
          text: "That order protects the budget in both directions. Sound posts and rails mean a board level repair can return a line to service without rebuilding it. Failed posts under fresh looking boards mean board money spent alone would be spent twice. Storm work follows the same logic outward: the panel on the ground gets attention, and so do the uprights and rails beside it that absorbed the same force.",
        },
      ],
    },
    {
      heading: "Windsong Ranch, Star Trail, and the older pockets",
      blocks: [
        {
          type: 'p',
          text: "Windsong Ranch anchors the west side along US 380, a master planned community of about 2,000 acres planned for up to 3,500 homes, built around a lagoon that opened in 2019. Star Trail, nearer the Tollway corridor north of US 380, covers more than 800 acres with more than 1,700 lots, a community park, and pools. In phased communities like these, fences share builders, materials, and install dates street by street, so repair needs tend to arrive street by street as well.",
        },
        {
          type: 'p',
          text: "Association review is part of life in master planned subdivisions, and it applies to fence work as it does to other exterior changes. What a given association requires at a specific home is confirmed for that exact address during measurement and quoting. No internal rule for any named community is assumed here, because those documents belong to each association.",
        },
        {
          type: 'p',
          text: "Older pockets read differently. Gentle Creek Estates, on the east side around its golf course, holds custom homes built from the late 1990s into the 2010s on larger lots. Whitley Place is an established gated enclave on larger landscaped lots, and Lakes of La Cima has homes from around 2010, a pool, a lake, and greenbelt trails. On larger lots, runs are longer and gates wider, which makes a full walk of the line even more important. PGA Frisco sits in neighboring Frisco, close to the western edge of Prosper.",
        },
      ],
    },
    {
      heading: "Iron, pipe, and pool mesh beyond the wood runs",
      blocks: [
        {
          type: 'p',
          text: "Not every Prosper line is wood. Iron appears on trail facing lots, around pools, on commercial frontage, and on estate lots where an open view is the point. Its failures concentrate at connections, at drifted posts, and where a vehicle or mower bent a section.",
        },
        {
          type: 'p',
          text: "Pipe fencing serves larger properties and working sites, including agricultural parcels on the town edges. Pool mesh, the fifth material in the estimate tool alongside cedar, iron, pipe, and pine, guards pool enclosures, and a torn section or a gate that has stopped latching deserves timely work because the enclosure exists for safety.",
        },
      ],
    },
    {
      heading: "How the written figure gets built",
      blocks: [
        {
          type: 'p',
          text: "A photograph cannot price a Prosper repair responsibly. The camera misses how much play a post shows at its base, whether a rail has softened behind sound looking pickets, and whether a run faces a street and needs board on board construction. Those facts come from hands and eyes at the fence, so the measurement covers the entire line.",
        },
        {
          type: 'p',
          text: "The quote then arrives in writing, broken into categories: post work in one group, boards and rails in another, gate work in another, hardware itemized, and removal of damaged material accounted for. The owner can approve the full scope, stage the work, or set the repair figure beside a replacement figure from the same walk.",
        },
      ],
    },
    {
      heading: "Repair now, or start the line over",
      blocks: [
        {
          type: 'p',
          text: "The tipping point sits at the supports. One or two failed posts in an otherwise sound line argue clearly for repair, especially where the rest of the fence has most of its life ahead. When post after post along one stretch rocks at the base, the argument turns, because new boards fastened to moving supports move with them and the stretch gets paid for twice.",
        },
        {
          type: 'p',
          text: "A replacement resets the equation at that lot: steel posts in concrete at code spacing, pickets held off the ground, street facing runs built board on board with a top rail, and open fencing where the lot meets a trail. When the decision is close, the same measurement can produce both figures.",
        },
        {
          type: 'p',
          text: "Coverage separates the two paths in writing. A new installation carries a one year workmanship warranty in writing. Repair work does not: repairs are excluded from the warranty, and the repair quote repeats that exclusion.",
        },
      ],
    },
    {
      heading: "Business sites, estate lots, and single board jobs",
      blocks: [
        {
          type: 'p',
          text: "Repair demand here is not only backyard demand. Businesses along US 380 and around the Gates of Prosper retail area near the Tollway need enclosures that stay secure, service gates that open for deliveries and lock behind them, and iron frontage that still looks intentional. A long pipe run, a damaged enclosure section, or an office gate that no longer closes: all are welcome, at any scale, on the same route as a home job.",
        },
        {
          type: 'p',
          text: "The smallest work counts the same way. A handful of pickets and one post, a single gate rehung, a short iron section, one torn pool mesh panel: any of these can be the entire job. HOA governed subdivision work is welcome on the same terms, with association review confirmed for the exact address.",
        },
      ],
    },
    {
      heading: "More reading for Prosper fence owners",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "what pushes a repair figure higher or lower once posts are counted.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "weighing a tired line against a fresh start.",
            },
            {
              label: "Prosper city page",
              href: "/prosper",
              text: "fence work across the town in one place.",
            },
            {
              label: "Prosper residential fencing",
              href: "/prosper/residential-fencing",
              text: "new fences for Prosper homes.",
            },
            {
              label: "Prosper fence permits",
              href: "/prosper/fence-permits",
              text: "the town permit rules on their own page.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "comparing fence help across the region.",
            },
          ],
        },
      ],
    },
    {
      heading: "From first call to a written price",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Describe what changed.",
              text: "A corner leaning after a dry stretch, a gate that needs lifting to latch, a trail facing iron section working loose, a short storm damaged run, or a pool enclosure gate that no longer secures.",
            },
            {
              title: "Take the call, then walk the line.",
              text: "Your contractor will call within one business day to schedule your free measurement. On the visit, every post gets a push test, street and trail facing runs get noted, and the permit, height, and association questions for your address get answered.",
            },
            {
              title: "Decide from the written breakdown.",
              text: "The price arrives split by category, leaving the choice yours: approve the full scope, stage the work so the failed stretch goes first, or weigh the repair total against a replacement total.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Prosper homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a fence repair in Prosper need a permit?",
              a: "Often not, within a clear limit. Article 3.19 requires a permit before installation and for alterations, additions, or changes, but no permit is required if repairs do not exceed 16 linear feet over a 12 month period. Larger rebuilds, moved lines, and material changes belong in the permit process through the town online portal, and the contractor checks your scope against the rule before digging. On a brand new fence, the filing sits inside the contractor scope of work.",
            },
            {
              q: "How tall can a fence be in Prosper?",
              a: "The town submittal sheet caps fencing and screening walls at eight feet measured from grade, with tennis court fencing allowed higher but not above 15 feet. Front yard fences need Town Manager approval and at least 50 percent through vision, and key lot fences cannot cross the building line next to the side street unless wrought iron. Your contractor confirms how those limits land on your lot.",
            },
            {
              q: "What posts and wood does Prosper require on a wooden fence?",
              a: "Vertical posts must be galvanized steel, at least 16 gauge, spaced no more than eight feet on center, and set in concrete, with wooden posts allowed only for picket, split rail, ranch style, agricultural, and approved open decorative fences. Pickets must be at least one half inch thick, wood must be insect resistant such as cedar or pressure treated yellow pine, and spruce is not permitted. Street visible wood fences must be board on board with a top rail.",
            },
            {
              q: "My gate drags and needs lifting to latch. What is failing?",
              a: "The hinge post decides. If it stands firm and plumb, the work is usually hinges, squaring the frame, and realigning the latch. If it loosened as clay shrank around its footing, the lasting repair resets or replaces the post in concrete and rehangs the gate, since hardware alone cannot hold alignment on a moving support.",
            },
            {
              q: "Can a single gate or a very small repair be the whole job?",
              a: "Yes. A gate on its own, a few pickets with a single post, a short iron section, or one pool mesh panel can each be the entire job. Each starts with a measurement at no charge and ends with a price in writing, itemized by category.",
            },
            {
              q: "Do fence repairs in Prosper come with a warranty?",
              a: "No. Repairs are excluded from the warranty. A one year workmanship warranty in writing attaches to new installations only, never to repair work, and the repair quote states that exclusion plainly.",
            },
            {
              q: "Do you handle commercial fence repair in Prosper?",
              a: "Yes, at any scale. Commercial scopes include a damaged enclosure section, a long pipe run, an iron perimeter, and a service gate that no longer locks. The line is measured at no charge, permitting is checked for that address, and the price returns in writing, split into categories.",
            },
            {
              q: "What materials can the online estimate cover?",
              a: "The estimate tool covers five materials: cedar, iron, pipe, pine, and pool mesh. At the measurement, the contractor confirms which fits the existing line, the town standards for your lot, and any open fencing requirement where your yard meets a trail, park, or open space.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my Prosper repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Prosper",
    groups: [
      {
        label: "Prosper area repair pages",
        links: [
          { label: "Celina", href: "/celina/fence-repair" },
          { label: "Frisco", href: "/frisco/fence-repair" },
          { label: "McKinney", href: "/mckinney/fence-repair" },
          { label: "Little Elm", href: "/little-elm/fence-repair" },
          { label: "Aubrey", href: "/aubrey/fence-repair" },
          { label: "Allen", href: "/allen/fence-repair" },
          { label: "Plano", href: "/plano/fence-repair" },
          { label: "Cross Roads", href: "/cross-roads/fence-repair" },
          { label: "Gunter", href: "/gunter/fence-repair" },
          { label: "Melissa", href: "/melissa/fence-repair" },
        ],
      },
    ],
  },
};
