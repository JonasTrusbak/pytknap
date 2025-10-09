import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 md:left-64 py-2 bg-transparent text-center z-10">
      <p className="text-xs text-gray-500">
        © {new Date().getFullYear()} AI for Humanity. All rights reserved.
        {' · '}
        <Link href="/privacy" className="hover:text-gray-700 underline">
          Privacy Policy
        </Link>
      </p>
    </footer>
  );
}
