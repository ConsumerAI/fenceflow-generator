import React, { useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

// Repair or replace decision tool (Dec 1, 2026). Every question, weight,
// and verdict comes from the live guide at /guides/repair-or-replace-fence
// and from nothing else: the screwdriver post test, local versus systemic
// damage, the lean, age and material, and prior repairs. No threshold is
// invented; the guide itself refuses a universal percentage, and so does
// this tool. Used chromeless at /embed/repair-or-replace (embed prop on)
// and on the landing page at /tools/repair-or-replace (embed prop off).

const GUIDE_URL = 'https://fencestexas.com/guides/repair-or-replace-fence';
const REPAIR_COST_URL = 'https://fencestexas.com/guides/fence-repair-cost';
const MEASUREMENT_URL =
  'https://fencestexas.com/?utm_source=embed&utm_medium=repair-or-replace';

interface Option {
  value: string;
  label: string;
}

interface Question {
  id: string;
  prompt: string;
  help?: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    id: 'posts',
    prompt: 'The screwdriver test: push a flat screwdriver into the worst looking post at the ground line, right where post meets soil. What happens?',
    help: 'Check several posts, not just one, and check the gate posts twice as hard. They carry load the line posts never see.',
    options: [
      { value: 'sound', label: 'It resists. The tip bites shallow on every post I check.' },
      { value: 'mixed', label: 'Mostly sound. One or two posts are soft, the rest resist.' },
      { value: 'rotten', label: 'It sinks in like cake, post after post.' },
      { value: 'unchecked', label: 'I have not checked yet.' },
    ],
  },
  {
    id: 'pattern',
    prompt: 'Walk the whole line. Where is the damage?',
    options: [
      { value: 'local', label: 'One spot: the panel a limb hit, the gate, one corner.' },
      { value: 'oneside', label: 'One whole side is failing. The other sides stand fine.' },
      { value: 'systemic', label: 'The same failures repeat all along the fence.' },
    ],
  },
  {
    id: 'lean',
    prompt: 'Does the fence lean?',
    options: [
      { value: 'none', label: 'No. It stands straight.' },
      { value: 'onepost', label: 'Yes, at one post or one section.' },
      { value: 'running', label: 'Yes, a lean that runs the length of a side.' },
    ],
  },
  {
    id: 'age',
    prompt: 'Where is the fence in its life?',
    options: [
      { value: 'young', label: 'First half of its expected life.' },
      { value: 'old', label: 'Deep into it, or past it.' },
      { value: 'unknown', label: 'Not sure.' },
    ],
  },
  {
    id: 'history',
    prompt: 'How many times has this fence been repaired?',
    options: [
      { value: 'never', label: 'Never.' },
      { value: 'once', label: 'Once.' },
      { value: 'twice', label: 'The same side has been repaired twice or more.' },
    ],
  },
  {
    id: 'material',
    prompt: 'What is it built from?',
    options: [
      { value: 'cedariron', label: 'Cedar or iron.' },
      { value: 'pine', label: 'Economy pine.' },
      { value: 'other', label: 'Something else, or not sure.' },
    ],
  },
];

type VerdictKind = 'repair' | 'replace' | 'middle';

interface Verdict {
  kind: VerdictKind;
  headline: string;
  body: string;
  reasons: string[];
}

function decide(answers: Record<string, string>): Verdict {
  const reasons: string[] = [];
  let repairPts = 0;
  let replacePts = 0;
  let oneSide = false;

  if (answers.posts === 'sound') {
    repairPts += 2;
    reasons.push(
      'Your posts pass the screwdriver test, and posts are the fence. Boards are cosmetic and sacrificial; sound posts are what make repair a real option almost regardless of how tired the boards look.',
    );
  } else if (answers.posts === 'mixed') {
    reasons.push(
      'One or two soft posts can be replaced on their own; they do not condemn the line. The posts around the damage are what carry this decision.',
    );
  } else if (answers.posts === 'unchecked') {
    reasons.push(
      'Run the screwdriver test before you spend anything. The guide\u2019s whole framework starts there, because the posts decide more of this answer than any other check.',
    );
  }

  if (answers.pattern === 'local') {
    repairPts += 2;
    reasons.push(
      'Your damage has an address: one panel, one gate, one corner, with the rest of the fence standing straight and sound around it. Local damage is what repair exists for.',
    );
  } else if (answers.pattern === 'oneside') {
    oneSide = true;
    reasons.push(
      'One failed side with sound sides around it is the classic middle case. Fences age unevenly, and replacing the failed side while repairing the sound ones is a legitimate, common job.',
    );
  } else if (answers.pattern === 'systemic') {
    replacePts += 2;
    reasons.push(
      'The same failure in five places is a diagnosis, not five accidents. A systemic pattern means the fence is aging as one organism, and repairing it means buying the same fix repeatedly, one section per season.',
    );
  }

  if (answers.lean === 'none') {
    repairPts += 1;
    reasons.push('No lean means the structure is still doing its job.');
  } else if (answers.lean === 'onepost') {
    reasons.push(
      'A lean with sound posts usually traces to ground movement, a shifted footing, or one failed post doing more visual damage than its share. That is often repairable at the source. A lean that returns after a reset is the fence voting for replacement.',
    );
  } else if (answers.lean === 'running') {
    replacePts += 2;
    reasons.push(
      'A lean that runs the length of a side is structural, and the guide puts a structural lean on the replacement side of the line.',
    );
  }

  if (answers.age === 'young') {
    repairPts += 1;
    reasons.push(
      'A fence in the first half of its life has years of service banked ahead of it. A defect in it is a defect worth fixing.',
    );
  } else if (answers.age === 'old') {
    replacePts += 1;
    reasons.push(
      'Deep into its expected life, the same damage means something different: the fence is showing you its future on an installment plan.',
    );
  }

  if (answers.history === 'twice') {
    replacePts += 2;
    reasons.push(
      'You have repaired the same side twice. The guide lists that on the replacement side of the line, in plain terms.',
    );
  }

  if (answers.material === 'cedariron' && answers.age === 'old') {
    repairPts += 1;
    reasons.push(
      'Cedar and iron carry enough replacement value that substantial repairs often make sense deep into their lives.',
    );
  }
  if (answers.material === 'pine' && answers.age === 'old') {
    replacePts += 1;
    reasons.push(
      'An economy pine fence near the end of its run is the opposite case: the repair bill approaches a meaningful share of a modest replacement cost quickly, and the new fence resets the clock entirely.',
    );
  }

  if (answers.posts === 'rotten') {
    return {
      kind: 'replace',
      headline: 'Replace it.',
      body: 'If post after post fails the screwdriver test, the conversation is over before it starts: you are not repairing a fence, you are propping up a countdown. Boards can be swapped one at a time for years, but the structure they hang on is gone, and every repair dollar lands on a fence whose bones have already failed.',
      reasons: [
        'Your posts swallow the screwdriver tip at the ground line, post after post. That is the one finding the guide treats as decisive on its own.',
        ...reasons,
      ],
    };
  }

  if (replacePts >= 3 && replacePts > repairPts) {
    return {
      kind: 'replace',
      headline: 'Replace it.',
      body: 'Read as a pattern instead of a pile of separate breaks, your fence is on the replacement side of the guide\u2019s line. Repairing it means buying the same fix repeatedly until the replacement you were avoiding costs what it always cost, plus everything you spent delaying it.',
      reasons,
    };
  }

  if (repairPts >= 2 && replacePts <= 1) {
    return {
      kind: 'repair',
      headline: 'Repair it.',
      body: 'On the guide\u2019s framework, your fence is on the repair side of the line: the structure is sound and the damage is the kind repair exists for. Price the repair, and keep the replacement money banked for the day the pattern changes.',
      reasons,
    };
  }

  return {
    kind: 'middle',
    headline: 'Repair now, budget for replacement.',
    body: oneSide
      ? 'Your answers land on the fork, with one clear middle path: replace the failed side and repair the sound ones, quoted as one job. A sound repair this season and a planned replacement later is a strategy, not a failure, and it beats an emergency replacement on a storm\u2019s schedule.'
      : 'Your answers land on the fork: some findings argue for repair, some for replacement, and neither side runs away with it. The honest play is a sound repair now that buys a planned replacement time to be planned, on your schedule and budget, instead of as an emergency.',
    reasons,
  };
}

const VERDICT_STYLES: Record<VerdictKind, string> = {
  repair: 'bg-green-50 border-green-100 text-green-900',
  replace: 'bg-amber-50 border-amber-200 text-amber-900',
  middle: 'bg-secondary/20 border-secondary text-foreground',
};

const RepairReplaceChecker = ({ embed = false }: { embed?: boolean }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const trackedRef = useRef(false);

  const answeredCount = QUESTIONS.filter((q) => answers[q.id]).length;
  const allAnswered = answeredCount === QUESTIONS.length;

  const runCheck = () => {
    if (!allAnswered) return;
    setVerdict(decide(answers));
    if (!trackedRef.current) {
      trackedRef.current = true;
      trackEvent('repair_replace_completed', { source: embed ? 'embed' : 'site' });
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
              Repair or replace checker
            </p>
          </div>
        </div>
      )}

      <div className="space-y-6 px-5 py-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Six questions, in the order the guide checks them: posts first, then the damage pattern, then age and material. You can run the whole assessment from your side of the fence with a screwdriver and ten minutes.
        </p>

        {QUESTIONS.map((question, index) => (
          <div key={question.id}>
            <p className="text-sm font-medium leading-snug mb-1">
              {index + 1}. {question.prompt}
            </p>
            {question.help && (
              <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{question.help}</p>
            )}
            <div className="grid grid-cols-1 gap-2 mt-2">
              {question.options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={answers[question.id] === option.value}
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, [question.id]: option.value }));
                    setVerdict(null);
                  }}
                  className={`min-h-[44px] px-3 py-2 rounded-md border text-sm font-medium transition-colors text-left ${
                    answers[question.id] === option.value
                      ? 'bg-texas-terracotta text-white border-texas-terracotta'
                      : 'bg-white text-foreground border-input hover:border-texas-terracotta'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={runCheck}
          disabled={!allAnswered}
          className="inline-flex h-[48px] w-full items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth disabled:opacity-50"
        >
          {allAnswered ? 'See my result' : `Answer ${QUESTIONS.length - answeredCount} more question${QUESTIONS.length - answeredCount === 1 ? '' : 's'}`}
        </button>

        {verdict && (
          <div className={`p-4 border rounded-md ${VERDICT_STYLES[verdict.kind]}`}>
            <p className="font-semibold text-lg leading-snug">{verdict.headline}</p>
            <p className="text-sm mt-2 leading-relaxed">{verdict.body}</p>
            {verdict.reasons.length > 0 && (
              <>
                <p className="text-sm font-semibold mt-4">Why the checker lands there:</p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                  {verdict.reasons.map((reason, i) => (
                    <li key={i} className="text-sm leading-relaxed">
                      {reason}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="text-sm mt-4 leading-relaxed">
              There is no universal percentage that settles this, and any page that hands you one is guessing with your money. What settles it is two real numbers side by side: both paths can be quoted, and asking for both is a normal request. The written quote can price the repair, the replacement, or both, itemized line by line.
            </p>
            <p className="text-sm mt-3 leading-relaxed">
              <a
                href={REPAIR_COST_URL}
                target={linkTarget}
                rel="noopener noreferrer"
                className="font-medium text-texas-terracotta underline underline-offset-2"
              >
                Read the fence repair cost guide
              </a>
              {' · '}
              <a
                href={GUIDE_URL}
                target={linkTarget}
                rel="noopener noreferrer"
                className="font-medium text-texas-terracotta underline underline-offset-2"
              >
                Read the full repair or replace guide
              </a>
            </p>
            <a
              href={MEASUREMENT_URL}
              target={linkTarget}
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-[48px] w-full sm:w-auto items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth"
            >
              Get both paths priced free
            </a>
            <p className="text-xs mt-3 italic opacity-80">
              Your contractor will call within one business day to schedule your free measurement. No obligation.
            </p>
          </div>
        )}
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

export default RepairReplaceChecker;
