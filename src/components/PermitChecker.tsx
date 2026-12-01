import React, { useMemo, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { trackEvent } from '@/lib/analytics';
import {
  PERMIT_CITIES,
  applicableWorkRule,
  evaluatePermit,
  type PermitAnswer,
  type ProjectType,
} from '@/data/permitRules';

// DFW fence permit checker (Dec 1, 2026). Answers come only from the
// encoded rules in src/data/permitRules.ts, which are drawn only from
// the permit guide hub (official city sources). Where a city publishes
// no clear trigger, the checker says so instead of guessing. Nothing is
// submitted anywhere: the city, project type, height, and amount are
// local state. Used chromeless at /embed/permit-checker (embed prop on)
// and on the landing page at /tools/permit-checker (embed prop off).

const HUB_URL = 'https://fencestexas.com/guides/fence-permits-dfw';
const MEASUREMENT_URL =
  'https://fencestexas.com/?utm_source=embed&utm_medium=permit-checker';

const PROJECT_OPTIONS: { value: ProjectType; label: string }[] = [
  { value: 'new', label: 'New fence' },
  { value: 'replacement', label: 'Replacing an existing fence' },
  { value: 'repair', label: 'Repairing an existing fence' },
];

const HEIGHT_OPTIONS = [3, 4, 5, 6, 7, 8, 9, 10];

const UNIT_LABELS: Record<string, string> = {
  percent: 'Percent of the total fence being replaced',
  feet: 'Linear feet being replaced',
  panels: 'Panels being replaced',
};

const VERDICT_STYLES: Record<PermitAnswer['verdict'], string> = {
  required: 'bg-amber-50 border-amber-200 text-amber-900',
  'not-required': 'bg-green-50 border-green-100 text-green-900',
  depends: 'bg-secondary/20 border-secondary text-foreground',
  unclear: 'bg-secondary/20 border-secondary text-foreground',
};

const PermitChecker = ({ embed = false }: { embed?: boolean }) => {
  const [citySlug, setCitySlug] = useState('dallas');
  const [projectType, setProjectType] = useState<ProjectType>('new');
  const [height, setHeight] = useState(6);
  const [amount, setAmount] = useState('');
  const [answer, setAnswer] = useState<PermitAnswer | null>(null);
  const trackedRef = useRef(false);

  const city = useMemo(
    () => PERMIT_CITIES.find((c) => c.slug === citySlug) ?? PERMIT_CITIES[0],
    [citySlug],
  );
  const workRule = applicableWorkRule(city, projectType);
  const needsAmount = workRule !== null && workRule.kind === 'threshold';
  const amountValue = amount === '' ? null : Number(amount);
  const canCheck = !needsAmount || (amountValue !== null && amountValue >= 0);

  const runCheck = () => {
    if (!canCheck) return;
    setAnswer(evaluatePermit(city, projectType, height, amountValue));
    if (!trackedRef.current) {
      trackedRef.current = true;
      trackEvent('permit_check_completed', { source: embed ? 'embed' : 'site' });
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
              DFW fence permit checker
            </p>
          </div>
        </div>
      )}

      <div className="space-y-4 px-5 py-5">
        <div>
          <label htmlFor="permit-city" className="text-sm font-medium leading-none block mb-2">
            Which city is the fence in?
          </label>
          <select
            id="permit-city"
            value={citySlug}
            onChange={(e) => {
              setCitySlug(e.target.value);
              setAnswer(null);
            }}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {PERMIT_CITIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-sm font-medium leading-none mb-3">What kind of work is it?</p>
          <div className="grid grid-cols-1 gap-2">
            {PROJECT_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={projectType === option.value}
                onClick={() => {
                  setProjectType(option.value);
                  setAnswer(null);
                }}
                className={`min-h-[44px] px-3 rounded-md border text-sm font-medium transition-colors text-left ${
                  projectType === option.value
                    ? 'bg-texas-terracotta text-white border-texas-terracotta'
                    : 'bg-white text-foreground border-input hover:border-texas-terracotta'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="permit-height" className="text-sm font-medium leading-none block mb-2">
            How tall is the fence?
          </label>
          <select
            id="permit-height"
            value={height}
            onChange={(e) => {
              setHeight(Number(e.target.value));
              setAnswer(null);
            }}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {HEIGHT_OPTIONS.map((h) => (
              <option key={h} value={h}>
                {h === 10 ? '10 feet or taller' : `${h} feet`}
              </option>
            ))}
          </select>
        </div>

        {needsAmount && workRule.kind === 'threshold' && (
          <div>
            <label htmlFor="permit-amount" className="text-sm font-medium leading-none block mb-2">
              {UNIT_LABELS[workRule.unit]}
            </label>
            <Input
              id="permit-amount"
              placeholder={workRule.unit === 'percent' ? 'For example, 30' : 'Enter the amount'}
              inputMode="numeric"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value.replace(/[^0-9]/g, ''));
                setAnswer(null);
              }}
            />
            <p className="mt-2 text-sm text-muted-foreground">
              {city.name} writes its rule in {workRule.unit === 'percent' ? 'percent' : workRule.unit}, so that is what the checker asks for.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={runCheck}
          disabled={!canCheck}
          className="inline-flex h-[48px] w-full items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth disabled:opacity-50"
        >
          Check the rule
        </button>

        {answer && (
          <div className={`p-4 border rounded-md ${VERDICT_STYLES[answer.verdict]}`}>
            <p className="font-semibold text-lg leading-snug">{answer.headline}</p>
            {answer.body.map((paragraph, i) => (
              <p key={i} className="text-sm mt-2 leading-relaxed">
                {paragraph}
              </p>
            ))}
            <p className="text-sm mt-3 leading-relaxed">
              <a
                href={`https://fencestexas.com/${city.slug}/fence-permits`}
                target={linkTarget}
                rel="noopener noreferrer"
                className="font-medium text-texas-terracotta underline underline-offset-2"
              >
                Read the full {city.name} fence permit rules
              </a>
              {' · '}
              <a
                href={HUB_URL}
                target={linkTarget}
                rel="noopener noreferrer"
                className="font-medium text-texas-terracotta underline underline-offset-2"
              >
                See the DFW permit guide
              </a>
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
              Your contractor will call within one business day to schedule your free measurement. He confirms the current permit reading for your address as part of the job.
            </p>
          </div>
        )}

        <p className="text-xs text-muted-foreground leading-relaxed">
          Answers are drawn from the Fences Texas permit guide, compiled from the cities&apos; own ordinances, permit handouts, and application forms. Cities amend these rules, so treat the answer as the starting point and confirm the current reading for your address before anyone digs. A city permit is not the only approval that can apply: a homeowners association can require its own architectural approval on a separate track.
        </p>
      </div>

      {embed && (
        <div className="border-t border-secondary px-5 py-3 text-center">
          <p className="text-[13px] text-muted-foreground">
            Powered by{' '}
            <a
              href={HUB_URL}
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

export default PermitChecker;
