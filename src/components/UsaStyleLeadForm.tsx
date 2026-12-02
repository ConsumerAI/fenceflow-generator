import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from "sonner";
import { ArrowRight, Users, MapPin, CalendarDays, Check, Lock, Clock } from 'lucide-react';
import { supabaseInstance } from "@/lib/supabase";
import type { Lead, ServiceType } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";

// Landing page variant B for the Facebook funnel A/B test (Dec 2, 2026).
// Variant A (/lp/estimate) runs the site's calculator form; this variant
// replicates the step flow of the fencecompaniesusa.com form Chase
// prefers (ZIP only, then project type and timeline, then contact
// details, then a success screen), rebuilt in this codebase's
// conventions. The USA form's fabricated social proof does NOT carry
// over: every claim-bearing line was swapped for the locked Texas
// wording or removed, and the factory claims gate is the arbiter.
//
// Lead wiring matches the USA pre-flight mapping proven Dec 1, 2026:
// project address to address, project type to service_type, timeline to
// preferred_timeline, details to message, ZIP to zip_code, city derived
// from the project address, source_page the full landing page URL plus
// standard UTM capture. No linear feet, no material, no estimate quote:
// that absence is the point of the test. No reCAPTCHA, matching the USA
// form this variant replicates.

const SOURCE_PAGE = 'https://fencestexas.com/lp/estimate-b';

// The shared leads table requires a city, but this form never asks for
// one directly, so the city is parsed out of the free-text project
// address (same helper as the USA wiring, Dec 1, 2026). Falls back to
// "Unknown" when the address carries no readable city segment.
const deriveCityFromAddress = (addr: string): string => {
  const withState = addr.match(/,\s*([^,]+?)\s*,\s*[A-Za-z]{2}\b/);
  if (withState) return withState[1].trim();
  const parts = addr.split(',').map(p => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    const last = parts[parts.length - 1]
      .replace(/\b[A-Za-z]{2}\s*\d{5}(-\d{4})?\s*$/, '')
      .replace(/\b\d{5}(-\d{4})?\s*$/, '')
      .trim();
    if (last) return last;
    return parts[parts.length - 2];
  }
  return 'Unknown';
};

const UsaStyleLeadForm = () => {
  const [step, setStep] = useState(1);
  const [zipCode, setZipCode] = useState('');
  const [projectType, setProjectType] = useState('');
  const [timeline, setTimeline] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const trackedStartRef = useRef(false);

  const handleSubmitZip = (e: React.FormEvent) => {
    e.preventDefault();
    if (zipCode.length === 5 && /^\d+$/.test(zipCode)) {
      if (!trackedStartRef.current) {
        trackedStartRef.current = true;
        trackEvent('lead_form_start', { city: 'DFW', form_variant: 'lp_b' });
      }
      setStep(2);
      setShowErrors(false);
    } else {
      setShowErrors(true);
      toast.error("Please enter a valid 5-digit ZIP code");
    }
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectType && timeline) {
      setStep(3);
      setShowErrors(false);
    } else {
      setShowErrors(true);
      toast.error("Please complete all required fields");
    }
  };

  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();

    if (name && phone && email && address) {
      setIsSubmitting(true);

      try {
        const derivedCity = deriveCityFromAddress(address);
        const leadData: Lead = {
          name: name,
          email: email,
          phone: phone,
          address: address,
          service_type: projectType as ServiceType,
          preferred_timeline: timeline as Lead['preferred_timeline'],
          message: projectDetails,
          city: derivedCity,
          zip_code: zipCode,
          source_page: SOURCE_PAGE,
        };
        // Standard UTM capture from the landing URL, the same lifecycle
        // capture the Texas form performs. Best effort: it never blocks
        // a submission.
        try {
          const params = new URLSearchParams(window.location.search);
          leadData.utm_source = params.get('utm_source') || undefined;
          leadData.utm_medium = params.get('utm_medium') || undefined;
          leadData.utm_campaign = params.get('utm_campaign') || undefined;
        } catch {
          // Attribution is best effort only.
        }

        const { success, error: submitError } = await supabaseInstance.submitLead(leadData);

        if (!success || submitError) {
          console.error("Error submitting lead:", submitError);
          toast.error("There was an error submitting your information. Please try again.");
          setIsSubmitting(false);
          return;
        }

        // Form submitted successfully
        trackEvent('generate_lead', {
          city: derivedCity,
          service_type: projectType,
          form_variant: 'lp_b'
        });
        setStep(4);
        setShowErrors(false);
        toast.success("Your information has been submitted successfully!");
      } catch (error) {
        console.error("Unexpected error:", error);
        toast.error("An unexpected error occurred. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setShowErrors(true);
      toast.error("Please complete all required fields");
    }
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValidPhone = (phone: string) => {
    return /^\d{10}$/.test(phone.replace(/\D/g, ''));
  };

  const projectTypes = [
    'Residential Fencing',
    'Commercial Fencing',
    'Farm & Ranch',
    'Athletic Courts and Sports Facilities',
    'Security',
    'Gate & Entry Systems'
  ];

  const timelineOptions = ['ASAP', 'Within 1 Month', 'Within 3 Months', 'Just Researching'];

  return <div className="bg-white rounded-xl shadow-xl overflow-hidden scroll-mt-28" data-lead-form="true">
      <div className="bg-texas-terracotta text-white p-4 text-center">
        <h3 className="font-bold text-xl">Get My Free Estimate</h3>
        <p className="text-sm opacity-90 mt-1">Takes about a minute to complete</p>
      </div>

      <div className="w-full bg-gray-200 h-2 relative">
        <div className="bg-texas-terracotta h-full transition-all duration-500" style={{
        width: step === 1 ? '33%' : step === 2 ? '66%' : step === 3 ? '90%' : '100%'
      }}></div>
      </div>

      <div className="p-6">
        {step === 1 && <form onSubmit={handleSubmitZip} className="space-y-4">
            <div className="flex items-center bg-texas-terracotta/10 p-3 rounded-lg text-sm text-texas-earth">
              <Users className="h-5 w-5 mr-2 text-texas-terracotta" />
              <span>Your request goes to one local contractor, not a list</span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                What's your ZIP code?
              </label>
              <Input type="text" placeholder="Enter ZIP code" maxLength={5} className={`w-full ${showErrors ? 'border-red-500 animate-shake' : ''}`} value={zipCode} onChange={e => setZipCode(e.target.value)} />
              {showErrors && <p className="text-sm text-red-500 mt-1">Please enter a valid 5-digit ZIP code</p>}
              <p className="text-sm text-gray-500 mt-1 my-0 py-[5px] flex items-center">
                Your ZIP code helps us route your request to the right local contractor
                <MapPin className="ml-2 h-4 w-4 text-texas-terracotta" />
              </p>
            </div>

            <Button type="submit" className="w-full">
              View Fence Options <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <div className="flex items-center justify-center text-xs text-gray-500 pt-2 py-0">
              🔒 Secure &amp; Confidential
            </div>
          </form>}

        {step === 2 && <form onSubmit={handleSubmitDetails} className="space-y-4">
            <div className="flex items-center bg-texas-terracotta/10 p-3 rounded-lg text-sm text-texas-earth mb-4">
              <Users className="h-5 w-5 mr-2 text-texas-terracotta" />
              <span>Your request goes to one local contractor, not a list</span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                What type of project do you need?
              </label>
              <select
                className={`w-full rounded-md border ${showErrors && !projectType ? 'border-red-500' : 'border-gray-300'} p-2`}
                value={projectType}
                onChange={e => setProjectType(e.target.value)}
              >
                <option value="">Select project type</option>
                {projectTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
              {showErrors && !projectType && <p className="text-sm text-red-500 mt-1">Please select a project type</p>}
              <p className="text-sm text-gray-500 mt-1">
                This helps your contractor show up ready for your project
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preferred Timeline
                <CalendarDays className="ml-2 h-4 w-4 text-texas-terracotta" />
              </label>
              <select className={`w-full rounded-md border ${showErrors && !timeline ? 'border-red-500' : 'border-gray-300'} p-2`} value={timeline} onChange={e => setTimeline(e.target.value)}>
                <option value="">Select timeline</option>
                {timelineOptions.map(option => <option key={option} value={option}>{option}</option>)}
              </select>
              {showErrors && !timeline && <p className="text-sm text-red-500 mt-1">Please select a timeline</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Details (Optional)
              </label>
              <p className="text-sm text-gray-700 mb-2">
                Tell us about your project
              </p>
              <Textarea placeholder="Describe your fence project here..." className="w-full min-h-[80px] resize-none overflow-hidden placeholder:text-gray-400/60" rows={2} value={projectDetails} onChange={e => {
            e.target.style.height = 'inherit';
            e.target.style.height = `${e.target.scrollHeight}px`;
            setProjectDetails(e.target.value);
          }} />
              <p className="text-sm text-gray-500 mt-2">
                Consider: design, materials, specific needs (ie. block a nosy neighbor, increase security, commercial property, sports court)
              </p>
            </div>

            <Button type="submit" className="w-full">
              Save Project &amp; Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <div className="text-center text-sm text-gray-600">
              You are almost there. One more step after this.
            </div>
          </form>}

        {step === 3 && <form onSubmit={handleSubmitContact} className="space-y-4">
            <div className="flex items-center bg-texas-terracotta/10 p-3 rounded-lg text-sm text-texas-earth">
              <Users className="h-5 w-5 mr-2 text-texas-terracotta" />
              <span>Your request goes to one local contractor, not a list</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <Input type="text" placeholder="Name" className={`w-full text-sm placeholder:text-gray-500/50 ${showErrors && !name ? 'border-red-500 animate-shake' : ''}`} value={name} onChange={e => setName(e.target.value)} />
                {showErrors && !name && <p className="text-sm text-red-500 mt-1">Please enter your name</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <Input type="tel" placeholder="Best number for your contractor to reach you" className={`w-full text-sm placeholder:text-gray-500/50 ${showErrors && (!phone || !isValidPhone(phone)) ? 'border-red-500 animate-shake' : ''}`} value={phone} onChange={e => setPhone(e.target.value)} />
                {showErrors && (!phone || !isValidPhone(phone)) && <p className="text-sm text-red-500 mt-1">Please enter a valid phone number</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <Input type="email" placeholder="Email for your quote..." className={`w-full text-sm placeholder:text-gray-500/50 ${showErrors && (!email || !isValidEmail(email)) ? 'border-red-500 animate-shake' : ''}`} value={email} onChange={e => setEmail(e.target.value)} />
              {showErrors && (!email || !isValidEmail(email)) && <p className="text-sm text-red-500 mt-1">Please enter a valid email address</p>}
              <p className="text-sm text-gray-500 mt-1">No spam, ever. We Promise.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Address
              </label>
              <Input type="text" placeholder="Address where fence is needed..." className={`w-full text-sm placeholder:text-gray-500/50 ${showErrors && !address ? 'border-red-500 animate-shake' : ''}`} value={address} onChange={e => setAddress(e.target.value)} />
              {showErrors && !address && <p className="text-sm text-red-500 mt-1">Please enter the project address</p>}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>Processing...</>
              ) : (
                <>Get My Free Estimate <Lock className="ml-2 h-4 w-4" /></>
              )}
            </Button>

            <div className="text-center text-sm space-y-2">
              <p className="text-gray-600 flex items-center justify-center">
                <Clock className="h-4 w-4 mr-2" />
                Your contractor calls this number within one business day to schedule your free measurement. It goes to that one contractor only.
              </p>
              <p className="text-xs text-gray-500">
                By submitting this form, you consent to receive calls, texts, and emails about
                your fence request from a local fence provider. Your information is secure.
                Reply STOP to unsubscribe. <Link to="/terms-and-conditions" className="underline">View Full Terms</Link>
              </p>
            </div>
          </form>}

        {step === 4 && <div className="text-center py-4 px-4">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Check className="h-7 w-7 text-green-500" />
          </div>

          <div className="space-y-4 max-w-[500px] mx-auto">
            <div>
              <h3 className="text-xl font-bold text-texas-earth mb-1 flex items-center justify-center gap-2">
                Your free estimate request is in
              </h3>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg text-left">
              <h4 className="text-base font-semibold mb-3 text-center">What happens next:</h4>
              <ol className="space-y-2">
                <li className="flex gap-1">
                  <span className="font-medium">1.</span>
                  <span className="text-sm">Your contractor calls within one business day to schedule your free measurement.</span>
                </li>
                <li className="flex gap-1">
                  <span className="font-medium">2.</span>
                  <span className="text-sm">At the measurement you get an exact written price for your project.</span>
                </li>
                <li className="flex gap-1">
                  <span className="font-medium">3.</span>
                  <span className="text-sm">New work carries a one year workmanship warranty in writing.</span>
                </li>
              </ol>
            </div>

            <div className="text-gray-600 text-xs text-center">
              <p>Answer calls from local numbers in the next few days so you do not miss your contractor.</p>
            </div>
          </div>
        </div>}

      </div>

      <div className="bg-texas-terracotta/10 p-4 flex items-center justify-center text-sm text-texas-earth">
        <span>Free estimate. Free measurement. One contractor call.</span>
      </div>
    </div>;
};

export default UsaStyleLeadForm;
