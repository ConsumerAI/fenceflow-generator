// Fence stain schedule calculator (embed wave 2, Dec 1, 2026). The
// model is the one the site already publishes in the how often to
// stain guide at /guides/how-often-stain-cedar-fence-texas, turned
// into arithmetic and nothing more:
//
// - Stain type sets the base clock, because pigment is what blocks
//   ultraviolet: transparent and clear finishes run roughly one to
//   two years, semi-transparent two to three years in mixed sun, and
//   solid stains commonly three years and beyond. The planning
//   points used here are the middle of each published range: 18, 30,
//   and 42 months.
// - Sun exposure moves the fence within and against that range, the
//   way the guide describes sun blasted faces landing at the early
//   edge: full sun pulls the interval six months earlier, mostly
//   shade pushes it six months later.
// - Wood type changes the caution, not the calendar. The published
//   ranges are cedar ranges. Pine checks and drinks stain unevenly,
//   so for pine the window is presented as the latest reasonable
//   date rather than a promise.
// - The water test overrides every date the calculator produces. It
//   is printed with every result, in the guide's own terms.
//
// No prices, no invented product claims, and no single interval is
// presented as a rule: the output is a planning window with the
// drivers shown, and the bead test as the final word.

export type WoodType = 'cedar' | 'pine' | 'other';
export type Exposure = 'full' | 'partial' | 'shade';
export type StainType = 'transparent' | 'semi' | 'solid' | 'unsure';
export type LastStainMode = 'never' | 'dated' | 'unsure';

export interface StainInputs {
  wood: WoodType;
  exposure: Exposure;
  stainType: StainType;
  installYear: number | null;
  lastStainMode: LastStainMode;
  lastStainYear: number | null;
  lastStainMonth: number | null;
}

export type StainStatus =
  | 'too-early'
  | 'due-now'
  | 'in-window'
  | 'upcoming'
  | 'test-decides';

export interface StainResult {
  status: StainStatus;
  headline: string;
  windowLabel: string | null;
  intervalMonths: number;
  drivers: string[];
}

const BASE_MONTHS: Record<StainType, number> = {
  transparent: 18,
  semi: 30,
  solid: 42,
  unsure: 30,
};

const EXPOSURE_SHIFT: Record<Exposure, number> = {
  full: -6,
  partial: 0,
  shade: 6,
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Month index arithmetic: year * 12 + (month - 1).
const toIndex = (year: number, month: number) => year * 12 + (month - 1);
const fromIndex = (idx: number) => ({
  year: Math.floor(idx / 12),
  month: (idx % 12) + 1,
});
const formatMonth = (idx: number) => {
  const { year, month } = fromIndex(idx);
  return `${MONTH_NAMES[month - 1]} ${year}`;
};

export function evaluateStainSchedule(
  input: StainInputs,
  now: { year: number; month: number },
): StainResult {
  const intervalMonths =
    BASE_MONTHS[input.stainType] + EXPOSURE_SHIFT[input.exposure];
  const nowIdx = toIndex(now.year, now.month);
  const drivers: string[] = [];

  // What drives the interval: stain type first, then exposure, then
  // the wood caution. These print in this order in every result.
  if (input.stainType === 'transparent') {
    drivers.push(
      'Clear and transparent finishes carry the least pigment, and pigment is what blocks ultraviolet light, so they run the shortest clock: roughly one to two years on a Texas fence in real sun.',
    );
  } else if (input.stainType === 'semi') {
    drivers.push(
      'Semi-transparent stain is the middle path most Dallas Fort Worth fences wear, and its published working range is two to three years in mixed sun.',
    );
  } else if (input.stainType === 'solid') {
    drivers.push(
      'Solid stain carries the most pigment and runs the longest, commonly three years and beyond. It also fails by peeling rather than fading, which makes the eventual recoat a bigger prep job.',
    );
  } else {
    drivers.push(
      'You were not sure of the stain type, so this plans on semi-transparent, the finish most Dallas Fort Worth fences wear, with its two to three year range. If the fence actually wears a clear sealer, pull the window about a year earlier.',
    );
  }

  if (input.exposure === 'full') {
    drivers.push(
      'Full sun is the fastest finish killer on a fence: ultraviolet breaks the pigment and binder down before rain ever gets a vote. That pulls this schedule six months earlier than the mixed sun range.',
    );
  } else if (input.exposure === 'shade') {
    drivers.push(
      'Shade stretches a finish, which pushes this schedule six months later than the mixed sun range. The trade is moisture: check the base of the boards for green or black growth, which shade and sprinklers invite.',
    );
  } else {
    drivers.push(
      'A mix of sun and shade keeps this fence on the standard published range for its stain type. The sunny runs will still ask first; a fence is several clocks, not one.',
    );
  }

  if (input.wood === 'cedar') {
    drivers.push(
      'The published ranges are cedar ranges, so they apply to this fence directly.',
    );
  } else if (input.wood === 'pine') {
    drivers.push(
      'Pressure treated pine checks and drinks stain unevenly as it dries, so treat this window as the latest reasonable date rather than a promise, and let the water test pull it earlier.',
    );
  } else {
    drivers.push(
      'The published ranges were built on cedar. Other woods run close but not identical, so the water test below matters more than the calendar for this fence.',
    );
  }

  const waterTest =
    'The test that overrides every date here: flick water onto a board at chest height on the sunniest run. If it beads and sits on the surface, the finish is still shedding water. If it darkens the board and soaks in within a minute, the finish has thinned past doing its job and the fence is due, whatever the calendar says. Test the base of the boards in sprinkler zones too; that is where the finish wears first.';

  // First stain: a fence that has never been stained is not on the
  // recoat clock at all. New wood needs weeks to a few months of
  // weathering before it takes stain evenly (the guide's first stain
  // rule), judged by the same water test.
  if (input.lastStainMode === 'never') {
    if (input.installYear === null) {
      drivers.push(waterTest);
      return {
        status: 'test-decides',
        headline:
          'This fence has never been stained, and without a build year the calendar cannot place it. The water test can.',
        windowLabel: null,
        intervalMonths,
        drivers,
      };
    }
    // Install month is not asked, so the build is placed mid year.
    const installIdx = toIndex(input.installYear, 7);
    const ageMonths = nowIdx - installIdx;
    if (ageMonths < 5) {
      drivers.push(
        'A new fence is not on the recoat clock. New wood needs to dry and weather briefly before it will take stain evenly; staining too early traps moisture and blotches, and too late lets the graying start.',
      );
      drivers.push(waterTest);
      return {
        status: 'too-early',
        headline: 'Hold off. This wood is still weathering.',
        windowLabel: `Plan the first coat between ${formatMonth(installIdx + 2)} and ${formatMonth(installIdx + 6)}, once the water test says the boards wet evenly instead of beading like wax`,
        intervalMonths,
        drivers,
      };
    }
    drivers.push(
      'This fence has never been stained and it is past the new wood weathering stage, so there is no recoat interval to run out: the first coat is the schedule.',
    );
    drivers.push(waterTest);
    return {
      status: 'due-now',
      headline: 'The first coat is due now.',
      windowLabel:
        'At the next run of dry days: stain wants dry wood, dry days behind it, and dry days ahead to cure',
      intervalMonths,
      drivers,
    };
  }

  // Dated last stain, or the build year standing in for it.
  let referenceIdx: number | null = null;
  let referenceNote: string | null = null;
  if (
    input.lastStainMode === 'dated' &&
    input.lastStainYear !== null &&
    input.lastStainMonth !== null
  ) {
    referenceIdx = toIndex(input.lastStainYear, input.lastStainMonth);
  } else if (input.installYear !== null) {
    referenceIdx = toIndex(input.installYear, 7);
    referenceNote =
      'You were not sure of the last stain date, so this runs from the year the fence was built. If it has been stained since the build, the real window is later than this one.';
  }

  if (referenceIdx === null) {
    drivers.push(waterTest);
    return {
      status: 'test-decides',
      headline:
        'There is not enough date information to place this fence on a calendar. The water test settles it in a minute.',
      windowLabel: null,
      intervalMonths,
      drivers,
    };
  }

  const monthsSince = Math.max(0, nowIdx - referenceIdx);
  const dueIdx = referenceIdx + intervalMonths;
  const windowStart = dueIdx - 2;
  const windowEnd = dueIdx + 4;
  const windowLabel = `between ${formatMonth(windowStart)} and ${formatMonth(windowEnd)}`;

  if (referenceNote) drivers.push(referenceNote);
  drivers.push(
    input.lastStainMode === 'dated'
      ? `It has been about ${monthsSince} months since the last coat. The planning interval for this fence, with its stain type and sun, is about ${intervalMonths} months.`
      : `Counted from the build, this fence is about ${monthsSince} months along against a planning interval of about ${intervalMonths} months for its stain type and sun.`,
  );
  drivers.push(waterTest);

  if (nowIdx > windowEnd) {
    return {
      status: 'due-now',
      headline: 'On the calendar, this fence is past its restain window.',
      windowLabel: `The window ran ${windowLabel}`,
      intervalMonths,
      drivers,
    };
  }
  if (nowIdx >= windowStart) {
    return {
      status: 'in-window',
      headline: 'You are in the restain window now.',
      windowLabel: `The window runs ${windowLabel}`,
      intervalMonths,
      drivers,
    };
  }
  return {
    status: 'upcoming',
    headline: 'The restain window is still ahead of this fence.',
    windowLabel: `Plan on restaining ${windowLabel}`,
    intervalMonths,
    drivers,
  };
}
