'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface QuoteDisplayProps {
  quote: string;
}

export default function QuoteDisplay({ quote }: QuoteDisplayProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  // Use Web Share API if available, otherwise fallback to copy
  const handleShare = async () => {
    // Try native share first (works on mobile and some desktop browsers)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Pytknap',
          text: quote,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or share failed, fall through to copy
        console.log('Share cancelled or failed');
      }
    }

    // Fallback: copy to clipboard
    try {
      await navigator.clipboard.writeText(quote);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Kunne ikke kopiere tekst');
    }
  };

  const shareToFacebook = () => {
    // Facebook Dialog - simpler and more reliable
    const text = encodeURIComponent(quote);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${text}`,
      'facebook-share',
      'width=600,height=450'
    );
  };

  const shareToTwitter = () => {
    // Twitter/X is better for quick text sharing
    const text = encodeURIComponent(quote);
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(window.location.href)}`,
      'twitter-share',
      'width=600,height=450'
    );
  };

  const shareToLinkedIn = () => {
    // LinkedIn share
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
      'linkedin-share',
      'width=600,height=450'
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 max-w-2xl w-full animate-fade-in">
      <p className="text-lg sm:text-xl md:text-2xl text-gray-800 italic mb-6 sm:mb-8 text-center leading-relaxed break-words">
        {quote}
      </p>

      <div className="flex flex-col gap-4">
        {/* Primary share button - uses native share or copy */}
        <button
          onClick={handleShare}
          className="w-full px-6 py-4 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg font-semibold hover:-translate-y-1 hover:shadow-lg transition-all text-lg flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {t('copied')}
            </>
          ) : (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              {typeof navigator !== 'undefined' && 'share' in navigator ? t('share') : t('copyText')}
            </>
          )}
        </button>

        {/* Social media buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={shareToFacebook}
            className="flex-1 min-w-[120px] px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:-translate-y-1 hover:shadow-lg transition-all text-sm"
            title="Del på Facebook"
          >
            Facebook
          </button>
          <button
            onClick={shareToTwitter}
            className="flex-1 min-w-[120px] px-4 py-2 bg-black text-white rounded-lg font-semibold hover:-translate-y-1 hover:shadow-lg transition-all text-sm"
            title="Del på X/Twitter"
          >
            X/Twitter
          </button>
          <button
            onClick={shareToLinkedIn}
            className="flex-1 min-w-[120px] px-4 py-2 bg-blue-700 text-white rounded-lg font-semibold hover:-translate-y-1 hover:shadow-lg transition-all text-sm"
            title="Del på LinkedIn"
          >
            LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
}
