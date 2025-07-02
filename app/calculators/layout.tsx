import Link from 'next/link';

export default function CalculatorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Breadcrumb Navigation */}
      <div className="bg-base-200 border-b border-base-300">
        <div className="container mx-auto px-4 py-3">
          <div className="breadcrumbs text-sm">
            <ul>
              <li>
                <Link href="/" className="text-primary hover:text-primary-focus">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="text-primary hover:text-primary-focus">
                  Calculators
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer Navigation */}
      <div className="bg-base-200 border-t border-base-300 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🧮</div>
              <span className="text-lg font-semibold text-base-content">
                Tiny Tools Calculators
              </span>
            </div>
            <div className="flex space-x-4">
              <Link href="/" className="link link-hover text-sm">
                All Tools
              </Link>
              <Link href="/calculators" className="link link-hover text-sm">
                All Calculators
              </Link>
              <Link href="/privacy" className="link link-hover text-sm">
                Privacy
              </Link>
              <Link href="/terms" className="link link-hover text-sm">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 