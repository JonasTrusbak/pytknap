'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-sky-200 to-white">
      <main className="flex-1 p-8">
        <div className="max-w-2xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('backToHome')}
          </Link>
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('contact')}</h1>
            <p className="text-gray-600 mb-8">Get in touch with us</p>

            <div className="space-y-6">
              <div className="p-6 bg-gray-50 rounded-lg">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">AI for Humanity</h2>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Email:</strong> contact@aiforhumanity.com</p>
                  <p><strong>Website:</strong> www.aiforhumanity.com</p>
                </div>
              </div>

              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  We&apos;d love to hear from you! Whether you have questions, feedback, or just want to say &quot;Pyt med det!&quot; - feel free to reach out.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
