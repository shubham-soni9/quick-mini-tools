import Link from 'next/link';
import { APP_VERSION, APP_NAME } from '../util/constants';

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          {/* Simple links row */}
          <div className="flex gap-4">
            <Link href="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Terms
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500 dark:text-gray-400">
            v{APP_VERSION} {new Date().getFullYear()} {APP_NAME} 
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Made with ❤️ for developers
          </p>
        </div>
      </div>
    </footer>
  );
}
