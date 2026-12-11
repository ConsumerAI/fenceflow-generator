// SEO queue batch 14 (Dec 5, 2026): the next demand-ordered pages from the
// keyword map reservoir (keyword-universe.csv), after batch 13. One new
// page (Bridgeport fence repair) and two rebuilds of interim copy
// (Gainesville commercial fencing, Grand Prairie automatic gates),
// ranked by the queue scoring method: proven GSC impressions x striking
// distance factor x page gap factor (Bridgeport repair 60, Gainesville
// commercial 59, Grand Prairie gates 58).
// Copy drafted to the locked v5 standard (samples-v5 + claims register),
// with 8-word shingle uniqueness checked against the batches 1 to 13
// corpus and within the batch: all pairs under 5 percent; within batch
// worst pair Bridgeport repair vs Grand Prairie gates at 0.06 percent.
// Drafts and pass record:
// ~/workspace/fence-rebuild/seo-batch-15-content/.

import type { SeoPage } from './seoBatch1Content';
import { ServiceType } from '../lib/types';


export const rockwallRepair: SeoPage = {
  slug: "rockwall/fence-repair",
  breadcrumbLabel: "Fence Repair in Rockwall",
  metaTitle: "Fence Repair in Rockwall, TX | Fences Texas",
  metaDescription: "Fence repair in Rockwall, TX for leaning lines, worn cedar, and gates out of square. Houston Black clay, a cedar only city standard, front yard limits, pool fence duties, and permit paperwork checked for your address before work begins.",
  businessDescription: "Fences Texas matches Rockwall property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in Rockwall",
    description: "Fence repair in Rockwall, Texas, for leaning posts in Houston Black clay, lake side lines near Lake Ray Hubbard, cedar fences built to the city standard, and pool enclosures. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Rockwall",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in Rockwall, Texas",
      blocks: [
        {
          type: 'p',
          text: "A repair call rarely starts with the whole fence. It starts with one stretch that will not sit straight, one gate that needs a shoulder to close, or one corner where boards show daylight. That stretch is worth reading carefully, because here the cause is often in the ground, the material rule, or the paperwork.",
        },
        {
          type: 'p',
          text: "Rockwall sits on the eastern shore of Lake Ray Hubbard, with Interstate 30 crossing the lake toward Dallas and the historic downtown square set inland from the water. The Harbor is the lakefront district of dining, retail, an amphitheater, and a walkway, and Harry Myers Park anchors the inland side. The 2020 Census counted 47,251 people here, and a 2025 estimate puts the number at 53,980. Owner occupied homes account for 72.5 percent of housing, the median year built is 2003, and 62 percent of homes were built in 2000 or later. Much of the city is newer subdivision fencing now reaching the age where posts and rails need attention together, with an older lakefront layer standing far longer.",
        },
        {
          type: 'p',
          text: "The town was named for something underground. Settlers digging a well in 1851 found a rock formation that looked like a built wall, and the town platted in 1854 took its name from it, later identified as naturally jointed sandstone dikes. Rockwall County, with Rockwall as its seat, is the smallest county in Texas.",
        },
        {
          type: 'cta',
          label: "Price my Rockwall repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "The city standard shapes what a correct repair looks like",
      blocks: [
        {
          type: 'p',
          text: "In many cities a repair is mostly matching what already stands. In Rockwall the city standard narrows that choice for solid fencing on existing and infill single family and duplex properties not governed by a Planned Development District. The standard calls for standard cedar materials only, and spruce is prohibited. Pickets must be at least 1/2 inch thick. Height runs from a minimum of 6 feet to a maximum of 8 feet. Posts, fasteners, and bolts must be hot dipped galvanized or stainless steel. Where a fence adjoins a street, open space, a park, or a neighboring property, cedar pickets go on the public side and framing stays on the private side. Wood must be smooth finished and stained and sealed on both sides, and painting with oil or latex paint is prohibited.",
        },
        {
          type: 'p',
          text: "Those details change repair decisions. A patch built from the wrong species, a picket that is too thin, a fastener that is not hot dipped galvanized or stainless, or a finish that amounts to paint rather than stain and seal can leave a repaired stretch out of step with the line around it. A good measurement records species, thickness, height, which side carries the pickets, and finish, so the repair continues a compliant fence.",
        },
        {
          type: 'p',
          text: "Height matters too. A solid fence here has both a floor and a ceiling, 6 feet to 8 feet. If a section is rebuilt taller or shorter than what it replaces, that change belongs in the conversation before work starts. The contractor confirms what applies to a lot and district at the measurement.",
        },
      ],
    },
    {
      heading: "Houston Black clay moves first, fences follow",
      blocks: [
        {
          type: 'p',
          text: "Rockwall County sits on the Blackland Prairies, and its dominant soil is Houston Black clay, the Texas state soil, a Vertisol with very high shrink swell potential. Wet, it expands. Dry, it contracts. A post lives in that cycle, held tight in one season and loosened in the next, until movement shows as a lean or a gate off its latch.",
        },
        {
          type: 'p',
          text: "That is why the first check is at the post base. A firm post with split boards points toward board and rail work. A post that moves when pushed points elsewhere. Fixing boards to a post the clay is working loose only hides the problem. The sounder repair deals with the post and its footing, then rebuilds against a support that stays put.",
        },
        {
          type: 'p',
          text: "Clay movement also explains why damage is rarely even. The side of a yard that holds moisture longer moves on a different schedule from the side that dries first, so one stretch can need post work while the next still stands true and needs only boards. Each post gets tested on its own.",
        },
        {
          type: 'pull',
          text: "In Rockwall the clay does the moving and the fence does the reporting, so a lasting repair starts at the post base, not at the boards.",
        },
      ],
    },
    {
      heading: "Lake side yards and inland streets age differently",
      blocks: [
        {
          type: 'p',
          text: "Western Rockwall faces open water. Neighborhoods along Lake Ray Hubbard, near The Harbor, stand in a more exposed setting than blocks inland near downtown or Harry Myers Park. Lake facing runs take repeated pressure, and exposed corners and gates show wear ahead of the sheltered side. On a lake side lot, those runs get tested first.",
        },
        {
          type: 'p',
          text: "Inland, older streets near downtown include homes with mature trees, where shade and clay cycles have worked quietly. Newer subdivisions often have fences built all at once, reaching the same age together, so when one post fails, its neighbors deserve a close look. Properties near Interstate 30 add longer boundaries and wider vehicle gates.",
        },
      ],
    },
    {
      heading: "Gates tell the truth early",
      blocks: [
        {
          type: 'p',
          text: "A fixed panel can hide a small shift. A gate cannot. It meets the same catch every day, so modest movement in its post shows up quickly. The latch misses, the lower corner drags, and someone starts lifting the gate as they close it. That habit means something the gate depends on has moved.",
        },
        {
          type: 'p',
          text: "From there, two jobs can hide behind one complaint. When the hinge post remains firm and plumb, the work stays at the gate itself. Hinges can be replaced, the frame squared, and the latch and catch brought back into line. When the hinge post has loosened in the clay or softened where it meets the ground, hardware work alone will not hold. The durable answer is to take the gate down, reset or replace the post properly, and hang the gate again from a support that does not travel.",
        },
        {
          type: 'p',
          text: "Gate only repairs are welcome. A side gate in Stone Creek, a wide driveway gate downtown, and a service gate at a business all count as complete jobs.",
        },
      ],
    },
    {
      heading: "Boards, rails, and the order of failure",
      blocks: [
        {
          type: 'p',
          text: "Once posts are understood, the wooden parts are easier to judge. Pickets crack, cup, and rot. Rails can soften behind pickets, giving way first and pulling sound boards out of line. After storm damage, posts and rails beside a fallen panel belong in the inspection too, because they absorbed the same force.",
        },
        {
          type: 'p',
          text: "A careful repair replaces what has failed and keeps what still has life left. Where a rail has gone soft, the rail goes into the scope from the start, because new pickets fastened to a failing rail will not stay put. Where boards failed around a sound rail and firm posts, the job can stay narrow. Matching the cedar, thickness, and finish keeps the repaired stretch weathering with the run it joins.",
        },
      ],
    },
    {
      heading: "Iron along perimeters, open space, and pool edges",
      blocks: [
        {
          type: 'p',
          text: "Solid cedar is only half of the picture. The same standards call for transparent wrought iron, from 4 feet to 8 feet, and require it along subdivision perimeters, open space, and similar edges, where visibility is part of the point.",
        },
        {
          type: 'p',
          text: "Iron fails differently from wood. Sections work loose, a post drifts and throws a run out of line, and a damaged panel interrupts the boundary. Loose sections get secured, moved posts get reset or replaced, and damaged pieces get addressed so the run stands firm again. Pipe fencing appears on larger properties and working sites, with long runs and vehicle gates. Those repairs are welcome too, as is pool mesh in an enclosure. The online estimate tool works with cedar, iron, pipe, pine, and pool mesh.",
        },
      ],
    },
    {
      heading: "Front yards follow a stricter rule",
      blocks: [
        {
          type: 'p',
          text: "Most Rockwall repair work happens in back and side yards, but front yards carry strict limits of their own. A front yard fence needs an exception from the Planning and Zoning Commission. If an exception is granted, wood is capped at 42 inches and wrought iron or decorative metal is capped at 48 inches, and both must be at least 50 percent transparent. Opaque front yard fences are prohibited.",
        },
        {
          type: 'p',
          text: "That rule changes what a front repair can become. Replacing a damaged section like for like is one conversation. Turning a low, transparent front fence into a tall, solid one is not a simple repair upgrade, and the exception process comes first. The measurement is the right moment to raise it. The same city explanation notes that new chain link fences are not permitted in residential districts, so a failed chain link run cannot be assumed replaceable in kind.",
        },
      ],
    },
    {
      heading: "Permit paperwork is part of the job",
      blocks: [
        {
          type: 'p',
          text: "Rockwall requires a fence permit. The city fence permit handout calls for a completed permit application plus two site plans, with a survey plat showing the proposed fence location against property lines, easements, and the house. For new fence installations, the contractor handles the permit and builds under the city rules as part of the job. For repair work, the contractor confirms the permit treatment for the specific address and scope before digging begins.",
        },
        {
          type: 'p',
          text: "That matters because scopes vary widely. Replacing a handful of pickets differs from rebuilding a long stretch on new posts. Planned scope and finished height are recorded at the measurement for this reason, alongside survey information on lines and easements.",
        },
        {
          type: 'p',
          text: "Two other checks travel with it. Buried utilities get located before any post hole opens. Where a homeowners association governs a property, its review is a separate private layer. A city permit does not replace association approval, and association approval does not replace a city permit. Where no pool is present, the city does not require a fence in every case, but covenants may require one.",
        },
      ],
    },
    {
      heading: "Pool fences carry a duty beyond the boundary",
      blocks: [
        {
          type: 'p',
          text: "A pool, hot tub, or spa fence does safety work as well as boundary work. The city requires a privacy fence where one is present, and the owner is responsible for it. City guidelines require a separate fence permit if a new or reconstructed fence is installed with a pool project, and a temporary fence of 4 feet during construction until the permanent fence is in place. The guidelines incorporate Appendix Q of the 2015 International Residential Code as quoted there, including a barrier top at least 48 inches above grade on the side facing away from the pool. The city has since adopted the 2021 International Swimming Pool and Spa Code, so pool fences carry their own current rules beyond that point, confirmed for the address during planning.",
        },
        {
          type: 'p',
          text: "For repairs, that duty sets priorities. A pool gate that does not latch, or a loosened enclosure section, moves to the front of the list, ahead of boards that merely look tired.",
        },
      ],
    },
    {
      heading: "Neighborhoods layer their own standards on top",
      blocks: [
        {
          type: 'p',
          text: "Several Rockwall communities carry their own architectural standards through homeowners associations. Chandlers Landing, the gated community on the southeastern shore of Lake Ray Hubbard developed starting in the 1970s, holds more than 800 custom homes and condos with a marina and a yacht club. The Shores is built around the Rockwall Golf and Athletic Club. Stone Creek sits on the northern edge near Interstate 30. Breezy Hill and Caruth Lakes are the newer master planned side of the city. Secondary sources consistently describe these communities as HOA governed, with standards layered over the city rules.",
        },
        {
          type: 'p',
          text: "The practical effect is simple. A repair in Chandlers Landing may need gated community review that an older downtown street never faces, which is why the measurement notes association review alongside the permit question.",
        },
      ],
    },
    {
      heading: "When repair gives way to replacement",
      blocks: [
        {
          type: 'p',
          text: "There is a point where patching stops being economical, and in Rockwall it usually shows in the posts. Isolated failures argue for repair: a few posts gone, sound structure around them, boards worth keeping. A run where post after post moves at the ground line argues the other way, because each new board attached to it inherits the movement underneath.",
        },
        {
          type: 'p',
          text: "Replacement changes the starting conditions. A new fence can be planned for the clay from the first hole, built to the cedar standard in full, pickets on the public side, correct height and hardware, stained and sealed on both sides. Where a fence sits near the border, both figures get priced at the measurement, in writing.",
        },
        {
          type: 'p',
          text: "One difference must stay visible in that comparison. New fence installations carry a one year workmanship warranty in writing. Repairs do not carry that warranty. That is stated plainly here and in the quote, so nobody chooses a repair believing it comes with coverage it does not have.",
        },
      ],
    },
    {
      heading: "Commercial repair, large runs, and small jobs alike",
      blocks: [
        {
          type: 'p',
          text: "Repair work is not limited to backyards. Commercial properties need fences and gates that secure the site daily. A damaged yard enclosure, a long pipe run, and a service gate that no longer shuts are all welcome work, at any scale, through the same route as a residential job: a free measurement, permit questions settled for the address, and a written quote in parts.",
        },
        {
          type: 'p',
          text: "The same welcome applies at the small end. One gate, a few boards and a single post after a storm, or a short loose iron section all stand as complete jobs.",
        },
      ],
    },
    {
      heading: "Work an owner can handle, and work that turns at the post",
      blocks: [
        {
          type: 'p',
          text: "Some upkeep fits an owner weekend: swapping a split picket with matching cedar, tightening a loose board into a sound rail, or fitting new hinges to a gate whose post stands solid. Keeping up with stain and seal on both sides also belongs here, and it is more than cosmetic, since the standard expects that finish.",
        },
        {
          type: 'p',
          text: "The job changes at the post hole. Digging out a failed post and its footing in Houston Black clay is heavy, slow work, and setting the replacement plumb while sections on either side are rebuilt against it decides whether the fix lasts. That is usually where owners decide a crew is worth it. Arranging the free measurement first costs nothing.",
        },
      ],
    },
    {
      heading: "How the written quote is built",
      blocks: [
        {
          type: 'p',
          text: "No repair is priced from a photograph alone, because the facts that decide scope cannot be photographed: post condition at the ground line, rail condition behind boards, gate alignment, and clay movement. The measurement is a walk of the full line. Posts get tested one by one, gates get opened, closed, and latched, and material, height, picket side, finish, pool enclosure, and association review all get recorded.",
        },
        {
          type: 'p',
          text: "The quote follows in writing and in parts. Post work, board and rail work, gate work, hardware, and hauling away damaged material each appear separately. That lets an owner approve the failed stretch now and hold a tired stretch for later, and makes a repair against replacement comparison honest.",
        },
      ],
    },
    {
      heading: "More reading for Rockwall fence owners",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "what drives a repair figure up or down once the posts are counted.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "how to weigh a tired line against a fresh start, case by case.",
            },
            {
              label: "Rockwall city page",
              href: "/rockwall",
              text: "all fence work in the city gathered on one page.",
            },
            {
              label: "Rockwall residential fencing",
              href: "/rockwall/residential-fencing",
              text: "new fences for Rockwall homes when the old line is finished.",
            },
            {
              label: "Rockwall fence permits",
              href: "/rockwall/fence-permits",
              text: "the city permit rules set out on their own page.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "a wider starting point for comparing fence help in the region.",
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
              title: "Describe what has changed.",
              text: "A back line leaning as clay shifts, a gate that must be lifted to latch, a lake facing run that moves at its base, a loose pool enclosure section, a front yard stretch you are unsure the rules allow you to change.",
            },
            {
              title: "Take the call, then walk the fence.",
              text: "Your contractor will call within one business day to schedule your free measurement. On that visit the posts get tested, the existing cedar and hardware get recorded, and the permit, pool, and association questions get settled for your address.",
            },
            {
              title: "Decide from a breakdown in writing.",
              text: "Each part stands on its own line, so you can approve everything at once, stage the job, or place the repair figure beside a replacement figure and choose.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions Rockwall homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does a fence repair in Rockwall need a city permit?",
              a: "Rockwall requires a fence permit, and the city handout calls for a completed application plus two site plans with a survey plat showing the fence against property lines, easements, and the house. For a repair, your contractor confirms the permit treatment for your specific scope and address before digging begins. For a new installation, the contractor handles the permit as part of the job.",
            },
            {
              q: "Why does Rockwall require cedar for a solid fence?",
              a: "The city standard quoted in official case files for existing and infill single family and duplex properties specifies standard cedar materials and prohibits spruce. It also sets pickets at least 1/2 inch thick, height from 6 feet to 8 feet, and hot dipped galvanized or stainless steel for posts, fasteners, and bolts. Your contractor confirms what applies to your lot and district at the measurement.",
            },
            {
              q: "Can I paint my wooden fence a new color during a repair?",
              a: "Under that same standard, no. Wood fences must be smooth finished and stained and sealed on both sides, and painting with oil or latex paint is prohibited. A repair is a good moment to renew stain and seal so the repaired stretch matches the rest of the line.",
            },
            {
              q: "My front yard fence was damaged. Can the repair make it taller and solid?",
              a: "Front yards follow a stricter rule. A front yard fence needs an exception from the Planning and Zoning Commission, and if one is granted, wood is capped at 42 inches and wrought iron or decorative metal at 48 inches, both at least 50 percent transparent. Opaque front yard fences are prohibited, so a taller solid front fence is not a simple repair upgrade.",
            },
            {
              q: "Part of my fence encloses a pool. What should I know?",
              a: "The city requires a privacy fence where a pool, hot tub, or spa is present, and the owner is responsible for it. Guidelines require a separate fence permit if a new or reconstructed fence is installed with a pool project, a temporary fence of 4 feet during construction, and a barrier top at least 48 inches above grade on the side facing away from the pool under the quoted 2015 International Residential Code Appendix Q rules. The city has since adopted the 2021 International Swimming Pool and Spa Code, so current specifics get confirmed during planning. A gate or section that no longer secures the enclosure is the priority repair.",
            },
            {
              q: "Can one gate be the entire job?",
              a: "Yes. Gate only repairs are welcome, from a side gate at a home to a wide vehicle gate or a working gate at a commercial property. If the hinge post is firm, the work is hinges, squaring, and latch alignment. If the post has moved in the clay, the lasting repair resets or replaces that post and hangs the gate from it again.",
            },
            {
              q: "Do repairs come with a warranty?",
              a: "Repairs do not carry the one year workmanship warranty. That warranty, in writing, belongs to new fence installations. The distinction is stated in the quote as well, so the coverage picture is clear before you approve any work.",
            },
            {
              q: "Do you take commercial fence repair in Rockwall?",
              a: "Yes, at any scale. Commercial work ranges from a single damaged stretch of enclosure to long pipe runs and service gates that no longer shut properly. The process matches a residential job, a free measurement, permit treatment confirmed for the address, and a written quote in parts.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my Rockwall repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around Rockwall",
    groups: [
      {
        label: "Rockwall area repair pages",
        links: [
          { label: "Rowlett", href: "/rowlett/fence-repair" },
          { label: "Fate", href: "/fate/fence-repair" },
          { label: "Heath", href: "/heath/fence-repair" },
          { label: "Wylie", href: "/wylie/fence-repair" },
          { label: "Forney", href: "/forney/fence-repair" },
          { label: "Terrell", href: "/terrell/fence-repair" },
          { label: "Garland", href: "/garland/fence-repair" },
          { label: "Mesquite", href: "/mesquite/fence-repair" },
          { label: "Sachse", href: "/sachse/fence-repair" },
          { label: "Royse City", href: "/royse-city/fence-repair" },
        ],
      },
    ],
  },
};

export const argyleGates: SeoPage = {
  slug: "argyle/automatic-gates",
  breadcrumbLabel: "Automatic Gates in Argyle",
  metaTitle: "Automatic Gates in Argyle, TX | Fences Texas",
  metaDescription: "Argyle, TX automatic gates planned around your parcel: subdivision drives in Harvest and Lantana, gravel ranch entries off FM 407, clay that shifts posts, power for distant gate lines, and repairs, after town checks for your address.",
  businessDescription: "Fences Texas matches Argyle property owners with a local gate contractor. You describe the entry once, he measures the opening and quotes it in writing, and you decide.",
  schemaService: {
    name: "Automatic Gate Installation in Argyle",
    description: "Automatic gate installation in Argyle, Texas, for subdivision drives in Harvest, Canyon Falls, Lantana, and Waterbrook, acreage entries off FM 407, and pasture crossings, with town requirements confirmed for the exact address. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "Argyle",
  serviceType: ServiceType.AutomaticGates,
  showPartnerProof: true,
  sections: [
    {
      heading: "Automatic gates in Argyle, Texas",
      blocks: [
        {
          type: 'p',
          text: "Start with a map, not a catalogue. Argyle occupies a patch of southwest Denton County between I-35W and US 377, began in 1881 as a place where trains stopped, and recorded roughly 4,400 residents in the 2020 Census. The postal town reaches well past the municipal boundary, so two properties can share the Argyle name and still answer to different rulebooks, associations, and school systems.",
        },
        {
          type: 'p',
          text: "A powered entrance here is therefore never a standard package dropped onto a standard lot. One customer needs a neat leaf across a brief paved drive in a planned neighbourhood. Another needs machinery at the end of a gravel track, far from the house, where horses wait behind pipe fencing and nobody wants to climb down from a pickup in February rain.",
        },
        {
          type: 'cta',
          label: "Design my Argyle gate",
          micro: "Free, and no obligation. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Begin at the roadside: what sort of entrance is this?",
      blocks: [
        {
          type: 'p',
          text: "Before anyone talks about motors, the entrance itself needs describing accurately. Is the opening currently bare, with vehicles coming and going freely? Does a hand operated gate already hang there, sound but tiresome? Or is machinery already fitted, working badly, sometimes, or not at all? Each starting point leads somewhere different.",
        },
        {
          type: 'p',
          text: "Setting matters just as much. A front drive inside a subdivision behaves nothing like a ranch opening off a farm road. A side entrance used by a trailer, a pasture crossing, and a business drive each place different demands on width, turning room, and daily use. Think too about abnormal days: feed deliveries, farrier visits, gatherings. Machinery chosen only for quiet Tuesdays will resent busy Saturdays.",
        },
      ],
    },
    {
      heading: "Two communities wearing a single name",
      blocks: [
        {
          type: 'p',
          text: "Travel the planned side first. Harvest, developed around an operating farm with a resident farmer, gardens, and orchards, has been adding homes since 2014. Canyon Falls spreads across 1,200 acres where Argyle, Flower Mound, and Northlake meet, holding back more than 300 acres as open ground. Lantana wraps 1,780 acres around its golf club. Waterbrook, where US 377 meets FM 407, fits recent housing onto lots 40 to 70 feet wide.",
        },
        {
          type: 'p',
          text: "On streets like those, drives tend to be short, surfaced, and close to level, with houses near the road and electricity nearby. The harder questions usually involve approval: community design review and whatever conditions the association attaches to visible work at the front of a lot. An entrance the association rejects is not a finished job, so approval belongs in the plan from the beginning, beside the town check.",
        },
        {
          type: 'p',
          text: "Now leave those streets. Argyle Proper, the older part of town, strings horse properties and individually built homes along FM 407, typically on an acre or more. The Estates of Pilot Knob places custom houses on parcels of about 2.5 acres, and Hickory Hill Estates follows a comparable pattern. Five acres and beyond is unremarkable, drives may be gravel, and very often no association exists at all.",
        },
        {
          type: 'pull',
          text: "One Argyle address might face an association design review for a short subdivision drive, while another, minutes away, needs solar power and posts built for horses, gravel, and a long exposed run to the road.",
        },
      ],
    },
    {
      heading: "Why this page prints no Argyle rulebook",
      blocks: [
        {
          type: 'p',
          text: "Readers sometimes arrive hoping for a simple table: how tall, how close to the road, permit or no permit. This page declines to supply one, deliberately. The research for Argyle never opened the official ordinance text of the town itself. What circulates about permit triggers, height limits, and fees comes through secondary guides, and secondary guides are not law, however confident their tone.",
        },
        {
          type: 'p',
          text: "Printing those figures as settled fact risks an entrance built to a guidebook answer, then ordered changed because the town answer differed. The working method is verification at parcel level: the contractor takes the precise address, plus what is proposed and where it would stand, and confirms requirements directly with the town before construction starts.",
        },
        {
          type: 'p',
          text: "Position influences the answer. An entrance at the road boundary may be judged differently from one pulled back along the drive, and corner parcels can raise driver sight line questions a mid block lot never encounters. The school map offers the warning: a child may attend Argyle ISD, Northwest ISD, or Denton ISD depending on the parcel, and sections inside Harvest and Canyon Falls split between districts. If school assignment changes street by street, fence rules should not be expected to behave more simply.",
        },
      ],
    },
    {
      heading: "Ground first: clay, low ground, and unsheltered wind",
      blocks: [
        {
          type: 'p',
          text: "Most gate failures here begin underground, so soil deserves attention before machinery does. Argyle sits where Blackland Prairie meets Cross Timbers country. Its signature soil, Houston Black clay, contains between 40 and 60 percent clay and is classed as having very high shrink swell behaviour. Rain makes it expand. Drought makes it contract, sometimes cracking visibly.",
        },
        {
          type: 'p',
          text: "Consider what that cycle does to a post. A gate post is effectively a lever planted in moving earth. As ground swells and shrinks, a footing plumb in spring can lean slightly by late summer. Slightly is enough: the free end of a long leaf drops, latches stop meeting cleanly, hinges bind, and the operator inherits extra work on every cycle. Owners often blame the motor for symptoms whose cause is a post that travelled.",
        },
        {
          type: 'p',
          text: "Water adds a second problem. Much of Argyle was pasture not long ago, and the land still rolls. Shallow drainage swales cross many parcels, and low patches stay wet long after storms pass. A post inside a swale lives a wetter life than one a few yards uphill, and wetter Houston Black moves more. The visit reads the ground along the proposed line: where runoff crosses, where puddles linger, where a footing stays comparatively dry.",
        },
        {
          type: 'p',
          text: "Wind finishes the local picture. Generous lot sizes and open pasture between subdivisions mean many entrances stand with almost no shelter. A broad solid leaf catches gusts like a sail, loading hinges, posts, and drive unit each time it moves, and spring thunderstorms bring the strongest tests. That argues for machinery specified for an exposed site, and explains why an honest inspection of a sagging older gate examines posts before condemning electronics.",
        },
      ],
    },
    {
      heading: "Rolling sideways or swinging wide",
      blocks: [
        {
          type: 'p',
          text: "With ground understood, geometry comes next. The familiar arrangement hangs a leaf, or a pair of leaves, on hinges, sweeping through an arc as it opens. On flat or gently sloping ground with generous clear space inside the boundary, it is simple, proven, and usually most economical. Paired leaves can span a broad opening while sharing load between two hinge lines, suiting wider custom entrances well.",
        },
        {
          type: 'p',
          text: "Slopes expose the weakness. Where a drive climbs away from the road, a swinging leaf may clear the surface at the posts and foul it further along the arc. Gravel creates its own version, migrating under tyres into ridges a low leaf edge eventually meets. Parked vehicles shrink the usable arc too: if family cars sit where a leaf needs to travel, the design must change, not the family.",
        },
        {
          type: 'p',
          text: "The alternative travels parallel to the fence. A sliding leaf rolls to one side, occupying a corridor beside the opening rather than sweeping across the drive. Climbing drives, tight forecourts, and very wide ranch openings often suit it better. The price is space and preparation: a straight corridor kept free of trailers, stored equipment, and planting, plus a rolling surface that stays true. Loose stone under a sliding leaf invites complaints, so gravel entries need the rolling path addressed in the build.",
        },
      ],
    },
    {
      heading: "Where the fence changes character at the back corner",
      blocks: [
        {
          type: 'p',
          text: "Argyle produces a junction purely suburban towns rarely do. At the rear corner of many lots, a timber privacy fence built for a backyard runs straight into a pipe or rail line built for livestock. Subdivisions back onto pasture, and acreage homes combine a garden enclosure with working fencing further out. A new entrance may need to marry into timber on one side and steel pipe on the other, and that junction is structural work, not decoration.",
        },
        {
          type: 'p',
          text: "Working entries deserve their own respect. A pasture opening must admit the traffic that actually uses it: horse trailers, tractors, delivery trucks, bales on a flatbed. Its posts endure leaning, rubbing, and knocks from animals and machinery. Some owners automate the house entrance and keep interior pasture gates manual forever. Others automate a pasture crossing because the person passing through daily, in darkness and bad weather, has asked long enough.",
        },
        {
          type: 'p',
          text: "When new work meets an ageing line, the older structure gets assessed rather than assumed sound. Hanging a fresh, true leaf from a post already loosened in the clay transfers the old problem into the new installation. Where a post at the opening needs attention, that appears as a separate quotation item, so the entrance begins life supported by something capable of holding it.",
        },
      ],
    },
    {
      heading: "Getting electricity to a gate that stands far from the house",
      blocks: [
        {
          type: 'p',
          text: "Every powered entrance needs energy where the machinery sits, and Argyle stretches that requirement further than most towns. In Harvest or Waterbrook, the house usually stands close behind the drive, and a cable run in a trench is contained work. On an acreage parcel, the road gate might stand at the far end of a long drive, and trenching the whole distance can rival the gate itself as a project.",
        },
        {
          type: 'p',
          text: "Distance therefore gets measured, not guessed, and the power route appears in the quotation as its own identifiable item. Where trenching stops making sense, a solar charged unit frequently takes over: a panel at the entrance, batteries storing energy locally, no cable crossing the property. Solar also suits entrances where digging would tear through a finished drive or landscaping.",
        },
        {
          type: 'p',
          text: "Choosing the operator is an exercise in matching machinery to reality. Leaf dimensions matter. So do leaf weight, how much wind the leaf catches, and how many cycles the entrance will genuinely perform daily. A household entrance and a business yard entrance may look similar from the road and live utterly different working lives. Underspecified machinery wears early; overspecified machinery wastes money.",
        },
      ],
    },
    {
      heading: "Admitting visitors, staying safe, and coping with outages",
      blocks: [
        {
          type: 'p',
          text: "An entrance only its owner can operate is a half finished system. Most households want remotes in each vehicle, and many want a keypad so children, regular visitors, cleaners, and delivery drivers can come and go unaided. Acreage owners often need more: telephone entry or app based control that lets them speak to a caller at the road and release the gate from the barn, an office in town, or another state.",
        },
        {
          type: 'p',
          text: "Safety equipment is not an optional garnish. Sensors watch the path of a moving leaf and command a stop or reversal when a person, animal, or vehicle occupies that path, while sensing edges add a second layer of protection on contact. These devices belong in the initial specification, because retrofitting safety after an installation is backwards thinking.",
        },
        {
          type: 'p',
          text: "Power cuts happen, usually during storms, when an entrance matters most. Battery backup keeps a system cycling through an outage rather than stranding vehicles on whichever side of the gate they started. A manual release matters equally, and every household member who might need it should know where it is and how it works before a dark evening tests that knowledge.",
        },
      ],
    },
    {
      heading: "A motor for the gate already standing, and repairs without conditions",
      blocks: [
        {
          type: 'p',
          text: "Plenty of Argyle owners like the gate they own. They are simply finished opening it by hand. Adding automation to an existing manual gate is routine work here, and on rural entries may be the most common request of all. The conditions are mechanical: the leaf must hang level and true, its frame must be straight, and its posts must be firm. Automation fitted to a crooked gate automates the crookedness.",
        },
        {
          type: 'p',
          text: "Repairs follow the same unconditional pattern. Gates supplied through this site qualify, but so do gates fitted by competitors, gates fitted decades ago, and gates whose origin nobody remembers. Typical callouts involve a leaf scraping after ground movement, a sliding leaf running roughly, tired hinges, an operator humming without moving anything, controls that stopped communicating, and latches missing their keeper by a fraction. Diagnosis looks beneath the symptom, because replacing machinery on a gate whose posts moved gives fresh machinery the old problem.",
        },
      ],
    },
    {
      heading: "Pools behind gates, and gates that work for a living",
      blocks: [
        {
          type: 'p',
          text: "Private pools are common across both halves of Argyle, in the planned communities and out on the acreage, so a yard gate sometimes doubles as part of a pool barrier. That role carries legal weight. Texas state law on pool barriers requires a barrier standing at least four feet, fitted with gates that close themselves and latch themselves. Mention any pool connection when you first enquire, and expect the contractor to confirm how requirements apply at your address before building proceeds. Pool mesh is one of the materials the planning calculator can price.",
        },
        {
          type: 'p',
          text: "Work entrances form the other speciality. Around US 377 and FM 407, and along the rural roads, Argyle supports service yards, equestrian operations, agricultural suppliers, small offices, churches, schools, storage sites, and retail frontage. Their entrances cycle repeatedly through the working day, admit deliveries on schedules, and secure premises overnight. Access may run through keypads, cards, or telephone entry. Commercial projects of every scale are welcomed and assessed at the measurement, as residential ones are.",
        },
      ],
    },
    {
      heading: "From first conversation to a number in writing",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Tell us what stands at your entrance now.",
              text: "Bare opening, hand operated gate, or machinery already fitted and misbehaving: say which, and describe the setting too, whether that is a subdivision street, a gravel ranch entry, a side drive, a pasture crossing, or a business forecourt.",
            },
            {
              title: "Book the visit during the callback.",
              text: "Your contractor calls within one business day to schedule your free measurement. On site, the opening gets measured, the swing arc and sliding corridor both get walked, slopes and surfaces get checked, power options get paced out, and the town confirmation plus any association questions for that parcel get started.",
            },
            {
              title: "Read a quotation that separates its parts.",
              text: "Leaf, operator, electrical work, and groundwork each appear as distinct items, letting you approve everything together or proceed in stages. Neither the visit nor the quotation carries a charge.",
            },
          ],
        },
      ],
    },
    {
      heading: "What shapes the figure you are quoted",
      blocks: [
        {
          type: 'p',
          text: "Size opens the calculation. The measured width and height of an opening determine the leaf, the posts supporting it, and the concrete beneath those posts. Compare three local examples: a compact single leaf on a Waterbrook lot, paired leaves before a custom home in the Estates of Pilot Knob, and a long sliding leaf across a working ranch entrance. Each is priced from its own measurements, not a town average.",
        },
        {
          type: 'p',
          text: "Position shapes the figure next. An entrance at the road boundary, one withdrawn up the drive, and one opening into pasture each raise different questions about drainage, footing placement, and which confirmations and approvals the job requires. A swale crossing the line can move the sensible position of a post, and a community design review can shape the visible face of the leaf.",
        },
        {
          type: 'p',
          text: "Materials follow, within a defined set for planning purposes. The calculator on this site works with five: cedar, iron, pipe, pine, and pool mesh. Iron suits an open leaf the street can see through. Cedar or pine on a steel frame pairs naturally with a timber privacy fence. Pipe belongs to the working landscape of pasture entries and rural drives. Anything outside those five is assessed and priced during the measurement.",
        },
        {
          type: 'p',
          text: "Machinery and electrical work complete the picture: the operator class the leaf and its workload demand, protective sensors, battery backup, the controls the property will genuinely use, and the route electricity takes to reach the gate, whether a short trench across a suburban lot or a solar installation where digging the distance would be folly. The figure worth trusting is the itemized one, written after someone has stood at your entrance and measured it.",
        },
      ],
    },
    {
      heading: "Keep exploring, in a useful order",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Argyle fencing overview",
              href: "/argyle",
              text: "entrances, privacy runs, and pasture lines townwide.",
            },
            {
              label: "Homes and their fences in Argyle",
              href: "/argyle/residential-fencing",
              text: "backyard timber meeting pipe and rail at rear corners.",
            },
            {
              label: "Permission questions in Argyle",
              href: "/argyle/fence-permits",
              text: "the address by address confirmation process with the town.",
            },
            {
              label: "Powered entrances across the region",
              href: "/automatic-gates",
              text: "styles, machinery types, and choices that travel between towns.",
            },
            {
              label: "Choosing a fencing firm",
              href: "/fence-companies-near-me",
              text: "comparisons worth making and items a written quotation separates.",
            },
            {
              label: "Argyle business fencing",
              href: "/argyle/commercial-fencing",
              text: "yards, forecourts, and entrances that open all day.",
            },
          ],
        },
      ],
    },
    {
      heading: "Answers to the questions Argyle owners actually raise",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "The secondary guides online give Argyle a height limit. Why will this page not repeat it?",
              a: "Because those guides are not the town code, and no official Argyle ordinance text underpins them. A copied number could be wrong for your parcel, your position on the lot, or the current rules. The contractor confirms the applicable figure with the town for your exact address, then designs to the confirmed answer.",
            },
            {
              q: "Our drive is gravel and climbs steadily. Is powered access even practical here?",
              a: "Practical, yes, though the arrangement may differ from a flat suburban drive. Climbing ground can obstruct a swinging leaf partway through its travel, and loose gravel migrates into ridges. A sliding leaf sidesteps the arc but needs an unobstructed corridor beside the opening and a rolling path that stays firm. The visit tests gradient and surface against both geometries.",
            },
            {
              q: "We have horses. Can a pasture entrance be automated as well as the house drive?",
              a: "It can, and owners here do both. A working entrance needs generous width for trailers and farm vehicles, posts built to withstand animals leaning and rubbing, and machinery tolerant of dust, distance, and weather. Some properties automate the pasture crossing first, because that is the gate somebody climbs down to open in the rain daily.",
            },
            {
              q: "How is electricity supplied when the gate stands a long way from the house?",
              a: "Distance decides between two routes. A trench carrying cable suits shorter runs and appears as a separate quotation item. Beyond the point where digging makes economic sense, a solar charged operator with its own panel and batteries at the gate line usually becomes the sensible answer. The visit paces the distance and prices the realistic route.",
            },
            {
              q: "Our backyard fence is timber but the rear line is pipe. Can one project handle both?",
              a: "Yes. That combination is practically a local signature, with subdivision yards backing onto pasture and acreage homes mixing garden fencing with livestock fencing. A new entrance can tie into timber on one side and pipe on the other, and where an older post at the junction has loosened, renewing it is quoted as a distinct item.",
            },
            {
              q: "What cover does a brand new powered entrance carry?",
              a: "New gate installations include a one year workmanship warranty, in writing, covering how the installation itself was executed. Operators and electronic components sit under their own manufacturer terms, separately from that workmanship cover, and the written quotation identifies which protection attaches to each part of the system.",
            },
            {
              q: "The gate at our business opens dozens of times daily. Is that within scope?",
              a: "Entirely. Commercial entrances are welcomed at any scale, from a single church drive to a yard receiving deliveries throughout the day. Cycle count drives the machinery specification, and access can be arranged through keypads, cards, or telephone entry according to who uses the entrance.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Design my Argyle gate",
          micro: "Free, and no obligation. Your contractor calls within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "On cost, honestly and without a printed figure",
      blocks: [
        {
          type: 'p',
          text: "No prices appear in this text, and that omission protects the reader. A compact leaf across a Waterbrook drive, paired leaves on a custom entrance, a sliding gate over gravel on acreage, and a hard working commercial installation are four unrelated builds wearing one label. Use the site calculator for one price, then let the free measurement verify the measurements at the same rate: the number that counts, itemized, written, tied to your ground.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Automatic gates around Argyle",
    groups: [
      {
        label: "Gate work in the towns around Argyle",
        links: [
          { label: "Flower Mound", href: "/flower-mound/automatic-gates" },
          { label: "Denton", href: "/denton/automatic-gates" },
          { label: "Justin", href: "/justin/automatic-gates" },
          { label: "Roanoke", href: "/roanoke/automatic-gates" },
          { label: "Trophy Club", href: "/trophy-club/automatic-gates" },
          { label: "Highland Village", href: "/highland-village/automatic-gates" },
          { label: "Corinth", href: "/corinth/automatic-gates" },
          { label: "Ponder", href: "/ponder/automatic-gates" },
          { label: "Sanger", href: "/sanger/automatic-gates" },
          { label: "Fort Worth", href: "/fort-worth/automatic-gates" },
        ],
      },
    ],
  },
};

export const riverOaksRepair: SeoPage = {
  slug: "river-oaks/fence-repair",
  breadcrumbLabel: "Fence Repair in River Oaks",
  metaTitle: "Fence Repair in River Oaks, TX | Fences Texas",
  metaDescription: "Fence repair in River Oaks, TX for damp rotted boards, shifting posts, and dragging gates. River bottom shade, shrink swell clay, and an ordinance that split city fences into two generations, checked for your address.",
  businessDescription: "Fences Texas matches River Oaks property owners with a local fence contractor. You describe the damage once, he measures the line and quotes the repair in writing, and you decide.",
  schemaService: {
    name: "Fence Repair in River Oaks",
    description: "Fence repair in River Oaks, Texas, for shaded river bottom lines under mature oak canopy, mid century cottage lots, and fences on both sides of the November 2023 ordinance line. Your contractor will call within one business day to schedule your free measurement. After he measures, you get a free, written, itemized quote and you decide.",
  },
  leadCity: "River Oaks",
  showPartnerProof: true,
  sections: [
    {
      heading: "Fence repair in River Oaks, Texas",
      blocks: [
        {
          type: 'p',
          text: "Repair work in River Oaks rarely starts with a fence that has failed all at once. It starts with a back gate that needs a shoulder to close, boards gone soft near the soil, or a corner that no longer lines up with the rest of the yard. Those signs matter here, because the cause usually sits in the ground underneath an older line.",
        },
        {
          type: 'p',
          text: "River Oaks is a small Tarrant County city west of Fort Worth, counted at 7,722 residents in the 2020 Census and covering about two square miles. Surrounded by Fort Worth along State Highway 183, which runs through the city as River Oaks Boulevard, it has no room to annex outward. What remains is a dense, built out enclave of mid century cottages on established lots, where fences were built in different decades and shaded for years by mature oaks.",
        },
        {
          type: 'p',
          text: "That setting shapes almost every repair. Low ground toward the Trinity River bottom keeps some back lines damp long after rain. Clay moves with wet and dry weather. And a fence ordinance adopted in November 2023 changed the paperwork for anything built after that date, so two similar fences on one street can sit in different legal positions.",
        },
        {
          type: 'cta',
          label: "Price my River Oaks repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
    {
      heading: "Shade is a repair factor here, not just scenery",
      blocks: [
        {
          type: 'p',
          text: "Mature oaks spread over roofs, streets, and backyards across River Oaks, and their shade is part of why these cottage lots feel settled. A back line under canopy dries slowly, and boards that would bake dry by noon in an open yard can stay damp here well into the afternoon. Damp wood held close to soil gives up at the ground line first.",
        },
        {
          type: 'p',
          text: "That pattern repeats on shaded boundaries. The middle of a picket can look sound while its foot has softened where it meets wet earth and leaf litter. Testing along the bottom of each board and rail separates wood that is merely stained from wood that has lost strength. Sound upper boards stay. Soft lower sections cannot be saved by paint, or by a fresh board nailed over them. A good measurement reads each side on its own conditions.",
        },
      ],
    },
    {
      heading: "Low ground near the river bottom",
      blocks: [
        {
          type: 'p',
          text: "River Oaks sits in low ground toward the West Fork of the Trinity River, west of Fort Worth. Not every lot here stays wet, and this page claims nothing of the sort. What the river bottom setting does mean is that drainage deserves attention before carpentry is planned, because water lingering against a line shortens any repair built back into the same puddle.",
        },
        {
          type: 'p',
          text: "On the measurement walk, low spots get noted the way failed posts do. A line crossing a shallow dip may have posts in soil that stays saturated longer than the rest of the yard, and its boards often rot ahead of boards uphill. The written plan flags where water stands, and sometimes the helpful step is modest: clearing built up soil and leaves from the base of the line.",
        },
        {
          type: 'pull',
          text: "In River Oaks the back fence often fails in the shade first, where oak canopy and low ground keep boards damp long after the rest of the yard has dried.",
        },
      ],
    },
    {
      heading: "Clay that shrinks away, then pushes back",
      blocks: [
        {
          type: 'p',
          text: "Under the river bottom sits regional clay with a strong tendency to move. Houston Black clay, the benchmark soil described for this part of Texas, runs about 40 to 60 percent clay and carries very high shrink swell potential. It swells when wet and contracts hard when dry.",
        },
        {
          type: 'p',
          text: "A post experiences the cycle as slow pressure followed by a gap. Wet clay tightens and can heave the post slightly out of plumb. Dry clay shrinks back and leaves space where support used to be, so the post gains freedom to lean with wind, gate weight, and its own boards.",
        },
        {
          type: 'p',
          text: "A clay moved post is a different problem from a rotted one. The first may be sound wood or metal in a hole that no longer holds it. The second may stand in firm ground and still need to come out because its base has gone soft. The measurement tests for both, rocking each post at ground level, because the remedy for one does nothing for the other.",
        },
      ],
    },
    {
      heading: "Two legal generations of fences",
      blocks: [
        {
          type: 'p',
          text: "River Oaks rewrote its fence rules recently, and the date matters for repair work. As summarized from the city zoning ordinance, Ordinance 1394-2023, Section 21, any fence built after November 2023 needs a building permit. That line splits the fences of this city into two generations: older lines that predate the ordinance, and newer lines that should carry a permit file.",
        },
        {
          type: 'p',
          text: "For a repair, the split changes the opening questions. When was the fence built, if anyone knows? Was any section replaced after November 2023, and was a permit pulled for that work? Does the planned repair keep the existing fence in its current form, or has the job grown into building a new fence that plainly belongs in the permit process? Those answers are confirmed for the address before work begins.",
        },
        {
          type: 'p',
          text: "Applications run through City Administration, and the city can be reached at 817-626-5421. For a new installation the contractor handles the permit as part of the job; for a repair, the treatment is confirmed with the city during planning.",
        },
      ],
    },
    {
      heading: "Heights as the ordinance summarizes them",
      blocks: [
        {
          type: 'p',
          text: "Section 21, as summarized, sets different limits for different parts of a lot. Side and rear yards may go up to eight feet. Front yards are generally limited to four feet. A solid fence in front of the house is limited to three feet, while decorative wrought iron may reach six feet in front if it stays at least 50 percent open and is approved.",
        },
        {
          type: 'p',
          text: "Those figures shape repair planning. Keeping an existing fence at its existing height is a straightforward conversation. Wanting a taller line or a solid front fence where an open one stood means the allowed height for that part of the lot gets confirmed before anything is built. Setbacks, easements, and the exact position of a line can all bear on one lot, so the heights get confirmed for the address.",
        },
      ],
    },
    {
      heading: "Corner lots and the visibility triangle",
      blocks: [
        {
          type: 'p',
          text: "Corner properties carry one more rule. As summarized, no fence may sit in the 20 foot visibility triangle at a street intersection on a corner lot. That clear space lets drivers and pedestrians see each other where two streets meet, and it holds regardless of how long a fence has stood inside it.",
        },
        {
          type: 'p',
          text: "A corner repair therefore starts with a look at the corner itself. If an older line runs through the triangle, rebuilding that stretch exactly where it stood can repeat a problem the current rules are written to prevent. The measurement notes where the triangle falls on the lot, and any work near the corner is confirmed against the city rules for the address. The summarized rules add that corner lot treatment can depend on whether interior lots sit behind the fence line.",
        },
      ],
    },
    {
      heading: "Gates in a city of cottage lots",
      blocks: [
        {
          type: 'p',
          text: "On established cottage lots, gates do heavy daily work. A side gate may carry bins, mowers, dogs, and every trip to the back garden, opening far more often than any fixed section. The latch needs a lift. The frame has dropped at its outer corner. The bottom rail catches on the ground when the clay is swollen, then clears it again when the ground dries.",
        },
        {
          type: 'p',
          text: "A gate that drags only in wet months points toward a post shifting with the clay cycle; one that drags all year points to a hinge post moved for good, a racked frame, or worn hardware.",
        },
        {
          type: 'p',
          text: "Where the hinge post stands firm, gate repair stays at the gate: hinges reset or replaced, frame squared, latch and catch aligned. Where the post has rotted at its base or been worked loose by clay, the lasting job includes the post. Gate only jobs are welcome at any property.",
        },
      ],
    },
    {
      heading: "Boards, rails, and posts each fail their own way",
      blocks: [
        {
          type: 'p',
          text: "A wooden fence is three jobs stacked together. Pickets are the skin. Rails are the frame the skin hangs on. Posts hold the frame in the air and in the ground. Replacing one layer to hide failure in another wastes repair money.",
        },
        {
          type: 'p',
          text: "Pickets here most often fail at the foot, in shade and damp. They also split, warp after wet spells, and come loose where fasteners have rusted through softened wood. Cedar and pine are the woods that appear in these yards, and replacements go in like for like so the repaired stretch ages alongside the fence it joins.",
        },
        {
          type: 'p',
          text: "Rails fail more quietly. A rail can soften behind boards that still look presentable, especially low on a shaded line, and the first sign may be a section that flexes when pressed. A rail that has lost strength belongs in the scope.",
        },
        {
          type: 'p',
          text: "Posts decide the biggest questions. One that rocks at ground level, or whose base crumbles when tested, moves the job from surface carpentry into structural work: digging, a new footing, and rebuilding the sections on either side. Storm damage gets the same reading, end posts included.",
        },
      ],
    },
    {
      heading: "Materials the ordinance names, and materials it refuses",
      blocks: [
        {
          type: 'p',
          text: "Section 21, as summarized, is plain about one material. Solid sheet metal panels are not allowed on residential property in the R-1 to R-6 districts or on multifamily property in River Oaks. The same summary adds that no part of a fence may project over a property line.",
        },
        {
          type: 'p',
          text: "In River Oaks, a residential repair plan cannot simply repeat an old solid sheet metal patch and call it like for like, because the current rules refuse that material on those lots. Where a damaged stretch is patched in sheet metal today, the quote covers a repair in materials the ordinance allows for that address.",
        },
        {
          type: 'p',
          text: "The property line rule matters just as much in a dense city. A rebuilt section that bulges across a line creates a dispute out of a repair. Where the online estimate tool serves as a starting point, the materials it works with are cedar, iron, pipe, pine, and pool mesh.",
        },
      ],
    },
    {
      heading: "Iron, pipe, and fencing that has a job to do",
      blocks: [
        {
          type: 'p',
          text: "Wood dominates the backyards, but it is not the whole repair picture. Decorative iron appears in front yards, where the ordinance gives open iron more height than a solid fence, and around pool enclosures. Iron does not rot at the foot the way wood does, but sections work loose, posts drift, gates sag on their hinges, and one damaged panel can throw a whole run out of line.",
        },
        {
          type: 'p',
          text: "A loose section gets secured to sound posts. A post moved by clay gets reset or replaced so the run stands plumb. A bent or broken piece gets addressed as part of the line. A replacement section in front of a house also gets checked against the openness condition described above.",
        },
        {
          type: 'p',
          text: "Pipe fencing and pipe framed gates appear on larger lots, along corridors, and where a gate must take vehicles and regular use. Commercial fencing belongs in the same conversation: a damaged business enclosure, a yard gate that will not shut, a run along a service drive. All of it is welcome, at any scale. No job gets turned away for being too small or too large, and no property type gets declined.",
        },
      ],
    },
    {
      heading: "Pool enclosures, handled as a confirmed rule",
      blocks: [
        {
          type: 'p',
          text: "A fence around a pool does safety work as well as boundary work. This page states no River Oaks specific pool barrier height and no city pool rule of its own, because no such figure was verified from a city document for this city when the page was prepared. Figures published for other places, including the other River Oaks in Houston, do not govern a backyard here.",
        },
        {
          type: 'p',
          text: "What can be said plainly is how a pool fence repair is handled. The rule applying to the enclosure at that address is confirmed by the contractor as part of planning the work. A gate that no longer closes on its own, a latch that no longer catches, or a section rotted or bent enough to leave a gap is treated as a first order item, because an enclosure with an opening in it is not doing the job it exists to do.",
        },
        {
          type: 'p',
          text: "Pool mesh is among the materials the estimate tool works with, alongside cedar, iron, pipe, and pine.",
        },
      ],
    },
    {
      heading: "When repair gives way to replacement",
      blocks: [
        {
          type: 'p',
          text: "Most fences reach a point where patching stops being the economical route, and in River Oaks that point usually arrives at the posts. A line with two failed posts and sound structure between them is a repair. A line where post after post gives at the ground line and rails have softened along whole sides has become a replacement wearing a repair costume.",
        },
        {
          type: 'p',
          text: "Replacement brings what a patch cannot. The new line can be designed for its ground from the first hole, with footings planned for clay movement along the whole run. The permit position is clean, too: a fence built now sits in the generation that needs a building permit, handled by the contractor as part of the job.",
        },
        {
          type: 'p',
          text: "When a fence sits near the border between the two routes, both get priced at the measurement, in writing. One difference belongs in every such comparison, stated plainly. New fence installations carry a one year workmanship warranty in writing. Repairs do not carry that warranty.",
        },
      ],
    },
    {
      heading: "What the measurement walk actually covers",
      blocks: [
        {
          type: 'p',
          text: "No River Oaks repair is priced from a photograph alone, because the deciding facts sit at ground level. The free measurement is a walk of the full fence, not just the stretch that prompted the call. Posts get tested at the soil line one by one. Gates get opened, closed, and latched to see how they truly hang.",
        },
        {
          type: 'p',
          text: "The walk also gathers the paperwork facts: the age of the fence and whether any part postdates November 2023; the height of each side against the summarized limits for its part of the lot; whether the lot is a corner lot and where the visibility triangle falls; whether any section is patched in a material the summarized rules refuse; and whether a pool enclosure is part of the job, so its rule can be confirmed for the address.",
        },
        {
          type: 'p',
          text: "Access, pets, and buried utilities get noted too, and whether a homeowners association has any say over the property depends on the address.",
        },
        {
          type: 'p',
          text: "The quote that follows is written and itemised. Post work appears on its own line, board and rail work on another, and gate work, hardware, and removal of damaged material each appear separately. That layout lets an owner approve the failed stretch now and a tired stretch later, or approve the whole scope in one visit.",
        },
      ],
    },
    {
      heading: "Work an owner can do, and work that turns at the post hole",
      blocks: [
        {
          type: 'p',
          text: "Some upkeep sits comfortably within a careful homeowner's weekend: replacing one split picket on sound rails, refastening a loose board, fitting a new latch, or swapping hinges on a gate whose post stands solid.",
        },
        {
          type: 'p',
          text: "The job changes character at the post hole. Digging out a failed post means removing its old footing, then working a new hole through the clay. The new post must stand at proper depth and plumb while the sections on both sides are rebuilt against it. That is where most owners decide a crew is worth it.",
        },
      ],
    },
    {
      heading: "More reading for River Oaks fence owners",
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: "Fence repair cost guide",
              href: "/guides/fence-repair-cost",
              text: "what separates a small repair bill from a large one, part by part.",
            },
            {
              label: "Repair or replace guide",
              href: "/guides/repair-or-replace-fence",
              text: "the honest case for patching, and the point where starting again wins.",
            },
            {
              label: "River Oaks city page",
              href: "/river-oaks",
              text: "fence work of every kind in this enclave, gathered on one page.",
            },
            {
              label: "River Oaks residential fencing",
              href: "/river-oaks/residential-fencing",
              text: "new fences for homes here, when the old line has given everything it has.",
            },
            {
              label: "River Oaks fence permits",
              href: "/river-oaks/fence-permits",
              text: "the city permit picture, set out on a page of its own.",
            },
            {
              label: "Fence companies near me",
              href: "/fence-companies-near-me",
              text: "a wider starting point for comparing fence help across the Fort Worth side of the metroplex.",
            },
          ],
        },
      ],
    },
    {
      heading: "From first call to a written price you can stage",
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: "Describe what you are seeing.",
              text: "A back line soft at the feet under the oaks, a post loosened by clay, a gate that drags in wet months, a corner stretch near the street, a pool gate that will not latch.",
            },
            {
              title: "Take the call, then host the walk.",
              text: "Your contractor will call within one business day to schedule your free measurement. On that visit the posts get tested, the shade and drainage get read, and the permit generation, height, and corner questions get settled for your address.",
            },
            {
              title: "Decide from a written breakdown.",
              text: "Each part of the job carries its own entry, so you can approve everything at once, stage the work by side of yard, or set the repair figure beside a replacement figure and compare them directly.",
            },
          ],
        },
      ],
    },
    {
      heading: "Questions River Oaks homeowners ask",
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              q: "Does my River Oaks fence repair need a building permit?",
              a: "It depends on the job and on when the fence was built. As summarized from Ordinance 1394-2023, Section 21, any fence built after November 2023 needs a building permit, and your contractor confirms where a repair falls with the city.",
            },
            {
              q: "The boards along my back fence are dark and soft near the ground, but fine higher up. What is happening?",
              a: "That is the classic shaded line pattern here. Oak canopy and low river bottom ground keep back fences damp, and wood held damp against soil rots at the ground line first. The repair replaces the softened sections and any rail gone with them.",
            },
            {
              q: "How tall can a fence be in River Oaks?",
              a: "Under Section 21 as summarized, side and rear yards may go up to eight feet, front yards are generally limited to four feet, solid fences in front of the house are limited to three feet, and decorative wrought iron may reach six feet in front if it is at least 50 percent open and approved.",
            },
            {
              q: "My house sits on a corner. Does that change a repair?",
              a: "It can. As summarized, no fence may sit in the 20 foot visibility triangle at a street intersection. If your fence runs through that triangle, the plan is confirmed against the city rules for your address.",
            },
            {
              q: "Part of my fence is patched with sheet metal. Can you repair it the same way?",
              a: "Not in that material on a residential lot. As summarized, solid sheet metal panels are not allowed on residential R-1 to R-6 or multifamily property in River Oaks, and no part of a fence may project over a property line. The quote covers a repair in a material the rules allow for your address.",
            },
            {
              q: "Can a single gate be the whole job?",
              a: "Yes. Gate only work is welcome at houses and businesses alike. If the hinge post is sound, the job is hinges, frame squaring, and latch alignment. If the post has rotted or been loosened by clay, the durable version includes a new post with the gate hung from it again.",
            },
            {
              q: "Does a repaired fence come with a warranty?",
              a: "No, stated plainly so you can weigh it. New fence installations carry a one year workmanship warranty in writing. Repairs do not carry that warranty.",
            },
            {
              q: "Do you handle fence repair at commercial properties in River Oaks?",
              a: "Yes, at any scale, from a single damaged stretch or a service gate that will not shut to long corridor runs. The route matches a house job: free measurement, permit and material questions confirmed for the address, and a written quote in parts.",
            },
          ],
        },
        {
          type: 'cta',
          label: "Price my River Oaks repair",
          micro: "Free. No obligation. Your contractor will call within one business day to schedule your free measurement.",
        },
      ],
    },
  ],
  linkGroups: {
    heading: "Fence repair around River Oaks",
    groups: [
      {
        label: "River Oaks area repair pages",
        links: [
          { label: "Fort Worth", href: "/fort-worth/fence-repair" },
          { label: "White Settlement", href: "/white-settlement/fence-repair" },
          { label: "Benbrook", href: "/benbrook/fence-repair" },
          { label: "Forest Hill", href: "/forest-hill/fence-repair" },
          { label: "Richland Hills", href: "/richland-hills/fence-repair" },
          { label: "Haltom City", href: "/haltom-city/fence-repair" },
          { label: "Saginaw", href: "/saginaw/fence-repair" },
          { label: "Lake Worth", href: "/lake-worth/fence-repair" },
          { label: "Azle", href: "/azle/fence-repair" },
          { label: "Everman", href: "/everman/fence-repair" },
        ],
      },
    ],
  },
};
