'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-sky-200 to-white overflow-x-hidden">
      <main className="flex-1 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('backToHome')}
          </Link>

          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last updated: January 2025</p>

            <div className="space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">1. Introduction</h2>
                <p>
                  Welcome to Pytknap (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy.
                  This Privacy Policy explains how we collect, use, and safeguard your information when you visit
                  our website at pytknap.vercel.app.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">2. Information We Collect</h2>
                <p className="mb-3">We may collect the following types of information:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Personal Information:</strong> Email address and password when you create an account</li>
                  <li><strong>Usage Data:</strong> Information about how you interact with our website</li>
                  <li><strong>Cookies and Tracking:</strong> We use cookies and similar tracking technologies to enhance your experience</li>
                  <li><strong>Chat History:</strong> Messages sent to our AI assistant are stored locally in your browser</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">3. How We Use Your Information</h2>
                <p className="mb-3">We use the collected information for:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Providing and maintaining our service</li>
                  <li>Managing user accounts and authentication</li>
                  <li>Improving user experience and website functionality</li>
                  <li>Responding to user inquiries and support requests</li>
                  <li>Analyzing usage patterns to improve our service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">4. Third-Party Services</h2>
                <p className="mb-3">We use the following third-party services:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Google AdSense:</strong> We use Google AdSense to display advertisements. Google may use cookies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</li>
                  <li><strong>Supabase:</strong> We use Supabase for database and authentication services. Your data is stored securely on Supabase servers.</li>
                  <li><strong>DeepSeek AI:</strong> Our chatbot uses DeepSeek AI to process your messages. Conversations may be sent to DeepSeek for processing.</li>
                  <li><strong>Vercel:</strong> Our website is hosted on Vercel, which may collect analytics data.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">5. Cookies</h2>
                <p>
                  We use cookies and similar tracking technologies to track activity on our website. Cookies are files
                  with a small amount of data that may include an anonymous unique identifier. You can instruct your
                  browser to refuse all cookies or to indicate when a cookie is being sent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">6. Data Security</h2>
                <p>
                  We take reasonable measures to protect your personal information from unauthorized access, use, or
                  disclosure. However, no method of transmission over the internet or electronic storage is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">7. Your Rights</h2>
                <p className="mb-3">You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access and review your personal data</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Opt out of marketing communications</li>
                  <li>Withdraw consent for data processing</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">8. Children&apos;s Privacy</h2>
                <p>
                  Our service is not intended for children under the age of 13. We do not knowingly collect personal
                  information from children under 13. If you are a parent or guardian and believe your child has
                  provided us with personal information, please contact us.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">9. Changes to This Privacy Policy</h2>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting
                  the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">10. Contact Us</h2>
                <p className="mb-3">
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <ul className="list-none space-y-2 ml-4">
                  <li><strong>By email:</strong> contact@aiforhumanity.com</li>
                  <li><strong>By visiting:</strong> <Link href="/contact" className="text-blue-600 hover:underline">Contact Page</Link></li>
                </ul>
              </section>

              <section className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Google AdSense and Cookies</h3>
                <p className="text-sm">
                  Google, as a third-party vendor, uses cookies to serve ads on our site. Google&apos;s use of the
                  DART cookie enables it to serve ads to our users based on their visit to our site and other sites
                  on the Internet. Users may opt out of the use of the DART cookie by visiting the Google Ad and
                  Content Network privacy policy at{' '}
                  <a
                    href="https://policies.google.com/technologies/ads"
                    className="text-blue-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://policies.google.com/technologies/ads
                  </a>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
