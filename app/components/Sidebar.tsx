'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    // Check if user is logged in
    const email = localStorage.getItem('user_email');
    const role = localStorage.getItem('user_role');
    setUserEmail(email);
    setUserRole(role);

    // Load user-specific language preference
    if (email) {
      const userLanguageKey = `language_${email}`;
      const savedLanguage = localStorage.getItem(userLanguageKey);
      if (savedLanguage && savedLanguage !== language) {
        setLanguage(savedLanguage as 'da' | 'en' | 'de' | 'fr' | 'zh');
      }
    }
  }, [language, setLanguage]);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_role');
    setUserEmail(null);
    setUserRole(null);
    setIsOpen(false);
    router.push('/');
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-6 left-6 z-50 bg-gray-800 p-3 rounded-lg shadow-lg"
      >
        <div className="space-y-1.5">
          <span className={`block w-6 h-0.5 bg-white transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </div>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <nav
        className={`
          fixed top-0 left-0 h-full w-64 bg-gray-800 text-white z-40
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
          flex flex-col
        `}
      >
        <div className="p-8 flex-1">
          <h1 className="text-3xl font-bold text-red-500 mb-12">Pytknap</h1>

          <ul className="space-y-2">
            {userEmail && (
              <li>
                <Link
                  href="/"
                  className="flex items-center gap-3 px-6 py-3 rounded hover:bg-gray-700 transition-colors border-l-4 border-transparent hover:border-red-500"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>{t('home')}</span>
                </Link>
              </li>
            )}
            {userRole === 'admin' && (
              <li>
                <Link
                  href="/upload"
                  className="flex items-center gap-3 px-6 py-3 rounded hover:bg-gray-700 transition-colors border-l-4 border-transparent hover:border-red-500"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{t('admin')}</span>
                </Link>
              </li>
            )}
            {userRole === 'user' && (
              <li>
                <Link
                  href="/suggestions"
                  className="flex items-center gap-3 px-6 py-3 rounded hover:bg-gray-700 transition-colors border-l-4 border-transparent hover:border-red-500"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span>{t('suggest')}</span>
                </Link>
              </li>
            )}
            {userEmail && (
              <li>
                <Link
                  href="/settings"
                  className="flex items-center gap-3 px-6 py-3 rounded hover:bg-gray-700 transition-colors border-l-4 border-transparent hover:border-red-500"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{t('settings')}</span>
                </Link>
              </li>
            )}
            {!userEmail && (
              <li>
                <Link
                  href="/login"
                  className="flex items-center gap-3 px-6 py-3 rounded hover:bg-gray-700 transition-colors border-l-4 border-transparent hover:border-red-500"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  <span>{t('login')}</span>
                </Link>
              </li>
            )}
            <li>
              <Link
                href="/contact"
                className="flex items-center gap-3 px-6 py-3 rounded hover:bg-gray-700 transition-colors border-l-4 border-transparent hover:border-red-500"
                onClick={() => setIsOpen(false)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{t('contact')}</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* User info and language selector at bottom */}
        <div className="p-6 border-t border-gray-700 space-y-4">
          {/* Language Selector */}
          <div>
            <div className="text-xs text-gray-400 mb-2">{t('language')}</div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'da' | 'en' | 'de' | 'fr' | 'zh')}
              className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-red-500 transition-colors"
            >
              <option value="da">🇩🇰 Dansk</option>
              <option value="en">🇬🇧 English</option>
              <option value="de">🇩🇪 Deutsch</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="zh">🇨🇳 中文</option>
            </select>
          </div>

          {/* User info */}
          {userEmail && (
            <>
              <div>
                <div className="text-xs text-gray-400 mb-1">{t('loggedInAs')}</div>
                <div className="text-sm text-white font-medium truncate">{userEmail}</div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-semibold flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>{t('logout')}</span>
              </button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
