// Permit rules dataset for the DFW fence permit checker (Dec 1, 2026).
// Every rule below is encoded from src/data/permitGuideContent.ts only:
// the permit guide hub compiled from the cities' own ordinances, permit
// handouts, and application forms (OFFICIAL dossier entries). Where the
// hub states no clear trigger or threshold for a city, the rule is
// encoded as unclear or conditional and the checker says so plainly
// instead of guessing. No rule here comes from anywhere else.
//
// Threshold semantics: a threshold rule fires (permit required) when the
// amount replaced is over the value, or at or over the value when
// inclusive is true. Units follow the unit each city publishes: percent
// of the total fence, linear feet, or panels.

export type AmountUnit = 'percent' | 'feet' | 'panels';

export type NewFenceRule =
  | { kind: 'required'; note: string }
  | { kind: 'not-required'; note: string }
  | { kind: 'height'; feet: number; inclusive: boolean; note: string }
  | { kind: 'depends'; note: string }
  | { kind: 'unclear'; note: string };

export type WorkRule =
  | { kind: 'threshold'; unit: AmountUnit; value: number; inclusive: boolean; note: string }
  | { kind: 'always'; note: string }
  | { kind: 'none'; note: string }
  | { kind: 'conditional'; note: string }
  | { kind: 'unclear'; note: string };

export interface PermitCityRule {
  slug: string;
  name: string;
  newFence: NewFenceRule;
  /** 'same-as-repair' means replacement work is judged by the repair rule. */
  replacement: WorkRule | 'same-as-repair';
  repair: WorkRule;
  maxHeightFt: number | null;
  heightNote: string;
}

export type PermitVerdict = 'required' | 'not-required' | 'depends' | 'unclear';

export interface PermitAnswer {
  verdict: PermitVerdict;
  headline: string;
  body: string[];
}

export type ProjectType = 'new' | 'replacement' | 'repair';

export function applicableWorkRule(city: PermitCityRule, projectType: ProjectType): WorkRule | null {
  if (projectType === 'new') return null;
  if (projectType === 'repair') return city.repair;
  return city.replacement === 'same-as-repair' ? city.repair : city.replacement;
}

function formatHeight(ft: number): string {
  const whole = Math.floor(ft);
  const inches = Math.round((ft - whole) * 12);
  if (inches === 0) return `${whole} feet`;
  if (whole === 0) return `${inches} inches`;
  return `${whole} feet ${inches} inches`;
}

export function evaluatePermit(
  city: PermitCityRule,
  projectType: ProjectType,
  heightFt: number | null,
  amount: number | null,
): PermitAnswer {
  const body: string[] = [];
  let verdict: PermitVerdict = 'unclear';
  let headline = '';

  if (projectType === 'new') {
    const rule = city.newFence;
    if (rule.kind === 'required') {
      verdict = 'required';
      headline = `Yes, a permit is required in ${city.name}`;
      body.push(rule.note);
    } else if (rule.kind === 'not-required') {
      verdict = 'not-required';
      headline = `No fence permit is required in ${city.name}`;
      body.push(rule.note);
    } else if (rule.kind === 'height') {
      const over =
        heightFt !== null && (rule.inclusive ? heightFt >= rule.feet : heightFt > rule.feet);
      verdict = over ? 'required' : 'not-required';
      headline = over
        ? `Yes, a permit is required in ${city.name} at that height`
        : `No permit is required in ${city.name} at that height`;
      body.push(rule.note);
    } else if (rule.kind === 'depends') {
      verdict = 'depends';
      headline = `It depends on the details in ${city.name}`;
      body.push(rule.note);
    } else {
      verdict = 'unclear';
      headline = `${city.name} does not publish a clear trigger for this`;
      body.push(rule.note);
    }
  } else {
    const rule = applicableWorkRule(city, projectType) as WorkRule;
    const workLabel = projectType === 'repair' ? 'repair' : 'replacement';
    if (rule.kind === 'threshold') {
      const triggered =
        amount !== null && (rule.inclusive ? amount >= rule.value : amount > rule.value);
      verdict = triggered ? 'required' : 'not-required';
      headline = triggered
        ? `Yes, a permit is required in ${city.name} for that ${workLabel}`
        : `No permit is required in ${city.name} for that ${workLabel}`;
      body.push(rule.note);
    } else if (rule.kind === 'always') {
      verdict = 'required';
      headline = `Yes, a permit is required in ${city.name}`;
      body.push(rule.note);
    } else if (rule.kind === 'none') {
      verdict = 'not-required';
      headline = `No permit is required in ${city.name} for that ${workLabel}`;
      body.push(rule.note);
    } else if (rule.kind === 'conditional') {
      verdict = 'depends';
      headline = `It depends on the details in ${city.name}`;
      body.push(rule.note);
    } else {
      verdict = 'unclear';
      headline = `${city.name} does not publish a clear ${workLabel} threshold`;
      body.push(rule.note);
    }
  }

  if (city.maxHeightFt !== null && heightFt !== null && heightFt > city.maxHeightFt) {
    body.push(
      `Height check: at ${formatHeight(heightFt)}, your planned fence is over the published ${formatHeight(city.maxHeightFt)} cap for ${city.name}. ${city.heightNote}`,
    );
  } else if (city.heightNote) {
    body.push(city.heightNote);
  }

  return { verdict, headline, body };
}

export const PERMIT_CITIES: PermitCityRule[] = [
  {
    slug: 'dallas',
    name: 'Dallas',
    newFence: {
      kind: 'height',
      feet: 6,
      inclusive: false,
      note: 'Dallas requires a fence permit for a fence over 6 feet tall anywhere else, over 4 feet tall in a front yard, and for any fence that serves as a swimming pool barrier.',
    },
    replacement: {
      kind: 'conditional',
      note: 'A replacement fence is judged by the same Dallas triggers as a new one: over 6 feet tall outside the front yard, over 4 feet in a front yard, or serving as a pool barrier means a permit.',
    },
    repair: {
      kind: 'unclear',
      note: 'Dallas writes its permit triggers around height and pool barriers, not around how much of a fence is repaired, and the compiled city rules state no repair threshold. A repair that raises the fence over a trigger height is a different question than a repair at the same height.',
    },
    maxHeightFt: 9,
    heightNote:
      'Dallas caps fences at 9 feet in any required yard and 4 feet in a front yard. A fence over 9 feet needs Board of Adjustment approval, a building permit, and an engineer seal.',
  },
  {
    slug: 'allen',
    name: 'Allen',
    newFence: {
      kind: 'required',
      note: 'Allen treats fences as a listed permit type, applied for through the city Citizen Self Service portal, with a Residential Fence Guideline for the details.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'Allen publishes its fence upkeep standard in numbers (a lean of no more than twelve inches out of vertical, broken or missing parts totaling twenty square feet repaired or replaced), but the compiled rules state no repair amount that triggers a permit.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Allen rules state no general height cap. The city documents do not agree with each other on a pool barrier height, so this checker states none.',
  },
  {
    slug: 'alvarado',
    name: 'Alvarado',
    newFence: {
      kind: 'required',
      note: 'Alvarado publishes its own Fence Permit Application through the Community Development Department. The application requires a site plan of the lot showing the structures, the setbacks, the proposed fence line, and any utility or drainage easements.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Alvarado rules describe the application and its site plan, and state no repair threshold.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Alvarado rules state no height cap. One placement rule is written on the form: structures may not encroach into easements.',
  },
  {
    slug: 'anna',
    name: 'Anna',
    newFence: {
      kind: 'required',
      note: 'Anna requires a fence permit before a fence is built. The application asks for height and material and a dimensioned sketch or plot plan, and a final inspection is requested when the fence is done.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Anna rules cover building a fence, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'Side and rear residential fences in Anna run from a minimum of 6 feet to no taller than 8 feet, measured from average lot grade.',
  },
  {
    slug: 'arlington',
    name: 'Arlington',
    newFence: {
      kind: 'required',
      note: "Arlington's city bulletin on residential fences covers new privacy fences on single family residentially zoned lots, and the permit process runs through it.",
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: false,
      note: 'Arlington works on a replacement threshold: a fence permit is required when more than 50 percent of the length of the fence along a property line is being replaced. Below the halfway mark on a given line, the same repair generally proceeds without one.',
    },
    maxHeightFt: 8,
    heightNote:
      'Height is capped at 8 feet, measured from the highest adjacent grade within ten feet of the fence. Front yards cap at 4 feet, ornamental metal railing only, at least 75 percent transparent.',
  },
  {
    slug: 'aubrey',
    name: 'Aubrey',
    newFence: {
      kind: 'required',
      note: 'Aubrey routes fence work through Development Services on a combined application that covers accessory buildings, patios, patio covers, and fences, submitted with supporting documents as one complete package.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Aubrey rules describe the application route and the maintenance code, and state no repair threshold.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Aubrey rules state no general height cap. Where a screening wall or fence is required inside a bufferyard, it must stand six feet tall, and wood does not count as an adequate screening device there.',
  },
  {
    slug: 'azle',
    name: 'Azle',
    newFence: {
      kind: 'depends',
      note: 'Azle is the metroplex exception that proves the permit rule. Its fence article lists the fences that need a building permit: a fence enclosing a swimming pool, a fence containing a corner lot visibility triangle, a fence containing an entranceway or driveway, a fence between the front property line and the zoning setback, a fence built in a drainage easement, and any fence made of barbed, razor, or destructive wire. Most ordinary side and rear yard fences are not on that list.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'conditional',
      note: 'The compiled Azle rules judge fence work by the same permit list as new fences: pool enclosures, visibility triangles, entranceways and driveways, front setback fences, drainage easement fences, and barbed or razor wire. Ordinary side and rear yard work is not on the list.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Azle rules state no general height cap. Front yard fences on residential lots may be built only up to four feet tall, at least 50 percent open, outside the visibility triangle.',
  },
  {
    slug: 'bedford',
    name: 'Bedford',
    newFence: {
      kind: 'required',
      note: "Bedford states its trigger in the city newsletter, in the Code Tip of the Month: a construction permit is required if a new fence is erected. Applications run online through the city OpenGov portal.",
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 25,
      inclusive: false,
      note: 'A construction permit is required if any part of a fence in excess of 25 percent is repaired or replaced, counted per elevation side. A quarter of one side is the line; past it, the job is permitted work.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Bedford rules state no height cap.',
  },
  {
    slug: 'benbrook',
    name: 'Benbrook',
    newFence: {
      kind: 'height',
      feet: 2.5,
      inclusive: false,
      note: 'Benbrook puts its rule in the city newsletter in plain words: a city fence permit is required before building a residential or commercial fence exceeding 30 inches in height. Thirty inches is a low bar, so most real fences in Benbrook are permitted fences.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 25,
      inclusive: false,
      note: 'The same Benbrook rule requires the permit when replacing more than 25 percent of the existing fence.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Benbrook rules state no height cap. Site plans must be submitted with the application, and constructed fences need to be inspected.',
  },
  {
    slug: 'carrollton',
    name: 'Carrollton',
    newFence: {
      kind: 'required',
      note: 'Carrollton requires a fence permit for any new fence over 20 feet in length, with a site plan showing the proposed fence location, through the CityServe Portal, and an inspection on completion.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 20,
      inclusive: false,
      note: 'Carrollton counts linear feet: a permit is required when relocating or repairing more than 20 feet of an existing fence. Replacing boards and posts up to 20 feet does not require a permit.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Carrollton rules state no height cap.',
  },
  {
    slug: 'cedar-hill',
    name: 'Cedar Hill',
    newFence: {
      kind: 'required',
      note: 'Cedar Hill code starts from a broad base: a person wishing to construct a new fence makes a written application for a permit on city forms, with a site plan showing the location, materials, and height, filed online through EnerGov.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'Cedar Hill\u2019s written application rule covers replacing any portion of an existing fence, not just whole fences.',
    },
    maxHeightFt: 8,
    heightNote:
      'Behind the front facade of the main structure, no fence or wall may exceed eight feet. In front of a single family or townhouse structure, fences are barred with one exception: decorative fences up to four feet.',
  },
  {
    slug: 'celina',
    name: 'Celina',
    newFence: {
      kind: 'required',
      note: 'Celina permits fence work broadly: all fence construction, alterations, additions, and repairs require a permit, with one carved out exception for small repairs. Submittals go through MYGOV, and every installer must register with the city as a general contractor.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: false,
      note: 'Repairs that do not involve posts and do not exceed fifty percent of any one run, replacing pickets or doing customary maintenance in matching materials, may be done without a permit. If cumulative repairs over twelve months pass fifty percent of a run, or the work involves installing posts, a permit is required.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum residential height is eight feet. Front yard fences are allowed only up to thirty six inches and must be split rail, wrought iron, picket, or decorative masonry, generally fifty percent open.',
  },
  {
    slug: 'cleburne',
    name: 'Cleburne',
    newFence: {
      kind: 'height',
      feet: 6,
      inclusive: false,
      note: 'Cleburne draws its permit line by height: a building permit is required for fences over six feet tall, and for retaining walls over four feet tall. Fences at six feet or under sit outside the permit required list in the city residential construction guide.',
    },
    replacement: {
      kind: 'conditional',
      note: 'Cleburne\u2019s line is drawn by height for fences generally: over six feet is permitted work, and at six feet or under it sits outside the permit required list in the city residential construction guide.',
    },
    repair: {
      kind: 'conditional',
      note: 'Cleburne publishes its trigger as a height line, not a repair amount: fences over six feet tall require a building permit, and fences at six feet or under sit outside the permit required list. The compiled rules state no separate repair threshold.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Cleburne rules state no overall height cap. Front yards carry their own standard: at least 50 percent transparency, a front yard fence limited to three feet at the property line, and four feet only where every portion above three feet sits outside the sight visibility triangle.',
  },
  {
    slug: 'colleyville',
    name: 'Colleyville',
    newFence: {
      kind: 'required',
      note: 'Colleyville requires a fence permit before erecting a fence, or any part of a fence of permanent construction, inside city limits, obtained from the Community Development Department, with a survey of the lot.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'The Colleyville rule reaches any part of a fence of permanent construction, not just whole fences.',
    },
    maxHeightFt: 8,
    heightNote:
      'No fence in a residential district may exceed eight feet above ground level at the fence line. Beyond the front facade of the house, no fence or freestanding wall over thirty inches tall, and none more than 25 percent opaque, may be built.',
  },
  {
    slug: 'coppell',
    name: 'Coppell',
    newFence: {
      kind: 'required',
      note: 'Coppell lists five permit triggers: the fence is new, its height, location, or materials change, more than 50 percent of it is replaced within a twelve month period, it encloses a pool or spa, or its side or rear faces a public street. The permit is a residential building permit with a fence work class, applied for online.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: false,
      note: 'More than 50 percent replaced within a twelve month period is one of Coppell\u2019s five written permit triggers. A change of height, location, or materials triggers one too.',
    },
    maxHeightFt: 9,
    heightNote:
      'Coppell allows nine feet maximum, measured from the ground on the inside of the fence, the tallest standard backyard fence in the permit guide.',
  },
  {
    slug: 'crowley',
    name: 'Crowley',
    newFence: {
      kind: 'required',
      note: 'Crowley runs fence permitting through its Community Development Department, with applications through MyGov. Building a new fence, or replacing a fence with a different type, is a permitted, fee bearing category of work.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: true,
      note: 'Replacing an existing fence with the same type, in the same location, at less than half of the fence, is the category the fee ordinance treats as no charge work. At half or more, or with a change of type, the job sits in the permitted, fee bearing category.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Crowley rules state no height cap.',
  },
  {
    slug: 'decatur',
    name: 'Decatur',
    newFence: {
      kind: 'unclear',
      note: 'Decatur issues fence permits, and its adopted fee schedule lists residential fence permit categories both for single family lots and for residential subdivisions, tiered by linear footage. The compiled rules do not publish a blanket trigger that says which fences must have one.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Decatur rules list permit categories and location rules, and state no repair threshold.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Decatur rules state no height cap. The location rules are the strict part: no fence or wall within the required front yard of a single family lot adjacent to a public street, and no residential fence closer than fifteen feet to a public street, with an exception for continuous corner lots.',
  },
  {
    slug: 'denton',
    name: 'Denton',
    newFence: {
      kind: 'required',
      note: 'Denton requires a fence permit application, with plan submittal through eTRAKiT or in person at the Development Services Center. The city Fences page names the scopes it handles: new installation, replacement in the same location, replacement with different equipment, relocation, and repair.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'Repair is one of the scopes named on Denton\u2019s Fences page, handled through the same application. The compiled rules state no repair amount that separates a small fix from permitted work.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum allowed fence height is eight feet, and no fence higher than forty eight inches may be built within the required front yard setback.',
  },
  {
    slug: 'desoto',
    name: 'DeSoto',
    newFence: {
      kind: 'required',
      note: 'DeSoto requires a permit from the building official before a fence is constructed, altered, or maintained where the value of the work passes a nominal threshold written into the code, a level low enough to cover essentially every real fence project.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'The DeSoto rule names fences constructed, altered, or maintained over the same nominal value threshold, which covers essentially every real repair.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height in any residentially zoned district is eight feet, and no fence may extend further than the front building line of a house on a platted residential lot, except in the single family estate and agriculture districts, where a fence may reach the front property line.',
  },
  {
    slug: 'duncanville',
    name: 'Duncanville',
    newFence: {
      kind: 'required',
      note: 'Duncanville requires a permit to build or replace a fence.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 25,
      inclusive: true,
      note: 'Ordinance 2236 defines the substantial repairs that do require a fence permit: replacement of twenty five linear feet or more of fencing, or replacement of five or more posts. Below that line, no permit is required for repair of pickets on a section of fence twenty four linear feet or less in length, or for replacement of four posts.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Duncanville rules state no height cap. Retaining walls over four feet in height, measured from the bottom of the footing to the top of the wall, require a permit as well.',
  },
  {
    slug: 'ennis',
    name: 'Ennis',
    newFence: {
      kind: 'not-required',
      note: 'Ennis is the simplest entry in the permit guide. The city Code Enforcement FAQ states it directly: the city does not require a fence permit. No permit does not mean no oversight: the same city answer says the fence must be inspected by the building inspections department.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'none',
      note: 'There is no Ennis fence permit for a repair to trigger either. The paperwork disappears in Ennis; the inspection does not.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Ennis rules state no height cap.',
  },
  {
    slug: 'euless',
    name: 'Euless',
    newFence: {
      kind: 'required',
      note: 'Euless requires a fence permit before erecting a fence, or any part of a fence of permanent construction, inside city limits, obtained from the office of building inspections, with a plat of the lot.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'The Euless rule reaches any part of a fence of permanent construction, not just whole fences.',
    },
    maxHeightFt: 8,
    heightNote:
      'No fence in a residential district may exceed eight feet above ground level at the fence line. In the required front yard of a one or two family lot under half an acre, no fence or freestanding wall over thirty six inches may extend in.',
  },
  {
    slug: 'everman',
    name: 'Everman',
    newFence: {
      kind: 'required',
      note: 'Everman states its rule on the city site in one sentence: you do need a permit for a new fence.',
    },
    replacement: {
      kind: 'conditional',
      note: 'A replacement fence that changes nothing about height, material, or placement is treated with the repairs, and needs no permit. A replacement that changes height or material is treated with the new fences, and does.',
    },
    repair: {
      kind: 'none',
      note: 'Everman states the other half just as plainly: no permit is required for fence repair. Fix what stands and the city stays out of it; change what stands or add new fence and the permit comes first.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Everman rules state no height cap.',
  },
  {
    slug: 'fairview',
    name: 'Fairview',
    newFence: {
      kind: 'required',
      note: 'Fairview requires a fence permit, and its application form requires a plat with every submittal.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Fairview rules require the permit and the plat, and state no repair threshold.',
    },
    maxHeightFt: 6,
    heightNote:
      'Fairview limits backyard fencing to a maximum of six feet in height and requires fences to be fifty percent see through, so a solid privacy fence is not the default product here. Front yard fences are limited to four feet. A taller or more solid design is a variance request to the Zoning Board of Adjustment.',
  },
  {
    slug: 'farmers-branch',
    name: 'Farmers Branch',
    newFence: {
      kind: 'required',
      note: 'Farmers Branch requires a permit to construct any type of fence or retaining wall in the city.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 20,
      inclusive: true,
      note: 'Ordinance 3787 defines the line with unusual precision: no permit is required to perform repairs during a single calendar year on less than twenty linear feet of the same existing fence, and repair itself is defined as construction, repair, or replacement of less than twenty linear feet. At twenty feet, the work leaves the repair definition.',
    },
    maxHeightFt: 8.5,
    heightNote:
      'The maximum height is eight feet six inches in any rear or side yard, measured from the interior adjacent finished grade to the highest portion of the fence. No fence may be built in any front yard.',
  },
  {
    slug: 'flower-mound',
    name: 'Flower Mound',
    newFence: {
      kind: 'required',
      note: 'Flower Mound starts from one of the widest permit bases in the guide: all new fencing and all work on existing fences require a permit. When anyone other than the homeowner builds the fence, the contractor applies and must be registered with the town as a general contractor.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'All work on existing fences requires a permit in Flower Mound. The single exception is narrow: pickets may be replaced without one if the new pickets match the existing material, size, and height.',
    },
    maxHeightFt: 8,
    heightNote:
      'Rear and side yard fencing caps at eight feet. In the required front yard no fence or wall may stand over four feet above adjacent grade.',
  },
  {
    slug: 'forest-hill',
    name: 'Forest Hill',
    newFence: {
      kind: 'unclear',
      note: 'Forest Hill writes its fence construction standards directly into Section 9.02.187 of its zoning code, and materials outside the listed families need approval from the building official or zoning administrator at permit application. The compiled rules do not publish a blanket permit trigger.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Forest Hill rules codify construction and upkeep standards, and state no repair threshold.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Forest Hill rules state no general height cap. In the required front yard, no fence or structure over four feet above the average grade of the yard may be built or maintained, and any front fence must keep at least seventy five percent visibility.',
  },
  {
    slug: 'forney',
    name: 'Forney',
    newFence: {
      kind: 'height',
      feet: 2,
      inclusive: false,
      note: 'Forney requires a building permit before constructing a fence over two feet in height on any lot, obtained from the office of the city secretary. Completed fences must be inspected.',
    },
    replacement: {
      kind: 'conditional',
      note: 'Forney\u2019s published line is a construction line: a building permit before constructing a fence over two feet in height. A replacement fence is constructed work, so the same height line is the one the compiled rules give.',
    },
    repair: {
      kind: 'unclear',
      note: 'The compiled Forney rules publish the construction trigger, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'Rear yard and alley line fences may reach eight feet. In the front yard, no fence over four feet may stand between the front building line and the parkway, and a front fence without at least fifty percent through vision is prohibited.',
  },
  {
    slug: 'frisco',
    name: 'Frisco',
    newFence: {
      kind: 'required',
      note: 'Frisco requires a fence permit prior to construction of new and replacement fences; anyone installing a fence must obtain a building permit before construction, filed with the property plot plan or survey.',
    },
    replacement: {
      kind: 'always',
      note: 'Frisco\u2019s rule names replacement fences alongside new ones: a building permit before construction.',
    },
    repair: {
      kind: 'unclear',
      note: 'The compiled Frisco rules cover new and replacement fences, and state no threshold for repairs short of replacement.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Frisco rules state no height cap. Frisco\u2019s signature rule is in the posts: all vertical posts on fences over four feet must be galvanized steel, at least two and three eighths inches in diameter, set in concrete footings.',
  },
  {
    slug: 'garland',
    name: 'Garland',
    newFence: {
      kind: 'required',
      note: 'Garland starts from the broadest simple statement in the guide: generally, a permit is required for all fences.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'conditional',
      note: 'The only exception is a repair or reconstruction of an existing fence where the location and height do not change, there is no pool, there is no alley or street intersect, and the materials do not change. Change any one of those things and the job is permitted work.',
    },
    maxHeightFt: 8,
    heightNote:
      'No fence on residential property may stand higher than eight feet, measured from the top of the fence to the nearest grade on the applicant side, and masonry fences four feet or more in height must be engineered.',
  },
  {
    slug: 'glenn-heights',
    name: 'Glenn Heights',
    newFence: {
      kind: 'required',
      note: 'Glenn Heights answers the permit question in its own permitting FAQ: permits and inspections are required for fences.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 36,
      inclusive: false,
      note: 'The same FAQ draws the repair line in linear feet: a fence permit is needed when replacing or repairing a fence beyond thirty six linear feet. A storm damaged section under the line is a repair; a full side replacement crosses it.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Glenn Heights rules state no height cap.',
  },
  {
    slug: 'grand-prairie',
    name: 'Grand Prairie',
    newFence: {
      kind: 'required',
      note: 'Grand Prairie requires an approved permit from the Building Inspections Division for all residential fences. The contractor must be registered as a General Contractor with the city, and application and payment run through the Customer Self Service portal.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'Grand Prairie requires the permit for all fence replacements too, including old to new replacements and single panel sections.',
    },
    maxHeightFt: 8,
    heightNote:
      'Everywhere else on the property the cap is eight feet. No fence along the front street property line, or between the required front yard setback and that line, may exceed thirty six inches, though a transparent fence at least half open may reach forty eight inches in the front yard.',
  },
  {
    slug: 'granbury',
    name: 'Granbury',
    newFence: {
      kind: 'required',
      note: 'The Granbury fence permit application states the base rule without hedging: all fences require application and approval from the city office, and association approval besides, with a plot plan showing the location of the requested fencing.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Granbury rules state the blanket application rule for fences, and publish no separate repair threshold.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Granbury rules state no height cap. Fences over six feet require engineered plans, and inside the Historic Preservation Overlay, no fence work visible from a public right of way may proceed without a Certificate of Appropriateness.',
  },
  {
    slug: 'grapevine',
    name: 'Grapevine',
    newFence: {
      kind: 'required',
      note: 'Grapevine\u2019s fence ordinance, carried in Chapter 7 Article IV of the city code, requires a construction permit for any fence, and makes it unlawful to erect a fence without one.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: true,
      note: 'The repair exception is proportional: replacing less than fifty percent of a legal fence, with no change in location or height, needs no permit. At fifty percent, or with a change in location or height, the permit comes first.',
    },
    maxHeightFt: 8,
    heightNote:
      'Rear yard and side yard fences cap at eight feet. In the front yard, fences must be thirty six inches or less and at least fifty percent through vision, with a noted exception for very large R-20 lots.',
  },
  {
    slug: 'greenville',
    name: 'Greenville',
    newFence: {
      kind: 'required',
      note: 'Greenville\u2019s Fence and Retaining Wall Permit Packet is the document new fence work runs through, and it draws the permit line for work on existing fences with four triggers.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: true,
      note: 'A permit is needed if the height will change, the location will change, fifty percent or more of the fence will be replaced, or the type of fence will change. Below all four, the work is a repair and needs no permit.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height in the rear yard is eight feet. Front yard fences top out at forty eight inches and must be at least fifty percent open.',
  },
  {
    slug: 'haltom-city',
    name: 'Haltom City',
    newFence: {
      kind: 'height',
      feet: 2.5,
      inclusive: false,
      note: 'Haltom City requires a permit from the building official before erecting a fence or wall over thirty inches tall; the ordinance defines a fence as any construction or hedge over thirty inches whose purpose includes protection, preventing escape, marking a boundary, or decoration.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: true,
      note: 'No permit is required to repair or replace less than fifty percent of any given fence line segment in the same material, height, and location, as long as the aggregate stays under fifty percent within any two year period. A separate exception covers repairs under ten horizontal feet in aggregate within two years.',
    },
    maxHeightFt: null,
    heightNote:
      'Haltom City caps by fence type: residential privacy and security enclosures at six feet, decorative fences at four feet with no more than half the surface solid, and residential subdivision enclosures at eight feet.',
  },
  {
    slug: 'heath',
    name: 'Heath',
    newFence: {
      kind: 'required',
      note: 'Heath runs fence work through a city permit application filed at City Hall, and its code, Section 157.02, sets some of the strictest street facing rules in the guide.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Heath rules describe the permit application route, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'Behind the front building line, away from street abutting yards, fences may reach eight feet. Fences in the front yard, and in side or rear yards abutting a street, are capped at four feet, with a City Manager exception possible up to five feet when setback, easement, sight triangle, and gate offset conditions are all met.',
  },
  {
    slug: 'hurst',
    name: 'Hurst',
    newFence: {
      kind: 'required',
      note: 'Hurst requires a permit to erect or construct any fence or wall in the city.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'The city fence building permit application covers new, replacement, and repair work, and asks for material, height, and total linear feet.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Hurst rules state no height cap. The application states its signature rule in capitals: metal fence posts are required for new or replacement fences.',
  },
  {
    slug: 'hutchins',
    name: 'Hutchins',
    newFence: {
      kind: 'height',
      feet: 2,
      inclusive: false,
      note: 'Hutchins Article 3.13 sets a low permit trigger: no fence shall be constructed or erected over two feet in height unless a permit has been secured from the building official, on the city form. Two feet covers nearly every fence anyone builds, so plan on the permit.',
    },
    replacement: {
      kind: 'conditional',
      note: 'The compiled Hutchins trigger is written for fences constructed or erected over two feet in height. A replacement fence is erected work, so the same two foot line is the one the rules give.',
    },
    repair: {
      kind: 'unclear',
      note: 'The compiled Hutchins rules publish the construction trigger, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'No fence may exceed eight feet above natural grade. In residential districts, a front yard fence may not exceed four feet above grade and must carry at least six square inches of openings in any given square foot of surface.',
  },
  {
    slug: 'irving',
    name: 'Irving',
    newFence: {
      kind: 'required',
      note: 'Irving requires a permit for any new fence or replacement fence. If a contractor does the work, that contractor must be registered in the City of Irving, and a final inspection is required on completion.',
    },
    replacement: {
      kind: 'always',
      note: 'Irving\u2019s rule names replacement fences alongside new ones.',
    },
    repair: {
      kind: 'unclear',
      note: 'The compiled Irving rules cover new and replacement fences, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'Rear and side yards allow up to eight feet in a residential district and ten feet in a non residential district. In the front yard it is unlawful to build a fence that exceeds forty eight inches or allows less than fifty percent through visibility.',
  },
  {
    slug: 'joshua',
    name: 'Joshua',
    newFence: {
      kind: 'required',
      note: 'The city requires a permit before building a fence. The application is the city building permit application with fence as the project type, filed with a plot plan showing the enclosure, easements, setback lines, and visibility triangles.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Joshua rules cover building a fence, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'Fences in residential districts may now reach eight feet, raised from six feet by a 2020 council amendment adopted after repeated height variance requests. Anything taller takes specific city council approval requested in writing.',
  },
  {
    slug: 'justin',
    name: 'Justin',
    newFence: {
      kind: 'required',
      note: 'Justin\u2019s Residential Fence Submittal Guide runs new fence submittals through the iWorQ portal on the Residential Building Application, with a site plan or property survey showing the fence location, property lines, height, and material.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 51,
      inclusive: true,
      note: 'Justin defines a replacement fence with a precision worth planning around: removing an existing fence and installing a new one in its exact location, with the same materials and the same height, where the work covers fifty one percent or more of the total length. Below that line, the work is not the defined replacement.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Justin rules state no height cap.',
  },
  {
    slug: 'kaufman',
    name: 'Kaufman',
    newFence: {
      kind: 'unclear',
      note: 'Kaufman\u2019s Residential Fence Review Checklist is submitted with a building permit application and states the height and placement rules as a checklist the reviewer works from. The compiled rules do not publish a separate permit trigger.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Kaufman rules publish the review checklist, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'Any fence or wall behind the required front yard line may not exceed eight feet. No fence or wall is permitted in the front yard of a single family or townhouse structure, with one decorative exception: a front yard fence at least fifty percent open and no more than three feet tall.',
  },
  {
    slug: 'keller',
    name: 'Keller',
    newFence: {
      kind: 'required',
      note: 'All new fences in Keller require a fence permit, through the city online portal, and fences require a final inspection.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 8,
      inclusive: true,
      note: 'Keller draws the lowest linear foot trigger in the guide: replacement of eight linear feet or more of an existing fence requires a fence permit. There is no fee for replacement fences. Eight feet of storm damage is a repair almost anywhere else in the metroplex; in Keller it is permitted work.',
    },
    maxHeightFt: null,
    heightNote:
      'Keller publishes no general maximum residential height, so this checker states none. When sixty percent or more of a legal non conforming fence is replaced, the whole fence must adhere to current code.',
  },
  {
    slug: 'lake-dallas',
    name: 'Lake Dallas',
    newFence: {
      kind: 'required',
      note: 'Lake Dallas requires a permit for all fences being built, altered, repaired, or replaced, under Code Sections 22-242 through 22-246, with the application available online or at City Hall.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'Repairs are not carved out in Lake Dallas; the permit net covers the whole category, built, altered, repaired, or replaced.',
    },
    maxHeightFt: null,
    heightNote:
      'Height in Lake Dallas depends on the zoning district: fences may not exceed six feet in the R-14000 and R-1-4000A zones, and may reach eight feet in the R-16000, R-1-7200, and R-1-10000 zones. Front yard fences may not exceed three feet, except chain link, which may reach four feet.',
  },
  {
    slug: 'lake-worth',
    name: 'Lake Worth',
    newFence: {
      kind: 'required',
      note: 'Lake Worth\u2019s Article 3.12 has two halves: no person may build, erect, or maintain any new fence without first obtaining a permit from the city, and rebuilding a nonconforming fence needs a permit first as well.',
    },
    replacement: {
      kind: 'conditional',
      note: 'Rebuilding a nonconforming fence needs a permit first. A conforming fence may be repaired or reconstructed, in whole or in part, without one, as long as the rebuilding does not increase the original perimeter.',
    },
    repair: {
      kind: 'none',
      note: 'No permit is required to repair or reconstruct a conforming fence, in whole or in part, as long as the rebuilding does not increase the original perimeter. Minor repairs of a nonconforming fence need no permit when they involve no more than twenty five percent of the above ground area of the fence on any straight line.',
    },
    maxHeightFt: 8,
    heightNote:
      'In residential districts the height band runs both ways: maximum eight feet, minimum four feet.',
  },
  {
    slug: 'lancaster',
    name: 'Lancaster',
    newFence: {
      kind: 'required',
      note: 'Lancaster requires a fence permit. The city FAQ lists fences among the residential jobs that need one.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'A city newsletter states the rule in full: permits are required to install, replace, or repair a fence, with inspections during the process.',
    },
    maxHeightFt: 8,
    heightNote:
      'The code limits fences to no more than eight feet, and the front yard maximum is four feet. Inside a vision triangle a fence may not exceed two and one half feet in height.',
  },
  {
    slug: 'lavon',
    name: 'Lavon',
    newFence: {
      kind: 'required',
      note: 'Lavon regulates fences under Article 4.06 of its city code, and a permit is required for fence construction; the city lists fences among the residential projects needing a building permit, filed through the MyGov portal.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 40,
      inclusive: false,
      note: 'Lavon defines a repair as a replacement of materials not exceeding forty percent of the fence, and not changing its scope, location, or dimensions. Work inside that definition is repair work; work past it is construction, and construction is permitted.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Lavon rules state no height cap.',
  },
  {
    slug: 'lewisville',
    name: 'Lewisville',
    newFence: {
      kind: 'required',
      note: 'Any new fence in Lewisville requires a permit, applied for through MGO Connect with a copy of the property survey, and a Fence Final inspection closes the job.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 10,
      inclusive: false,
      note: 'Lewisville draws the tightest replacement trigger in the metroplex: a replacement fence exceeding ten percent of the total fence in length requires a permit. Ten percent of a typical backyard fence is a handful of panels, so in Lewisville most replacements are permitted work.',
    },
    maxHeightFt: 8,
    heightNote:
      'No fence may exceed eight feet in height measured from the finished grade. If a contractor does the work, that contractor must be registered in the City of Lewisville.',
  },
  {
    slug: 'mansfield',
    name: 'Mansfield',
    newFence: {
      kind: 'depends',
      note: 'Mansfield requires a fence permit before construction of a new or replacement wood privacy fence of five feet in height or greater. The application requires a plot plan showing and dimensioning all setbacks and easements.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: false,
      note: 'Replacement or repair of an existing wood privacy fence under fifty percent of the total linear footage on the property is exempt from the city wood privacy fence standards, though a permit is always required for any fence construction over six feet in height.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height for a residential privacy fence is eight feet. The city wood privacy fence standards are written down to the stringer: galvanized steel posts, concrete footings, and one horizontal stringer for every two feet of height.',
  },
  {
    slug: 'mesquite',
    name: 'Mesquite',
    newFence: {
      kind: 'unclear',
      note: 'Mesquite answers the fence question in its own Building Inspection FAQ, and the answer is written for replacements and repairs. The compiled rules do not publish a separate new fence trigger.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: true,
      note: 'Replacing less than fifty percent of a total fence with the same material and in the same location does not need a permit. Moving any portion of the fence requires a permit application, and changing the material requires one too.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Mesquite rules state no height cap.',
  },
  {
    slug: 'midlothian',
    name: 'Midlothian',
    newFence: {
      kind: 'required',
      note: 'Midlothian requires a fence permit, obtained from the Building Inspections Department before installation or construction, whether or not the fence itself is a required one.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Midlothian rules require the permit before installation or construction, and state no repair threshold. Replacements, expansions, and structural additions must conform to current standards, so an old fence is not grandfathered once it is replaced.',
    },
    maxHeightFt: 8.25,
    heightNote:
      'The general height cap is unusually precise: no fence or screening device over eight feet three inches above the highest adjacent grade within ten feet of the fence. Front yard fences cap at four feet.',
  },
  {
    slug: 'murphy',
    name: 'Murphy',
    newFence: {
      kind: 'required',
      note: 'Murphy requires a permit before any fence is constructed. The application requires two site plans, drawn on a survey plat, showing the fence against property lines, pools, easements, and the house.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 15,
      inclusive: true,
      note: 'A fence repair permit is required once a repair replaces fifteen linear feet or more of fencing, or five or more posts. Repairs must use comparable materials in a comparable color.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height on residentially zoned property is eight feet, measured from the grade on the applicant side of the fence, or from the top of a retaining wall when the fence sits on one. Front yard fencing is limited to four feet and must be at least fifty percent open.',
  },
  {
    slug: 'north-richland-hills',
    name: 'North Richland Hills',
    newFence: {
      kind: 'required',
      note: 'North Richland Hills requires a building permit for installing a fence, applied for through the city e-portal.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'panels',
      value: 4,
      inclusive: true,
      note: 'A building permit is required for replacing four or more panels. Four panels is a small storm repair, which makes this one of the easiest permit triggers in the metroplex to trip by accident. The city puts the responsibility in writing: the homeowner is responsible for making sure the contractor obtains the proper permit.',
    },
    maxHeightFt: 8,
    heightNote:
      'Walls and fences may be no greater than eight feet in height, and masonry columns may exceed the maximum by no more than eight inches. Every swimming pool must be surrounded by a six foot fence with a self closing and self latching gate.',
  },
  {
    slug: 'pilot-point',
    name: 'Pilot Point',
    newFence: {
      kind: 'required',
      note: 'Pilot Point requires a fence permit from Development Services before constructing, altering, adding to, or repairing a fence, with one repair exception.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: false,
      note: 'Repairs not involving posts and not exceeding fifty percent of any one run, such as replacing pickets, may be done without a permit using matching materials. Cumulative repairs over twelve months that pass fifty percent of a run, or that involve posts, need the permit.',
    },
    maxHeightFt: 8,
    heightNote:
      'A fence along a lot line on residentially zoned property may reach eight feet above ground level, measured from the grade adjacent to the fence on the applicant side, or from the top of a retaining wall when the fence sits on one.',
  },
  {
    slug: 'plano',
    name: 'Plano',
    newFence: {
      kind: 'required',
      note: 'Plano requires a permit to build or replace a fence. A site plan showing the fence location is required with the application, and both a footing inspection, where applicable, and a final fence inspection are part of the process.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 25,
      inclusive: false,
      note: 'Plano gives repairs a percentage budget: repairs not exceeding twenty five percent of the fence area in a twelve month period need no permit. Past that budget in the same twelve months, the work is permitted.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height is eight feet. In the required front yard the maximum drops to forty inches, and the fence must be at least fifty percent open.',
  },
  {
    slug: 'princeton',
    name: 'Princeton',
    newFence: {
      kind: 'required',
      note: 'Princeton states its rule in the city FAQ with no carve outs: permits are required on all fences built and repaired.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'A repair does not soften the requirement in Princeton; built or fixed, the fence is permitted work.',
    },
    maxHeightFt: 6,
    heightNote:
      'Fences may be built up to six feet in height from grade in rear and side yards, which ties Princeton with Fairview for the lowest backyard cap in the guide. Front yard fences max out at forty eight inches, and barbed wire is not allowed in the city.',
  },
  {
    slug: 'prosper',
    name: 'Prosper',
    newFence: {
      kind: 'required',
      note: 'Prosper requires a fence permit from the Building Inspection Division before installation, and before any alteration, addition, or change to a fence, through the town online permitting portal.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 16,
      inclusive: false,
      note: 'The exception is a tape measure rule: a permit is not required if repairs do not exceed sixteen linear feet of the fence over a twelve month period. Past sixteen feet in the same twelve months, the permit comes first.',
    },
    maxHeightFt: 8,
    heightNote: 'The maximum fence height is eight feet measured from grade.',
  },
  {
    slug: 'richardson',
    name: 'Richardson',
    newFence: {
      kind: 'required',
      note: 'Richardson requires a permit to construct any fence two and a half feet in height or greater. The permit must be approved and posted at the property before any work begins, and fence contractors must be registered to perform work in the city.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 25,
      inclusive: true,
      note: 'Replacing twenty five percent or more of an existing fence is one of Richardson\u2019s listed permit triggers, alongside erecting a new fence line, extending an existing fence line, building a fence that isolates a swimming pool, spa, or hot tub, and installing a retaining wall over four feet.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height is eight feet, measured from the rear property line to the front wall of the house. Beyond the front wall, toward the front property line, fences are limited to three feet, must be decorative in nature, and any fencing in the front yard area requires approval by the Building Official.',
  },
  {
    slug: 'richland-hills',
    name: 'Richland Hills',
    newFence: {
      kind: 'height',
      feet: 2.5,
      inclusive: false,
      note: 'The Richland Hills Screening and Fencing Ordinance makes it unlawful to erect a fence or wall over thirty inches tall without first obtaining a permit from the building official.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 50,
      inclusive: true,
      note: 'The ordinance applies to all new construction, and to any job where fifty linear feet or more of an existing fence requires replacement. Where repairs and replacements use the same material, height, and location, no permit is required to repair or replace less than fifty linear feet of any given fence line segment.',
    },
    maxHeightFt: 8,
    heightNote:
      'Behind the minimum required front yard line, no fence or wall may exceed eight feet. In front of a single family or duplex structure, no fence is permitted except decorative fences with openings of at least fifty percent of the fence area and no more than three feet tall.',
  },
  {
    slug: 'roanoke',
    name: 'Roanoke',
    newFence: {
      kind: 'depends',
      note: 'Roanoke states its fence permit triggers in the city commercial building packet, and the list is short and specific: a separate fence permit is required for fences over seven feet high, for swimming pool barriers, and for a masonry fence or column over four feet high, which also requires engineering. Retaining walls over four feet require engineering as well. Below those triggers, Roanoke does not ask for the separate fence permit.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'conditional',
      note: 'The compiled Roanoke rules aim the separate fence permit at the same triggers for work on an existing fence: over seven feet high, a swimming pool barrier, or a masonry fence or column over four feet high.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Roanoke rules state no general height cap.',
  },
  {
    slug: 'rockwall',
    name: 'Rockwall',
    newFence: {
      kind: 'required',
      note: 'Rockwall requires a fence permit, and the city handout calls for a completed permit application plus two site plans, with a survey plat showing the proposed fence location against property lines, easements, and the house.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Rockwall rules describe the permit and its submittals, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'For existing and infill single family and duplex properties, the standards quoted in city case files run solid fencing from a minimum of six feet to a maximum of eight feet, with transparent wrought iron fencing at four to eight feet. A front yard fence needs an exception from the Planning and Zoning Commission.',
  },
  {
    slug: 'rowlett',
    name: 'Rowlett',
    newFence: {
      kind: 'required',
      note: 'Rowlett requires a permit from the Building Inspection Division to build or replace a fence.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'feet',
      value: 25,
      inclusive: false,
      note: 'No permit is required for repair of pickets if it involves a section of fence twenty five feet or less in length, and permits are always required when five or more fence posts are installed or replaced.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Rowlett rules state no general height cap. No fence in a required front yard may exceed thirty six inches, and key lots, the corner lots with two front yards, are capped at thirty six inches in both front yards.',
  },
  {
    slug: 'royse-city',
    name: 'Royse City',
    newFence: {
      kind: 'required',
      note: 'The Royse City Fence Permit Information Guide states the base rule in one line: a permit is required for all fences. The guide sits on Code of Ordinances Chapter 14.01, Sections 6 to 9.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The guide\u2019s rule is stated for fences generally, and the compiled rules publish no separate repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height may not exceed eight feet from grade. Fence posts must be two and three eighths inch steel.',
  },
  {
    slug: 'saginaw',
    name: 'Saginaw',
    newFence: {
      kind: 'depends',
      note: 'The Saginaw fence and retaining wall permit application lists its permit types on the form itself: over six feet, key lot, decorative, and retaining wall. The city master fee schedule confirms that height and key lot status are the permit triggers.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Saginaw rules publish the permit types and triggers, and state no repair threshold.',
    },
    maxHeightFt: null,
    heightNote:
      'The compiled Saginaw rules state no general height cap. Decorative front fences are capped at a maximum height of three feet, with pickets separated by six inches or more.',
  },
  {
    slug: 'sanger',
    name: 'Sanger',
    newFence: {
      kind: 'required',
      note: 'Sanger\u2019s fence article, Article 3.2000 of the city code, is the most absolute permit sentence in the guide: it is unlawful to construct a fence of any kind on any lot without first obtaining a building permit from City Hall. Any kind means any kind; there is no height floor in the sentence.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The Sanger sentence publishes no repair carve out either way. It makes construction of a fence of any kind unlawful without a permit, and the compiled rules state no separate repair line.',
    },
    maxHeightFt: 8,
    heightNote:
      'No fence may exceed eight feet in height. All fences must be built of wood, masonry, wrought iron, chain link, vinyl, or another material approved by the building official, and no part of a fence may be built on or protrude over a city easement or public property.',
  },
  {
    slug: 'sherman',
    name: 'Sherman',
    newFence: {
      kind: 'required',
      note: 'Sherman requires a permit for any new fence construction; fences and screening devices must be permitted and inspected, with a detailed site plan filed with Development Services.',
    },
    replacement: {
      kind: 'conditional',
      note: 'A full replacement is new fence construction in Sherman, and new construction requires the permit. The repair exception turns on posts, and it covers repairs, not rebuilds.',
    },
    repair: {
      kind: 'conditional',
      note: 'Repairs are the exception in Sherman, and the exception turns on posts: a repair needs no permit unless new posts are placed. Placing new posts makes it permitted work.',
    },
    maxHeightFt: 8,
    heightNote:
      'Side and rear fences may reach eight feet along the required property lines. Front yard fences cap at four feet, must be decorative, and must carry openings of at least fifty percent of the fence area; chain link and woven wire are expressly not decorative.',
  },
  {
    slug: 'southlake',
    name: 'Southlake',
    newFence: {
      kind: 'depends',
      note: 'Southlake does not run a general fence permit. A separate fence permit, submitted online, is required for a specific list: any fence over seven feet high, any fence used as a pool barrier, any fence with brick or stone columns, any masonry fence or retaining wall forty eight inches or more from the bottom of the footing to the top, and all commercial fencing.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'conditional',
      note: 'The compiled Southlake rules aim the separate fence permit at the same specific list for work on an existing fence: over seven feet high, a pool barrier, brick or stone columns, a masonry fence or retaining wall at forty eight inches or more, and all commercial fencing.',
    },
    maxHeightFt: null,
    heightNote:
      'Perimeter fences over eight feet in height require a variance from the Zoning Board of Adjustment. A rear yard fence set at least ten feet inside the property line may reach fourteen feet before a variance is required.',
  },
  {
    slug: 'springtown',
    name: 'Springtown',
    newFence: {
      kind: 'required',
      note: 'Springtown building code does the opposite of the usual small fence exemption: a building permit is required for fences not over six feet high, and for retaining walls not over four feet, with an application meeting the building code permit requirements. The fences most cities excuse from permitting are exactly the fences Springtown names.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Springtown rules publish the building permit rule for fences, and state no repair threshold.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Springtown rules state no height cap.',
  },
  {
    slug: 'sunnyvale',
    name: 'Sunnyvale',
    newFence: {
      kind: 'unclear',
      note: 'Sunnyvale sets its residential fence heights in Section 3.06.05 of its Unified Development Ordinance, organized by yard and lot size. The compiled rules publish the height standards and do not publish a permit trigger.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Sunnyvale rules publish height standards by yard and lot size, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'Side and rear yards allow up to eight feet. Front yards depend on the lot: no fence in front of the front building line on lots under one acre, up to four feet on lots of one acre or more, and up to eight feet only as estate fencing. Every front yard fence must keep fifty percent visibility.',
  },
  {
    slug: 'terrell',
    name: 'Terrell',
    newFence: {
      kind: 'required',
      note: 'Terrell requires a fence permit from the Municipal Development Department to construct a new fence or extend an existing fence line on any lot.',
    },
    replacement: {
      kind: 'none',
      note: 'Section 36.3(D) of the Terrell zoning ordinance is just as clear the other way: the repair or replacement of fence material already in existence is deemed normal routine maintenance and does not require a permit.',
    },
    repair: {
      kind: 'none',
      note: 'The repair or replacement of fence material already in existence is deemed normal routine maintenance in Terrell, and does not require a permit.',
    },
    maxHeightFt: 8,
    heightNote:
      'Any fence or wall to the rear of the minimum required front yard line may not exceed eight feet. No fence is permitted within the required front yard of a single family or duplex lot adjacent to a public street, and no residential fence may sit closer than fifteen feet to a public street, with a corner lot exception.',
  },
  {
    slug: 'the-colony',
    name: 'The Colony',
    newFence: {
      kind: 'required',
      note: 'The Colony requires a permit for any new fence or gate installation. A motorized gate requires an additional electrical permit on top of the fence permit.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'threshold',
      unit: 'percent',
      value: 50,
      inclusive: false,
      note: 'A permit is required to repair or replace any part of a fence of more than fifty percent. At or under half, the compiled rule does not call for the fence permit.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled rules for The Colony state no height cap.',
  },
  {
    slug: 'venus',
    name: 'Venus',
    newFence: {
      kind: 'required',
      note: 'Venus states on its permitting pages that any new construction or alteration to an existing structure requires a permit, and the city\u2019s own list of work requiring permits expressly includes fences, alongside pools and spas, carports, and storage buildings. Applications run through the MyGov portal.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled Venus rules include fences in the permit list and publish no repair threshold. For a homeowner unsure whether a specific job crosses the line, the city offers a Permit Determination Form for asking exactly that question before work starts.',
    },
    maxHeightFt: null,
    heightNote: 'The compiled Venus rules state no height cap.',
  },
  {
    slug: 'watauga',
    name: 'Watauga',
    newFence: {
      kind: 'required',
      note: 'Watauga makes it unlawful to construct or replace a fence without first obtaining a fence permit from the Public Works Department, under Ordinance 2023-008.',
    },
    replacement: {
      kind: 'always',
      note: 'Watauga\u2019s ordinance names replacement alongside construction: it is unlawful to construct or replace a fence without first obtaining the permit.',
    },
    repair: {
      kind: 'unclear',
      note: 'The compiled Watauga rules name construction and replacement in the permit sentence and set post standards for fences being repaired or replaced, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote: 'Fences may not exceed eight feet in height.',
  },
  {
    slug: 'white-settlement',
    name: 'White Settlement',
    newFence: {
      kind: 'required',
      note: 'White Settlement requires a building permit before any fence goes up: it is unlawful to construct a fence on any lot without first obtaining a building permit from the building inspector, under Chapter 54, Section 54.215 of the zoning code.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'unclear',
      note: 'The compiled White Settlement rules publish the construction permit rule and a numeric definition of a dilapidated fence, and state no repair threshold.',
    },
    maxHeightFt: 8,
    heightNote:
      'No fence or other screening device, required or not, may exceed eight feet in height without proper board approval.',
  },
  {
    slug: 'wylie',
    name: 'Wylie',
    newFence: {
      kind: 'required',
      note: 'Wylie requires a permit from the building official to install a fence, or to make any alterations, additions, or changes to one. A plot plan showing lot size, all improvements, and the proposed fence location is required before a permit will be issued.',
    },
    replacement: 'same-as-repair',
    repair: {
      kind: 'always',
      note: 'The repair exception is narrow and written in days: a property owner may replace up to one pole, or a short run of pickets or rails, in any given thirty day period to repair a damaged fence without a permit. Anything past that small exception sits under the permit rule for alterations and changes.',
    },
    maxHeightFt: 8,
    heightNote:
      'The maximum height is eight feet along the rear yard or alley line and on any side yard line up to the building line of the house. In front yards the maximum is four feet between the building line and the front property line, and all ornamental fences must be at least fifty percent transparent.',
  },
];
