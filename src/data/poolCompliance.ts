// Texas pool fence compliance checker rules (embed wave 2, Dec 1, 2026).
// Every number in this file traces to the text of Texas Health and
// Safety Code Chapter 757 (Pool Yard Enclosures), read directly from
// the chapter as published by the Texas Legislature and reproduced in
// the site's own guide at /guides/texas-pool-fence-code. Nothing is
// borrowed from other states' pool codes, and nothing is rounded.
//
// The scope fact that shapes the whole tool is in the chapter itself:
// Sec. 757.002 limits Chapter 757 to pools owned, controlled, or
// maintained by the owner of a multiunit rental complex or by a
// property owners association, plus doors and windows of rental
// dwellings opening into those pool yards. The chapter does not govern
// a pool at a single family home. For a home pool the checker says so
// plainly and reports the same answers against the chapter's numbers
// as a benchmark only, because the binding standard there is the
// city's ordinance, which this tool does not guess at.

export type PoolSetting = 'community' | 'home';

export type EnclosedAnswer = 'yes' | 'no' | 'unsure';
export type HeightAnswer = 'meets' | 'under' | 'unsure';
export type GapAnswer = 'blocked' | 'passes' | 'unsure';
export type BarrierStyle = 'solid' | 'rails' | 'chainlink' | 'other';
export type RailSpacingAnswer = 'wide' | 'close' | 'unsure';
export type ChainlinkEraAnswer = 'after94' | 'before94' | 'unsure';
export type ClimbAnswer = 'clear' | 'present' | 'unsure';
export type GateAnswer = 'yes' | 'no' | 'unsure';
export type LatchAnswer = 'high' | 'poolSide' | 'keyOnly' | 'low' | 'unsure';
export type DoorAnswer = 'none' | 'opens' | 'unsure';

export interface PoolAnswers {
  setting: PoolSetting;
  enclosed: EnclosedAnswer;
  height: HeightAnswer;
  underGap: GapAnswer;
  style: BarrierStyle;
  railSpacing: RailSpacingAnswer;
  chainlinkEra: ChainlinkEraAnswer;
  openings: GapAnswer;
  climb: ClimbAnswer;
  gateSelfClose: GateAnswer;
  gateSwingLock: GateAnswer;
  latch: LatchAnswer;
  door: DoorAnswer;
  inspections: GateAnswer;
}

export type PoolItemStatus = 'meets' | 'short' | 'unknown' | 'conditional';

export interface PoolItem {
  id: string;
  label: string;
  status: PoolItemStatus;
  cite: string;
  detail: string;
}

export interface PoolResult {
  items: PoolItem[];
  shortCount: number;
  unknownCount: number;
  conditionalCount: number;
}

const tri = (
  answer: 'yes' | 'no' | 'unsure',
): PoolItemStatus =>
  answer === 'yes' ? 'meets' : answer === 'no' ? 'short' : 'unknown';

const gapStatus = (answer: GapAnswer): PoolItemStatus =>
  answer === 'blocked' ? 'meets' : answer === 'passes' ? 'short' : 'unknown';

export function evaluatePool(a: PoolAnswers): PoolResult {
  const items: PoolItem[] = [];

  // Sec. 757.003(a): the pool yard must be completely enclosed.
  items.push({
    id: 'enclosure',
    label: 'Complete enclosure',
    status: tri(a.enclosed),
    cite: 'Sec. 757.003(a)',
    detail:
      a.enclosed === 'yes'
        ? 'The pool yard is completely surrounded, which is where the chapter starts.'
        : a.enclosed === 'no'
          ? 'The chapter requires the owner to completely enclose the pool yard. An open side is not a partial pass; the enclosure either surrounds the pool or it does not.'
          : 'The chapter requires a complete enclosure with no open side. Walk the full line and check every side before counting this one.',
  });

  // Sec. 757.003(b): height at least 48 inches, measured from the
  // ground on the side away from the pool.
  items.push({
    id: 'height',
    label: 'Barrier height',
    status:
      a.height === 'meets' ? 'meets' : a.height === 'under' ? 'short' : 'unknown',
    cite: 'Sec. 757.003(b)',
    detail:
      'The enclosure must be at least 48 inches tall, measured from the ground on the side away from the pool. Measure on the outside face; a barrier that is 48 inches from the pool deck can be shorter from the ground outside.',
  });

  // Sec. 757.003(c): openings under the enclosure may not pass a
  // four inch sphere.
  items.push({
    id: 'under-gap',
    label: 'Gap under the barrier',
    status: gapStatus(a.underGap),
    cite: 'Sec. 757.003(c)',
    detail:
      'Openings under the enclosure may not allow a sphere four inches in diameter to pass underneath. Sloped ground and washed out soil at the base are where this one usually fails.',
  });

  // Chain link gets its own item because Sec. 757.003(f) prohibits the
  // material outright for new enclosures, and Sec. 757.005 treats
  // pre-1994 enclosures under different numbers.
  if (a.style === 'chainlink') {
    items.push({
      id: 'chain-link',
      label: 'Chain link material',
      status:
        a.chainlinkEra === 'after94'
          ? 'short'
          : a.chainlinkEra === 'before94'
            ? 'conditional'
            : 'unknown',
      cite: 'Sec. 757.003(f) and Sec. 757.005',
      detail:
        a.chainlinkEra === 'after94'
          ? 'Chain link fencing material is prohibited entirely for a new pool yard enclosure constructed after January 1, 1994.'
          : a.chainlinkEra === 'before94'
            ? 'Enclosures built or modified before January 1, 1994 are judged under Sec. 757.005 instead: pre-1994 chain link may not pass a sphere 2-1/4 inches in diameter, and an enclosure that complied with its city ordinances on that date is treated differently again. This one needs the closer look, not a flat verdict.'
            : 'Whether chain link is a problem turns on the construction date: prohibited entirely in a new enclosure built after January 1, 1994, and judged under the older standards in Sec. 757.005 before that.',
    });
  }

  // Openings through the barrier. Sec. 757.003(d) and (e): the sphere
  // size depends on the spacing between the tops of the horizontal
  // members, 45 inches being the dividing line. Sec. 757.003(g) holds
  // decorative cutouts to 1-3/4 inches in any direction.
  {
    let status: PoolItemStatus = gapStatus(a.openings);
    let detail: string;
    if (a.style === 'rails' && a.railSpacing === 'close') {
      detail =
        'With the tops of the horizontal members less than 45 inches apart, close enough to work as a climbing ladder, the openings may not allow a sphere 1-3/4 inches in diameter to pass through.';
    } else if (a.style === 'rails' && a.railSpacing === 'wide') {
      detail =
        'With the tops of the horizontal members at least 45 inches apart, the openings may not allow a sphere four inches in diameter to pass through.';
    } else if (a.style === 'rails') {
      status = a.openings === 'passes' ? 'short' : 'unknown';
      detail =
        'Which sphere applies turns on the rail spacing: four inches when the tops of the horizontal members are at least 45 inches apart, tightening to 1-3/4 inches when they are closer. Measure the spacing to settle this one.';
    } else if (a.style === 'solid') {
      detail =
        'Openings through the barrier are held to the four inch sphere test, and decorative designs or cutouts are held tighter: no opening greater than 1-3/4 inches in any direction. Gaps that open up between boards as wood dries are the usual failure here.';
    } else if (a.style === 'chainlink') {
      detail =
        'The four inch sphere test is the general openings standard. Pre-1994 chain link is judged tighter, at 2-1/4 inches under Sec. 757.005, so an older chain link enclosure can fail this item at a gap this answer would pass.';
    } else {
      detail =
        'The four inch sphere test is the general openings standard for an enclosure built with horizontal and vertical members. Mixed construction can change which subsection applies, so treat a borderline answer here as one to confirm in person.';
    }
    items.push({
      id: 'openings',
      label: 'Openings in the barrier',
      status,
      cite:
        a.style === 'rails' && a.railSpacing === 'close'
          ? 'Sec. 757.003(e)'
          : 'Sec. 757.003(d)',
      detail,
    });
  }

  // Sec. 757.003(i): nothing placed where it can be climbed on.
  items.push({
    id: 'climb',
    label: 'Nothing climbable against the barrier',
    status:
      a.climb === 'clear' ? 'meets' : a.climb === 'present' ? 'short' : 'unknown',
    cite: 'Sec. 757.003(i)',
    detail:
      'Permanent equipment or structures may not be constructed or placed in a manner that makes them readily available for climbing over the enclosure. Air conditioning units, storage boxes, and raised planters against the fence are the common offenders.',
  });

  // Sec. 757.004(a)(1): self-closing and self-latching device.
  items.push({
    id: 'gate-self-close',
    label: 'Gates close and latch on their own',
    status: tri(a.gateSelfClose),
    cite: 'Sec. 757.004(a)(1)',
    detail:
      'Every gate in the enclosure must have a self-closing and self-latching device: it closes without help and latches when it closes, every time, including from a few inches open.',
  });

  // Sec. 757.004(a)(2) and (3): lockable hardware, opens outward.
  items.push({
    id: 'gate-swing-lock',
    label: 'Gates open outward and can be locked',
    status: tri(a.gateSwingLock),
    cite: 'Sec. 757.004(a)(2) and (3)',
    detail:
      'A gate must open outward, away from the pool yard, and must have hardware that lets it be locked, at the option of whoever controls the gate, by a padlock or a built in lock operated by key, card, or combination.',
  });

  // Sec. 757.004(b) and (c): latch placement.
  items.push({
    id: 'latch',
    label: 'Gate latch placement',
    status:
      a.latch === 'high' || a.latch === 'keyOnly'
        ? 'meets'
        : a.latch === 'poolSide'
          ? 'conditional'
          : a.latch === 'low'
            ? 'short'
            : 'unknown',
    cite: 'Sec. 757.004(b) and (c)',
    detail:
      a.latch === 'high'
        ? 'A latch installed at least 60 inches above the ground is the chapter\u2019s standard placement.'
        : a.latch === 'poolSide'
          ? 'The chapter allows a lower latch only when it sits on the pool side of the gate, at least three inches below the top of the gate, and no opening greater than one half inch exists in any direction within 18 inches of the latch, including the space between the gate and its latch post. The checker cannot see that half inch condition, so confirm it at the gate itself.'
          : a.latch === 'keyOnly'
            ? 'A latch may sit at 42 inches or higher when the gate cannot be opened except by key, card, or combination on both sides of the gate.'
            : a.latch === 'low'
              ? 'A latch below 60 inches meets the chapter only in the two defined cases: pool side placement near the top of the gate with no opening over one half inch within 18 inches, or a gate that opens only by key, card, or combination on both sides with the latch at 42 inches or higher.'
              : 'Latch placement has exact numbers: at least 60 inches above the ground as the standard, with two defined exceptions the result above explains. Measure from the ground to the latch to answer this one.',
  });

  // Sec. 757.006: doors opening directly into the pool yard. The
  // answer depends on the building's construction date and the door
  // type, which the checker does not ask, so a door into the pool
  // yard is reported as a conditional item with the rule stated,
  // never as a flat pass or fail.
  items.push({
    id: 'door',
    label: 'Doors opening into the pool yard',
    status:
      a.door === 'none' ? 'meets' : a.door === 'opens' ? 'conditional' : 'unknown',
    cite: 'Sec. 757.006',
    detail:
      a.door === 'none'
        ? 'No door opens directly into the pool yard, so the chapter\u2019s door hardware rules are not triggered.'
        : a.door === 'opens'
          ? 'This is where the chapter gets specific, and the answer turns on dates and door type. A door may not open directly into a pool yard at all if the date of electrical service for initial construction of the building or pool is on or after January 1, 1994. For an older building, the door needs the chapter\u2019s hardware: a standard door needs a self-engaging latch, an automatic closing device, and a keyless bolting device set 36 to 48 inches above the interior floor; a sliding glass door needs a handle latch or security bar and a pin lock, each no more than 48 inches above the floor. Check which case yours is before counting this item either way.'
          : 'Whether a door opens into the pool yard decides if the Sec. 757.006 hardware rules apply at all. Check every door in any wall that forms part of the enclosure.',
  });

  // Sec. 757.009(c): inspections at least once every 31 days. This
  // duty belongs to the covered owners, so it is asked only on the
  // community path.
  if (a.setting === 'community') {
    items.push({
      id: 'inspections',
      label: 'Inspections every 31 days',
      status: tri(a.inspections),
      cite: 'Sec. 757.009(c)',
      detail:
        'The owner or association must inspect the pool yard enclosures, gates, and self-closing and self-latching devices no less than once every 31 days, and the duty to inspect, maintain, and repair under Sec. 757.009 may not be waived.',
    });
  }

  return {
    items,
    shortCount: items.filter((i) => i.status === 'short').length,
    unknownCount: items.filter((i) => i.status === 'unknown').length,
    conditionalCount: items.filter((i) => i.status === 'conditional').length,
  };
}
