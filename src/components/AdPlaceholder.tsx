'use client';

interface AdPlaceholderProps {
  slot?: string;
  className?: string;
}

/**
 * Responsive AdSense placeholder. Renders a reserved space for a Google AdSense ad.
 * The actual ad script should only be loaded once the site owner provides the publisher ID
 * and the site is approved. Set NEXT_PUBLIC_ADSENSE_ID in env to enable.
 */
export default function AdPlaceholder({ slot, className = '' }: AdPlaceholderProps) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  // Don't render anything if AdSense is not configured
  if (!adsenseId) {
    return (
      <div
        className={`w-full bg-gray-50 border border-dashed border-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-400 py-4 ${className}`}
        aria-hidden="true"
      >
        {/* Ad space reserved */}
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adsenseId}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
