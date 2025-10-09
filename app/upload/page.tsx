'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function UploadPage() {
  const { t } = useLanguage();
  const [quotes, setQuotes] = useState<string[]>([]);
  const [newQuote, setNewQuote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in and is admin
    const token = localStorage.getItem('auth_token');
    const role = localStorage.getItem('user_role');

    if (!token) {
      router.push('/login');
      return;
    }

    if (role !== 'admin') {
      router.push('/suggestions');
      return;
    }

    setIsAuthenticated(true);
    setIsLoading(false);
    fetchQuotes();
  }, []);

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

  const handleDelete = async (index: number) => {
    if (!confirm(t('confirmDelete'))) return;

    try {
      const response = await fetch('/api/quotes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index }),
      });

      if (response.ok) {
        fetchQuotes();
      }
    } catch (error) {
      console.error('Error deleting quote:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    router.push('/');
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
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('adminTitle')}</h1>
            <p className="text-gray-600 mb-8">{t('adminSubtitle')}</p>

            {showSuccess && (
              <div className="bg-green-500 text-white px-6 py-4 rounded-lg mb-6 animate-fade-in">
                {t('textAdded')}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mb-12">
              <div className="mb-6">
                <label htmlFor="quote" className="block text-gray-700 font-semibold mb-2 text-lg">
                  {t('yourMessage')}
                </label>
                <textarea
                  id="quote"
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder={t('messagePlaceholder')}
                  rows={4}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-red-500 to-red-700 text-white px-8 py-3 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-lg transition-all"
              >
                {t('addText')}
              </button>
            </form>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-gray-200 pb-2">
                {t('currentTexts')}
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
                      className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-500 flex justify-between items-center hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-gray-800 flex-1">{quote}</span>
                      <button
                        onClick={() => handleDelete(index)}
                        className="ml-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span>{t('delete')}</span>
                      </button>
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
