'use client';

import { useEffect, useRef } from 'react';
import { useCookieConsent } from './AnalyticsAndConsent';

interface AdPlaceholderProps {
  slot?: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Responsive AdSense slot.
 * Renders nothing when NEXT_PUBLIC_ADSENSE_ID is not configured or consent is not granted,
 * avoiding empty placeholder boxes or layout clutter before AdSense approval.
 */
export default function AdPlaceholder({ slot, className = '' }: AdPlaceholderProps) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID?.trim();
  const consent = useCookieConsent();
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!adsenseId || consent !== 'granted' || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense push errors when blocked by ad blockers
    }
  }, [adsenseId, consent]);

  if (!adsenseId || consent !== 'granted') {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full min-h-[90px] overflow-hidden ${className}`}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adsenseId}
        {...(slot ? { 'data-ad-slot': slot } : {})}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
