export default function Header() {
  return (
    <div className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
      <header className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 group-hover:bg-blue-700 transition-colors">
              <img 
                src="/favicon.ico" 
                alt="Tiny Tools Logo" 
                className="w-6 h-6" 
              />
            </div>
            <span className="text-xl font-semibold text-gray-900 dark:text-white hidden sm:inline">
              Tiny Tools
            </span>
          </a>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {[
              { name: 'Home', href: '/' },
              { name: 'Categories', href: '#tools' },
              { name: 'Features', href: '#features' },
            ].map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-4 py-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium text-sm sm:text-base"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Optional CTA or user section */}
          <div className="flex items-center gap-2">
            <button className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}