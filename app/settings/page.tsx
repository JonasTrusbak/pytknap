'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function SettingsPage() {
  const { t } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const userEmail = localStorage.getItem('user_email');

    if (!token) {
      router.push('/login');
      return;
    }

    setEmail(userEmail || '');
    setIsAuthenticated(true);
    setIsLoading(false);
  }, [router]);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmPassword) {
      setError(t('passwordsDontMatch'));
      return;
    }

    if (newPassword.length < 6) {
      setError(t('passwordTooShort'));
      return;
    }

    // In production, this would call an API
    setMessage(t('passwordUpdated'));
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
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
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('settingsTitle')}</h1>
            <p className="text-gray-600 mb-8">{t('settingsSubtitle')}</p>

            {/* Account Info */}
            <div className="mb-8 p-4 bg-gray-50 rounded-lg">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">{t('accountInfo')}</h2>
              <p className="text-gray-600">{t('email')}: <span className="font-medium text-gray-800">{email}</span></p>
            </div>

            {/* Change Password */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">{t('changePassword')}</h2>

              {message && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                  {message}
                </div>
              )}

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label htmlFor="currentPassword" className="block text-gray-700 font-semibold mb-2">
                    {t('currentPassword')}
                  </label>
                  <input
                    type="password"
                    id="currentPassword"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-gray-900"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="newPassword" className="block text-gray-700 font-semibold mb-2">
                    {t('newPassword')}
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-gray-900"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-2">
                    {t('confirmPassword')}
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-gray-900"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  {t('updatePassword')}
                </button>
              </form>
            </div>

            {/* Demo Note */}
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> {t('demoNote')}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
