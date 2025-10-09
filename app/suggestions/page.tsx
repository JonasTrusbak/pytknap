'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function SuggestionsPage() {
  const { t } = useLanguage();
  const [quotes, setQuotes] = useState<string[]>([]);
  const [newQuote, setNewQuote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('auth_token');
    if (!token) {
      router.push('/login');
      return;
    }
    setIsAuthenticated(true);
    setIsLoading(false);
    fetchQuotes();
  }, [router]);

  const fetchQuotes = async () => {
    try {
      const response = await fetch('/api/quotes');
      const data = await response.json();
      setQuotes(data);
    } catch (error) {
      console.error('Error fetching quotes:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuote.trim()) return;

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quote: newQuote }),
      });

      if (response.ok) {
        setNewQuote('');
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
        fetchQuotes();
      }
    } catch (error) {
      console.error('Error adding quote:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gradient-to-b from-sky-200 to-white items-center justify-center">
        <div className="text-xl text-gray-600">{t('loading')}</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-sky-200 to-white">
      <Sidebar />

      <main className="flex-1 p-8 md:ml-64">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('suggestTitle')}</h1>
            <p className="text-gray-600 mb-8">{t('suggestSubtitle')}</p>

            {showSuccess && (
              <div className="bg-green-500 text-white px-6 py-4 rounded-lg mb-6 animate-fade-in">
                {t('suggestionSent')}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mb-12">
              <div className="mb-6">
                <label htmlFor="quote" className="block text-gray-700 font-semibold mb-2 text-lg">
                  {t('yourSuggestion')}
                </label>
                <textarea
                  id="quote"
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder={t('messagePlaceholder')}
                  rows={4}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-gray-900"
                />
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-lg transition-all"
              >
                {t('sendSuggestion')}
              </button>
            </form>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-gray-200 pb-2">
                {t('allTexts')}
              </h2>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {quotes.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    {t('noTexts')}
                  </p>
                ) : (
                  quotes.map((quote, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500"
                    >
                      <span className="text-gray-800">{quote}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
