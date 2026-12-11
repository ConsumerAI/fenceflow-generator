import React, { useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import {
  evaluatePool,
  type BarrierStyle,
  type ChainlinkEraAnswer,
  type DoorAnswer,
  type GapAnswer,
  type GateAnswer,
  type HeightAnswer,
  type LatchAnswer,
  type PoolAnswers,
  type PoolItemStatus,
  type PoolSetting,
  type RailSpacingAnswer,
} from '@/data/poolCompliance';

// Texas pool fence compliance checker (embed wave 2, Dec 1, 2026).
// Answers come only from the encoded rules in
// src/data/poolCompliance.ts, which trace line by line to Texas
// Health and Safety Code Chapter 757 as published by the Texas
// Legislature. The scope limit in Sec. 757.002 is stated to the
// reader before the result: the chapter governs multiunit rental
// complex and property owners association pools, and for a single
// family home pool the same answers are reported as a benchmark
// against the chapter's numbers, with the city's ordinance named as
// the binding standard. Nothing is submitted anywhere; answers are
// local state. Used chromeless at /embed/pool-compliance (embed prop
// on) and on the landing page at /tools/pool-compliance (embed off).

const GUIDE_URL = 'https://fencestexas.com/guides/texas-pool-fence-code';
const MEASUREMENT_URL =
  'https://fencestexas.com/?utm_source=embed&utm_medium=pool-compliance';
const PERMIT_TOOL_URL = 'https://fencestexas.com/tools/permit-checker';

interface Option<T extends string> {
  value: T;
  label: string;
}

function Question<T extends string>({
  id,
  label,
  help,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  help?: string;
  options: Option<T>[];
  value: T | null;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <p id={`${id}-label`} className="text-sm font-medium leading-snug mb-2">
        {label}
      </p>
      {help && (
        <p className="text-sm text-muted-foreground leading-relaxed mb-2">{help}</p>
      )}
      <div className="grid grid-cols-1 gap-2" role="group" aria-labelledby={`${id}-label`}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`min-h-[44px] px-3 py-2 rounded-md border text-sm font-medium transition-colors text-left ${
              value === option.value
                ? 'bg-texas-terracotta text-white border-texas-terracotta'
                : 'bg-white text-foreground border-input hover:border-texas-terracotta'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const STATUS_STYLES: Record<PoolItemStatus, string> = {
  meets: 'bg-green-50 border-green-100 text-green-900',
  short: 'bg-amber-50 border-amber-200 text-amber-900',
  unknown: 'bg-secondary/20 border-secondary text-foreground',
  conditional: 'bg-secondary/20 border-secondary text-foreground',
};

const STATUS_LABELS: Record<PoolSetting, Record<PoolItemStatus, string>> = {
  community: {
    meets: 'Meets the chapter',
    short: 'Falls short',
    unknown: 'Not confirmed',
    conditional: 'Depends on the details',
  },
  home: {
    meets: 'Meets the state benchmark',
    short: 'Below the state benchmark',
    unknown: 'Not confirmed',
    conditional: 'Depends on the details',
  },
};

const PoolComplianceChecker = ({ embed = false }: { embed?: boolean }) => {
  const [setting, setSetting] = useState<PoolSetting | null>(null);
  const [enclosed, setEnclosed] = useState<PoolAnswers['enclosed'] | null>(null);
  const [height, setHeight] = useState<HeightAnswer | null>(null);
  const [underGap, setUnderGap] = useState<GapAnswer | null>(null);
  const [style, setStyle] = useState<BarrierStyle | null>(null);
  const [railSpacing, setRailSpacing] = useState<RailSpacingAnswer | null>(null);
  const [chainlinkEra, setChainlinkEra] = useState<ChainlinkEraAnswer | null>(null);
  const [openings, setOpenings] = useState<GapAnswer | null>(null);
  const [climb, setClimb] = useState<PoolAnswers['climb'] | null>(null);
  const [gateSelfClose, setGateSelfClose] = useState<GateAnswer | null>(null);
  const [gateSwingLock, setGateSwingLock] = useState<GateAnswer | null>(null);
  const [latch, setLatch] = useState<LatchAnswer | null>(null);
  const [door, setDoor] = useState<DoorAnswer | null>(null);
  const [inspections, setInspections] = useState<GateAnswer | null>(null);
  const [result, setResult] = useState<ReturnType<typeof evaluatePool> | null>(null);
  const trackedRef = useRef(false);

  const clearResult = () => setResult(null);
  const pick =
    <T,>(setter: React.Dispatch<React.SetStateAction<T | null>>) =>
    (v: T) => {
      setter(v);
      clearResult();
    };

  const sphereLabel =
    style === 'rails' && railSpacing === 'close'
      ? 'a sphere 1-3/4 inches across'
      : 'a sphere four inches across';

  const answered =
    setting !== null &&
    enclosed !== null &&
    height !== null &&
    underGap !== null &&
    style !== null &&
    (style !== 'rails' || railSpacing !== null) &&
    (style !== 'chainlink' || chainlinkEra !== null) &&
    openings !== null &&
    climb !== null &&
    gateSelfClose !== null &&
    gateSwingLock !== null &&
    latch !== null &&
    door !== null &&
    (setting !== 'community' || inspections !== null);

  const runCheck = () => {
    if (!answered) return;
    const answers: PoolAnswers = {
      setting: setting as PoolSetting,
      enclosed: enclosed as PoolAnswers['enclosed'],
      height: height as HeightAnswer,
      underGap: underGap as GapAnswer,
      style: style as BarrierStyle,
      railSpacing: (railSpacing ?? 'unsure') as RailSpacingAnswer,
      chainlinkEra: (chainlinkEra ?? 'unsure') as ChainlinkEraAnswer,
      openings: openings as GapAnswer,
      climb: climb as PoolAnswers['climb'],
      gateSelfClose: gateSelfClose as GateAnswer,
      gateSwingLock: gateSwingLock as GateAnswer,
      latch: latch as LatchAnswer,
      door: door as DoorAnswer,
      inspections: (inspections ?? 'unsure') as GateAnswer,
    };
    setResult(evaluatePool(answers));
    if (!trackedRef.current) {
      trackedRef.current = true;
      trackEvent('pool_check_completed', { source: embed ? 'embed' : 'site' });
    }
  };

  const linkTarget = embed ? '_top' : undefined;
  const isHome = setting === 'home';

  const summary = result
    ? result.shortCount > 0
      ? isHome
        ? `Your answers fall below the Chapter 757 benchmark on ${result.shortCount} ${result.shortCount === 1 ? 'item' : 'items'}.`
        : `Your answers fall short of Chapter 757 on ${result.shortCount} ${result.shortCount === 1 ? 'item' : 'items'}.`
      : result.unknownCount + result.conditionalCount > 0
        ? `Nothing you answered ${isHome ? 'falls below the benchmark' : 'falls short'}, but ${result.unknownCount + result.conditionalCount} ${result.unknownCount + result.conditionalCount === 1 ? 'item' : 'items'} could not be settled from answers alone. Each one below says what would settle it.`
        : isHome
          ? 'Every item you checked lines up with the Chapter 757 numbers.'
          : 'Every item you checked lines up with Chapter 757.'
    : null;

  return (
    <div className="mx-auto w-full max-w-[560px] bg-white text-foreground shadow-sm ring-1 ring-black/5 rounded-xl overflow-hidden">
      {embed && (
        <div className="flex items-center gap-3 bg-texas-terracotta px-5 py-4 text-white">
          <img
            src="/texas-og-image.png"
            alt="Fences Texas logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-md bg-white/10 object-cover"
          />
          <div>
            <p className="text-lg font-bold leading-tight">Fences Texas</p>
            <p className="text-sm text-white/90 leading-tight">
              Texas pool fence compliance checker
            </p>
          </div>
        </div>
      )}

      <div className="space-y-5 px-5 py-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Chapter 757 of the Texas Health and Safety Code sets exact pool barrier numbers, and it covers some pools and not others. Answer for your pool and get the readout in plain language, with the section behind every item.
        </p>

        <Question
          id="pool-setting"
          label="Whose pool is it?"
          options={[
            {
              value: 'community' as PoolSetting,
              label:
                'A community pool: an apartment or rental complex pool, or a pool an HOA or property owners association owns, controls, or maintains',
            },
            {
              value: 'home' as PoolSetting,
              label: 'A pool at my own single family home',
            },
          ]}
          value={setting}
          onChange={pick(setSetting)}
        />

        {isHome && (
          <div className="p-4 border rounded-md bg-secondary/20 border-secondary">
            <p className="text-sm leading-relaxed">
              One honest limit before the questions: Chapter 757 does not govern a pool at a single family home. Section 757.002 limits the chapter to pools owned, controlled, or maintained by a multiunit rental complex owner or a property owners association. The rules that bind your pool are your city&apos;s ordinance and, if you have one, your HOA&apos;s rules. This checker still measures your barrier against the chapter&apos;s numbers, because they are the pattern most Texas city rules were modeled on, but read the result as a benchmark, not your legal standard.
            </p>
          </div>
        )}

        <Question
          id="pool-enclosed"
          label="Does a fence, wall, or a combination of fences, walls, doors, and windows completely surround the pool, with no open side?"
          options={[
            { value: 'yes', label: 'Yes, completely surrounded' },
            { value: 'no', label: 'No, at least one side is open' },
            { value: 'unsure', label: 'I am not sure' },
          ]}
          value={enclosed}
          onChange={pick(setEnclosed)}
        />

        <Question
          id="pool-height"
          label="How tall is the barrier, measured from the ground on the side away from the pool?"
          options={[
            { value: 'meets' as HeightAnswer, label: '48 inches or more' },
            { value: 'under' as HeightAnswer, label: 'Under 48 inches' },
            { value: 'unsure' as HeightAnswer, label: 'I do not know' },
          ]}
          value={height}
          onChange={pick(setHeight)}
        />

        <Question
          id="pool-under-gap"
          label="Could a ball four inches across pass under the barrier anywhere along it?"
          options={[
            { value: 'blocked' as GapAnswer, label: 'No, the gap is smaller than that everywhere' },
            { value: 'passes' as GapAnswer, label: 'Yes, it would pass under somewhere' },
            { value: 'unsure' as GapAnswer, label: 'I am not sure' },
          ]}
          value={underGap}
          onChange={pick(setUnderGap)}
        />

        <Question
          id="pool-style"
          label="What is the barrier mostly made of?"
          options={[
            { value: 'solid' as BarrierStyle, label: 'Solid: wood privacy fence or a masonry wall' },
            { value: 'rails' as BarrierStyle, label: 'Horizontal rails with vertical pickets or panels (most iron and aluminum fences)' },
            { value: 'chainlink' as BarrierStyle, label: 'Chain link' },
            { value: 'other' as BarrierStyle, label: 'Something else, or a mix (mesh, glass, several materials)' },
          ]}
          value={style}
          onChange={pick(setStyle)}
        />

        {style === 'rails' && (
          <Question
            id="pool-rail-spacing"
            label="How far apart are the tops of the horizontal rails, top to top?"
            help="This decides which opening size the chapter applies, because rails set close together work as a climbing ladder."
            options={[
              { value: 'wide' as RailSpacingAnswer, label: 'At least 45 inches apart' },
              { value: 'close' as RailSpacingAnswer, label: 'Less than 45 inches apart' },
              { value: 'unsure' as RailSpacingAnswer, label: 'I do not know' },
            ]}
            value={railSpacing}
            onChange={pick(setRailSpacing)}
          />
        )}

        {style === 'chainlink' && (
          <Question
            id="pool-chainlink-era"
            label="When was the enclosure built or last rebuilt?"
            help="Chain link has its own rule in the chapter, and it turns on January 1, 1994."
            options={[
              { value: 'after94' as ChainlinkEraAnswer, label: 'After January 1, 1994' },
              { value: 'before94' as ChainlinkEraAnswer, label: 'Before January 1, 1994' },
              { value: 'unsure' as ChainlinkEraAnswer, label: 'I do not know' },
            ]}
            value={chainlinkEra}
            onChange={pick(setChainlinkEra)}
          />
        )}

        <Question
          id="pool-openings"
          label={`Could ${sphereLabel} pass through any opening in the barrier itself?`}
          options={[
            { value: 'blocked' as GapAnswer, label: 'No, no opening is that big' },
            { value: 'passes' as GapAnswer, label: 'Yes, somewhere it would pass through' },
            { value: 'unsure' as GapAnswer, label: 'I am not sure' },
          ]}
          value={openings}
          onChange={pick(setOpenings)}
        />

        <Question
          id="pool-climb"
          label="Is there permanent equipment or a structure (an AC unit, a storage box, a raised planter) placed where a child could use it to climb over the barrier?"
          options={[
            { value: 'clear', label: 'No, the outside of the barrier is clear' },
            { value: 'present', label: 'Yes, something climbable sits against it' },
            { value: 'unsure', label: 'I am not sure' },
          ]}
          value={climb}
          onChange={pick(setClimb)}
        />

        <Question
          id="pool-gate-close"
          label="Do the gates in the barrier close and latch on their own, with no help, every time?"
          options={[
            { value: 'yes' as GateAnswer, label: 'Yes, every gate, every time' },
            { value: 'no' as GateAnswer, label: 'No, at least one gate sticks, drifts, or fails to latch' },
            { value: 'unsure' as GateAnswer, label: 'I am not sure' },
          ]}
          value={gateSelfClose}
          onChange={pick(setGateSelfClose)}
        />

        <Question
          id="pool-gate-swing"
          label="Do the gates open outward, away from the pool, and can they be locked with a padlock or a built in key, card, or combination lock?"
          options={[
            { value: 'yes' as GateAnswer, label: 'Yes to both' },
            { value: 'no' as GateAnswer, label: 'No to either one' },
            { value: 'unsure' as GateAnswer, label: 'I am not sure' },
          ]}
          value={gateSwingLock}
          onChange={pick(setGateSwingLock)}
        />

        <Question
          id="pool-latch"
          label="Where is the gate latch?"
          options={[
            { value: 'high' as LatchAnswer, label: 'At least 60 inches above the ground' },
            { value: 'poolSide' as LatchAnswer, label: 'Lower, and only on the pool side of the gate, within a few inches of the top' },
            { value: 'keyOnly' as LatchAnswer, label: '42 inches or higher, and the gate opens only by key, card, or code from both sides' },
            { value: 'low' as LatchAnswer, label: 'Lower, and none of those describe it' },
            { value: 'unsure' as LatchAnswer, label: 'I do not know' },
          ]}
          value={latch}
          onChange={pick(setLatch)}
        />

        <Question
          id="pool-door"
          label="Does a door from the house or another building open directly into the pool area?"
          options={[
            { value: 'none' as DoorAnswer, label: 'No door opens into the pool area' },
            { value: 'opens' as DoorAnswer, label: 'Yes, at least one door opens into it' },
            { value: 'unsure' as DoorAnswer, label: 'I am not sure' },
          ]}
          value={door}
          onChange={pick(setDoor)}
        />

        {setting === 'community' && (
          <Question
            id="pool-inspections"
            label="Does the owner or association inspect the enclosure, its gates, and their self-closing and self-latching devices at least once every 31 days?"
            options={[
              { value: 'yes' as GateAnswer, label: 'Yes, on a documented cycle' },
              { value: 'no' as GateAnswer, label: 'No, or not that often' },
              { value: 'unsure' as GateAnswer, label: 'I am not sure' },
            ]}
            value={inspections}
            onChange={pick(setInspections)}
          />
        )}

        <button
          type="button"
          onClick={runCheck}
          disabled={!answered}
          className="inline-flex h-[48px] w-full items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth disabled:opacity-50"
        >
          Check my barrier
        </button>
        {!answered && (
          <p className="text-xs text-muted-foreground text-center -mt-2">
            Answer every question and the checker will run. Not sure is an honest answer; the readout treats it as unconfirmed rather than guessing.
          </p>
        )}

        {result && (
          <div className="space-y-3">
            <div className="p-4 border rounded-md bg-secondary/20 border-secondary">
              <p className="font-semibold text-lg leading-snug">{summary}</p>
              {isHome && (
                <p className="text-sm mt-2 leading-relaxed">
                  Remember what this is measured against: the Chapter 757 numbers are the state standard for community pools and the pattern city rules follow. Your city&apos;s ordinance is the standard your pool is actually judged against, and it can differ on height, latch specs, and doors.
                </p>
              )}
              {!isHome && (
                <p className="text-sm mt-2 leading-relaxed">
                  Two things sit outside this checklist: a municipality may keep a greater overall height requirement than the chapter sets (Sec. 757.010(c)), and rules adopted under Sec. 757.011 can set standards above the chapter. A clean run here is a strong readout, not a compliance certification.
                </p>
              )}
            </div>

            {result.items.map((item) => (
              <div key={item.id} className={`p-4 border rounded-md ${STATUS_STYLES[item.status]}`}>
                <p className="font-semibold leading-snug">
                  {item.label}
                  <span className="ml-2 align-middle text-xs font-bold uppercase tracking-wide">
                    {STATUS_LABELS[setting as PoolSetting][item.status]}
                  </span>
                </p>
                <p className="text-sm mt-2 leading-relaxed">{item.detail}</p>
                <p className="text-xs mt-2 opacity-80">
                  Texas Health and Safety Code {item.cite}
                </p>
              </div>
            ))}

            <div className="p-4 border rounded-md bg-white border-secondary">
              <p className="text-sm leading-relaxed">
                Read the full chapter explained in plain language, including the door and window rules, in the{' '}
                <a
                  href={GUIDE_URL}
                  target={linkTarget}
                  rel="noopener noreferrer"
                  className="font-medium text-texas-terracotta underline underline-offset-2"
                >
                  Texas pool fence code guide
                </a>
                . For the fence permit side of a pool project, the{' '}
                <a
                  href={PERMIT_TOOL_URL}
                  target={linkTarget}
                  rel="noopener noreferrer"
                  className="font-medium text-texas-terracotta underline underline-offset-2"
                >
                  DFW fence permit checker
                </a>{' '}
                answers from your city&apos;s own published fence rules.
              </p>
              <a
                href={MEASUREMENT_URL}
                target={linkTarget}
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-[48px] w-full sm:w-auto items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth"
              >
                Get my free measurement scheduled
              </a>
              <p className="text-xs mt-3 italic opacity-80">
                Your contractor will call within one business day to schedule your free measurement. He confirms the barrier reading for your address, city rules included, as part of the job.
              </p>
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground leading-relaxed">
          This checker is general information about Texas Health and Safety Code Chapter 757, drawn from the chapter&apos;s own text. It is not legal advice, and it is not a compliance certification or an inspection. Rules change, cities add their own, and an association can set standards above the state&apos;s. Nothing you enter here is submitted or stored; the answers never leave this page.
        </p>
      </div>

      {embed && (
        <div className="border-t border-secondary px-5 py-3 text-center">
          <p className="text-[13px] text-muted-foreground">
            Powered by{' '}
            <a
              href={GUIDE_URL}
              target="_top"
              rel="noopener noreferrer"
              className="font-medium text-texas-terracotta underline underline-offset-2"
            >
              Fences Texas
            </a>
          </p>
        </div>
      )}
    </div>
  );
};

export default PoolComplianceChecker;
