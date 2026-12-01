'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Script from 'next/script';

const CONSENT_KEY = 'calcpilot_cookie_consent';
const CONSENT_EVENT = 'calcpilot-consent-change';

function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getConsentSnapshot(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(CONSENT_KEY);
}

function getServerSnapshot(): string | null {
  return 'ssr';
}

export function setCookieConsent(value: 'granted' | 'denied') {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CONSENT_KEY, value);
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function useCookieConsent() {
  return useSyncExternalStore(subscribeConsent, getConsentSnapshot, getServerSnapshot);
}

export default function AnalyticsAndConsent() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID?.trim();
  const hasThirdPartyScripts = Boolean(gaId || adsenseId);

  const consent = useCookieConsent();
  const [dismissed, setDismissed] = useState(false);

  if (!hasThirdPartyScripts) {
    return null;
  }

  const showBanner = consent === null && !dismissed;

  return (
    <>
      {consent === 'granted' && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}

      {consent === 'granted' && adsenseId && (
        <Script
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-label="Cookie and analytics consent"
          className="fixed bottom-4 left-4 right-4 z-50 max-w-2xl mx-auto bg-white border border-[#e8ebef] rounded-[10px] p-4 shadow-[0_4px_16px_rgba(35,42,52,0.12)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[13px] leading-[19px] text-[#455363]">
              CalcPilot runs all calculations locally in your browser. We use optional
              cookies only for analytics and advertising if you consent.{' '}
              <Link href="/privacy" className="text-[#076a50] underline hover:text-[#055540]">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  setCookieConsent('denied');
                  setDismissed(true);
                }}
                className="px-3.5 py-1.5 rounded-[8px] border border-[#e8ebef] text-[13px] font-medium text-[#455363] hover:bg-[#f8fafb] transition-colors"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => {
                  setCookieConsent('granted');
                  setDismissed(true);
                }}
                className="px-3.5 py-1.5 rounded-[8px] bg-[#076a50] text-[13px] font-medium text-white hover:bg-[#055540] transition-colors"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
