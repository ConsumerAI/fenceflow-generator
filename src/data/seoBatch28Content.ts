// SEO queue batch 28 (Dec 16, 2026): the next demand-ordered pages from
// the keyword map reservoir (keyword-universe.csv), after batch 27. Three
// new fence repair pages (Farmers Branch fence repair 20, Waxahachie
// fence repair 20, Forney fence repair 19), ranked by
// the queue scoring method: proven GSC impressions x striking distance
// factor x page gap factor.
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// with 8-word shingle uniqueness checked against the shipped corpus
// and within the batch: all pairs under 5 percent.
// Drafts and pass record:
// ~/workspace/fence-rebuild/seo-batch-28-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const farmersBranchRepair: SeoPage = {
  slug: "farmers-branch/fence-repair",
  breadcrumbLabel: "Fence Repair in Farmers Branch",
  metaTitle: "Fence Repair in Farmers Branch, TX | Fences Texas",
  metaDescription: "Farmers Branch, TX fence repair under the city repair matching rule and the 20 foot permit exemption, on Elm Fork bottom ground and blackland clay, with gate repair for homes and businesses checked against your own address.",
  businessDescription: "Fences Texas matches Farmers Branch property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Farmers Branch",
    description: "Fence repair in Farmers Branch, Texas, with the city repair matching rule in Chapter 56, the twenty foot permit exemption in the residential code, the leaning fence repair duty, and gate repair for homes and businesses checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Farmers Branch",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Farmers Branch, Texas",
      blocks: [
        {
          type: 'p',
          text: "Farmers Branch sits in northwestern Dallas County, twelve miles north of downtown Dallas, where Interstate Highway 35E and the older farm roads cross ground that was prized farmland long before it was suburb. The Handbook of Texas records that the settlement began as Mustang Branch, named for the wild grapes along the creek, and took the name Farmers Branch because of the rich soil underfoot. That soil, and the age of the neighborhoods built on it, shape nearly every fence repair in Farmers Branch, TX.",
        },
        {
          type: 'p',
          text: "This is a mature, built out city. Many of its fences have already lived through several owners, several summers of drought, and at least one earlier round of patching. A repair call here rarely starts with a dramatic collapse. It starts with a side gate that drags, a back line that leans a little further every year, or a stretch of boards that no longer matches the run beside it. This page sets out the ground, the city rules that were actually verified for Farmers Branch, and how a repair gets measured and quoted in writing.",
        },
        {
          type: 'cta',
          label: "Book my Farmers Branch repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "A settlement older than Dallas County itself",
      blocks: [
        {
          type: 'p',
          text: "The history matters because it explains the lot pattern. Thomas Keenan, Isaac B. Webb, and William Cochran arrived in 1842 and took original land grants in the area that became Farmers Branch. The Handbook of Texas calls the town the best known in Dallas County during the 1840s, since it held the first office of the Texan Land and Emigration Company, the Peters colony operation, from 1845. Webb founded the first formal church in the county in 1845, became the first postmaster when the post office opened on January 5, 1848, and the county's first blacksmith shop and first gristmill both stood here.",
        },
        {
          type: 'p',
          text: "Rail service arrived in 1878, when the Dallas and Wichita Railway was completed from Dallas to Lewisville through Farmers Branch, and by World War I the community was a shipping center for grain and cotton with about 300 residents. Growth stayed slow until after World War II. The community incorporated in April 1946, drilled a new artesian well, built a water tower, and laid new water mains. By the mid 1970s the population had reached 28,550, and the city that repair crews work in today was largely in place: postwar houses on established lots, mature trees, and fences that have been rebuilt in pieces over decades.",
        },
      ],
    },
    {
      heading: "A built out city, counted",
      blocks: [
        {
          type: 'p',
          text: "The Census Bureau counted 35,991 people in Farmers Branch on April 1, 2020, and its estimate for July 1, 2025 rose to 38,320, measured against an April 1, 2020 estimates base of 35,572. That is growth of 7.7 percent across five years in a city with little empty land, which means most fence work here is work on an existing line, not a first fence on a fresh lot.",
        },
        {
          type: 'p',
          text: "Between 2020 and 2024 the city counted 15,810 households. Owner occupied homes made up 42.4 percent of housing units, a lower share than the repair towns further out, because Farmers Branch carries a large stock of apartments and rental houses alongside its owner occupied streets. About 83.0 percent of residents age one and older were living in the same house as the year before. For repair work the mix cuts both ways: landlords and property managers order fence work here alongside homeowners, and both groups get the same free measurement and the same written, itemized quote.",
        },
      ],
    },
    {
      heading: "Elm Fork bottoms and blackland clay under the posts",
      blocks: [
        {
          type: 'p',
          text: "Farmers Branch takes its ground from two parents. The Elm Fork of the Trinity River runs along its western side, with Mustang Branch and other creeks crossing the city, and low ground near those channels carries alluvial soil that stays wet longer after rain. Away from the creeks, the upland soil is blackland: Texas Parks and Wildlife describes the Blackland Prairie as resting on Upper Cretaceous marine chalks, marls, limestones, and shales that weathered into black, calcareous, alkaline, heavy clay. The federal ecological site description for the region calls those soils moderately deep to very deep, richly black, and marked by a shrink and swell character.",
        },
        {
          type: 'p',
          text: "Shrink and swell is the whole repair story on the upland lots. Clay that drinks in winter rain and swells, then dries hard and pulls back through a Texas summer, works on a fence post the way a slow tide works on a dock piling. The post does not snap. It loosens, a fraction at a time, until the line it carries leans with it. Creek side lots add a second mechanism: soil that stays soft longer lets a footing settle or tilt under load, and standing water against the bottom boards rots wood from the ground up. Which mechanism owns a given fence is a lot by lot question, answered by probing the post bases at the visit, never by naming a soil series from a regional map.",
        },
        {
          type: 'pull',
          text: "In Farmers Branch the lean is rarely about the boards. It is about clay that swells, dries, and pulls back, or creek ground that stays soft, loosening the post a season at a time.",
        },
      ],
    },
    {
      heading: "How those two grounds fail a fence differently",
      blocks: [
        {
          type: 'p',
          text: "On the upland clay, failure announces itself at the latch first. A gate that closed cleanly in spring needs lifting by August, because the hinge post has drifted in shrunken ground. Rails stay sound while their fasteners loosen, and a whole run can lean as one piece while every board on it still has years left. Repairing that run means resetting posts, not reskinning them.",
        },
        {
          type: 'p',
          text: "On the low ground near the creeks, the boards go first. Bottom rails sit in damp soil and leaf litter, sprinkler spray lands on the same low boards every cycle, and decay starts at the ground line where nobody looks. Posts in soft wet ground tilt rather than loosen, often toward the drainage path. A repair plan that treats both grounds the same will fix the wrong half of each fence, so the measurement reads every run against the slope and drainage of its own lot.",
        },
      ],
    },
    {
      heading: "How a repair inspection reads a Farmers Branch line",
      blocks: [
        {
          type: 'p',
          text: "An inspection here is detective work on an old fence, and it begins with the hands. Every post base is shoved and probed at the soil line, because so many Farmers Branch fences stand on posts that have already outlived one set of boards and are quietly deciding whether to outlive another. A post that gives under pressure, or shows a crescent gap where the clay has shrunk away from it, goes on the reset list regardless of how good the boards above it look.",
        },
        {
          type: 'p',
          text: "The boards get their own examination, rails squeezed for the softness that precedes visible rot, pickets checked for splits and for the ground line decay that creek side lots specialize in. Corners are treated as the load bearing points they are and sighted down both directions. Then every gate is worked: swung wide, released, and watched to see whether it finds its latch alone, with pool gates held to that same unaided standard. The visit notes sort the whole fence into posts that can stay, boards that can stay, and stretches where neither can, and the written quote is priced off that sort, run by run.",
        },
      ],
    },
    {
      heading: "The 20 foot line: where Farmers Branch stops requiring a permit",
      blocks: [
        {
          type: 'p',
          text: "Farmers Branch draws its repair line in the residential code itself. Ordinance 3406, which adopted the 2015 International Residential Code with local amendments, rewrote Section R105.2 to list the work that needs no permit, and item five on that list reads simply: fences less than 20 feet in length. A short repair, a gate bay, a few panels clipped by a falling limb, sits under that line and proceeds without a permit file. Work at or beyond 20 feet, and any new fence, enters the permit process in the ordinary way.",
        },
        {
          type: 'p',
          text: "The same ordinance gives fence permits a short life. Section R105.5.1 provides that every permit issued for the construction of fences or accessory buildings expires and becomes void 90 days after the date of issuance, and that work may not continue under an expired permit. Portions of a fence left unfinished under a dead permit in a residential area are to be removed and the ground restored. For a repair that does need a permit, the practical lesson is sequencing: the measurement, the written quote, and the city filing happen close together, so the clock and the work start at nearly the same time.",
        },
        {
          type: 'p',
          text: "One honesty point belongs here. This page prints no general height ceiling for Farmers Branch. City permit documents from the middle of the last decade printed a maximum of eight feet, measured from the ground to the top of the fence, while the city's current fence standards are quoted elsewhere at a higher figure. Those two readings were not reconciled from an official current text opened for this page, so no ceiling is stated as fact. The height reading for your address is confirmed with the city during the measurement, before any figure is final.",
        },
      ],
    },
    {
      heading: "The maintenance rule: repairs must match what already stands",
      blocks: [
        {
          type: 'p',
          text: "The second city text speaks to repair directly, and it is the one Farmers Branch homeowners feel most often. The city's Code Enforcement guidance, under Chapter 56, Article VIII, states three things. Fences and walls must be kept in good, safe condition at all times. Repairs to a fence or wall must be of the same design, material, and color as the original fence. And a leaning fence must actually be repaired: using objects to prop up a leaning fence is prohibited.",
        },
        {
          type: 'p',
          text: "That matching duty changes how a repair is planned. A patched stretch cannot switch species, profile, or color midway and call itself finished. The measurement therefore records what is standing now, board profile, material, and finish, before any replacement is specified, and the quote prices the match. It also means a propped and braced lean, the board wedged against a post that many yards quietly rely on, is not a repair the city accepts. The post gets reset or replaced, and the line stands on its own again.",
        },
      ],
    },
    {
      heading: "Pool barriers in Farmers Branch",
      blocks: [
        {
          type: 'p',
          text: "The city's code enforcement guidance deals with pools in a single sentence: pools must have barriers that meet the requirements of the Pool and Spa Code. It publishes no dimension there, and this page invents none on the city's behalf. The dimension most Texas pool owners work to comes from state law instead. Chapter 757 of the Texas Health and Safety Code, the Pool Yard Enclosures chapter, sets the enclosure at no less than 48 inches tall and requires its gates to close and latch by themselves. That figure is a state law baseline, and the Farmers Branch reading for a given yard is confirmed during the measurement.",
        },
        {
          type: 'p',
          text: "Barrier failures are rarely dramatic. They are the gate that stops an inch short of latching, the latch that works only when the leaf is lifted, the mesh panel torn at a corner fixing. Each leaves a pool yard open in practice while looking closed from the patio. Repairing a barrier can be a one panel or one gate job, and the test applied is mechanical: release the gate and see whether it closes and catches, every time, untouched.",
        },
      ],
    },
    {
      heading: "Gate repair in Farmers Branch, from side gates to shop entrances",
      blocks: [
        {
          type: 'p',
          text: "A gate is a machine with one moving part, and in this city its failures trace back to the ground. The hinge post stands in clay that swells, shrinks, and loosens its hold a season at a time, and as the post drifts the leaf drops, the latch wanders off its keeper, and the owner starts lifting the gate by its frame to close it. Replacing that latch or those hinges without touching the post treats the symptom and schedules the next call. The durable sequence is the opposite: firm the post up first, hang the leaf true, square and brace the frame, and only then set the hardware.",
        },
        {
          type: 'p',
          text: "That is the household pattern, repeated across the postwar streets. The commercial pattern is the same disease at higher mileage. Commercial gate repair in Farmers Branch is a small but steady share of the work, called in by shops, warehouses, and yards along the highway and industrial corridors, where a gate might cycle dozens of times a day and where a leaf that will not close at night is a security problem, not an inconvenience. Bent leaves from vehicle contact, worn hinges, and latches that no longer reach are the usual findings, and they are assessed against the duty cycle the gate actually lives, which is why a business gate gets its post, hinges, and alignment checked as one system.",
        },
      ],
    },
    {
      heading: "Repair work beyond wooden boards",
      blocks: [
        {
          type: 'p',
          text: "Wood pickets are only one line in the Farmers Branch repair book. Ornamental iron stands in front of businesses and around pools across the city, and it arrives with welds cracked by a nudge from a vehicle, panels pushed out of plane, and rust thinning the metal where it meets the ground, three separate problems with three separate remedies. Pipe fencing survives on the older, larger parcels, dividing side lots and service areas, and a bent pipe section or a pipe post leaning under its gate is routine work. Pool mesh tears and goes slack in its frames, and a one panel replacement is a complete job. The online estimator prices five materials and no more: cedar, iron, pipe, pine, and pool mesh.",
        },
        {
          type: 'p',
          text: "Underground comes before any of it. The excavator working in Texas requests a utility locate through Texas811 at least two business days before digging, waits for the companies to mark their lines, confirms that each one has answered, and digs with respect for the marks. Farmers Branch packs its alleys and easements with decades of buried services, and that locate sequence is the difference between a post reset and a cut line.",
        },
      ],
    },
    {
      heading: "Shared lines, alleys, and the neighbor on the other side",
      blocks: [
        {
          type: 'p',
          text: "Most Farmers Branch fences are shared in practice even when they are owned on paper by one side. Postwar lots are compact, side lines run close to driveways, and many back lines face alleys that carry the trash route, the utility poles, and the garage doors. A repair on a shared line goes better when the neighbor hears about it before the work starts, and the measurement visit can mark exactly which posts and panels fall on which side of the line, so both households are looking at the same facts.",
        },
        {
          type: 'p',
          text: "Alleys add their own wear. Gates opening onto an alley get clipped by turning vehicles, posts near the alley edge take splash and runoff from the pavement, and a leaf that swings out over the alley is a leaf waiting to meet a truck mirror. Where a fence encloses ground that holds a utility easement, access for the utility has to survive the repair: a gate or removable section where the easement runs is part of the plan, not an afterthought. Those details are settled address by address at the visit, because easement positions come from the survey of the individual lot.",
        },
        {
          type: 'p',
          text: "Some streets also carry a homeowners association or deed restrictions with their own fence provisions, covering things like finish color or board style. Those rules vary too much from one community to the next for any to be printed here, and the city matching duty described above sits underneath them either way. The visit sorts out which layers apply to your address before the quote is written.",
        },
      ],
    },
    {
      heading: "Three scopes, and where the warranty line falls",
      blocks: [
        {
          type: 'p',
          text: "Owners here generally pick one of three scopes. Fix the fault alone, when the rest of the fence is genuinely healthy: a single gate bay, a few rotted boards at a damp corner, a short vehicle damaged stretch. Rebuild a whole side, when one run has aged past its neighbors, usually the line holding water near a creek lot or the line whose posts have drifted most in the clay. Or start over entirely, when the post failures repeat around the yard and patching has become a subscription rather than a solution.",
        },
        {
          type: 'p',
          text: "The warranty line in the paperwork is bright. New installations get a written warranty of one year on workmanship, and the materials in them are covered under their manufacturers' terms. Repairs do not inherit that warranty. What covers a repair is the language of its own written quote, placed in front of the owner before a single post is pulled. If the repair and replacement numbers come out close, both can be written from the one measurement and compared directly.",
        },
      ],
    },
    {
      heading: "Homes, businesses, and jobs of every size",
      blocks: [
        {
          type: 'p',
          text: "This page turns nobody away for the size or the setting of the work. A business on the corridors can bring a single problem, a yard gate that will not secure at closing time, a frontage panel crushed by a truck, and have it measured and quoted like any other job, or hand over an entire perimeter in the same visit. The industrial and office stock in this city keeps fences working for a living, and that work is welcomed here.",
        },
        {
          type: 'p',
          text: "The same welcome runs at houses, where the job might be one board beside a driveway or every run the lot owns. Small repairs are not a distraction from the real work on this page. They are the real work, and each one starts with a free measurement and finishes with figures in writing.",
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
              label: "Farmers Branch city page",
              href: "/farmers-branch",
              text: "every fence service offered across the city.",
            },
            {
              label: "Farmers Branch residential fencing",
              href: "/farmers-branch/residential-fencing",
              text: "planning a new fence for a Farmers Branch house.",
            },
            {
              label: "Farmers Branch fence permits",
              href: "/farmers-branch/fence-permits",
              text: "the permit rules that shape fence work in the city.",
            },
            {
              label: "Farmers Branch commercial fencing",
              href: "/farmers-branch/commercial-fencing",
              text: "fence and gate work for Farmers Branch businesses.",
            },
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "factors that push a repair figure up or down.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "comparing providers serving this area.",
            },
          ],
        },
      ],
    },
    {
      heading: "How a Farmers Branch repair moves from call to written figure",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Say what the fence has started doing.",
              text: "A latch that stopped catching over the summer, a run leaning a little further each season, boards rotting at the ground line near a creek lot, or a shop gate that will not lock at closing time.",
            },
            {
              title: "Book the visit on the callback.",
              text: "Your contractor calls within one business day to schedule your free measurement. The visit measures every run, tests each post base, notes ground and drainage stretch by stretch, and settles the permit, matching, and height questions for your address.",
            },
            {
              title: "Decide with the quote in hand.",
              text: "The figures come in writing, separated by kind of work, and the choice stays with you: all of it in one pass, the failed stretch first with the rest staged, or repair and replacement figures from the same visit set side by side.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Farmers Branch fence owners put to us",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a small fence repair in Farmers Branch need a permit?",
              a: "The city residential code amendment lists fences less than 20 feet in length among the work exempt from permit. At or beyond that length, and for any new fence, a permit is required, and a fence permit expires 90 days after it is issued. The measurement settles which side of the line your job falls on.",
            },
            {
              q: "The city says my repair has to match. What does that mean in practice?",
              a: "The code enforcement guidance under Chapter 56, Article VIII requires repairs to be of the same design, material, and color as the original fence, and fences must be kept in good, safe condition at all times. The visit records the profile, material, and finish already standing, and the quote prices that match.",
            },
            {
              q: "Can I just brace my leaning fence back up?",
              a: "The same city guidance says no. Leaning fences must be repaired, and using objects to prop up a leaning fence is prohibited. On Farmers Branch clay a lean usually means the post has loosened in ground that swells and shrinks, so the lasting repair resets or replaces the post rather than wedging the line.",
            },
            {
              q: "Does a repair come with a warranty?",
              a: "It carries its own, not the installation one. The one year warranty on workmanship is written for new installations, whose materials are separately covered by their manufacturers. A repair is excluded from that warranty and is protected by the terms set out in its own written quote, which you see before approving anything.",
            },
            {
              q: "What is the tallest fence Farmers Branch allows?",
              a: "This page prints no ceiling, on purpose. City permit documents from the middle of the last decade stated eight feet, while the current city fence standards are quoted elsewhere at a higher figure, and the two were not reconciled from an official current text. The height reading for your exact address is confirmed with the city at the measurement.",
            },
            {
              q: "Do you repair gates for businesses, or only houses?",
              a: "Businesses are fully in scope. A warehouse yard gate, a shop entrance that will not latch, corridor frontage iron, or a complete commercial perimeter all get the same free measurement and written quote as a house.",
            },
            {
              q: "Which materials does the online estimator price?",
              a: "Cedar, iron, pipe, pine, and pool mesh: those five, and no others. The measurement visit confirms which of them matches the fence you already own, the ground it stands in, and the city rules for your lot.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my Farmers Branch repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why this page carries no price figures",
      blocks: [
        {
          type: 'p',
          text: "Farmers Branch fences hide their real condition in the one place a web page cannot inspect: the footings. Two fences of identical length on the same street can need utterly different work, one a morning of board replacement, the other a series of post resets in clay that has to be dug out in its dry, cracked state or its wet, swollen one. Any total printed here would average those fences into a number that describes neither.",
        },
        {
          type: 'p',
          text: "What is published instead is the method. The free measurement establishes what each run actually needs, and the written quote then prices post work, board and rail work, gate reframing, drainage attention, debris removal, and footage as separate checkable lines. The calculator offers a rough planning range beforehand, working in cedar, iron, pipe, pine, pool mesh, and the quote replaces the range with the figure for your fence alone.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Farmers Branch",
    groups: [
      {
        label: "Repair pages for the towns around Farmers Branch",
        links: [
          { label: "Nearby communities with their own repair pages include Carrollton", href: "/carrollton/fence-repair" },
          { label: "Lewisville", href: "/lewisville/fence-repair" },
          { label: "North Richland Hills", href: "/north-richland-hills/fence-repair" },
          { label: "Colleyville", href: "/colleyville/fence-repair" },
        ],
      },
    ],
  },
};

export const waxahachieRepair: SeoPage = {
  slug: "waxahachie/fence-repair",
  breadcrumbLabel: "Fence Repair in Waxahachie",
  metaTitle: "Fence Repair in Waxahachie, TX | Fences Texas",
  metaDescription: "Waxahachie, TX fence repair where every fence requires a city permit, a lean past 20 degrees or a tenth of the pickets damaged triggers the repair duty in Section 5.03, and automatic gate repair is checked against the 20 foot vehicular gate setback.",
  businessDescription: "Fences Texas matches Waxahachie property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Waxahachie",
    description: "Fence repair in Waxahachie, Texas, under Section 5.03 of the zoning ordinance, with the all fences permit rule, the twenty degree lean and ten percent picket repair triggers, the metal post construction standard, the twenty foot vehicular gate setback, and automatic gate repair checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Waxahachie",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Waxahachie, Texas",
      blocks: [
        {
          type: 'p',
          text: "Waxahachie is the county seat of Ellis County, thirty miles south of Dallas on Interstate Highway 35E and U.S. Highway 287, in the central part of the county. The Handbook of Texas traces the name to an Indian word meaning cow or buffalo, shared with the creek that runs through town. It is a city of two ages at once: a nineteenth century courthouse square ringed by Victorian houses, and fast growing subdivisions spreading across former cotton ground in every direction.",
        },
        {
          type: 'p',
          text: "Both ages of Waxahachie stand on the same repair problem. The ground under the older streets and the newest cul de sacs alike is Blackland Prairie ground, deep black clay in the low places and thinner soil over chalk on the rises, and it moves. Fence repair in Waxahachie, TX is mostly the story of that movement, of posts loosened by clay or stopped short by rock, and of a city code that writes its repair duties down in unusual detail. This page covers the ground, the code text that was verified for Waxahachie, and how a repair, including automatic gate repair, gets measured and quoted in writing.",
        },
        {
          type: 'cta',
          label: "Book my Waxahachie repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "A county seat planted in 1850",
      blocks: [
        {
          type: 'p',
          text: "Waxahachie was established as the seat of the new Ellis County in August 1850, on land donated by Emory W. Rogers, a pioneer settler. The first county courthouse went up that year, along with a general store and the post office, and the community began with just over 100 residents. The town incorporated on April 28, 1871. The Waxahachie Tap Railroad reached Garrett in September 1879, and within a year the line had carried over 5,000 bales of cotton out of Waxahachie and more than 140 carloads of lumber in. The Houston and Texas Central absorbed the Tap in 1881 and extended the line to Fort Worth, and the Missouri, Kansas and Texas built through town six years later.",
        },
        {
          type: 'p',
          text: "Cotton money built the streetscape that still defines the older city. The Handbook of Texas records the red sandstone and granite Victorian courthouse, designed by James Riely Gordon and completed in 1897, and notes some 300 Waxahachie structures on the National Register of Historic Places. The gingerbread trimmed houses around the square earned the town its Gingerbread City nickname. For fence work, that history means the repair map holds everything from century old lots near the center, where fences have been rebuilt many times over, to brand new subdivisions on the edges where the first fence the builder installed is only now reaching the age of its first failures.",
        },
      ],
    },
    {
      heading: "Growth that is adding new fences and aging them fast",
      blocks: [
        {
          type: 'p',
          text: "The Census Bureau counted 41,140 people in Waxahachie on April 1, 2020, spread over 49.50 square miles of land. Its estimate for July 1, 2025 reached 50,090, against an April 1, 2020 estimates base of 41,107, growth of 21.9 percent in a little over five years. Between 2020 and 2024 the city counted 15,918 households, and owner occupied homes made up 60.3 percent of housing units.",
        },
        {
          type: 'p',
          text: "Growth at that pace changes the repair mix. A large share of the city's fences are builder installed subdivision fences, put up quickly across whole streets in the same few years, and they tend to reach their first lean, their first rotted bottom rail, and their first gate failure at roughly the same age, street by street. The older housing near the square fails differently, one custom line at a time. Both patterns are ordinary work here, and both start the same way: a free measurement and a written, itemized quote.",
        },
      ],
    },
    {
      heading: "Two grounds in one city: deep clay, and chalk near the surface",
      blocks: [
        {
          type: 'p',
          text: "A federal geologic review prepared for the proposed Superconducting Super Collider site near Waxahachie describes this ground in detail. The area lies in the Blackland Prairie physiographic province, within the drainage basin of the Trinity River. Upper Cretaceous Eagle Ford, Austin, and Taylor strata crop out across the area and dip gently to the southeast, and the bedrock inside the site includes Austin Chalk and the Ozan Formation marl of the lower Taylor. Dark brown to black, rich soils developed on those chalks, marls, and clays, and the report contrasts the gently rolling hills formed on Taylor Marl with the slightly steeper, broad hills standing on the Austin Chalk. Terrace deposits along the streams carry dark gray, calcareous clays.",
        },
        {
          type: 'p',
          text: "Translated into fence terms, a Waxahachie lot usually holds one of two conditions, and sometimes both along a single back line. In the low ground and the creek terraces, the post stands in deep clay that swells when wet and shrinks when dry, loosening footings season by season. On the rises, the soil thins over chalk, and a post hole can meet pale rock well before it reaches the depth the clay lots allow, so a footing there depends on getting purchase in or above the chalk rather than on depth alone. A repair that assumes one condition and meets the other will be wrong in one direction or the other, which is why the measurement probes the ground at the failed posts instead of trusting a map.",
        },
        {
          type: 'pull',
          text: "Waxahachie gives a repair crew two opposite problems in the same fence line: clay deep enough to let a post wander, and chalk shallow enough to stop a post hole early.",
        },
      ],
    },
    {
      heading: "What each ground does to a fence over the years",
      blocks: [
        {
          type: 'p',
          text: "In the deep clay, the cycle is the familiar Blackland one. Wet months close the soil tight around a footing. Dry months pull it back, a crack opens beside the post, and wind works the line a little further over before the rains return and lock it in its new position. Gates report the movement first, at the latch. Bottom boards on low runs sit in soil that stays damp after every rain, and decay starts at the ground line.",
        },
        {
          type: 'p',
          text: "On the chalk rises, the failure looks different. A post set shallow because the hole met rock has less soil holding it, so it leans earlier and further under wind load and gate weight. Water runs off the hard ground instead of soaking in, cutting at post bases on slopes and ponding where a run crosses a swale. Boards last longer in the drier soil while the structure under them gives way sooner. Reading which condition owns each stretch is the first job of the visit, because the correct reset differs: depth and drainage in the clay, anchoring and bracing where the chalk sits close.",
        },
      ],
    },
    {
      heading: "How a repair inspection reads the line",
      blocks: [
        {
          type: 'p',
          text: "A Waxahachie inspection has to answer two questions that most cities never ask together: how far has it leaned, and how many pickets has it lost, because the ordinance puts numbers on both. So the walk carries a count as well as a level. Post bases come first, pushed and probed, and where the lot sits on a rise, the inspector checks how much soil actually covers the chalk at a failed post, since a footing that stopped at rock behaves nothing like one buried in four feet of clay.",
        },
        {
          type: 'p',
          text: "The picket count runs the length of each side, missing and damaged boards tallied against the whole, and the lean of each run is judged against the city's threshold rather than an eyeball. Corners are examined as the hinges of the whole layout. Gates are operated, not admired: a manual leaf must close and catch unaided, and a powered gate is cycled while its operator, safety devices, battery reserve, and manual release are all put through their paces. What the walk produces is a written separation between structure that can stay and structure that has to be rebuilt, and the quote is assembled from that separation.",
        },
      ],
    },
    {
      heading: "Section 5.03: every fence requires a permit, and the repair duties are written down",
      blocks: [
        {
          type: 'p',
          text: "Waxahachie's fence rules live in Section 5.03 of its zoning ordinance, under Fencing, Walls, and Screening Requirements, and the section is unusually direct about repair. Start with the permit line, because it removes the exemption many Texas cities allow: in the districts the section covers, it states in plain words that all fences require permits. There is no small repair carve out in the text, no footage threshold under which a Waxahachie repair proceeds on its own. A repair here is planned as permitted work from the first conversation.",
        },
        {
          type: 'p',
          text: "Height follows position. Any fence or wall located to the rear of the minimum required front yard line may not exceed eight feet in height above the grade of the adjacent property. In front of a single family or duplex structure, no fence or wall is permitted at all, except on platted lots in the FD and RR districts, where a front fence may run to the front property line and may reach six feet if it stays at least 75 percent open. Decorative fences are the general front yard exception: openings of not less than 50 percent of the fence area, and a height of no more than three feet. Chain link and woven wire mesh are expressly not counted as decorative fencing.",
        },
      ],
    },
    {
      heading: "The two repair triggers: twenty degrees, and ten percent",
      blocks: [
        {
          type: 'p',
          text: "Two sentences in Section 5.03 turn maintenance into a duty with numbers on it. Fences more than 20 degrees off vertical alignment must be repaired. And if 10 percent or more of a fence's pickets are missing or damaged, they must be repaired to like new status. A lean that a homeowner reads as cosmetic, or a run shedding pickets one storm at a time, crosses a written line in this city well before the fence falls down.",
        },
        {
          type: 'p',
          text: "Those triggers shape the measurement. The lean of a run is judged against the 20 degree line, and damaged pickets are counted against the length of the fence, not waved at. They also shape timing: a fence drifting toward either threshold is cheaper to correct while the posts can still be reset and the pickets matched than after the whole run has to be brought back at once. The same maintenance sentences appear in the ordinance for townhouse developments and for nonresidential districts, where the 20 degree repair duty is repeated word for word.",
        },
      ],
    },
    {
      heading: "The construction standard a Waxahachie repair has to meet",
      blocks: [
        {
          type: 'p',
          text: "Section 5.03 also tells a privacy fence how it must be built, and a repair that replaces structure inherits that standard. In the SF1 through 2F districts, privacy fences consist of metal support posts of at least 13 gauge, spaced at least every eight feet, or 15 gauge posts at least every six feet, in each case with metal brackets and metal caps. Cross members are 2 by 4 pressure treated or chemically treated stock, pickets are finished wood, and cedar is named as an acceptable material for cross members and pickets alike.",
        },
        {
          type: 'p',
          text: "Materials carry their own sentence: all fence materials shall be new, or designed to be used as fence material, and used materials or material not designed for fencing are prohibited. A repair built from salvaged boards off another job is therefore not a shortcut the code allows. Pool fences are handled by reference: fences around swimming pools shall comply with the city's adopted building code, so the pool reading for an address comes from that code check at the visit. And corners carry the sight rule of Section 7.07: no fence, wall, screen, or landscaping three feet or higher above the street center line may obstruct a driver's vision, with clear vision maintained for a minimum of 25 feet across any lot at a street intersection, measured from the corner of the property line in both directions, and 10 feet at an alley intersection.",
        },
      ],
    },
    {
      heading: "Automatic gate repair in Waxahachie",
      blocks: [
        {
          type: 'p',
          text: "A real share of the repair demand in this city is powered. Automatic gate repair in Waxahachie, TX starts, as manual gate repair does, with the structure: a leaf that has dropped because its hinge post moved in the clay will defeat a new operator in a season. So the order of diagnosis runs hang and posts first, then travel path, then operator and controls. Strain, hesitation partway through a cycle, a leaf that reverses for no visible reason, or a gate standing open because it will not trust its own safety devices each point at a different layer, and the quote separates groundwork, machinery, and controls into their own items.",
        },
        {
          type: 'p',
          text: "The city writes one gate rule that repair planning has to respect. Section 5.03 provides that gates designed for vehicular access shall be set back from the property line a minimum of 20 feet. A replacement gate, a relocated operator, or a widened entrance gets laid out against that setback, so the measurement confirms where the existing gate sits before any new position is proposed.",
        },
        {
          type: 'p',
          text: "Behind safe operation sit two linked standards, paraphrased here and never to be read as Texas law. ASTM F2200 covers how automated vehicular gates are constructed, across swing, slide, lift, and pivot types and four use classes from a single family home to a guarded industrial site, and a system built to it is also expected to comply with UL 325. DASMA Technical Data Sheet 353, summarizing UL 325, calls for at least two independent means of entrapment protection at each zone where a person could be trapped, with the pair never made of two devices of the same type, external devices monitored, and reversal beginning within two seconds of detection, with at least two inches of travel back. A repair that touches an operator includes checking those protection devices, because a gate that runs is not the same as a gate that runs safely. Gates are repaired here regardless of who installed them, and a battery reserve and a demonstrated manual release are part of handing a powered gate back.",
        },
        {
          type: 'p',
          text: "Household gates get the same discipline at a smaller scale. A side gate or manual driveway gate that will not latch is usually reporting a moved post, in clay or on chalk, and the lasting fix makes the post solid before the frame is squared and the latch realigned.",
        },
      ],
    },
    {
      heading: "Repair work well beyond wooden boards",
      blocks: [
        {
          type: 'p',
          text: "Not every Waxahachie call is a picket fence. Iron guards older commercial frontage near the square and rings pool yards all over town, arriving with welds cracked by vehicle contact, panels racked out of square, and corrosion climbing from the soil line, each failure asking for a different remedy. Out at the city's edges, pipe fencing divides the remaining pasture parcels and carries gates in daily use, and a bent pipe run or a leaning pipe post is an ordinary repair day. Pool mesh panels tear loose and sag, and a single panel replacement is a complete job in itself. One ordinance sentence governs a common commercial case: in the nonresidential districts, chain link may replace existing chain link only where the replaced portion comes to less than 50 percent of the total fence length. The online estimator, for its part, prices five materials only: cedar, iron, pipe, pine, and pool mesh.",
        },
        {
          type: 'p',
          text: "No post hole gets dug before the buried lines are found. The excavator's duties under Texas811 are to request the locate at least two business days before digging, to wait for the utility markings, to confirm that every affected utility has responded, and to dig carefully around what is marked. Subdivision rear easements here are crowded with services laid in the same few years as the fences themselves, and the locate is what keeps a post reset from interrupting a whole street.",
        },
      ],
    },
    {
      heading: "Three scopes, and where the warranty line falls",
      blocks: [
        {
          type: 'p',
          text: "Repairs here sort into three scopes. There is the single fault repair: a gate leaf down, a burst cluster of pickets, a corner a mower trailer caught. There is the one side rebuild, chosen when one run has out aged the others, classically the low clay side that stays wet, or the shallow side where the chalk kept every footing short. And there is the whole fence replacement, which stops being extravagant the day post failure shows up along most of the perimeter, since new boards fastened to wandering posts purchase appearance, not time.",
        },
        {
          type: 'p',
          text: "Warranty follows the same dividing line. Brand new installations are covered by a written one year warranty on the workmanship, and their materials are covered on the manufacturers' own terms. Repairs sit outside that warranty altogether. What a repair carries is the protection spelled out in its own written quote, agreed before the work begins. When repair and replacement figures land near each other, one measurement visit can produce both, written out for comparison.",
        },
      ],
    },
    {
      heading: "Homes, businesses, and jobs of every size",
      blocks: [
        {
          type: 'p',
          text: "The welcome on this page runs to every scale of work, in both settings. Waxahachie businesses, around the square, along the highway corridors, and in the industrial pockets, rely on yards that secure at closing time, service entrances that cycle all day, and frontage that holds up in front of customers. A gate that will not lock, one crushed panel, or a screening section knocked out of line can be the entire commission, and an entire commercial perimeter can be walked and measured in a single visit.",
        },
        {
          type: 'p',
          text: "At homes the range is the same. A lone board, a gate only call, a single pool mesh panel, one failing side, or the whole boundary at once all receive the identical treatment: a free measurement, then figures in writing. No job is waved off for being small, and none for being large.",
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
              label: "Waxahachie city page",
              href: "/waxahachie",
              text: "every fence service offered across the city.",
            },
            {
              label: "Waxahachie residential fencing",
              href: "/waxahachie/residential-fencing",
              text: "planning a new fence for a Waxahachie house.",
            },
            {
              label: "Fence permit rules across DFW",
              href: "/guides/fence-permits-dfw",
              text: "how Waxahachie's all fences permit line compares with its neighbors.",
            },
            {
              label: "Waxahachie automatic gates",
              href: "/waxahachie/automatic-gates",
              text: "powered gate work for Waxahachie entries.",
            },
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "factors that push a repair figure up or down.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "comparing providers serving this area.",
            },
          ],
        },
      ],
    },
    {
      heading: "How a Waxahachie repair moves from call to written figure",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Start with the symptom.",
              text: "A run leaning harder each season, pickets going missing along one side, a powered gate that hesitates or stands open, or a post that rocks in dry ground.",
            },
            {
              title: "Walk it with the contractor.",
              text: "Your contractor calls within one business day to schedule your free measurement. The visit measures every run, tests post bases and soil depth, reads the lean and the picket count against the city triggers, and settles the permit and gate setback questions for your address.",
            },
            {
              title: "Approve only what is written.",
              text: "The quote itemizes the categories of work, and the choice stays with you: the whole job at once, the failed stretch first with the rest staged, or repair and replacement figures side by side from the same visit.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Waxahachie fence owners put to us",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a fence repair in Waxahachie really need a city permit?",
              a: "Section 5.03 of the zoning ordinance states that all fences require permits, with no small repair exemption written into the section. Repair work here is therefore planned as permitted work, and the measurement confirms the filing for your address before the quote is final.",
            },
            {
              q: "How much lean is too much under Waxahachie rules?",
              a: "The ordinance draws the line at 20 degrees. Fences more than 20 degrees off vertical alignment must be repaired. The same section adds a picket trigger: if 10 percent or more of the pickets are missing or damaged, they must be repaired to like new status.",
            },
            {
              q: "Our powered gate strains and sometimes reverses. Can it be repaired even if another company installed it?",
              a: "Yes. Gates are repaired here regardless of who installed them. Diagnosis runs in cause order: hang and hinge post first, then the travel path, then operator and controls, with the entrapment protection devices checked before the gate is handed back. Groundwork, machinery, and controls are quoted as separate items.",
            },
            {
              q: "Is there a setback rule for a driveway gate in Waxahachie?",
              a: "Yes. Section 5.03 provides that gates designed for vehicular access shall be set back from the property line a minimum of 20 feet. A replacement or relocated gate is laid out against that setback, and the visit confirms where your existing gate sits.",
            },
            {
              q: "What posts does the city require on a privacy fence?",
              a: "In the SF1 through 2F districts, the ordinance calls for metal support posts of at least 13 gauge spaced at least every eight feet, or 15 gauge posts at least every six feet, with metal brackets and metal caps, 2 by 4 treated cross members, and finished wood pickets. Cedar is named as acceptable for cross members and pickets.",
            },
            {
              q: "Does a repair come with a warranty?",
              a: "No, not the installation warranty. New installations receive a written one year warranty covering workmanship, while their materials rest on manufacturer terms. A repair is excluded from that arrangement and is protected instead by whatever its own written quote states, which you approve before work begins.",
            },
            {
              q: "Which materials does the online estimator price?",
              a: "Cedar, iron, pipe, pine, and pool mesh are the five the estimator prices. The visit confirms which one matches your standing fence, your soil or chalk, and the provisions the city applies at your address.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my Waxahachie repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why this page carries no price figures",
      blocks: [
        {
          type: 'p',
          text: "Publishing a total for Waxahachie repair work would mislead in a specific way: the expensive part of these jobs is underground, and underground is exactly what a web page cannot see. A post reset in deep wet clay, a post reset against shallow chalk, and a simple picket swap can share a footage figure and share nothing else. A number printed in advance would average those jobs into a fiction.",
        },
        {
          type: 'p',
          text: "What can be promised is the shape of the real figure. After the free measurement, the written quote lists post work, board and rail work, gate and operator items, drainage correction, debris removal, and footage as separate lines that can be checked one by one. For early planning, the calculator produces a rough range in cedar, iron, pipe, pine, pool mesh. The quote then replaces that range with the number for your fence.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Waxahachie",
    groups: [
      {
        label: "Repair pages for the towns around Waxahachie",
        links: [
          { label: "Nearby communities with their own repair pages include Red Oak", href: "/red-oak/fence-repair" },
          { label: "Midlothian", href: "/midlothian/fence-repair" },
          { label: "Grand Prairie", href: "/grand-prairie/fence-repair" },
        ],
      },
    ],
  },
};

export const forneyRepair: SeoPage = {
  slug: "forney/fence-repair",
  breadcrumbLabel: "Fence Repair in Forney",
  metaTitle: "Fence Repair in Forney, TX | Fences Texas",
  metaDescription: "Forney, TX fence repair under Article 3.07: a permit for any fence over two feet, the duty to keep every fence vertical and compliant at all times, and the inspector's card of acceptance, in one of the fastest growing cities in Texas.",
  businessDescription: "Fences Texas matches Forney property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Forney",
    description: "Fence repair in Forney, Texas, under Article 3.07 of the city code, with a building permit for any fence over two feet, eight foot rear and side yard limits, the duty to keep every fence vertical at all times, and a card of acceptance after inspection, checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Forney",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Forney, Texas",
      blocks: [
        {
          type: 'p',
          text: "Forney stands on U.S. Highway 80, twenty three miles east of Dallas in northwestern Kaufman County, where Buffalo Creek and Mustang Creek cross a broad expanse of fertile blackland prairie. The Handbook of Texas uses almost those words for the ground the first settlers found here: prairie grass over black soil, with springs that ran together into a brook. For most of its life Forney was a small farm town on that prairie. In the last five years it has become something else, one of the fastest growing small cities in Texas, and its fences are growing up just as fast.",
        },
        {
          type: 'p',
          text: "Fence repair in Forney is therefore a young fence trade. Whole subdivisions here are on their first fences, installed by builders within the last decade, and those fences are now arriving at their first leans, their first rotted rails, and their first gates that will not latch. Layered over the new work is an older stock: farm and ranch lines on the bigger parcels, and the in town fences of a community that farmed this ground for a century. This page covers the ground, the city fence article that was verified for Forney, and how a repair gets measured and quoted in writing.",
        },
        {
          type: 'cta',
          label: "Book my Forney repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Brooklyn first, then a railroad renamed it",
      blocks: [
        {
          type: 'p',
          text: "The earliest settlers called their community Brooklyn, reportedly because several springs flowed together to form a brook nearby. John C. McKellar established the first general store, and a saloon and a blacksmith shop followed. When the citizens applied for a post office in 1873, they learned that a Brooklyn already existed in Shelby County. That same year the promoters of the Texas and Pacific Railway, having failed to interest either the county seat at Kaufman or Cedar Grove in the rail line, chose to build between those communities and straight through the Brooklyn settlement.",
        },
        {
          type: 'p',
          text: "On December 29, 1873, the residents renamed their community Forney, honoring John Wien Forney, a Pennsylvania journalist and politician who sat on the board of the Texas and Pacific and was then working as a civil engineer directing the line in the area. Forney incorporated in 1884. The railroad and the fertile soil drew settlers, and the town grew slowly as a farm center: cotton, corn, grain, and onions from the surrounding land, with small manufacturing from 1936 onward. Population passed 3,000 only by 1960, and stood at 2,483 in 1980, 4,070 in 1990, and 5,588 in 2000. Fifteen warehouses selling antiques line Highway 80 just north of town, a reminder of the scale Forney kept for most of its history. The city the Census counted in 2020 would have been unrecognizable to the town of 2000.",
        },
      ],
    },
    {
      heading: "The fastest growth in this batch, counted",
      blocks: [
        {
          type: 'p',
          text: "The Census Bureau counted 23,455 people in Forney on April 1, 2020, on 14.81 square miles of land. Its estimate for July 1, 2025 reached 41,658. Measured against the April 1, 2020 estimates base of 23,291, that is growth of 78.9 percent in a little over five years. Between 2020 and 2024 the city counted 9,837 households, averaging 3.20 persons each, and owner occupied homes made up 72.2 percent of housing units.",
        },
        {
          type: 'p',
          text: "Numbers like those describe a fence stock with a particular shape. Most Forney fences stand in subdivisions built during the surge, erected street after street by the same builders to the same pattern, and they age together. When one house on a street finds its back line leaning, its neighbors are usually within a season or two of the same discovery, because their posts went into the same ground in the same year and have lived through the same droughts. The repair questions repeat accordingly: how far the lean has gone, whether the posts can be reset, and what the city article requires before anyone rebuilds a stretch.",
        },
      ],
    },
    {
      heading: "Blackland prairie, two creeks, and what the ground does to posts",
      blocks: [
        {
          type: 'p',
          text: "The prairie the settlers found is still the ground every Forney post stands in. Texas Parks and Wildlife describes the Blackland Prairie as a region built on Upper Cretaceous marine sediments, chalks, marls, limestones, and shales, which gave rise to black, calcareous, alkaline, heavy clay soils, and notes that early settlers were drawn by exactly those productive soils and the gentle topography. Buffalo Creek and Mustang Creek cut across that prairie, and their bottoms carry younger, wetter ground than the upland fields between them.",
        },
        {
          type: 'p',
          text: "Heavy clay of this family moves with the weather. It takes on water and expands in the wet months, then dries, hardens, and contracts through the summer, and a fence post experiences that cycle as a slow loosening: grip, release, grip again a fraction off plumb. Along the creek bottoms the pattern shifts. Soil there stays moist longer, bottom boards and rails live in damp conditions, and decay at the ground line outruns the structural failures. On the upland lots the posts go first; near the creeks, the wood goes first. A repair plan has to know which ground it is standing on before it names a remedy, so the measurement reads each run against its position on the lot and its drainage.",
        },
        {
          type: 'pull',
          text: "Forney's fences mostly fail young and together: builder lines set in the same black clay in the same years, loosening on the uplands and rotting first along the creeks.",
        },
      ],
    },
    {
      heading: "How a repair inspection reads a Forney line",
      blocks: [
        {
          type: 'p',
          text: "Nobody quotes a Forney fence from the street. The inspection is a slow walk with a hand on every post, because the decisive evidence sits at ground level: a post that rocks when pushed, a crescent of cracked clay gaping beside a footing after dry weather, rot softening a post where it enters the soil. Builder fences get read as cohorts. Since a whole run was set in one week by one crew, the worst post on the line is treated as the honest preview of the rest, and the notes say so.",
        },
        {
          type: 'p',
          text: "Boards and rails come next, checked for the low damage that spray and shade cause, and for splitting where fasteners have worked in moving timber. Corners are examined as structures in their own right, because two runs hang from each one. Every gate is opened wide and let go, and a pool gate has to prove it can close and catch by itself, repeatedly. By the end of the walk the fence has been sorted into what can stay, what can be repaired in place, and what has to be rebuilt, and the written figure is built on exactly that sorting, line by line.",
        },
      ],
    },
    {
      heading: "Article 3.07: a permit over two feet, and a fence kept vertical at all times",
      blocks: [
        {
          type: 'p',
          text: "Forney's fence law is Article 3.07 of its code of ordinances, and its first sentence is the one repair planning turns on. It is unlawful to construct a fence over two feet in height on any lot without first obtaining a building permit from the office of the city secretary. The article writes no repair exemption, no footage allowance under which rebuilt work proceeds without the city. Rebuilding a failed stretch to its full height is construction of a fence over two feet, and it is planned as permitted work.",
        },
        {
          type: 'p',
          text: "The article closes the loop at the other end as well. When a fence is completed, it must be inspected: the building inspector's office is notified, and the inspector issues a card of acceptance if the fence complies with the article, or rejects it if it does not. And one sentence in the same section speaks to every existing fence in the city, repaired or not: all fences constructed under the article shall be maintained in a vertical position and shall comply with its requirements at all times. A leaning fence in Forney is not merely tired. It is out of compliance with the article that governs it, which makes post resetting a code matter as well as a practical one.",
        },
      ],
    },
    {
      heading: "The height map: eight feet behind, four in front, and a corner exception",
      blocks: [
        {
          type: 'p',
          text: "Article 3.07 draws its height limits by yard. Along the rear yard or alley line, no fence may exceed eight feet. On side yard lines, the ceiling is also eight feet, up to the building line of the house, with one exception: on corner lots where the rear lot line directly abuts the side lot line of an adjoining lot, the side yard fence on that line is limited to four feet. A repair that rebuilds a corner stretch to the height of the rest of the line can therefore overshoot the rule for that one line, and corner properties get that line read separately at the visit.",
        },
        {
          type: 'p',
          text: "In the front yard, no fence over four feet may stand between the front building line and the parkway, or parallel with the street line, and any stockade fence, or other fence such as a picket fence that does not have 50 percent through vision, is prohibited there. One narrow exception exists: decorative ornamental iron fencing may be built up to six feet, only on lots exceeding one acre, between the front building line and the front property line, and no fence of that kind may be built without at least 75 percent through vision or in a way that interferes with traffic visibility. A separate sentence covers corners generally: no fence shall be erected or maintained which interferes with traffic visibility across a corner.",
        },
      ],
    },
    {
      heading: "Easements are off limits, and deed restrictions survive the article",
      blocks: [
        {
          type: 'p',
          text: "Placement has its own flat rule. No fence, and no guy wires, braces, or any part of a fence, shall be constructed upon or caused to protrude over any easement, right of way, or property owned or controlled by the city or by a public utility. For repairs, that rule matters when a failed line turns out to have been built creeping onto an easement, or when a gate brace or a widened post hole would cross one. The rebuilt line goes back on the owner's ground, and easement positions are confirmed from the lot's own records at the visit.",
        },
        {
          type: 'p',
          text: "The article also preserves the private layer. Its final provision states that nothing in the article shall be read as permitting construction of a fence that would violate any deed restriction on the property. In a city where most houses sit in recent subdivisions with association rules, that sentence keeps both checks alive: the city reading and the deed reading, address by address. Barbed wire, for completeness, is confined by the article to real agricultural use, pasture for livestock on a tract of at least one acre standing at least 300 feet from the nearest dwelling other than the owner's, and to security fencing in business zoned areas and on public property, with arms never extending over the property line and never on a fence under six feet.",
        },
      ],
    },
    {
      heading: "Pool barriers are safety equipment under Texas law",
      blocks: [
        {
          type: 'p',
          text: "A Forney pool changes what its fence is for. Under Texas state law, the enclosure around a pool yard must reach at least four feet in height, and the gates in it must swing shut and latch without anyone pushing them home. That is the state baseline, stated as state law; Article 3.07 itself sets no pool dimension.",
        },
        {
          type: 'p',
          text: "Plenty of barriers pass a glance and fail a test. The gate that closes only when it is swung hard, the latch that needs the leaf lifted a quarter inch to catch, the mesh panel sagging loose at its frame: each leaves the enclosure open in the only sense that matters. Repairing a pool fence can be as small as one gate and its hardware, and the check is physical. The gate is released from a partly open position and watched, more than once.",
        },
      ],
    },
    {
      heading: "Gate repair in Forney",
      blocks: [
        {
          type: 'p',
          text: "Ask what a failing gate is attached to before asking what is wrong with the gate. Nine times out of ten the leaf, the hinges, and the latch are innocent, and the hinge post is the culprit: the clay has let it creep, the leaf hangs from a post that no longer stands where it was set, and the latch misses by exactly the distance the post has traveled. Shimming hardware on a post like that buys weeks, not years. The repair sequence therefore starts below the gate, with the post reset plumb and solid, and only then moves to squaring the frame, tightening the diagonal bracing, and setting the latch to meet its keeper cleanly.",
        },
        {
          type: 'p',
          text: "Forney's versions of the failure are easy to recognize once seen. Subdivision side gates sag in unison as their posts loosen through the dry months. Driveway leaves on sloping lots twist until one corner digs and the opposite corner floats. The long gates on acreage entries, swung daily for years, slowly drag their posts over under their own weight. Commercial entrances on the highway cycle hardest of all, and there the inspection weighs hinge wear and latch alignment against a workday's worth of openings, not a household's handful.",
        },
      ],
    },
    {
      heading: "Repair work well beyond wooden boards",
      blocks: [
        {
          type: 'p',
          text: "Wood is only part of the Forney repair book. Ornamental iron fronts the businesses along Highway 80 and rings many of the older in town properties, and it comes in with cracked welds, panels shoved out of true by a backing trailer, and corrosion working upward from the soil line, three different failures with three different fixes. On the acreage at the edges of town, pipe fencing divides pastures and pens and carries gates that open every day; bent pipe, a pipe post leaning under gate weight, and a gate hanging crooked on a pipe line are routine calls. Around pools, mesh panels tear at their fixings and go slack, and replacing one panel is a complete and ordinary job. The online estimator keeps its material list short on purpose: cedar, iron, pipe, pine, and pool mesh are the five it prices.",
        },
        {
          type: 'p',
          text: "Digging has a legal prelude in Texas. The Texas811 one call system exists so that buried lines get marked before a post hole meets them, and the excavator's duties run: request the locate at least two business days ahead, wait for the marks, confirm that each utility in the area has answered, work around the markings with care. Rear easements in the new subdivisions carry water, power, and data in close company, and a post reset that skips the locate can turn a fence job into a neighborhood outage.",
        },
      ],
    },
    {
      heading: "The first repair wave in the new subdivisions",
      blocks: [
        {
          type: 'p',
          text: "A pattern specific to a city growing this fast deserves its own note. In the newest Forney subdivisions, the fences were never chosen by the people who own them now. Builders installed them by the street, to a standard pattern, and the first owners inherited whatever post depth and board quality that pattern allowed. When those fences begin to fail, they fail as a cohort, and the repair conversation on one lot often becomes the same conversation three doors down a season later.",
        },
        {
          type: 'p',
          text: "That has two practical consequences. First, matching is usually straightforward, because the subdivision pattern is uniform and the materials are current, so a rebuilt stretch can be brought back to the appearance of the rest of the street. Second, staging is honest work here: a household can reset the worst run now and schedule the remaining sides as their own posts reach the same point, with the figures for each stage written at the same visit. What a builder's own paperwork did or did not cover on a new house is a separate question from the repair quote, and the quote stands on its own terms either way.",
        },
      ],
    },
    {
      heading: "Three scopes, and where the warranty line falls",
      blocks: [
        {
          type: 'p',
          text: "Forney owners usually land on one of three answers. Repair the damage only, which is right when the structure behind it is healthy: a trailer clipped corner, a handful of split pickets, a single gate that has dropped. Rebuild one side, which is right when one exposure has worn faster than the others, typically the run that holds the water or carries the most post movement. Or replace the whole fence, which becomes the honest answer when the posts have failed along most of the yard and any new boards would be nailed to a skeleton already in motion.",
        },
        {
          type: 'p',
          text: "The warranty paperwork keeps repair and new work apart. A brand new installation is covered by a one year warranty on workmanship, given in writing, and its materials carry whatever protection their manufacturers provide. That warranty does not extend to repairs. A repair is covered by the terms written into its own quote, which the owner sees and approves before work starts. If the repair or replace decision is genuinely close, the same measurement can support a written figure for each, so the comparison happens on paper.",
        },
      ],
    },
    {
      heading: "Homes, businesses, and jobs of every size",
      blocks: [
        {
          type: 'p',
          text: "Nothing about a job's size or setting disqualifies it here. Businesses along U.S. Highway 80 and the streets feeding it need yards that secure at night, delivery gates that survive a workday of cycling, and frontage that does not embarrass the sign above the door; a single bent panel or a gate that staff have given up locking is a complete job, and so is a full commercial perimeter measured in one visit.",
        },
        {
          type: 'p',
          text: "At houses the scale runs just as wide. One board, one mesh panel, one gate, one side of a yard, or every side at once: each begins with the same free measurement and ends with the same written quote. Repair work is the point of this page, not a favor added to it.",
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
              label: "Forney city page",
              href: "/forney",
              text: "every fence service offered across the city.",
            },
            {
              label: "Forney residential fencing",
              href: "/forney/residential-fencing",
              text: "planning a new fence for a Forney house.",
            },
            {
              label: "Forney fence permits",
              href: "/forney/fence-permits",
              text: "the permit rules that shape fence work in the city.",
            },
            {
              label: "Forney commercial fencing",
              href: "/forney/commercial-fencing",
              text: "fence and gate work for Forney businesses.",
            },
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "factors that push a repair figure up or down.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "comparing providers serving this area.",
            },
          ],
        },
      ],
    },
    {
      heading: "How a Forney repair moves from call to written figure",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us what changed.",
              text: "A back line leaning as one piece, a gate that stopped latching over the summer, boards soft at the ground line near a creek lot, or a corner stretch that may sit under a lower height rule.",
            },
            {
              title: "Meet the contractor at the fence.",
              text: "Your contractor calls within one business day to schedule your free measurement. The walk covers every run, tests each post base, notes soil and drainage stretch by stretch, and settles the permit, easement, and corner questions for your address.",
            },
            {
              title: "Choose from written figures.",
              text: "The quote separates the categories of work, and the decision is yours: everything in one pass, the failed stretch first with the rest staged, or a repair figure set beside a replacement figure from the same visit.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Forney fence owners put to us",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a fence repair in Forney need a permit?",
              a: "Article 3.07 makes it unlawful to construct a fence over two feet in height on any lot without a building permit from the city secretary's office, and the article writes no repair exemption. Rebuilding a failed stretch to full height is therefore planned as permitted work, and a completed fence must be inspected, with the inspector issuing a card of acceptance when it complies.",
            },
            {
              q: "My fence leans but has not fallen. Is that actually a code problem?",
              a: "Under Article 3.07, yes. The article provides that all fences constructed under it shall be maintained in a vertical position and shall comply with its requirements at all times. On Forney clay a lean usually means the hinge or line posts have loosened through shrink and swell cycles, so the lasting repair resets the posts rather than bracing the boards.",
            },
            {
              q: "My gate will not latch any more. Is the gate itself broken?",
              a: "Seldom. What usually breaks is the geometry: the hinge post creeps in drying clay, the leaf drops with it, and the latch arrives below its keeper. If the hardware itself is worn, it is replaced, but the durable fix restores the post first, then rehangs the leaf square and resets the latch to meet it.",
            },
            {
              q: "What height limits apply if my corner lot fence is rebuilt?",
              a: "Rear and side lines may reach eight feet, but Article 3.07 adds a corner exception: where a rear lot line directly abuts the side lot line of an adjoining lot, the side yard fence on that line is limited to four feet. No fence may interfere with traffic visibility across a corner, so corner stretches are read line by line at the visit.",
            },
            {
              q: "Does a repair come with a warranty?",
              a: "Not the new installation warranty. That is a written one year warranty on workmanship, and it belongs to new installations, with materials covered by their manufacturers. A repair instead carries the protection set out in its own written quote, which you read before approving the work.",
            },
            {
              q: "Do you repair gates and fences for businesses as well?",
              a: "Yes. Highway frontage iron, a yard gate that will not secure, a delivery entrance bent by a truck, and an entire commercial perimeter are all measured free and quoted in writing, on the same basis as a house.",
            },
            {
              q: "Which materials does the online estimator price?",
              a: "The estimator prices five: cedar, iron, pipe, pine, and pool mesh. Which of them belongs on your fence is confirmed at the visit, against the existing line, the ground, and the city provisions for your address.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my Forney repair measurement",
          micro: "Free, with no obligation attached. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why this page carries no price figures",
      blocks: [
        {
          type: 'p',
          text: "A printed total would have to pretend that two Forney fences with the same footage are the same job. They rarely are. One needs boards; the other needs its posts pulled out of cracked clay and reset against the next dry season, and the labour in those two jobs is not comparable. Until a fence has been walked, any number attached to it is decoration.",
        },
        {
          type: 'p',
          text: "So the figure is built where the facts are: at the property, after the measurement. Post resets, board and rail work, gate reframing, drainage fixes, debris hauling, and footage each appear as their own line, so the owner can check the arithmetic item by item. The calculator gives a rough planning range in advance, working in cedar, iron, pipe, pine, pool mesh. The written quote then replaces the range with a number that belongs to one fence only.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Forney",
    groups: [
      {
        label: "Repair pages for the towns around Forney",
        links: [
          { label: "Nearby communities with their own repair pages include Seagoville", href: "/seagoville/fence-repair" },
          { label: "Red Oak", href: "/red-oak/fence-repair" },
          { label: "Midlothian", href: "/midlothian/fence-repair" },
          { label: "Grand Prairie", href: "/grand-prairie/fence-repair" },
        ],
      },
    ],
  },
};
