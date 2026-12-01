import React, { useRef, useState } from 'react';
import FenceCalculator, {
  type CalculatorResult,
  type CalculatorValues,
} from '@/components/FenceCalculator';
import { Input } from '@/components/ui/input';
import { trackEvent } from '@/lib/analytics';

// Embeddable estimate widget (Nov 30, 2026). This is the exact calculator
// from the lead form (same component, same rate card, same pricing code)
// with the contact step removed. Nothing here submits anything: there are
// no contact fields, no lead is created, and the ZIP and timeline are
// local state that never leaves the page. A reader who wants a firm price
// clicks through to the full form on fencestexas.com, and the UTM
// parameters on that link are how the lifecycle system recognizes an
// embed driven lead when one eventually submits there.

const MEASUREMENT_URL =
  'https://fencestexas.com/?utm_source=embed&utm_medium=widget';

const TIMELINE_OPTIONS = [
  { value: 'ASAP', label: 'ASAP' },
  { value: 'Within 1 Month', label: 'Within 1 Month' },
  { value: 'Within 3 Months', label: 'Within 3 Months' },
  { value: 'Just Researching', label: 'Just Researching' },
] as const;

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);

const EmbedEstimate = () => {
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [calculatorValues, setCalculatorValues] = useState<CalculatorValues>({
    linear_feet: '',
    fence_material: 'Cedar (Most Common)',
    num_gates: '2',
  });
  const [feetUnknown, setFeetUnknown] = useState(false);
  const [zipCode, setZipCode] = useState('');
  const [timeline, setTimeline] = useState<string | null>(null);
  const trackedRef = useRef(false);

  const handleCalculate = (data: CalculatorResult | null) => {
    setResult(data);
    if (data && !trackedRef.current) {
      trackedRef.current = true;
      // Widget engagement signal only. No lead exists at this point and
      // none is implied; the param keeps embed estimates out of the
      // on-site funnel counts.
      trackEvent('estimate_calculated', { source: 'embed' });
    }
  };

  const materialNotSure = result?.fence_material === 'Not sure yet';

  return (
    <div className="mx-auto w-full max-w-[560px] bg-white text-foreground shadow-sm ring-1 ring-black/5 rounded-xl overflow-hidden">
      {/* Branding header */}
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
            Free fence estimate for Dallas Fort Worth
          </p>
        </div>
      </div>

      <div className="space-y-4 px-5 py-5">
        <FenceCalculator
          onCalculate={handleCalculate}
          initialValues={calculatorValues}
          onValuesChange={setCalculatorValues}
          feetUnknown={feetUnknown}
          onFeetUnknownChange={setFeetUnknown}
        />

        <div>
          <label
            htmlFor="embed-zip"
            className="text-sm font-medium leading-none block mb-2"
          >
            What is your ZIP code? <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <Input
            id="embed-zip"
            placeholder="Enter ZIP code"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={zipCode}
            onChange={(e) => setZipCode(e.target.value.replace(/[^0-9]/g, ''))}
          />
          <p className="mt-2 text-sm text-muted-foreground">
            Your ZIP routes your request to the contractor who covers your area if you ask for a quote.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium leading-none mb-3">
            Preferred Timeline <span className="text-muted-foreground font-normal">(optional)</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TIMELINE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={timeline === option.value}
                onClick={() =>
                  setTimeline(timeline === option.value ? null : option.value)
                }
                className={`h-[48px] px-3 rounded-md border text-sm font-medium transition-colors ${
                  timeline === option.value
                    ? 'bg-texas-terracotta text-white border-texas-terracotta'
                    : 'bg-white text-foreground border-input hover:border-texas-terracotta'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Estimate region: the same panel and explanation the lead form
            shows (estimate layout fix copy), with the bridge CTA replaced
            by the click through to the full form, since the widget itself
            collects nothing. */}
        {result && (
          <div>
            <div className="p-4 bg-green-50 border border-green-100 rounded-md">
              <p className="font-medium text-lg text-green-800">
                Estimated Cost: {formatPrice(result.estimatedCost.min)} – {formatPrice(result.estimatedCost.max)}
              </p>
              {materialNotSure ? (
                <p className="text-sm text-green-800 mt-1">
                  Ballpark range for planning only, across the usual materials, pine to cedar, built from the footage and gate count you entered. Your contractor prices the exact material when he measures.
                </p>
              ) : (
                <p className="text-sm text-green-800 mt-1">
                  Ballpark range for planning only, built from the footage, material, and gate count you entered.
                </p>
              )}
              <p className="text-xs text-muted-foreground mt-2">
                Includes your footage and material, plus the gates you entered at $500 each. Does not include tear-out or haul-off of an old fence, or any required permit.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Estimate not final. Exact pricing requires an on-site appointment and measurements.
              </p>
            </div>

            <div className="mt-4 p-4 bg-white border border-secondary rounded-md">
              <p className="font-semibold text-foreground">
                That range is a planning number. Here is what it cannot see.
              </p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                Your ballpark is built from the footage and material you entered, nothing else. What it cannot price is your yard: the gates you actually need, whether an old fence has to come out and be hauled off, and any required permit. Those three are where a ballpark and a real price part ways.
              </p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                <strong className="text-foreground">Want a firm price for your yard?</strong>{' '}
                A local contractor will measure your fence line and give you a free, written quote that spells out gates, removal, and any required permit.
              </p>
              <a
                href={MEASUREMENT_URL}
                target="_top"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-[48px] w-full sm:w-auto items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth"
              >
                Get my free measurement scheduled
              </a>
              <p className="text-xs text-muted-foreground mt-3 italic">
                Your contractor will call within one business day to schedule your free measurement. No obligation.
              </p>
            </div>
          </div>
        )}

        {feetUnknown && !result && (
          <div className="p-4 bg-white border border-secondary rounded-md">
            <p className="text-sm text-muted-foreground leading-relaxed">
              No problem. Your contractor measures the fence line at the free visit, and your written quote is built from the real number, not a guess.
            </p>
            <a
              href={MEASUREMENT_URL}
              target="_top"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-[48px] w-full sm:w-auto items-center justify-center rounded-md bg-texas-terracotta px-8 text-base font-medium text-white transition-colors hover:bg-texas-earth"
            >
              Get my free measurement scheduled
            </a>
          </div>
        )}
      </div>

      {/* Attribution: the one condition of the free widget. */}
      <div className="border-t border-secondary px-5 py-3 text-center">
        <p className="text-[13px] text-muted-foreground">
          Powered by{' '}
          <a
            href="https://fencestexas.com"
            target="_top"
            rel="noopener noreferrer"
            className="font-medium text-texas-terracotta underline underline-offset-2"
          >
            Fences Texas
          </a>
        </p>
      </div>
    </div>
  );
};

export default EmbedEstimate;
