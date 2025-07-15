import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <div className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
      <header>
        <div className="flex items-center justify-between h-16 px-4 sm:px-6">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center gap-2 group">
             <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gray-200 group-hover:bg-gray-300 transition-colors">
              <Image
                src="/home.svg"
                alt="Quick Mini Tools Logo"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </div>
            <span className="text-lg font-semibold text-gray-500 dark:text-white hidden sm:inline">
              Quick Mini Tools
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            <Link
              href="/"
              className="px-3 py-1.5 rounded-md text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium text-sm sm:text-base"
            >
              Home
            </Link>

            <div className="hidden lg:flex items-center gap-0.5">
              <Link
                href="/development"
                className="px-2 py-1 rounded text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium text-xs lg:text-sm"
              >
                Development
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-0.5">
              <Link
                href="/finance"
                className="px-2 py-1 rounded text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium text-xs lg:text-sm"
              >
                Finance
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-0.5">
              <Link
                href="/health"
                className="px-2 py-1 rounded text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium text-xs lg:text-sm"
              >
                Health
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-0.5">
              <Link
                href="/network"
                className="px-2 py-1 rounded text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium text-xs lg:text-sm"
              >
                Network
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}