'use client';

import { useCookieConsent, setCookieConsent } from './AnalyticsAndConsent';

export default function PrivacyConsentControls() {
  const gaEnabled = Boolean(process.env.NEXT_PUBLIC_GA_ID?.trim());
  const adsenseEnabled = Boolean(process.env.NEXT_PUBLIC_ADSENSE_ID?.trim());
  const consent = useCookieConsent();

  if (!gaEnabled && !adsenseEnabled) {
    return (
      <div className="p-4 rounded-[9px] bg-[#e7eeea] border border-[#076a50]/20 text-[13px] text-[#232a34]">
        <strong>Current Status:</strong> Optional analytics and advertising scripts are{' '}
        <strong>not active</strong> on this deployment. No analytics or advertising cookies
        are currently set by CalcPilot.
      </div>
    );
  }

  return (
    <div className="p-4 rounded-[9px] bg-[#f8fafb] border border-[#e8ebef] space-y-3">
      <div className="text-[13px] text-[#232a34]">
        <strong>Your Current Cookie Preference:</strong>{' '}
        <span className="font-semibold text-[#076a50]">
          {consent === 'granted'
            ? 'Accepted (Analytics/Ads enabled)'
            : consent === 'denied'
            ? 'Declined (Essential only)'
            : 'Not set yet'}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCookieConsent('granted')}
          className="px-3.5 py-1.5 rounded-[8px] bg-[#076a50] text-white text-[13px] font-medium hover:bg-[#055540] transition-colors"
        >
          Accept Optional Cookies
        </button>
        <button
          type="button"
          onClick={() => setCookieConsent('denied')}
          className="px-3.5 py-1.5 rounded-[8px] border border-[#e8ebef] bg-white text-[#455363] text-[13px] font-medium hover:bg-[#f8fafb] transition-colors"
        >
          Decline Optional Cookies
        </button>
      </div>
    </div>
  );
}
