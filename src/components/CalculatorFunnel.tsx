import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { toast } from '@/hooks/use-toast';
import { ServiceType } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { MapPin, Lock, ArrowRight, PencilRuler } from 'lucide-react';
import { useRecaptcha } from '@/hooks/useRecaptcha';
import SocialProof from '@/components/SocialProof';
import StickyEstimateBar from './StickyEstimateBar';
import { trackEvent } from '@/lib/analytics';

// Calculator funnel (Dec 8, 2026): every main site form slot now funnels
// to the drawing calculator. Chase's ruling: everything points at the
// tool, with one exception, a homeowner who does not want to draw can
// still send their details and get the contractor call. This component
// is both halves of that ruling:
//   1. The calculator entry: the established front door pattern (headline
//      "Draw your fence. See your estimate.", the fly-to-your-house
//      subcopy, the Design Your Fence button) deep linking to
//      /fence-calculator with the page's city carried in the query
//      string, which the calculator page passes through to the tool.
//   2. The no-draw escape: "Rather just talk to someone?" A short
//      callback form (name, mobile, optional email, ZIP, timeline
//      chips). It shows NO estimate, NO range, and NO pricing math of
//      any kind. Submissions write to public.leads through the same
//      insert path the site has always used, flagged in design_details
//      as { request_type: 'callback_no_draw' } and labeled in the
//      message field, so the lead watch and follow up can tell them
//      apart from calculator leads at a glance.
// Pages whose service is not residential fencing (commercial, gates,
// access control SEO pages) never showed the typed estimator either;
// for them the entry is omitted and the card is the callback form
// alone. Courts pages keep LeadForm: the calculator does not price
// courts and their locked builder copy lives there.
// The legacy typed estimator this replaces (LeadForm + FenceCalculator,
// range output, $500 gate, hardcoded 2 gate default) survives only on
// the staged paid test pages /lp/estimate and /lp/estimate-b, which are
// a deliberate control arm and out of scope for this change.

const formSchema = z.object({
  zipCode: z.string().min(5, {
    message: 'Valid ZIP code is required'
  }),
  name: z.string().min(2, {
    message: 'Name is required'
  }),
  // Email is optional on the callback path. The leads table requires a
  // value in the column, so a blank email is stored as an empty string;
  // the phone number is the contact channel this form promises.
  email: z.string().optional().refine(
    (val) => !val || val.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
    { message: 'Valid email is required' }
  ),
  phone: z.string().min(10, {
    message: 'Phone number must be at least 10 digits'
  }).max(15).refine(val => /^[\d\s\-()+ ]+$/.test(val), {
    message: 'Please enter a valid phone number'
  }),
  // The timeline is always the visitor's own choice. It is never
  // preselected or defaulted (owner ruling, Nov 25, 2026), and the
  // callback form keeps that rule.
  preferred_timeline: z.enum(['ASAP', 'Within 1 Month', 'Within 3 Months', 'Just Researching'], {
    required_error: 'Please select your preferred timeline'
  }),
  website: z.string()
});

// Timeline choices, values matching the preferred_timeline enum. Same
// options and chip styling the legacy form used.
const TIMELINE_OPTIONS = [
  { value: 'ASAP', label: 'ASAP' },
  { value: 'Within 1 Month', label: 'Within 1 Month' },
  { value: 'Within 3 Months', label: 'Within 3 Months' },
  { value: 'Just Researching', label: 'Just Researching' }
] as const;

const CALL_LINE = 'Your contractor will call within one business day to schedule your free measurement.';

interface CalculatorFunnelProps {
  city?: string;
  // 'cta' renders a compact card that funnels onward (calculator link
  // first, callback scroll second) instead of a second full block,
  // mirroring the legacy form's bottom slot behavior.
  variant?: 'default' | 'cta';
  className?: string;
  service_type?: ServiceType;
  // Hero instances on rebuilt pages render the sticky mobile bar.
  stickyBar?: boolean;
  stickyLabel?: string;
  // Full source URL override for lead attribution, same convention as
  // the legacy form.
  sourcePage?: string;
  // Entry pitch opt-out (Dec 16, 2026): the default variant normally
  // renders the calculator entry above the form (the terracotta
  // header block and the Design Your Fence block). On the homepage,
  // whose hero is now the tool itself, that pitch would repeat the
  // page above it, so the homepage's form section passes
  // entryPitch={false} and the card renders the callback form alone.
  // The default stays true and every existing usage renders exactly
  // as before; this prop changes nothing unless a caller opts out.
  entryPitch?: boolean;
}

const CalculatorFunnel = ({
  city = 'DFW',
  variant = 'default',
  className = '',
  service_type,
  stickyBar,
  stickyLabel,
  sourcePage,
  entryPitch = true
}: CalculatorFunnelProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // The drawing calculator prices residential fences. Pages that preset
  // any other service never offered an estimator, so their card is the
  // callback form alone.
  const showCalculatorEntry = !service_type || service_type === ServiceType.ResidentialFencing;

  // City context rides in the query string. The calculator page passes
  // its full query string through to the tool, and the tool records it
  // on the lead row, so a calculator lead from a city page carries the
  // city the same way form leads always have.
  const isSpecificCity = city !== 'DFW' && city !== 'Dallas Fort Worth';
  const calculatorHref = isSpecificCity
    ? `/fence-calculator?city=${encodeURIComponent(city)}`
    : '/fence-calculator';

  const {
    executeV3,
    initV2,
    getV2Response,
    resetV2,
    showV2Captcha,
    setShowV2Captcha,
    isV3Loaded
  } = useRecaptcha();

  const [v2ContainerId] = useState(`recaptcha-cb-${Math.random().toString(36).substring(7)}`);

  useEffect(() => {
    if (showV2Captcha) {
      initV2(v2ContainerId);
    }
  }, [showV2Captcha, initV2, v2ContainerId]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      zipCode: '',
      name: '',
      email: '',
      phone: '',
      preferred_timeline: undefined,
      website: ''
    },
    mode: 'onSubmit'
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      if (values.website) {
        console.log('Honeypot triggered - likely bot submission');
        return;
      }

      if (!isV3Loaded) {
        console.log('Waiting for reCAPTCHA to load...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        if (!isV3Loaded) {
          throw new Error('reCAPTCHA failed to load. Please refresh the page and try again.');
        }
      }
      const {
        token: v3Token,
        score
      } = await executeV3('lead_submission');
      let v2Token = null;
      if (score < 0.5) {
        setShowV2Captcha(true);
        const maxAttempts = 30;
        let attempts = 0;
        while (!v2Token && attempts < maxAttempts) {
          v2Token = getV2Response();
          if (!v2Token) {
            await new Promise(resolve => setTimeout(resolve, 1000));
            attempts++;
          }
        }
        if (!v2Token) {
          throw new Error('Please complete the reCAPTCHA verification to submit the form.');
        }
      }
      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: {
          v3Token,
          v2Token
        }
      });
      if (verifyResponse.error) {
        console.error('Verification error:', verifyResponse.error);
        throw new Error('Security verification failed. Please try again.');
      }
      const verifyResult = verifyResponse.data;
      if (!verifyResult?.success) {
        console.error('Verification failed:', verifyResult);
        throw new Error('Security verification failed. Please try again.');
      }

      // Same payload keys the legacy form writes, minus every estimate
      // field: a callback request has no footage, no material, and no
      // price. The no-draw flag rides in design_details, the jsonb
      // column the calculator already uses for funnel detail, and as a
      // labeled first line in the message, the site's existing
      // convention for answers that have no column of their own.
      const leadData: Record<string, unknown> = {
        name: values.name,
        email: (values.email ?? '').trim(),
        phone: values.phone,
        address: '',
        service_type: service_type ?? ServiceType.ResidentialFencing,
        preferred_timeline: values.preferred_timeline,
        message: 'Callback request (no drawing).',
        city: city,
        zip_code: values.zipCode,
        recaptcha_v3_token: v3Token,
        recaptcha_v3_score: verifyResult.score,
        recaptcha_v2_token: v2Token,
        design_details: { request_type: 'callback_no_draw' }
      };
      // Lifecycle capture, same as the legacy form. Best effort only.
      try {
        const params = new URLSearchParams(window.location.search);
        leadData.source_page = sourcePage ?? window.location.pathname;
        leadData.utm_source = params.get('utm_source') || undefined;
        leadData.utm_medium = params.get('utm_medium') || undefined;
        leadData.utm_campaign = params.get('utm_campaign') || undefined;
      } catch {
        // Lifecycle capture never blocks a submission.
      }

      const { error: submitError } = await supabase.from('leads').insert(leadData as never);
      if (submitError) {
        console.error('Lead submission error:', submitError);
        throw new Error('Failed to submit form. Please try again.');
      }
      trackEvent('generate_lead', {
        city,
        service_type: service_type ?? ServiceType.ResidentialFencing,
        project_type: 'callback_no_draw'
      });
      form.reset();
      setIsSuccess(true);
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to submit form. Please try again.",
        variant: "destructive"
      });
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 820);
    } finally {
      setIsSubmitting(false);
      if (showV2Captcha) {
        resetV2();
        setShowV2Captcha(false);
      }
    }
  };

  const formClasses = `glass-card p-6 md:p-8 ${isShaking ? 'animate-shake' : ''} ${className}
    bg-white bg-opacity-95 backdrop-blur-sm shadow-xl`;

  const buttonBaseClasses = "w-full bg-texas-terracotta hover:bg-texas-earth text-white flex items-center justify-center transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]";

  const scrollToPrimaryForm = () => {
    document.querySelector('[data-lead-form="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const trackCalculatorClick = () => {
    trackEvent('calculator_entry_click', { city });
  };

  if (isSuccess) {
    return <div className={formClasses}>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Your request is in</h2>
          <p className="text-gray-600 mb-6">{CALL_LINE}</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <h3 className="font-bold mb-4">What happens next:</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="mr-2">1.</span>
              <span>{CALL_LINE} On that call he goes over your details and sets the time, nothing more.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">2.</span>
              <span>He measures your fence line and gives you a free, written, itemized quote that spells out gates, removal, and any required permit.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">3.</span>
              <span>The written number is yours to keep whether you build or not. You decide.</span>
            </li>
          </ul>
        </div>

        <div className="text-center text-gray-600">
          <p className="mb-2">No robocalls, no selling your number, no pressure to sign anything.</p>
          <p>Every matched contractor backs the work with a one-year workmanship warranty in writing.</p>
        </div>
      </div>;
  }

  // Bottom-of-page slot: not a second form. The card funnels onward,
  // the calculator link first and the page's callback form one scroll
  // away, mirroring the legacy form's cta behavior.
  if (variant === 'cta') {
    return (
      <div className={`glass-card p-6 md:p-8 bg-white bg-opacity-95 backdrop-blur-sm shadow-xl ${className}`}>
        {showCalculatorEntry ? (
          <>
            <h2 className="text-2xl font-bold mb-2">Draw your fence. See your estimate.</h2>
            <p className="text-muted-foreground mb-6">
              Enter your address and we fly to your house. Trace the fence line on your actual yard and see one price at the rate shown.
            </p>
            <a href={calculatorHref} onClick={trackCalculatorClick} className={`${buttonBaseClasses} rounded-md px-4 py-3 font-medium`}>
              Design Your Fence
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <p className="text-center text-sm text-muted-foreground mt-4">
              No sign up. No email. No phone number. See your estimate.
            </p>
            <p className="text-center text-sm text-muted-foreground mt-3">
              Rather just talk to someone?{' '}
              <button type="button" onClick={scrollToPrimaryForm} className="underline underline-offset-2 hover:text-texas-terracotta">
                Request a callback instead
              </button>
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-2">Request your free measurement</h2>
            <p className="text-muted-foreground mb-6">Tell us about the project. No obligation.</p>
            <Button type="button" onClick={scrollToPrimaryForm} className={buttonBaseClasses}>
              Request my free measurement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Free. No obligation. {CALL_LINE}
            </p>
          </>
        )}
      </div>
    );
  }

  return <>
      <div className={`${formClasses} scroll-mt-28`} id="quote" ref={formRef} data-lead-form="true">
        {entryPitch && (
          <div className="rounded-t-xl bg-texas-terracotta text-white p-6 -mx-6 -mt-6 md:-mx-8 md:-mt-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              {showCalculatorEntry ? 'Draw your fence. See your estimate.' : 'Request your free measurement'}
            </h2>
            <p className="text-white/90">
              {showCalculatorEntry
                ? 'Enter your address and we fly to your house. Trace the fence line on your actual yard, try cedar, pine, or iron, and see your estimate update as you build.'
                : 'Tell us about the project. No obligation.'}
            </p>
          </div>
        )}

        {entryPitch && showCalculatorEntry && (
          <div className="pt-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your drawing becomes your estimate: footage, materials, and gates, priced line by line at the rate shown. No sign up, no email, and no phone number to see it.
            </p>
            <a href={calculatorHref} onClick={trackCalculatorClick} className={`${buttonBaseClasses} rounded-md px-4 py-3 font-medium mt-4`}>
              <PencilRuler className="mr-2 h-4 w-4" />
              Design Your Fence
            </a>
            <p className="text-center text-sm text-muted-foreground mt-4">
              No sign up. No email. No phone number. See your estimate.
            </p>

            <div className="flex items-center gap-4 mt-8 mb-2">
              <div className="h-px flex-1 bg-secondary" />
              <span className="text-sm font-medium text-foreground">Rather just talk to someone?</span>
              <div className="h-px flex-1 bg-secondary" />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Skip the drawing. Send your details and your contractor calls you.
            </p>
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-6">
            <div className="hidden" aria-hidden="true">
              <FormField control={form.control} name="website" render={({
              field
            }) => <FormItem>
                    <FormControl>
                      <Input {...field} tabIndex={-1} autoComplete="off" />
                    </FormControl>
                  </FormItem>} />
            </div>

            <FormField control={form.control} name="name" render={({
            field
          }) => <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" autoComplete="name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />

            <FormField control={form.control} name="phone" render={({
            field
          }) => <FormItem>
                    <FormLabel>Mobile phone</FormLabel>
                    <FormControl>
                      <Input placeholder="Your phone number" autoComplete="tel" {...field} />
                    </FormControl>
                    <div className="mt-1 text-sm text-muted-foreground">
                      Your contractor calls this number within one business day to schedule your free measurement. It goes to that one contractor only.
                    </div>
                    <FormMessage />
                  </FormItem>} />

            <FormField control={form.control} name="email" render={({
            field
          }) => <FormItem>
                    <FormLabel>Email (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Your email address" autoComplete="email" {...field} />
                    </FormControl>
                    <div className="mt-1 text-sm text-muted-foreground">
                      Your written quote goes here. No spam, ever.
                    </div>
                    <FormMessage />
                  </FormItem>} />

            <FormField control={form.control} name="zipCode" render={({
            field
          }) => <FormItem>
                    <FormLabel>What's your ZIP code?</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter ZIP code" inputMode="numeric" autoComplete="postal-code" {...field} />
                    </FormControl>
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <span>Your ZIP routes your request to the contractor who covers your area</span>
                      <MapPin className="h-4 w-4 shrink-0" />
                    </div>
                    <FormMessage />
                  </FormItem>} />

            <FormField control={form.control} name="preferred_timeline" render={({
            field
          }) => <FormItem>
                    <FormLabel>Preferred Timeline</FormLabel>
                    <div className="grid grid-cols-2 gap-2">
                      {TIMELINE_OPTIONS.map(option => (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={field.value === option.value}
                          onClick={() => { field.onChange(option.value); form.clearErrors('preferred_timeline'); }}
                          className={`h-[48px] px-3 rounded-md border text-sm font-medium transition-colors ${
                            field.value === option.value
                              ? 'bg-texas-terracotta text-white border-texas-terracotta'
                              : 'bg-white text-foreground border-input hover:border-texas-terracotta'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>} />

            <Button type="submit" disabled={isSubmitting} className={buttonBaseClasses}>
              Request my free measurement
              <Lock className="ml-2 h-4 w-4" />
            </Button>

            <p className="text-center text-sm text-foreground mt-2">
              Free. No obligation. {CALL_LINE}
            </p>

            <p className="text-center text-sm text-muted-foreground mt-4">
              By submitting this form, you consent to receive calls, texts, and emails about your fence request from a local fence provider. Your information is secure. Reply STOP to unsubscribe.{' '}
              <a href="/terms-and-conditions" className="underline hover:text-texas-terracotta">
                View Full Terms
              </a>
            </p>

            {showV2Captcha && <div className="flex justify-center my-4">
                <div id={v2ContainerId}></div>
              </div>}
          </form>
        </Form>
      </div>
      <div className="mt-4">
        <SocialProof />
      </div>
      {stickyBar && (
        <StickyEstimateBar
          label={stickyLabel ?? 'Estimate my fence cost'}
          city={city}
          formRef={formRef}
        />
      )}
    </>;
};

export default CalculatorFunnel;
