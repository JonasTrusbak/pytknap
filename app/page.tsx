'use client';

import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import PytButton from './components/PytButton';
import QuoteDisplay from './components/QuoteDisplay';
import AdBanner from './components/AdBanner';

export default function Home() {
  const [currentQuote, setCurrentQuote] = useState('');
  const [quotes, setQuotes] = useState<string[]>([]);

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    try {
      const response = await fetch('/api/quotes');
      const data = await response.json();
      setQuotes(data);
      return data;
    } catch (error) {
      console.error('Error fetching quotes:', error);
      return [];
    }
  };

  const handleButtonClick = async () => {
    // If quotes aren't loaded yet, fetch them first
    let quotesToUse = quotes;
    if (quotesToUse.length === 0) {
      quotesToUse = await fetchQuotes();
    }

    if (quotesToUse.length > 0) {
      // If we have more than one quote, ensure we get a different one
      let newQuote;
      if (quotesToUse.length === 1) {
        newQuote = quotesToUse[0];
      } else {
        do {
          const randomIndex = Math.floor(Math.random() * quotesToUse.length);
          newQuote = quotesToUse[randomIndex];
        } while (newQuote === currentQuote && quotesToUse.length > 1);
      }
      setCurrentQuote(newQuote);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-sky-200 to-white overflow-x-hidden">
      <Sidebar />

      <main className="flex-1 flex p-4 sm:p-8 md:ml-64">
        {/* Main content area */}
        <div className="flex-1 flex flex-col items-center justify-center max-w-full">
          <div className="mb-12">
            <PytButton onClick={handleButtonClick} />
          </div>

          {currentQuote && (
            <QuoteDisplay quote={currentQuote} />
          )}
        </div>

        {/* Right sidebar for ads - hidden on mobile */}
        {process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID && (
          <aside className="hidden xl:block w-80 ml-8 space-y-6">
            {/* Top ad banner */}
            <div className="bg-white rounded-lg shadow-lg p-4">
              <p className="text-xs text-gray-500 text-center mb-2">Advertisement</p>
              <AdBanner
                adSlot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_1 || ""}
                adFormat="vertical"
                fullWidthResponsive={false}
              />
            </div>

            {/* Middle ad banner */}
            <div className="bg-white rounded-lg shadow-lg p-4">
              <p className="text-xs text-gray-500 text-center mb-2">Advertisement</p>
              <AdBanner
                adSlot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_2 || ""}
                adFormat="vertical"
                fullWidthResponsive={false}
              />
            </div>

            {/* Bottom ad banner */}
            <div className="bg-white rounded-lg shadow-lg p-4">
              <p className="text-xs text-gray-500 text-center mb-2">Advertisement</p>
              <AdBanner
                adSlot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_3 || ""}
                adFormat="vertical"
                fullWidthResponsive={false}
              />
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}
