import React, { useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import {
  evaluateStainSchedule,
  type Exposure,
  type LastStainMode,
  type StainResult,
  type StainType,
  type WoodType,
} from '@/data/stainSchedule';

// Fence stain schedule calculator (embed wave 2, Dec 1, 2026). The
// model is the one published in the site's how often to stain guide:
// stain type sets the base clock, sun exposure moves the fence
// within and against it, and the water test overrides every date.
// Nothing is submitted anywhere; the answers are local state. Used
// chromeless at /embed/stain-schedule (embed prop on) and on the
// landing page at /tools/stain-schedule (embed prop off).

const GUIDE_URL =
  'https://fencestexas.com/guides/how-often-stain-cedar-fence-texas';
const MEASUREMENT_URL =
  'https://fencestexas.com/?utm_source=embed&utm_medium=stain-schedule';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const selectClass =
  'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm';

const STATUS_STYLES: Record<StainResult['status'], string> = {
  'due-now': 'bg-amber-50 border-amber-200 text-amber-900',
  'in-window': 'bg-amber-50 border-amber-200 text-amber-900',
  upcoming: 'bg-green-50 border-green-100 text-green-900',
  'too-early': 'bg-green-50 border-green-100 text-green-900',
  'test-decides': 'bg-secondary/20 border-secondary text-foreground',
};

const StainScheduleCalculator = ({ embed = false }: { embed?: boolean }) => {
  const now = new Date();
  const currentYear = now.getFullYear();

  const [wood, setWood] = useState<WoodType>('cedar');
  const [exposure, setExposure] = useState<Exposure>('partial');
  const [stainType, setStainType] = useState<StainType>('semi');
  const [installYear, setInstallYear] = useState<string>('');
  const [lastStainMode, setLastStainMode] = useState<LastStainMode>('dated');
  const [lastStainYear, setLastStainYear] = useState<string>('');
  const [lastStainMonth, setLastStainMonth] = useState<string>('6');
  const [result, setResult] = useState<StainResult | null>(null);
  const trackedRef = useRef(false);

  const installYears = Array.from({ length: 31 }, (_, i) => currentYear - i);
  const stainYears = Array.from({ length: 16 }, (_, i) => currentYear - i);

  const canRun =
    lastStainMode !== 'dated' || lastStainYear !== '';

  const run = () => {
    if (!canRun) return;
    setResult(
      evaluateStainSchedule(
        {
          wood,
          exposure,
          stainType,
          installYear: installYear === '' ? null : Number(installYear),
          lastStainMode,
          lastStainYear: lastStainYear === '' ? null : Number(lastStainYear),
          lastStainMonth: Number(lastStainMonth),
        },
        { year: currentYear, month: now.getMonth() + 1 },
      ),
    );
    if (!trackedRef.current) {
      trackedRef.current = true;
      trackEvent('stain_schedule_completed', { source: embed ? 'embed' : 'site' });
    }
  };

  const linkTarget = embed ? '_top' : undefined;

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
              Fence stain schedule calculator
            </p>
          </div>
        </div>
      )}

      <div className="space-y-4 px-5 py-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          There is no single right interval for every fence, and this calculator does not pretend there is. Tell it what the fence is made of, what finish it wears, how much Texas sun it takes, and when it was last stained, and it builds the restain window from the ranges our stain guide publishes, with the reasons shown.
        </p>

        <div>
          <label htmlFor="stain-wood" className="text-sm font-medium leading-none block mb-2">
            What is the fence made of?
          </label>
          <select
            id="stain-wood"
            value={wood}
            onChange={(e) => { setWood(e.target.value as WoodType); setResult(null); }}
            className={selectClass}
          >
            <option value="cedar">Western red cedar</option>
            <option value="pine">Pressure treated pine</option>
            <option value="other">Another wood, or not sure</option>
          </select>
        </div>

        <div>
          <label htmlFor="stain-type" className="text-sm font-medium leading-none block mb-2">
            What kind of stain is on it now?
          </label>
          <select
            id="stain-type"
            value={stainType}
            onChange={(e) => { setStainType(e.target.value as StainType); setResult(null); }}
            className={selectClass}
          >
            <option value="transparent">Transparent or clear sealer</option>
            <option value="semi">Semi-transparent stain</option>
            <option value="solid">Solid stain (looks like paint)</option>
            <option value="unsure">Not sure</option>
          </select>
        </div>

        <div>
          <label htmlFor="stain-exposure" className="text-sm font-medium leading-none block mb-2">
            How much sun does the fence take?
          </label>
          <select
            id="stain-exposure"
            value={exposure}
            onChange={(e) => { setExposure(e.target.value as Exposure); setResult(null); }}
            className={selectClass}
          >
            <option value="full">Full sun most of the day</option>
            <option value="partial">A mix of sun and shade</option>
            <option value="shade">Mostly shaded</option>
          </select>
          <p className="mt-2 text-sm text-muted-foreground">
            Answer for the worst run, not the best one. A south or west facing stretch in full afternoon sun sets the schedule for the whole fence.
          </p>
        </div>

        <div>
          <label htmlFor="stain-install" className="text-sm font-medium leading-none block mb-2">
            What year was the fence built?
          </label>
          <select
            id="stain-install"
            value={installYear}
            onChange={(e) => { setInstallYear(e.target.value); setResult(null); }}
            className={selectClass}
          >
            <option value="">Not sure</option>
            {installYears.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-sm font-medium leading-none mb-3">When was it last stained?</p>
          <div className="grid grid-cols-1 gap-2">
            {([
              { value: 'dated', label: 'I know roughly when' },
              { value: 'never', label: 'It has never been stained' },
              { value: 'unsure', label: 'I am not sure' },
            ] as { value: LastStainMode; label: string }[]).map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={lastStainMode === option.value}
                onClick={() => { setLastStainMode(option.value); setResult(null); }}
                className={`min-h-[44px] px-3 rounded-md border text-sm font-medium transition-colors text-left ${
                  lastStainMode === option.value
                    ? 'bg-texas-terracotta text-white border-texas-terracotta'
                    : 'bg-white text-foreground border-input hover:border-texas-terracotta'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {lastStainMode === 'dated' && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="stain-last-month" className="text-sm font-medium leading-none block mb-2">
                Month
              </label>
              <select
                id="stain-last-month"
                value={lastStainMonth}
                onChange={(e) => { setLastStainMonth(e.target.value); setResult(null); }}
                className={selectClass}
              >
                {MONTH_NAMES.map((name, i) => (
                  <option key={name} value={i + 1}>{name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="stain-last-year" className="text-sm font-medium leading-none block mb-2">
                Year
              </label>
              <select
                id="stain-last-year"
                value={lastStainYear}
                onChange={(e) => { setLastStainYear(e.target.value); setResult(null); }}
                className={selectClass}
              >
                <option value="">Pick a year</option>
                {stainYears.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={run}
          disabled={!canRun}
          className="inline-flex h-[48px] w-full items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth disabled:opacity-50"
        >
          Build my schedule
        </button>

        {result && (
          <div className={`p-4 border rounded-md ${STATUS_STYLES[result.status]}`}>
            <p className="font-semibold text-lg leading-snug">{result.headline}</p>
            {result.windowLabel && (
              <p className="text-sm mt-2 font-medium leading-relaxed">{result.windowLabel}</p>
            )}
            <p className="text-sm mt-3 font-semibold">What drives this window</p>
            <ul className="list-disc pl-5 space-y-2 mt-1">
              {result.drivers.map((driver, i) => (
                <li key={i} className="text-sm leading-relaxed">{driver}</li>
              ))}
            </ul>
            <p className="text-sm mt-3 leading-relaxed">
              The full reasoning, including the ranges by stain type, is in the{' '}
              <a
                href={GUIDE_URL}
                target={linkTarget}
                rel="noopener noreferrer"
                className="font-medium text-texas-terracotta underline underline-offset-2"
              >
                how often to stain a cedar fence guide
              </a>
              . If the boards themselves are going soft, splitting, or leaning, the fence has moved past the finish conversation into the repair or replace one, and stain will only color the problem.
            </p>
            <a
              href={MEASUREMENT_URL}
              target={linkTarget}
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-[48px] w-full sm:w-auto items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth"
            >
              Rather have it quoted? Start with a free measurement
            </a>
            <p className="text-xs mt-3 italic opacity-80">
              Staining is work a contractor can simply do. Describe it as a stain job on an existing fence, and your contractor will call within one business day to schedule the visit and quote it in writing.
            </p>
          </div>
        )}

        <p className="text-xs text-muted-foreground leading-relaxed">
          The window is planning guidance built from the ranges in the Fences Texas stain guide, not a product warranty and not a promise about any specific can of stain. Read your product&apos;s own guidance for its temperature and rain windows, and let the water test overrule the calendar whenever the two disagree. Nothing you enter here is submitted or stored.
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

export default StainScheduleCalculator;
