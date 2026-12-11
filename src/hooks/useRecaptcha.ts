import { useEffect, useCallback, useState, useRef } from 'react';
import { env } from '@/lib/env';

// reCAPTCHA Enterprise keys
const RECAPTCHA_V2_KEY = '6LcFewkrAAAAAA_wOLvhaJDi81i_-Y6_-ONwIpnz';
const RECAPTCHA_V3_KEY = '6LeEdQkrAAAAAI1P7Tj_bNCck6aXpH9cZxFszIA2';

declare global {
  interface Window {
    grecaptcha: {
      enterprise: {
        ready: (callback: () => void) => void;
        execute: (siteKey: string, options: { action: string }) => Promise<string>;
        render: (element: string | HTMLElement, options: any) => number;
        getResponse: (widgetId?: number) => string;
        reset: (widgetId?: number) => void;
      };
    };
    onRecaptchaLoad?: () => void;
  }
}

// Lazy loader: the Enterprise script used to be a synchronous <script> in
// index.html, which blocked first render on every page of the site. It is now
// injected (async) only on pages that mount a form using this hook, and
// execute/init await the same shared load promise.
let recaptchaLoadPromise: Promise<void> | null = null;

function ensureRecaptchaLoaded(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.grecaptcha?.enterprise) return Promise.resolve();
  if (!recaptchaLoadPromise) {
    recaptchaLoadPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/enterprise.js?render=${RECAPTCHA_V3_KEY}`;
      script.async = true;
      script.onload = () => {
        const started = Date.now();
        const poll = setInterval(() => {
          if (window.grecaptcha?.enterprise) {
            clearInterval(poll);
            window.grecaptcha.enterprise.ready(() => resolve());
          } else if (Date.now() - started > 10000) {
            clearInterval(poll);
            reject(new Error('reCAPTCHA Enterprise failed to load'));
          }
        }, 100);
      };
      script.onerror = () => reject(new Error('reCAPTCHA Enterprise failed to load'));
      document.head.appendChild(script);
    });
  }
  return recaptchaLoadPromise;
}

export function useRecaptcha() {
  const [v2WidgetId, setV2WidgetId] = useState<number | null>(null);
  const [showV2Captcha, setShowV2Captcha] = useState(false);
  const [isV3Loaded, setIsV3Loaded] = useState(false);

  // Initialize Enterprise reCAPTCHA (lazy, non-blocking)
  useEffect(() => {
    let cancelled = false;
    ensureRecaptchaLoaded()
      .then(() => {
        if (!cancelled) {
          console.log('reCAPTCHA Enterprise ready');
          setIsV3Loaded(true);
        }
      })
      .catch((error) => console.error('reCAPTCHA Enterprise load error:', error));
    return () => {
      cancelled = true;
    };
  }, []);

  const executeV3 = useCallback(async (action: string): Promise<{ token: string; score: number }> => {
    await ensureRecaptchaLoaded();
    if (!window.grecaptcha?.enterprise) {
      throw new Error('reCAPTCHA Enterprise not loaded');
    }

    try {
      console.log('Executing reCAPTCHA v3 Enterprise...');
      const token = await window.grecaptcha.enterprise.execute(RECAPTCHA_V3_KEY, { action });
      console.log('reCAPTCHA v3 Enterprise execution successful');
      return { token, score: 0.9 }; // Score will be determined server-side
    } catch (error) {
      console.error('reCAPTCHA v3 Enterprise execution error:', error);
      throw new Error('Failed to execute reCAPTCHA v3');
    }
  }, []);

  const initV2 = useCallback((containerId: string) => {
    ensureRecaptchaLoaded()
      .then(() => {
        if (!window.grecaptcha?.enterprise) {
          console.error('reCAPTCHA Enterprise not loaded');
          return;
        }

        try {
          console.log('Initializing reCAPTCHA v2 Enterprise...');
          const widgetId = window.grecaptcha.enterprise.render(containerId, {
            sitekey: RECAPTCHA_V2_KEY,
            callback: () => {
              console.log('reCAPTCHA v2 callback executed');
              setShowV2Captcha(false);
            }
          });
          setV2WidgetId(widgetId);
          console.log('reCAPTCHA v2 initialized successfully');
        } catch (error) {
          console.error('Failed to initialize reCAPTCHA v2:', error);
        }
      })
      .catch((error) => console.error('reCAPTCHA Enterprise load error:', error));
  }, []);

  const getV2Response = useCallback((): string | null => {
    if (!window.grecaptcha?.enterprise || v2WidgetId === null) {
      console.error('reCAPTCHA v2 not initialized');
      return null;
    }

    try {
      const response = window.grecaptcha.enterprise.getResponse(v2WidgetId);
      console.log('Got reCAPTCHA v2 response:', response ? 'success' : 'empty');
      return response;
    } catch (error) {
      console.error('Failed to get reCAPTCHA v2 response:', error);
      return null;
    }
  }, [v2WidgetId]);

  const resetV2 = useCallback(() => {
    if (!window.grecaptcha?.enterprise || v2WidgetId === null) return;

    try {
      window.grecaptcha.enterprise.reset(v2WidgetId);
      console.log('reCAPTCHA v2 reset successful');
    } catch (error) {
      console.error('Failed to reset reCAPTCHA v2:', error);
    }
  }, [v2WidgetId]);

  return {
    executeV3,
    initV2,
    getV2Response,
    resetV2,
    showV2Captcha,
    setShowV2Captcha,
    isV3Loaded
  };
}
