// SEO queue batch 27 (Dec 16, 2026): the next demand-ordered pages from
// the keyword map reservoir (keyword-universe.csv), after batch 25 (batch 26
// ships separately). Two rebuilds of interim copy (Rockwall automatic
// gates 22, Trophy Club automatic gates 22) and one new page (McKinney
// fence repair 21), ranked by the queue scoring method: proven GSC
// impressions x striking distance factor x page gap factor.
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// with 8-word shingle uniqueness checked against the batches 1 to 25
// corpus and within the batch: all pairs under 5 percent.
// Drafts and pass record:
// ~/workspace/fence-rebuild/seo-batch-27-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const rockwallGates: SeoPage = {
  slug: "rockwall/automatic-gates",
  breadcrumbLabel: "Automatic Gates in Rockwall",
  metaTitle: "Automatic Gates in Rockwall, TX | Fences Texas",
  metaDescription: "Automatic gates in Rockwall, TX: no front yard fence without a Planning and Zoning Commission exception, transparent front fences capped at 42 or 48 inches by material, solid cedar fencing held between six and eight feet in established neighborhoods, and a permit filing built on a survey plat, with each reading checked against your own lot before anything is fabricated.",
  businessDescription: "Fences Texas matches Rockwall property owners with a local gate contractor. You describe the entry once, he measures the opening and quotes it in writing, and you decide.",
  schemaService: {
    name: "Automatic Gate Installation in Rockwall",
    description: "Automatic gate installation in Rockwall, Texas, with no front yard fence without a Planning and Zoning Commission exception, transparent front fences capped at forty two or forty eight inches by material, solid cedar fencing between six and eight feet in established neighborhoods, a permit filing built on a survey plat, and powered leaves built to the UL 325 and ASTM F2200 safety framework, checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Rockwall",
  serviceType: ServiceType.AutomaticGates,
  showPartnerProof: true,
  sections: [
    {
      heading: "Automatic gates in Rockwall, Texas",
      blocks: [
        {
          type: 'p',
          text: "Rockwall looks west across Lake Ray Hubbard toward Dallas, and a large share of its driveways face that view head on, running from a street at the front of the lot straight to a garage. An entry gate contractor rockwall tx homeowners call is therefore usually solving a front of lot problem first: where a powered leaf may legally stand, how tall it may be, and whether the city will allow a fence in that yard at all. Behind the house the questions change to cedar standards, post metal, and ground that moves with the seasons. This page works through both halves, using only readings taken from the city code documents themselves.",
        },
        {
          type: 'cta',
          label: "Book my Rockwall gate measure",
          micro: "No charge and no commitment. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "A town named for a wall nobody built",
      blocks: [
        {
          type: 'p',
          text: "The Handbook of Texas, published by the Texas State Historical Association, places Rockwall at the intersection of State Highways 66 and 205, near the shores of Lake Ray Hubbard, and calls it the county seat of Rockwall County. Members of the Boydstun family of Illinois settled in the late 1840s on a 572 acre tract near the East Fork of the Trinity River, the first Anglo Americans in an area that then belonged to Kaufman County. Elijah Elgin donated forty acres on a hill above the East Fork in 1854, the community was established on April 17 of that year, and residents took the name from a stone wall found beneath the townsite in 1851, a formation regular enough that people argued for generations about whether hands had built it.",
        },
        {
          type: 'p',
          text: "In 1873 the legislature carved Rockwall County out of Kaufman County and Rockwall became its seat; the town incorporated in 1874. The Missouri, Kansas and Texas line arrived in 1886 and turned the town into a shipping point for cotton, wheat, and corn. Growth stayed slow for most of a century: about 1,000 residents by 1890, 1,388 in 1926, 2,000 in 1960. The faster chapter came with Dallas jobs and the construction of Lake Ray Hubbard, lifting the count to 5,939 by 1988 and 17,976 by 2000.",
        },
        {
          type: 'p',
          text: "Federal figures carry the story forward. The Census Bureau counted 47,251 residents on April 1, 2020, across 29.47 square miles, and estimated 53,980 by July 1, 2025, a rise of 14.1 percent from the 2020 estimates base. For 2020 to 2024 it lists 18,273 households at 2.78 persons each, owner occupation in 72.5 percent of housing units, and 86.0 percent of residents in the same house as a year earlier. A city adding households at that pace, most of them owners who stay, generates steady gate work: new powered entries on infill lots, operators added to manual gates, and repairs on equipment fitted during earlier building waves.",
        },
      ],
    },
    {
      heading: "The permit filing starts with a survey plat, not a sketch",
      blocks: [
        {
          type: 'p',
          text: "Rockwall Building Inspections publishes a short fence permit requirements sheet, and its demands are specific. An applicant completes and submits a permit application, then submits two site plans, and a survey plat is required, showing the proposed fence location against property lines, easements, and the house. The sheet sends readers to the fence ordinance for material and installation requirements, the source of the code standards in the next sections.",
        },
        {
          type: 'p',
          text: "That survey first approach matters more at a gate than along a plain run. The drawing fixes the hinge post, the latch post, the parked position of an open leaf, and the operator pad relative to lines and easements before steel is cut. A leaf drawn a foot too far forward can sit in the front yard band the code guards, and a post drawn into an easement creates a dispute no operator setting can cure. The visit works from the same plat logic: measure the opening, walk the travel path, and mark every line the drawing will have to respect.",
        },
        {
          type: 'pull',
          text: "In Rockwall the gate plan begins on a survey plat: two site plans showing the fence against property lines, easements, and the house, before the city reads anything else.",
        },
      ],
    },
    {
      heading: "In the front yard, a fence exists only by exception",
      blocks: [
        {
          type: 'p',
          text: "Subsection 08.03(D)(2) of Article 08 of the Unified Development Code states the rule plainly: no fence shall be constructed in the front yard of a residential property without being granted an exception from the Planning and Zoning Commission, unless a later subsection specifically permits it. For this provision the front yard is the area between the front facade of the primary structure and the front property line, which is exactly the ground most driveway gates want to occupy.",
        },
        {
          type: 'p',
          text: "An exception, when the commission grants one, comes with three conditions. The fence is to be 50 percent transparent. It does not exceed four feet, or 48 inches, in height as a general criterion. And opaque fences should be prohibited. The subsection then splits the cap by material: wood fences that are 50 percent transparent shall not exceed 42 inches, while wrought iron or decorative metal fences at the same transparency shall not exceed 48 inches. A city case file from March 2024 shows the machinery in motion: a Ridge Road homeowner proposed a 48 inch black steel front fence with a double swing gate, and staff tested the exhibit against those three criteria, with the decision resting with the commission as a discretionary call.",
        },
        {
          type: 'p',
          text: "The practical reading for a powered entry is direct. A tall solid gate at the street line is not a design choice in Rockwall; it is an exception application with the odds set by transparency and height. Layouts that work place the powered leaf behind the front facade line, where the side and rear yard standards govern, or take the front yard route knowingly, in iron or decorative metal, low and half open, with the exception filed before fabrication. Either way the sequence is settled at the measurement, not discovered at inspection.",
        },
      ],
    },
    {
      heading: "Behind the house, cedar is specified down to the fasteners",
      blocks: [
        {
          type: 'p',
          text: "For existing and infill single family and duplex properties outside a Planned Development District, Subsection 08.03(B) writes the solid fence standard in unusual detail. All solid fencing shall be built from standard cedar materials, spruce is prohibited, and boards run a minimum of half an inch in thickness. Height is a band, not just a ceiling: a minimum of six feet and a maximum of eight feet. Posts, fasteners, and bolts shall be formed from hot dipped galvanized or stainless steel.",
        },
        {
          type: 'p',
          text: "Orientation is written too. Cedar pickets sit on the public side, and posts and framing sit on the private side, when the fence adjoins a public street other than an alleyway, open space, a public park, or neighboring properties. A gate leaf in such a run inherits the logic: its face reads as fence from the street, its structure works from inside, and its hinge post belongs to the metal post family the code names.",
        },
        {
          type: 'p',
          text: "Transparent fencing carries its own paragraph. New transparent fencing is wrought iron, between four and eight feet in height, and transparent fencing is required beside perimeter roadways, open spaces, greenbelts, and parks. A lakeside or greenbelt lot therefore often pairs a cedar privacy run at the back with an iron line, and an iron gate leaf, where the lot meets open ground. New chain link fences are prohibited outright; an existing chain link fence may be replaced only with vinyl coated chain link between four and six feet, and only in the location of the fence it replaces.",
        },
      ],
    },
    {
      heading: "Placement rules for side yards, alleys, corners, and through lots",
      blocks: [
        {
          type: 'p',
          text: "Subsection 08.03(D)(1) governs where fences may stand. Side yard fences shall not extend beyond the front facade of the house, counting a porch or other encroachment where it meets that facade. Fences abutting an alleyway may be built on the side or rear property lines, which is what makes a rear entry gate workable on an alley lot. Through lots, with street frontage at both front and rear, may fence the rear line where every lot in the block shares that configuration, with a limit where the rear line adjoins a house.",
        },
        {
          type: 'p',
          text: "Corner lots get a directional test: a fence may run along the side yard line beside a street, but where a house faces the same direction as that side yard, the fence beside the street shall not extend beyond the front yard building setback. In the subdivision standards the same corner pattern appears with masonry columns at 45 foot spacing and a five foot setback from the side property line beside a street. For a gate, the corner reading decides hinge placement and the resting place of an open leaf, since a leaf parked across a setback line is a fence in the wrong place even when its closed position complies. One more district note matters on the larger lots at the city edge: in the agricultural and single family estate districts, metal split rail or pipe fencing is permitted between four and eight feet, so a wide pipe framed entry there is a code recognized pattern.",
        },
      ],
    },
    {
      heading: "Ground on the Blackland edge, and what it does to posts",
      blocks: [
        {
          type: 'p',
          text: "Rockwall County sits on the Blackland Prairies of north central Texas, and Texas Parks and Wildlife describes that region as underlain by Upper Cretaceous marine chalks, marls, limestones, and shales, which gave rise to black, calcareous, alkaline, heavy clay soils. Heavy clay of that family swells as it takes water and shrinks as it dries, and a gate is the part of a fence that reports the movement first. A post that has shifted a small amount shows up as a latch that needs a lift, a leaf edge that kisses the drive at one season and clears it at another, or a sliding leaf that runs true in spring and drags by late summer.",
        },
        {
          type: 'p',
          text: "The lake adds a second local fact: lots near the shore slope toward water, and drives on those lots shed storm water across the gate line. Silt collects where a sliding leaf travels, and standing water works at post bases after heavy rain. None of this names a soil series for any single parcel; regional descriptions cannot do that. The visit reads the actual ground at the hinge and latch positions, looks at how existing posts nearby have behaved, and follows the drainage path across the drive before any footing is sized.",
        },
      ],
    },
    {
      heading: "Swing or slide on a Rockwall drive",
      blocks: [
        {
          type: 'p',
          text: "A swinging leaf needs a clear arc over ground level enough that its edge neither digs nor floats as it travels. Splitting the opening between two leaves halves each arc and lightens each hinge post, and the March 2024 Ridge Road case shows double swing gates are a pattern the city itself has reviewed at a front yard. A sliding leaf trades the arc for a straight run beside the fence, roughly the width of the opening, kept free of stored items, plantings, and utility boxes. On a sloping lakeside drive the slider usually wins, because its path ignores the slope that fights a swing leaf. On a flat lot with a short side run, the swing pair usually wins. The measurement tests both against the front yard band, the corner setback where one applies, and the easement lines on the plat.",
        },
        {
          type: 'p',
          text: "One rule holds for either pattern: these leaves move for vehicles, so anyone on foot needs a separate pedestrian opening with its own latch.",
        },
      ],
    },
    {
      heading: "The safety framework: UL 325 for the operator, F2200 for the leaf",
      blocks: [
        {
          type: 'p',
          text: "Rockwall code documents opened for this page regulate fences, materials, and placement; they do not spell out how a powered operator must protect a person caught in its path. That discipline arrives through two national documents, and a gate contractor working in Rockwall builds to both.",
        },
        {
          type: 'p',
          text: "ASTM F2200 is the construction specification for automated vehicular gates. Its publisher describes performance based and prescriptive methods for evaluating gate constructions used for vehicular traffic, covering horizontal slide, horizontal swing, vertical lift, vertical pivot, and overhead pivot designs, across four classes from Class I, a home of one to four single families, to Class IV, a guarded industrial location. The specification states that automated vehicular gate systems shall comply with it and shall be compliant with UL 325.",
        },
        {
          type: 'p',
          text: "DASMA Technical Data Sheet 353 summarizes that second standard, ANSI/CAN/UL 325. In paraphrase of its Section 32.1.1, a vehicular gate operator must have at least two independent means of entrapment protection for each entrapment zone, installed and enabled before the operator runs, and the same type of device may not serve as both means. External devices must be monitored. After an obstruction is sensed, reversing must begin within two seconds and the gate must travel at least two inches back. The sheet also records that UL 325 operators serve vehicular gates and not pedestrian gates, the standards basis for the separate foot opening described above. Battery reserve carries the gate through a power cut, and a manual release, shown to regular users before the crew leaves, covers the longer outage.",
        },
        {
          type: 'p',
          text: "Before any digging, utilities are located through Texas811. The duties there belong to the excavator: request the one call notification at least two business days ahead, excluding weekends and holidays, confirm the responses of notified utilities before digging, and give the client the ticket number before work begins. Lines that are private, such as irrigation runs beyond the meter, sit outside that locate, so the visit identifies them on site.",
        },
      ],
    },
    {
      heading: "Power, controls, and who gets in",
      blocks: [
        {
          type: 'p',
          text: "Control planning starts with the people who will use the entry daily. Remotes suit household drivers. A keypad with a changeable code suits older children, regular visitors, and deliveries. App based control suits owners who travel. A shared or working entrance may justify telephone entry or card readers, where one credential can be cancelled alone. The operator is matched to the leaf: its weight, its width, its daily cycles, and the class of site it serves.",
        },
        {
          type: 'p',
          text: "Power reaches the opening by the shortest honest route. A buried cable run from the house panel is the default where the trench line is clean, quoted as its own line. Where the entry stands far from the panel, or a trench would cut a finished drive, a solar charger at the gate maintains the battery reserve instead, sized for the leaf and for winter daylight.",
        },
      ],
    },
    {
      heading: "Pools sit behind their own barrier, not behind the driveway leaf",
      blocks: [
        {
          type: 'p',
          text: "The Rockwall fence standards opened for this page give no pool specific height or latch figure, and none is printed here as a Rockwall figure. Texas state law supplies a baseline that must be framed carefully: Chapter 757 of the Texas Health and Safety Code, Pool Yard Enclosures, applies by its terms to pools owned, controlled, or maintained by a multiunit rental complex owner or a property owners association. Within that scope it requires an enclosure at least 48 inches tall measured from the ground on the side away from the pool, with self closing and self latching gates. For a single family Rockwall pool, the answer comes from the city check for the address, run alongside the permit filing, and the barrier is designed as its own work. A powered driveway leaf is not treated as pool protection: it opens wide for vehicles and answers to remotes. Pool mesh is available for the barrier runs where that material fits the plan.",
        },
      ],
    },
    {
      heading: "Motorizing a sound manual gate, and repairing gates from any installer",
      blocks: [
        {
          type: 'p',
          text: "Plenty of Rockwall entries already have a gate that opens by hand, and adding power to a sound leaf is ordinary work here, taken on by itself. The check comes before any equipment is named: does the leaf hang level, do its hinges carry it without sag, do the posts stand firm under a push, and does the latch meet without force? A leaf that passes can usually accept an operator, its protection devices, and its controls as it stands. A leaf that fails gets its correction priced first, because an operator fitted to a leaning leaf automates the lean.",
        },
        {
          type: 'p',
          text: "Repair work follows the same order. Symptoms such as a leaf grazing the drive, a slider hesitating at one point in its run, or an operator straining against a still leaf are traced through hang, posts, travel path, and only then machinery and controls. Who fitted the gate originally makes no difference: gates from other firms, from builders, and from installers nobody can name are all repaired on the same terms.",
        },
        {
          type: 'p',
          text: "Cover separates new work from repair work. A new installation carries a one year workmanship warranty, given in writing, while materials and operator equipment run under the terms their manufacturers set, and the written quote shows which cover attaches to which part. Repairs are excluded from the new installation warranty and carry only the protection written into their own quote.",
        },
      ],
    },
    {
      heading: "Houses, shared entries, and workplaces all count",
      blocks: [
        {
          type: 'p',
          text: "Rockwall gate work is not only house driveways. The city holds offices and retail along its highway frontage, churches and schools, shared entries serving several households, and service yards that open for deliveries through the day. Each is in scope at any scale: one alley gate at a house, a paired leaf at an office, a hard working yard entry, a wide opening built for trailers. Residential and commercial projects are both welcomed, and no entry is turned away for being small, large, plain, or heavily used.",
        },
        {
          type: 'steps',
          items: [
            {
              title: "Describe the entry as it stands today.",
              text: "Tell us whether the opening is empty, holds a gate you open by hand, or carries powered equipment that has become unreliable, and add the setting: front drive facing the street, rear drive off an alley, corner lot, lakeside lot, or a working entrance for a business or shared property.",
            },
            {
              title: "Talk it through, then book the visit.",
              text: "Your contractor calls within one business day to schedule your free measurement. On site, the opening is taped, swing and slide are tested against slope and room, the front yard band and any exception path are identified, post and ground conditions are checked, the power route is traced, and the permit drawing is planned from the survey plat.",
            },
            {
              title: "Decide from a quote written in separate parts.",
              text: "The leaf, the operator, the protection devices, the electrical or solar work, and the groundwork each appear as their own line, so the whole job can be approved at once or staged. The visit costs nothing, and neither does the quote.",
            },
          ],
        },
      ],
    },
    {
      heading: "Materials the calculator knows, and the ones the visit prices",
      blocks: [
        {
          type: 'p',
          text: "The online calculator works with five materials, named exactly as it names them: cedar, iron, pipe, pine, pool mesh. Iron is the natural leaf material where transparency is the condition of approval, and it suits the perimeter and greenbelt edges where Rockwall requires a transparent line. Cedar on a steel frame matches the established neighborhood solid standard when the gate stands behind the house line. Pipe serves estate lots and working yards. Pine appears on framed leaves beside pine fence runs. Pool mesh does barrier duty around water. A material outside those five is not refused; it is measured and priced at the visit, beyond what the calculator can model.",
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
              label: "Rockwall overview",
              href: "/rockwall",
              text: "the citywide starting point for fence and gate work.",
            },
            {
              label: "Rockwall homes and yards",
              href: "/rockwall/residential-fencing",
              text: "lot patterns from the old town grid to lakeside subdivisions.",
            },
            {
              label: "Rockwall fence permit guidance",
              href: "/rockwall/fence-permits",
              text: "the survey plat filing and the fence ordinance standards.",
            },
            {
              label: "How powered entrances work",
              href: "/automatic-gates",
              text: "travel styles, operators, and power options across the region.",
            },
            {
              label: "Choosing a fencing company",
              href: "/fence-companies-near-me",
              text: "what an itemized written quote should show, line by line.",
            },
            {
              label: "Rockwall business fencing",
              href: "/rockwall/commercial-fencing",
              text: "yards, offices, and shared entrances.",
            },
          ],
        },
      ],
    },
    {
      heading: "Rockwall gate questions, answered",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "We want a gate across our front driveway. Does Rockwall allow a fence in the front yard?",
              a: "Only by exception. Subsection 08.03(D)(2) bars a front yard fence on a residential lot unless the Planning and Zoning Commission grants an exception, and the front yard runs from the front facade to the front property line. An approved exception fence must be 50 percent transparent, with wood capped at 42 inches and wrought iron or decorative metal at 48 inches, and opaque fences are prohibited there. Many owners instead place the leaf behind the facade line, where the side and rear standards apply.",
            },
            {
              q: "What does the city ask for with a fence permit application?",
              a: "The Building Inspections requirements sheet asks for a completed permit application and two site plans, with a survey plat required, showing the proposed fence location against property lines, easements, and the house. Material and installation requirements come from the fence ordinance itself, so the gate leaf, its posts, and its travel path are drawn to those standards before the filing goes in.",
            },
            {
              q: "Our established neighborhood fence is cedar. What standard will a new gate leaf be read against?",
              a: "In established single family and duplex areas outside a Planned Development District, solid fencing is standard cedar at least half an inch thick, spruce is prohibited, height runs from six to eight feet, and posts, fasteners, and bolts are hot dipped galvanized or stainless steel. Pickets face the public side and framing the private side. A gate leaf in that run is planned to the same reading.",
            },
            {
              q: "The company that installed our gate has closed. Can it still be repaired, and what cover would the repair carry?",
              a: "Yes. Gates are repaired here no matter who installed them. A repair carries the protection written into its own quote, not the new installation warranty. New installations work the other way: workmanship carries a one year warranty in writing, and materials and operator equipment sit under manufacturer terms.",
            },
            {
              q: "Our lot backs onto open space by the lake. Does that change the gate material?",
              a: "It can. Transparent fencing is required beside perimeter roadways, open spaces, greenbelts, and parks, and new transparent fencing is wrought iron between four and eight feet. An iron leaf is therefore the starting point on such a lot, and the visit confirms which edges of your lot carry that requirement.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my Rockwall gate measure",
          micro: "No charge and no commitment. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why this page carries no price figures",
      blocks: [
        {
          type: 'p',
          text: "No single figure describes Rockwall gate work honestly, so none is printed. Set four jobs side by side: a low iron leaf at the front under an exception; a cedar leaf behind the house line on galvanized posts; an operator added to a sound manual gate on a lakeside slope; a shared entry cycling from morning to night. Each prices from its own opening, ground, and filing path. For an early planning range, begin with the calculator, which works in cedar, iron, pipe, pine, pool mesh. Then rely on the written figure produced for your address after the free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Automatic gates around Rockwall",
    groups: [
      {
        label: "Gate work in the towns around Rockwall",
        links: [
          { label: "Heath", href: "/heath/automatic-gates" },
          { label: "Fate", href: "/fate/automatic-gates" },
          { label: "Rowlett", href: "/rowlett/automatic-gates" },
          { label: "Royse City", href: "/royse-city/automatic-gates" },
          { label: "Wylie", href: "/wylie/automatic-gates" },
          { label: "Garland", href: "/garland/automatic-gates" },
          { label: "Mesquite", href: "/mesquite/automatic-gates" },
          { label: "Terrell", href: "/terrell/automatic-gates" },
        ],
      },
    ],
  },
};

export const trophyClubGates: SeoPage = {
  slug: "trophy-club/automatic-gates",
  breadcrumbLabel: "Automatic Gates in Trophy Club",
  metaTitle: "Automatic Gates in Trophy Club, TX | Fences Texas",
  metaDescription: "Automatic gates in Trophy Club, TX: a town permit valid for ninety days, maintenance on thirty percent or more of a street facing fence needing its own permit, every fence standing at least ten feet behind the front of the house, ornamental metal between four and six feet on golf course and park lots, and a thirty five foot corner visibility triangle, checked address by address.",
  businessDescription: "Fences Texas matches Trophy Club property owners with a local gate contractor. You describe the entry once, he measures the opening and quotes it in writing, and you decide.",
  schemaService: {
    name: "Automatic Gate Installation in Trophy Club",
    description: "Automatic gate installation in Trophy Club, Texas, with a town fence permit valid for ninety days, a maintenance permit at thirty percent or more of a street facing fence, every fence at least ten feet behind the front of the house, ornamental metal between four and six feet on golf course and park lots, a thirty five foot corner visibility triangle, and powered leaves built to the UL 325 and ASTM F2200 safety framework, checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Trophy Club",
  serviceType: ServiceType.AutomaticGates,
  showPartnerProof: true,
  sections: [
    {
      heading: "Automatic gates in Trophy Club, Texas",
      blocks: [
        {
          type: 'p',
          text: "Trophy Club was planned before it was populated, and its entries show it: curving streets, a country club at the center, houses behind deep front lawns, and fences that follow rules written for the whole town rather than negotiated lot by lot. A homeowner searching for a security gate company trophy club tx is usually asking two questions at once, how to close an entry properly and how to do it inside a code that specifies materials, placement, and even how repairs must match what already stands. Security gate companies trophy club tx callers compare will give different answers on equipment; the town text below is the part that does not change between them.",
        },
        {
          type: 'cta',
          label: "Book my Trophy Club gate measure",
          micro: "No charge and no commitment. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "A planned town built around a golf course",
      blocks: [
        {
          type: 'p',
          text: "The Handbook of Texas entry, published by the Texas State Historical Association, places Trophy Club off State Highway 114, about fifteen miles southwest of Denton, in southern Denton County. In 1973 Houston developers approached the Westlake council with a proposal for an upscale planned community centered on a country club. Ben Hogan designed an eighteen hole golf course for it, reported to be the only course he ever designed, and the town name came from the proposal that the club would exhibit Hogan trophy collection pieces. The community incorporated on January 19, 1985. The entry counts 3,922 residents in 1990 and 6,350 in 2000, across 2,385 acres, with two golf courses and nature trails among its amenities.",
        },
        {
          type: 'p',
          text: "Census QuickFacts describes the mature town. It counted 13,688 residents on April 1, 2020, on 3.98 square miles, and estimated 13,695 on July 1, 2025. For 2020 to 2024 it lists 4,757 households at 2.89 persons each, owner occupation in 88.2 percent of housing units, and 93.7 percent of residents in the same house as a year earlier. Those figures shape the gate market here: a small, settled, heavily owner occupied town where a security gate is bought as a permanent fixture rather than a stopgap.",
        },
      ],
    },
    {
      heading: "A new fence needs a town permit, and the permit runs ninety days",
      blocks: [
        {
          type: 'p',
          text: "The town fencing standards, at Section 14.02.351 of the Code of Ordinances, open with a permit rule. It is unlawful to place or construct any type of new fence without first securing a permit from the town permitting department. Each permit is valid for ninety days from issuance, and within that window construction must be completed and a final inspection requested. A narrow exception extends validity for fence permits a homebuilder files together with a residential building permit, which run until the house passes its final inspection.",
        },
        {
          type: 'p',
          text: "A powered gate is built inside a fence line, so it inherits that sequence: permit first, then posts, then leaf and operator, then the inspection request in time. Ninety days is generous for a single entry, but it disciplines the order of work, and argues for settling height, material, and placement at the measurement visit, on paper, before any filing.",
        },
        {
          type: 'p',
          text: "Maintenance has its own threshold, and it matters for gate repairs on street facing lines. A permit is required for maintenance of at least thirty percent of a fence fronting or facing any right of way or roadway. No permit is required for maintenance of a fence that does not front or face a right of way or roadway. A driveway gate almost always sits in a fence that faces the street, so a repair scope that replaces a third or more of that line belongs in a permit conversation at the visit, not after the work is done.",
        },
        {
          type: 'pull',
          text: "Trophy Club times its fence permits at ninety days, and a street facing repair that reaches thirty percent of the fence needs a permit of its own.",
        },
      ],
    },
    {
      heading: "Ten feet behind the front of the house, eight feet at the top",
      blocks: [
        {
          type: 'p',
          text: "Height in Trophy Club is measured from the inside of the fence, from natural grade to the top, or from the top surface of a retaining wall where one is involved. Eight feet is the maximum for front, side, and rear yard fences, apart from the golf course and park exceptions covered below.",
        },
        {
          type: 'p',
          text: "Location carries the rule that shapes gate layouts most. All fences shall be located a minimum of ten feet behind the front elevation of the primary structure. Read against a driveway, that places the fence line, and any gate leaf in it, well behind the face of the house rather than at the street edge. Side yard fences beside a side street must sit within the side yard building setback and may not extend beyond the building line of that side yard. Fences also may not be built parallel to and within twenty feet of an existing fence, with three written exceptions: a fence surrounding a transformer, a fence providing a barrier for pools and spas as required by law, and a fence sharing a common post with the existing fence. That separation is why an old fence left standing behind a new one is rarely an option here, and why the slider run gets planned along the single lawful line.",
        },
      ],
    },
    {
      heading: "Golf course and park lots wear ornamental metal, four to six feet",
      blocks: [
        {
          type: 'p',
          text: "Two lot types carry their own standard. Every fence on a lot facing or abutting a golf course shall be ornamental metal, between four and six feet in height, and the same standard applies to lots facing or abutting a public park. In a town designed around fairways, that is a large share of the housing stock, and it settles the gate material question before design begins: the leaf on such a lot is ornamental metal, open in character so the course or park edge stays visible. A security gate there earns its security from its lock, its operator controls, and its frame strength rather than from a solid face.",
        },
      ],
    },
    {
      heading: "Materials the town allows, and the ones it sends back for review",
      blocks: [
        {
          type: 'p',
          text: "The standards name the allowed family first: brick, stone, wrought iron, or wood, in accordance with the zoning district. A second family is possible but not automatic. Architectural grade metal, decorative precast embossed concrete, concrete masonry units with a decorative facing, colored and embossed poured in place concrete, combinations of those, vinyl, or similar materials must be submitted for consideration to the planning and zoning coordinator or a designee before permit approval, with detailed plans showing height, width, and design. Everything else is prohibited, including broken glass, nails, screws, or wire, or any sharp object fixed to a fence in a way that could injure someone or stop emergency personnel climbing it; nails and screws used in ordinary construction are expressly not prohibited.",
        },
        {
          type: 'p',
          text: "For a gate, the material reading decides the fabrication route. Wrought iron and wood leaves proceed inside the named family. A decorative metal leaf that is not wrought iron travels the coordinator review route first, and its drawings belong in that submission. Precast concrete fences carry one more rule: they must be designed by a professional engineer licensed in Texas, which reaches masonry style gate columns and piers.",
        },
      ],
    },
    {
      heading: "Construction details: drainage, a pedestrian gate, and the finished face",
      blocks: [
        {
          type: 'p',
          text: "General construction requirements sit in the same section. Fence construction must meet the International Residential Code as adopted by the town. A fence may not be built in a way that alters the natural drainage, or an existing planned drainage, of its own land or the land around it, a sentence with real weight at a gate, where a pad or a track can redirect storm water across a drive. Each fence must contain at least one gate at least three feet wide, expressly so fire and police personnel can enter and exit. That pedestrian opening is a code feature here, separate from the powered vehicular leaf, and it is planned and latched as its own gate. Fences on street rights of way and property lines in subdivisions show their finished side to the street; on interior lines, the finished face follows the choice of the owner building the fence.",
        },
        {
          type: 'p',
          text: "Inspections close the sequence. During construction of a fence for which a permit is required, the owner contacts the permitting department to request all required inspections. The building official passes the work if it meets the ordinance, or fails it for defects in construction, materials, or procedure, and the owner remedies the defects and calls for reinspection before the permit expires.",
        },
      ],
    },
    {
      heading: "Corners keep a thirty five foot triangle clear",
      blocks: [
        {
          type: 'p',
          text: "Visibility rules appear in the screening standards. Nothing may be erected, placed, planted, or maintained on a corner lot, or the parkway beside it, so as to interfere with the line of sight between two and one half feet and eight feet above the top of the adjacent street curb, or from average street grade where there is no curb, inside a triangular area formed by the street right of way lines and a line joining points thirty five feet from the intersection along each line. An object inside that triangle is treated on its face as an obstruction and a traffic hazard. On interior lots, nothing may be placed or grown so as to impede vision or create a traffic hazard for drivers entering or leaving a street, alley, or driveway.",
        },
        {
          type: 'p',
          text: "A moving leaf is tested against those words twice: closed, where its posts and face must respect the triangle, and open, where a swing leaf parked against the fence can stand inside ground its closed position never touches. The visit walks both positions before the layout is fixed.",
        },
      ],
    },
    {
      heading: "Upkeep is written law here, and repairs must match",
      blocks: [
        {
          type: 'p',
          text: "Subsection (l) governs maintenance and repair of non living materials. All fences and walls must be kept neat, in sound condition, and in good repair at all times, maintained in their original design and placement, and repairs must be built from the same materials as the existing fence. A fence declared dilapidated or hazardous by the building official must be removed or repaired on the official order; dilapidated includes broken or missing planks, and fences out of alignment by more than one foot measured at the top of the posts. Failing to act within ten days of a written order, unless the official extends the time, is itself unlawful.",
        },
        {
          type: 'p',
          text: "That repair language is practical for gate owners. A leaning hinge post is not cosmetic here; at a foot of drift at the post top it is a code defined condition. And because repairs must match the existing material and design, a repair quote starts by identifying what already stands, then prices the restoration of that fence rather than a substitution.",
        },
      ],
    },
    {
      heading: "Where a business or shared entry meets a residential line",
      blocks: [
        {
          type: 'p',
          text: "The screening standards also speak to the town commercial edges. Where a nonresidential use abuts a residential lot, the lines abutting the homes must be solidly fenced to eight feet with a masonry wall, unless the town council approves another material on the commission recommendation. Trash areas in nonresidential zones must be gated and screened by a masonry wall at least eight feet tall, and exterior equipment must be screened from street view, masonry by default. A security gate at a shop, office, school, or service entry here therefore usually works beside an eight foot masonry screen, with its operator class and credentials chosen for repeated daily use. Commercial and residential entries are both welcomed, at any scale.",
        },
      ],
    },
    {
      heading: "Ground, drainage, and why the visit walks the whole line",
      blocks: [
        {
          type: 'p',
          text: "Trophy Club lots were graded for a planned community, which gives many drives a predictable fall. Predictable is not uniform. Low corners collect runoff, pads poured on filled ground settle differently from pads on undisturbed soil, and a sliding leaf reveals a quarter inch of post movement that a static panel hides. The standards themselves warn against drainage changes, so the visit follows water across the drive, checks post bases for movement, and tests how the existing line has aged before new footings are placed in the same ground. No regional soil description is used on this page to name the ground under a specific lot; the lot answers at the visit.",
        },
      ],
    },
    {
      heading: "Security is a system: leaf, lock, operator, credentials",
      blocks: [
        {
          type: 'p',
          text: "A security gate is only as strong as its weakest decision. A solid leaf on an interior lot gives privacy and a hard visual stop. An ornamental metal leaf on a golf course lot gives up the solid face, by town rule, and takes its security from a rigid frame, a positive latch or lock, and controls that cannot be casually triggered. Either way, the operator class must match the audience: Class I for a home of one to four single families, Class II for commercial and multifamily settings open to the public, Class III for industrial ground the public does not enter, and Class IV for guarded restricted sites. Keypads with changeable codes, telephone entry for visitors, card readers where credentials need individual cancelling, and app control for absent owners each solve a different entry problem, and the measurement works through who actually arrives at this gate in a normal week before any of it is specified.",
        },
      ],
    },
    {
      heading: "The construction and operator standards behind a safe gate",
      blocks: [
        {
          type: 'p',
          text: "Two national documents carry the safety discipline, paraphrased here and never presented as Texas law. ASTM F2200 covers how automated vehicular gates are constructed. Its publisher page describes methods for evaluating gate constructions used for vehicular traffic, in horizontal slide, horizontal swing, vertical lift, vertical pivot, and overhead pivot forms, across the same four classes, and states that a system complying with the specification shall also comply with UL 325.",
        },
        {
          type: 'p',
          text: "DASMA Technical Data Sheet 353 summarizes UL 325 for gate operators. Under its Section 32.1.1, an operator needs at least two independent entrapment protection means for each entrapment zone, fitted and enabled before it may run, and one device type cannot provide both means. External devices must be monitored, and on sensing an obstruction the gate must begin reversing within two seconds and move back at least two inches. UL 325 operators are for vehicular gates, not pedestrian gates, which aligns with the town own requirement for a separate three foot gate in every fence. Reserve battery power keeps the entry working through an outage, and the manual release is demonstrated before the crew leaves. Where a cable trench would cross a finished drive, solar charging at the gate can carry that reserve, sized for the leaf and the shortest days of the year.",
        },
        {
          type: 'p',
          text: "Digging waits on locates. Through Texas811, the excavator requests the one call notification at least two business days before work, weekends and holidays excluded, confirms that notified utilities have responded, and hands the client the ticket number before starting. Irrigation and other private lines beyond the meter are not located by that system, so they are identified during the visit.",
        },
      ],
    },
    {
      heading: "Pools: the parallel fence exception and the state baseline",
      blocks: [
        {
          type: 'p',
          text: "Trophy Club code text opened for this page mentions pool barriers in one specific place: a fence providing a barrier for pools and spas as required by applicable law is one of the three exceptions to the twenty foot parallel fence separation, so a dedicated pool barrier may stand closer to an existing fence than other second lines may. The town text opened states no pool fence height or latch figure of its own, and none is printed here as a Trophy Club figure. Texas Chapter 757, Pool Yard Enclosures, requires enclosures of at least 48 inches with self closing and self latching gates, but by its own terms that chapter governs pools owned, controlled, or maintained by multiunit rental complexes and property owners associations, so it is a state law baseline in that scope, not a general homeowner rule. A household pool barrier here is settled by the town check for the address, designed as barrier work in its own right, with pool mesh among the materials available for it.",
        },
      ],
    },
    {
      heading: "Powering an existing gate, and repairing gates from any installer",
      blocks: [
        {
          type: 'p',
          text: "Many Trophy Club entries began as manual gates, and motorizing a sound one is welcome work on its own. The assessment is structural first: the leaf must hang level, its hinges must carry it without drop, its posts must stay firm under a hard push, and its latch must meet without being lifted into place. Pass, and the operator, protection devices, and controls are fitted to the leaf as it stands. Fail, and the correction is priced before equipment, since powering a leaning gate teaches the operator to fight the lean on every cycle.",
        },
        {
          type: 'p',
          text: "Repairs run through hang, posts, and travel path before controls, because most operator complaints trace back to movement at a post. Gates are repaired regardless of who installed them. New installations carry a one year workmanship warranty in writing; materials and operator equipment are covered under their manufacturers terms; repairs are excluded from the new installation warranty and carry only the protection set out in their own written quote.",
        },
        {
          type: 'steps',
          items: [
            {
              title: "Say what the entry does today.",
              text: "Is the opening empty, closed by a gate you move by hand, or powered by equipment that has become unreliable? Add the lot type: interior street, corner, golf course edge, park edge, or a working entrance for a business or shared property.",
            },
            {
              title: "Talk it through, then book the visit.",
              text: "Your contractor calls within one business day to schedule your free measurement. The visit tapes the opening, tests swing against slide for slope and room, confirms the ten foot placement behind the house front, checks the corner triangle where one applies, reads the material route the town allows, probes posts and drainage, and traces the power route.",
            },
            {
              title: "Decide from a quote built in separate parts.",
              text: "Leaf, operator, protection devices, electrical or solar work, and groundwork each carry their own line, so approval can cover the whole entry at once or proceed in stages. Neither the visit nor the quote carries a charge.",
            },
          ],
        },
      ],
    },
    {
      heading: "What the calculator can model, and what it cannot",
      blocks: [
        {
          type: 'p',
          text: "An early figure starts with measured width and height, post and footing condition, and the filing path the address requires. The calculator accepts five materials and no others: cedar, iron, pipe, pine, pool mesh. Iron fits the ornamental metal standard on golf course and park lots, subject to the town reading for the lot. Cedar and pine, framed in steel, sit naturally beside the town wood fence lines. Pipe serves wide and working openings. Pool mesh belongs to barrier work around water. Anything beyond those five, including masonry columns and the coordinator review materials, is measured and priced at the visit. Operator, sensors, battery reserve, and controls are specified after measurement.",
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
              label: "Trophy Club overview",
              href: "/trophy-club",
              text: "the townwide starting point for fence and gate work.",
            },
            {
              label: "Trophy Club homes and yards",
              href: "/trophy-club/residential-fencing",
              text: "planned community lot patterns and fence lines.",
            },
            {
              label: "Fence permit guidance for the region",
              href: "/guides/fence-permits-dfw",
              text: "how city by city permit rules differ across the metroplex.",
            },
            {
              label: "How powered entrances work",
              href: "/automatic-gates",
              text: "travel styles, operators, and power options.",
            },
            {
              label: "Choosing a fencing company",
              href: "/fence-companies-near-me",
              text: "what an itemized written quote should show.",
            },
            {
              label: "Trophy Club controlled entries",
              href: "/trophy-club/access-control",
              text: "credentials, visitor entry, and secured perimeters.",
            },
            {
              label: "Trophy Club business fencing",
              href: "/trophy-club/commercial-fencing",
              text: "screening walls and working entrances.",
            },
          ],
        },
      ],
    },
    {
      heading: "Trophy Club gate questions, answered",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a new gate at our house need a town permit?",
              a: "A new fence needs a permit from the town permitting department, and a gate is built within that fence line. The permit is valid for ninety days, during which construction must be finished and a final inspection requested. Maintenance carries its own line: work on at least thirty percent of a fence facing a roadway needs a permit, while maintenance on a fence facing no roadway does not.",
            },
            {
              q: "Why can our fence not stand at the front of the lot?",
              a: "The town standards place every fence a minimum of ten feet behind the front elevation of the primary structure, and cap front, side, and rear yard fences at eight feet, measured from the inside from natural grade. A gate leaf stands in that fence line, so the entry is planned behind the face of the house, and the visit confirms the line on your lot.",
            },
            {
              q: "Our lot backs onto the golf course. What gate material does the town expect?",
              a: "Ornamental metal. Lots facing or abutting a golf course, and lots facing or abutting a public park, must use ornamental metal fences between four and six feet tall. Security on such a lot comes from the frame, the lock, and the access controls rather than from a solid face, and those are specified at the measurement.",
            },
            {
              q: "Our gate post leans noticeably. Is that only cosmetic?",
              a: "Not under the town text. The maintenance standards count a fence as dilapidated when it is out of horizontal or vertical alignment by more than one foot measured at the top of the posts, and repairs must use the same materials as the existing fence, kept in its original design and placement. A leaning hinge post is therefore both a mechanical fault and a code condition, and it is corrected before operator work.",
            },
            {
              q: "Can a gate fitted by another company be repaired or motorized here?",
              a: "Yes to both. Motorizing begins with the structure: level hang, sound hinges, firm posts, and a latch that meets cleanly. Repairs accept gates from any installer. A repair carries the terms in its own written quote; the one year workmanship warranty in writing belongs to new installations, with materials and operator equipment under manufacturer terms.",
            },
            {
              q: "What keeps a powered gate from trapping someone?",
              a: "The UL 325 framework summarized in DASMA Technical Data Sheet 353: at least two independent entrapment protection means in each zone, of different device types, with external devices monitored, and reversal beginning within two seconds of sensing an obstruction, moving back at least two inches. The leaf itself is built to ASTM F2200, and people on foot use the separate pedestrian gate the town requires in every fence.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my Trophy Club gate measure",
          micro: "No charge and no commitment. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why this page carries no price figures",
      blocks: [
        {
          type: 'p',
          text: "Compare four Trophy Club entries. An ornamental metal leaf on a golf course lot, four to six feet by town rule. A solid cedar leaf on an interior lot behind the house line. An operator fitted to a sound manual gate. A masonry screened service entry at a business, cycling all day. One printed figure would describe none of them fairly. Use the calculator, limited to the five materials named above, for a planning range, then let the free measurement turn it into a written figure for your opening and your permit path.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Automatic gates around Trophy Club",
    groups: [
      {
        label: "Gate work in the towns around Trophy Club",
        links: [
          { label: "Southlake", href: "/southlake/automatic-gates" },
          { label: "Roanoke", href: "/roanoke/automatic-gates" },
          { label: "Keller", href: "/keller/automatic-gates" },
          { label: "Flower Mound", href: "/flower-mound/automatic-gates" },
          { label: "Argyle", href: "/argyle/automatic-gates" },
          { label: "Fort Worth", href: "/fort-worth/automatic-gates" },
          { label: "Grapevine", href: "/grapevine/automatic-gates" },
        ],
      },
    ],
  },
};

export const mckinneyRepair: SeoPage = {
  slug: "mckinney/fence-repair",
  breadcrumbLabel: "Fence Repair in McKinney",
  metaTitle: "Fence Repair in McKinney, TX | Fences Texas",
  metaDescription: "McKinney, TX fence repair where the city draws the repair line by change rather than by footage: no permit for a fence repair, a permit for a new fence, and pool barrier repairs read against the city pool packet figures for height, picket spacing, and latch height, with every job measured free and quoted in writing.",
  businessDescription: "Fences Texas matches McKinney property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in McKinney",
    description: "Fence repair in McKinney, Texas, where the city draws the repair line by change rather than by footage, with no permit for a fence repair and a permit for a new fence, pool barrier repairs read against the city pool packet figures, and gate repair for homes and businesses checked for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "McKinney",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in McKinney, Texas",
      blocks: [
        {
          type: 'p',
          text: "McKinney holds two fence populations at once. Around the historic square, lines are aging in place, some of them decades old. Out at the edges, subdivisions built during the long growth wave are reaching the age where first fences come due together, street after street. Anyone looking for a mckinney fence repair company is usually standing in one of those two landscapes, looking at a lean, a gate that has dropped, or boards that have given up in patches. This page covers how fence repair mckinney work is read: what the city says about the line between a repair and a new fence, how the ground and housing stock produce the failures, and how a figure is built in writing.",
        },
        {
          type: 'cta',
          label: "Book my McKinney repair measurement",
          micro: "No charge, and nothing to sign. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "A county seat that stayed a farm town for 125 years",
      blocks: [
        {
          type: 'p',
          text: "The Handbook of Texas, published by the Texas State Historical Association, records that McKinney is the county seat of Collin County, thirty two miles north of Dallas, just west of State Highway 5. Buckner served as the first county seat, but it sat more than three miles from the county center the law required, so a special election chose a new site and McKinney won by ten to one. Like the county, the town took the name of Collin McKinney, a signer of the Texas Declaration of Independence. On March 24, 1849, William Davis, who owned 3,000 acres where the town now stands, donated 120 acres for the townsite. McKinney incorporated ten years later.",
        },
        {
          type: 'p',
          text: "For its first 125 years the town was the principal commercial center for the county, giving farmers flour, corn, and cotton mills, cotton gins, a compress and a cottonseed oil mill, banks, churches, schools, and newspapers. The Houston and Texas Central Railway reached McKinney in 1872, a second line followed in 1881, and the Texas Electric Railroad served the town from 1908 to 1948. Population tells the long arc: 4,714 in 1912, just over 16,000 in 1985, 21,283 in 1990, and 54,369 in 2000, by which time the commuter era had fully arrived.",
        },
        {
          type: 'p',
          text: "The Census Bureau counted 195,308 residents on April 1, 2020, across 66.96 square miles, and estimated 236,001 by July 1, 2025, a rise of 20.8 percent from the 2020 estimates base in just over five years. For 2020 to 2024 it lists 74,072 households at 2.82 persons each, owner occupation in 63.8 percent of housing units, and 85.5 percent of residents in the same house as a year earlier. Growth on that scale means repair demand here is structural, not seasonal: tens of thousands of subdivision fences installed within a few years of each other are aging on the same schedule.",
        },
      ],
    },
    {
      heading: "The city repair line is drawn by change, not by footage",
      blocks: [
        {
          type: 'p',
          text: "Many Texas cities measure repairs in feet or in a share of the fence. McKinney official guidance draws the line differently. In the city published answers for newly annexed areas, Building Inspections states the rule in one sentence: no permit is required for fence repair, but a permit is required for a new fence. The city fence permit guidance fills in the test behind that sentence. Where an existing fence stands, the questions are whether the work changes the height of the fence, whether it changes the location of the fence, and whether it changes the material of the fence. Answer no to all three, and the project is considered a repair, with no permit required. Change any one of the three, or build where no fence stands today, and the work is a new fence in the city eyes, filed through the Citizen Self Service portal with a site plan.",
        },
        {
          type: 'p',
          text: "That test has practical teeth for repair planning. Swapping rotted pickets for matching boards on the same posts is repair work. Resetting a failed post on the same line, in the same material, is repair work. Raising a six foot line to eight feet while the crew is there, moving a run to swallow a side yard, or trading a wood line for iron, each converts the job into permit territory, however short the run is. The measurement therefore sorts a job into its two halves early: the part that proceeds as a repair at once, and the part that wants a filing first. Where a permit does apply, the city accepts a site plan drawn from a survey or a hand drawing, showing property lines, fence location, height, material, the builder name, and the house location.",
        },
        {
          type: 'p',
          text: "Height still bounds what a repair may restore. The city fence guidance caps a rear yard fence at 8 feet 6 inches, and a front yard fence at 48 inches with the fence at least 50 percent open for its full height. A repair that rebuilds a front line taller or more solid than that reading is not restoring a fence; it is building a different one, and it is planned and filed as such. Properties in the historic district carry an added layer: the city Historic Preservation Office states that all new fences, and changes to the style, size, and location of an existing fence there, require a Certificate of Appropriateness, and may require a permit, while ordinary maintenance that changes neither materials nor design typically needs no such permission. Historic district repairs therefore begin with a conversation about what counts as maintenance on that lot.",
        },
        {
          type: 'pull',
          text: "McKinney asks three questions of any fence job: does it change the height, the location, or the material? Three no answers make it a repair, and a repair needs no permit.",
        },
      ],
    },
    {
      heading: "Blackland ground under a fast growing city",
      blocks: [
        {
          type: 'p',
          text: "McKinney stands on the same prairie that named its region. Texas Parks and Wildlife describes the Blackland Prairie as underlain by Upper Cretaceous marine chalks, marls, limestones, and shales, giving rise to black, calcareous, alkaline, heavy clay soils, the productive ground that drew early settlers and supported the farm economy the town served for over a century. Heavy clay earns its keep for crops and spends it on fences. It swells tight against a post in wet months and shrinks away from the same post in dry ones, cracking as it dries, so a footing is gripped and released in a yearly rhythm. Years of that rhythm walk posts out of plumb, open gaps beside footings in late summer, and leave gates meeting their latches by memory rather than by alignment.",
        },
        {
          type: 'p',
          text: "Subdivision grading adds a local pattern. Whole streets were built within a season or two of each other, on lots cut and filled by the same machines, so drainage paths repeat from house to house and the low run of each yard collects what the rest sheds. The fences on those streets fail in families: the same corner rots first on five lots in a row, the same gate design sags across a block. A repair visit reads the run against its own slope and its own water, because the wettest stretch of a yard ages years ahead of the driest, and replacing boards without reading that pattern schedules the next repair in advance.",
        },
      ],
    },
    {
      heading: "Reading a fence the way the visit does",
      blocks: [
        {
          type: 'p',
          text: "A repair diagnosis is mostly touch. The crew member walking your line is pressing a thumb into post bases to find fibre that has gone soft, rocking each post to feel how much play the footing allows, and running a palm along rails that can look straight while rot hollows them from the shaded side. Pickets get pinched at their feet, where irrigation spray and piled leaves keep wood damp, and sighted from the end of the run, where bow and twist announce themselves. A corner is treated as a structural joint in its own right, because two runs borrow their alignment from it.",
        },
        {
          type: 'p',
          text: "Gates get operated through their full swing and left to close unaided. A leaf that coasts shut and clicks into its latch tells a different story from one that needs a hip or a lifted handle, and pool gates are held to the stricter standard described further down this page. By the end of the walk the line has usually sorted itself into one of three diagnoses: posts holding firm beneath weathered boards, boards still serviceable above posts that have lost the ground, or a stretch where structure and surface have failed together. Those three diagnoses carry very different figures, which is why the written quote keeps them apart stretch by stretch instead of blending the whole perimeter into one number.",
        },
      ],
    },
    {
      heading: "Gate repair follows the post, at houses and at businesses",
      blocks: [
        {
          type: 'p',
          text: "Gate trouble in McKinney is usually post trouble wearing a gate costume. Season by season the hinge post gives up a little more of its grip on the clay, the leaf settles lower, and eventually the latch arrives below the keeper it used to meet. Tightening hardware bolted to a post that still moves buys a few weeks of quiet, so the work runs in the opposite order from the symptoms: first the post is returned to solid, reset in a way that expects the ground to keep cycling, and only then is the frame brought back to square, its bracing snugged down, and the latch set where the leaf actually travels, so the gate closes by gravity and stays closed. Hardware that is genuinely worn out gets replaced and is listed as hardware, apart from the structural items, so the owner can see the two kinds of cost separately.",
        },
        {
          type: 'p',
          text: "The local versions of that story vary by neighborhood age. Across the flat subdivision streets the standard call is simple sag at the hinge post. On the older, larger lots nearer the center, wide driveway leaves twist until one corner binds and the opposite corner gaps. Toward the acreage edges, entry gates framed in pipe drag at the far end as the post carrying the hinges leans under years of leverage. Workplace gates join the same list with heavier wear behind them: an entry that staff can no longer secure at the end of the day, a delivery leaf a truck has kissed out of true, a gate propped open because closing it became a two person job. Those gates open and shut many times for every once a household gate moves, so hinges, posts, and latch alignment are judged against commercial duty when the visit reads them. Fence repair mckinney tx work, in other words, covers the powered and manual entries of workplaces on the same visit pattern as household side gates.",
        },
      ],
    },
    {
      heading: "Pool barrier repairs are read against the city pool packet",
      blocks: [
        {
          type: 'p',
          text: "McKinney publishes its pool expectations in a city pool construction packet, and its barrier figures are specific enough to judge a repair against. A fence forming the barrier shall be not less than 4 feet tall. On a wrought iron barrier, vertical pickets may have no more than 4 inches between them, and horizontal members must stand a minimum of 45 inches apart, with stated options where existing rails sit closer. Wood fences must have their horizontal members on the pool side, or beveled where they sit outside. Gates and doors into the enclosure shall open outward and carry self closing and self latching devices, with the latching device set not less than 54 inches above grade. A vehicular access gate that forms part of the barrier must be listed and labelled in compliance with UL 325 and ASTM F2200, and must self close and latch within 30 seconds after fully opening.",
        },
        {
          type: 'p',
          text: "Judged against that packet, plenty of neat looking pool fences in McKinney are failing as barriers: a gate that needs a hip to swing shut, a latch mounted too low or catching only when the leaf is lifted, rails on the wrong side of a wood line, or a powered entry gate in the barrier line with no self closing behaviour at all. Barrier repair is its own category on the visit, tested by operation rather than appearance, and a single gate or panel can be the entire job. Texas state pool law is not used on this page to fill any gap: Chapter 757 governs pool yard enclosures for multiunit rental complexes and property owners associations by its own terms, and the city packet is the document that speaks to a McKinney household pool.",
        },
      ],
    },
    {
      heading: "Iron, pipe, and mesh repairs beyond the wood line",
      blocks: [
        {
          type: 'p',
          text: "Wood dominates the call list here, but it does not exhaust it. Iron guards subdivision entries, greenbelt edges, and shop frontage around the city, and its failures are specific: a weld that has cracked, a panel a vehicle has racked, a joint that ground heave has worried loose. Each of those wants a different remedy, decided on site rather than assumed. Pipe shows up where lots grow larger, dividing pasture, penning animals, and running long boundaries, and there the calls are bent rails and posts leaning under gate weight. Around pools, mesh panels tear away from their fasteners or go slack, and replacing one panel is a complete and ordinary job. The estimator online is intentionally narrow about materials, working only with cedar, iron, pipe, pine, and pool mesh. The visit then confirms which of the five corresponds to the fence already standing at your address, a detail that matters here because the city repair test asks, among its three questions, whether material is changing.",
        },
        {
          type: 'p',
          text: "Excavation has a legal overture in Texas. Locates run through Texas811, the state one call system: the party digging asks for the locate no less than two business days ahead, not counting weekends or holidays, waits for each notified utility to respond, and gives the client the ticket number before a shovel touches soil. Lines that belong to the property rather than a utility, sprinkler runs being the common case, fall outside that system and get mapped during the visit instead.",
        },
      ],
    },
    {
      heading: "Associations, the historic district, and the second set of rules",
      blocks: [
        {
          type: 'p',
          text: "A McKinney address can answer to more than the city. Master planned communities carry association fence standards that vary too much between neighborhoods for any to be stated here, and the city itself directs applicants to check deed restrictions alongside its own process. The historic district adds the Certificate of Appropriateness layer described earlier. Neither layer blocks a repair; both shape what matching means on a given street, since restoring the existing fence in the same material and design is the easiest job to clear under every set of rules that applies to it. The measurement identifies which layers govern the address before the quote is written.",
        },
      ],
    },
    {
      heading: "Choosing the size of the job, and the warranty boundary",
      blocks: [
        {
          type: 'p',
          text: "Owners usually arrive at one of three decisions. Where the frame of the fence remains honest and damage clusters in a single spot, a small targeted job answers it: a handful of split pickets, one gate that has dropped, a corner a trailer has clipped. Where one side of the yard has clearly aged ahead of the others, often the run that holds water longest or whose posts have drifted furthest, rebuilding that side alone is the proportionate answer. And where post failure has become the pattern along most of the boundary, replacing the fence outright stops the cycle of paying to surface over moving structure. Across all three decisions the city test keeps its say: work that holds height, location, and material steady travels as a repair, while any decision that alters one of those three is filed as new work, and the quote marks which parts of a mixed job fall on which side.",
        },
        {
          type: 'p',
          text: "Warranty follows the same boundary between old and new. A brand new installation is backed by a written promise on the workmanship, running one year, while the boards, mesh, and hardware carry whatever cover their own manufacturers provide. None of that promise transfers to repair work. What a repair carries is narrower and more specific: the terms set out in the repair quote itself, in writing, agreed before work starts, covering the work that quote describes. An owner comparing the two paths can ask for both figures out of a single visit and read them next to each other, warranty terms included.",
        },
      ],
    },
    {
      heading: "Every scale of caller is in scope",
      blocks: [
        {
          type: 'p',
          text: "A repair practice in a city this size takes its work where it finds it. A homeowner with one failed post and a business with a bent yard gate are booked through the same door, measured the same way, and quoted on the same paper. Commercial callers along the highway corridors and around the medical district tend to arrive with security shaped problems: an enclosure that no longer closes the site at night, an entry leaf damaged in the delivery lane, frontage iron that has started to look neglected in front of customers. Any one of those can constitute the entire job, and so can an entire commercial boundary when the damage runs that far. Household callers arrive with the small end of the same spectrum: one board, one mesh panel by the pool, one post, one gate. Repairs are the center of the work here, not a courtesy added to it, and no job is refused for being modest or for being large.",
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
              label: "McKinney city page",
              href: "/mckinney",
              text: "every fence service offered across the city.",
            },
            {
              label: "McKinney residential fencing",
              href: "/mckinney/residential-fencing",
              text: "planning a new fence for a McKinney house.",
            },
            {
              label: "McKinney commercial fencing",
              href: "/mckinney/commercial-fencing",
              text: "fence and gate work for McKinney businesses.",
            },
            {
              label: "McKinney automatic gates",
              href: "/mckinney/automatic-gates",
              text: "powered gate work for McKinney entries.",
            },
            {
              label: "What drives a repair figure",
              href: "/guides/fence-repair-cost",
              text: "the cost factors behind a written repair quote.",
            },
            {
              label: "Comparing local fence companies",
              href: "/fence-companies-near-me",
              text: "how providers serving McKinney present their work.",
            },
          ],
        },
      ],
    },
    {
      heading: "From first call to a figure you can hold",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Start with the symptom you can see.",
              text: "A gate hanging lower than it did last spring, daylight showing beside a post after a dry month, a run drifting toward the street, a pool latch that only catches when helped.",
            },
            {
              title: "Set the appointment on the return call.",
              text: "Your contractor calls within one business day to schedule your free measurement. That visit walks every run, tests post bases by hand, records how water moves across the lot, and answers the permit, historic district, and association questions for the specific address.",
            },
            {
              title: "Choose from written figures, at your pace.",
              text: "The quote separates categories of work into their own lines. Approve the full scope, take the failing stretch now and defer the rest, or set a replacement figure beside the repair figure from the same measurements and compare.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions McKinney fence owners put to us",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a fence repair in McKinney need a city permit?",
              a: "No, where the work is genuinely a repair. City Building Inspections guidance states that no permit is required for fence repair, while a permit is required for a new fence. The city fence guidance draws that line with three questions: if the work changes the height, the location, or the material of the existing fence, it is treated as new work and filed through the Citizen Self Service portal with a site plan. If none of the three changes, it is a repair.",
            },
            {
              q: "We want to raise our six foot fence to eight feet while it is being repaired. Is that still a repair?",
              a: "Not in the city reading. Changing the height is one of the three changes that converts work into a new fence, whatever its length, so that part is filed for a permit first. The rear yard ceiling in the city guidance is 8 feet 6 inches, and a front yard fence is capped at 48 inches and must be at least 50 percent open. The visit can quote the repair and the permitted height change as separate items.",
            },
            {
              q: "What warranty does a repair carry?",
              a: "Only what its own quote puts in writing. The written one year workmanship warranty belongs to new fence installations, with their materials covered on manufacturer terms, and repair work sits outside that promise entirely. Before you approve a repair, its quote states the protection that attaches to that specific work, and those stated terms are the cover you hold.",
            },
            {
              q: "Why did our gate stop latching this summer?",
              a: "On Blackland clay, summer is when posts loosen. The soil shrinks as it dries and pulls away from footings, the hinge post leans a little further, and the leaf drops until the latch misses. The lasting repair resets the post with that cycle in mind, then squares the frame and realigns the latch. Replacing hardware alone, on a post that is still moving, treats the symptom.",
            },
            {
              q: "Our pool gate closes but does not latch unless we lift it. Does that pass?",
              a: "The city pool packet expects gates into a pool enclosure to open outward, close on their own, and latch on their own, with the latching device at least 54 inches above grade, and the barrier fence itself at least 4 feet tall. A gate that needs lifting to latch is not meeting that description, and it is a common single item repair: post, frame, and latch, in that order.",
            },
            {
              q: "Do you repair fences and gates for businesses as well as houses?",
              a: "Yes, and at any size. Commercial repair work here includes gates that no longer secure a yard overnight, delivery entries knocked out of alignment, highway frontage iron, and complete business perimeters. The process matches the household one: a free measurement, then figures in writing for your decision.",
            },
            {
              q: "Which materials does the online estimator price?",
              a: "The estimator handles five materials and no others: cedar, iron, pipe, pine, and pool mesh. During the visit the contractor checks which of the five corresponds to the fence at your address, your soil, and the city rules that bear on the job.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Book my McKinney repair measurement",
          micro: "No charge, and nothing to sign. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Why no repair total appears on this page",
      blocks: [
        {
          type: 'p',
          text: "Deliberately, this page prints no figure for a McKinney repair, because the honest number for your fence is buried in facts a website cannot see: how far a post has drifted, whether its footing can be salvaged, whether the clay around it stands cracked open or swollen shut this month. Labor follows those facts. Excavating a spent post and resetting a new one so it resists the seasonal cycle is the heavy end of repair work; exchanging surface boards on sound structure is the light end; and most jobs mix the two along their length. The written quote therefore prices the components separately: structural resets, board and rail replacement matched to the existing material, gate reframing, drainage corrections where water is the underlying cause, haul off of failed material, and the footage involved in each. Every line can be questioned on its own evidence, which a single published total would never allow.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around McKinney",
    groups: [
      {
        label: "Repair pages for the towns around McKinney",
        links: [
          { label: "Nearby communities with their own repair pages include Allen", href: "/allen/fence-repair" },
          { label: "Princeton", href: "/princeton/fence-repair" },
          { label: "Prosper", href: "/prosper/fence-repair" },
          { label: "Sherman", href: "/sherman/fence-repair" },
          { label: "Denton", href: "/denton/fence-repair" },
        ],
      },
    ],
  },
};
