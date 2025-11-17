'use client';

import { useEffect, useState } from 'react';

interface AdBannerProps {
  adSlot: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
}

export default function AdBanner({
  adSlot,
  adFormat = 'auto',
  fullWidthResponsive = true
}: AdBannerProps) {
  const [adError, setAdError] = useState<string | null>(null);
  const [isDevMode, setIsDevMode] = useState(false);

  useEffect(() => {
    // Check if we're in development mode
    setIsDevMode(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    // Validate configuration
    if (!process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID) {
      setAdError('AdSense ID not configured in environment variables');
      console.warn('NEXT_PUBLIC_GOOGLE_ADSENSE_ID is not set in .env.local');
      return;
    }

    if (!adSlot || adSlot === 'your_first_ad_slot_id' || adSlot === 'your_second_ad_slot_id' || adSlot === 'your_third_ad_slot_id') {
      setAdError('Ad slot ID not configured');
      console.warn('Ad slot ID is not properly configured. Please set NEXT_PUBLIC_ADSENSE_SLOT_* in .env.local');
      return;
    }

    try {
      // @ts-expect-error - AdSense script loads asynchronously
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setAdError(`AdSense initialization failed: ${errorMsg}`);
      console.error('AdSense error:', err);
    }
  }, [adSlot]);

  // Show helpful messages in development mode
  if (isDevMode && adError) {
    return (
      <div className="border-2 border-dashed border-yellow-400 bg-yellow-50 p-4 rounded text-xs">
        <p className="font-bold text-yellow-800 mb-1">AdSense Configuration Issue</p>
        <p className="text-yellow-700">{adError}</p>
        <p className="text-yellow-600 mt-2 text-[10px]">
          This message only shows in development. Check your .env.local file.
        </p>
      </div>
    );
  }

  return (
    <div className="ad-container min-h-[250px] flex items-center justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive.toString()}
      ></ins>
    </div>
  );
}
