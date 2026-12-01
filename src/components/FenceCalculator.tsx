import React, { useState, useEffect, useRef } from 'react';
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

// First, clearly define the schema with proper string to number conversion
const calculatorSchema = z.object({
  linear_feet: z.string().min(1, 'Linear feet is required')
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val) && val > 0, 'Please enter a valid number'),
  fence_material: z.enum(['Cedar (Most Common)', 'Iron', 'Pipe', 'Pool Mesh', 'Economy (Pine)', 'Not sure yet']),
  // Gate count is visitor-entered (wave 1, claims item 3). The old build
  // silently assumed 2 gates in every estimate; the count is now labeled
  // and editable, defaulting to 2.
  num_gates: z.string()
    .transform((val) => (val.trim() === '' ? 0 : Number(val)))
    .refine((val) => !isNaN(val) && Number.isInteger(val) && val >= 0 && val <= 20, 'Enter a gate count between 0 and 20'),
});

export type CalculatorFormData = z.infer<typeof calculatorSchema>;

const pricingData = {
  'Cedar (Most Common)': { min: 50, max: 90 },
  'Iron': { min: 40, max: 60 },
  'Pipe': { min: 30, max: 45 },
  'Pool Mesh': { min: 25, max: 35 },
  'Economy (Pine)': { min: 30, max: 40 },
};

// "Not sure yet" material prices across the residential ladder instead of
// pretending to a single material: pine floor ($30/lf) to cedar ceiling
// ($90/lf), from the same rate card. The results copy says so in plain
// words, and the lead records the material as "Not sure yet".
const NOT_SURE_MATERIAL = 'Not sure yet';
const NOT_SURE_PRICING = { min: 30, max: 90 };

const GATE_PRICE = 500;
const DEFAULT_NUM_GATES = 2;

export interface CalculatorResult {
  linear_feet: number;
  fence_material: CalculatorFormData['fence_material'];
  estimatedCost: { min: number; max: number };
  // The visitor-entered gate count behind the estimate, so the lead form
  // can pin the full summary (footage, material, gates) at the contact
  // step. Display only: the lead payload is built from the fields above.
  num_gates: number;
}

// The calculator's raw field values, as strings exactly as typed. The
// lead form owns a copy of these (form fix pack, Nov 30, 2026): the
// calculator unmounts when the visitor advances to the contact step, so
// any state kept only inside the calculator was destroyed and Back
// returned a blank footage field with no estimate. Values now live in
// the parent and are handed back in as initialValues on remount.
export interface CalculatorValues {
  linear_feet: string;
  fence_material: CalculatorFormData['fence_material'];
  num_gates: string;
}

interface FenceCalculatorProps {
  // null clears a previously reported estimate (footage removed, or the
  // visitor picked "Not sure" for footage), so a stale number can never
  // ride into a lead.
  onCalculate: (data: CalculatorResult | null) => void;
  // The visitor's entered values from the parent, restored on remount.
  initialValues?: CalculatorValues;
  // Reports every field change up to the parent so it can restore them.
  onValuesChange?: (values: CalculatorValues) => void;
  // Controlled "Not sure" footage toggle, owned by the parent for the
  // same unmount reason as the field values.
  feetUnknown?: boolean;
  // "Partial replacement" changes the footage question to the failing run.
  projectNeed?: string;
  // Reports the "Not sure" footage toggle so the lead form can show the
  // honest deferral line at the contact step instead of an estimate pin.
  onFeetUnknownChange?: (unknown: boolean) => void;
}

const FenceCalculator = ({ onCalculate, initialValues, onValuesChange, feetUnknown = false, projectNeed, onFeetUnknownChange }: FenceCalculatorProps) => {
  const onCalculateRef = useRef(onCalculate);
  const onValuesChangeRef = useRef(onValuesChange);
  const hasEstimateRef = useRef(false);

  useEffect(() => {
    onCalculateRef.current = onCalculate;
  }, [onCalculate]);

  useEffect(() => {
    onValuesChangeRef.current = onValuesChange;
  }, [onValuesChange]);

  // Ensure the form uses string type for linear_feet as input
  const form = useForm<{
    linear_feet: string;
    fence_material: CalculatorFormData['fence_material'];
    num_gates: string;
  }>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: {
      linear_feet: initialValues?.linear_feet ?? '',
      fence_material: initialValues?.fence_material ?? 'Cedar (Most Common)',
      num_gates: initialValues?.num_gates ?? String(DEFAULT_NUM_GATES),
    },
  });

  // Mirror every keystroke and choice up to the parent, which owns the
  // values across this component's unmount/remount cycle between steps.
  useEffect(() => {
    const subscription = form.watch((values) => {
      onValuesChangeRef.current?.({
        linear_feet: values.linear_feet ?? '',
        fence_material: (values.fence_material ?? 'Cedar (Most Common)') as CalculatorFormData['fence_material'],
        num_gates: values.num_gates ?? '',
      });
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const linearFeetString = form.watch('linear_feet');
  const fenceMaterial = form.watch('fence_material');
  const numGatesString = form.watch('num_gates');
  const materialNotSure = fenceMaterial === NOT_SURE_MATERIAL;

  useEffect(() => {
    const feetValue = Number(linearFeetString);
    const gatesValue = numGatesString && numGatesString.trim() !== '' ? Number(numGatesString) : 0;
    const gates = !isNaN(gatesValue) && gatesValue >= 0 ? gatesValue : 0;

    if (!feetUnknown && linearFeetString && !isNaN(feetValue) && feetValue > 0) {
      const materialPricing = materialNotSure ? NOT_SURE_PRICING : pricingData[fenceMaterial as keyof typeof pricingData];

      const minCost = (feetValue * materialPricing.min) + (gates * GATE_PRICE);
      const maxCost = (feetValue * materialPricing.max) + (gates * GATE_PRICE);

      hasEstimateRef.current = true;

      // Use the ref to get the latest onCalculate function
      onCalculateRef.current({
        linear_feet: feetValue,
        fence_material: fenceMaterial,
        estimatedCost: { min: minCost, max: maxCost },
        num_gates: gates
      });
    } else {
      if (hasEstimateRef.current) {
        hasEstimateRef.current = false;
        onCalculateRef.current(null);
      }
    }
  }, [linearFeetString, fenceMaterial, numGatesString, feetUnknown, materialNotSure]); // Removed onCalculate from dependencies

  const isPartial = projectNeed === 'Partial replacement';

  return (
    <div className="bg-white/50 backdrop-blur-sm rounded-lg p-6 shadow-lg">
      <h3 className="text-xl font-semibold mb-1">Estimate my fence cost</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Rough footage is fine. No phone number needed for the estimate.
      </p>

      <Form {...form}>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <FormField
            control={form.control}
            name="fence_material"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fence Material</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select material" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Cedar (Most Common)">Cedar (Most Common)</SelectItem>
                    <SelectItem value="Iron">Iron</SelectItem>
                    <SelectItem value="Pipe">Pipe</SelectItem>
                    <SelectItem value="Pool Mesh">Pool Mesh</SelectItem>
                    <SelectItem value="Economy (Pine)">Economy (Pine)</SelectItem>
                    <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="linear_feet"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{isPartial ? 'Linear Feet of the Section to Replace' : 'Linear Feet'}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder={isPartial ? 'Rough length of the failing section' : 'Enter linear feet'}
                    disabled={feetUnknown}
                    {...field}
                  />
                </FormControl>
                <button
                  type="button"
                  onClick={() => {
                    onFeetUnknownChange?.(!feetUnknown);
                  }}
                  aria-pressed={feetUnknown}
                  className={`mt-2 text-sm underline underline-offset-2 ${feetUnknown ? 'text-texas-terracotta font-medium' : 'text-muted-foreground'}`}
                >
                  {feetUnknown ? 'Actually, I can enter a rough number' : 'Not sure? Skip it and let the contractor measure'}
                </button>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="num_gates"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number of Gates</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    max={20}
                    step={1}
                    {...field}
                  />
                </FormControl>
                <p className="text-xs text-muted-foreground">
                  Counted in the estimate at $500 per gate. Most backyards need 2. Change it to match your yard.
                </p>
                <FormMessage />
              </FormItem>
            )}
          />
        </form>
      </Form>

      {/* Inputs only (estimate layout fix, Nov 30, 2026). The estimate
          panel, the results bridge, and the "Not sure" footage notice
          used to render here, below the inputs but still inside this
          card, which sits BEFORE the ZIP field, the timeline buttons,
          and the submit button in the lead form's flow. When footage
          produced an estimate, the panel inserted at this spot and
          pushed all three down the page. They now render in a slot at
          the very end of step 1 in LeadForm, after the submit button,
          driven by the same result this calculator reports through
          onCalculate, so nothing in the form can ever move. */}
    </div>
  );
};

export default FenceCalculator;
