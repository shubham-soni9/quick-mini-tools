import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center space-y-8">
        <div className="text-6xl">📊</div>
        <h1 className="text-4xl font-bold text-base-content">
          Category Not Found
        </h1>
        <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
          Sorry, the calculator category you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/calculators" className="btn btn-primary btn-lg">
            Browse All Categories
          </Link>
          <Link href="/" className="btn btn-outline btn-lg">
            Go Home
          </Link>
        </div>

        <div className="mt-12 bg-base-200 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold text-base-content mb-6">
            Popular Calculator Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/calculators/finance" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">💰</div>
                  <div>
                    <h3 className="card-title text-lg">Finance</h3>
                    <p className="text-sm text-base-content/60">Loan, investment, and financial calculators</p>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/calculators/health" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">❤️</div>
                  <div>
                    <h3 className="card-title text-lg">Health</h3>
                    <p className="text-sm text-base-content/60">BMI, nutrition, and health calculators</p>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/calculators/converter" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">🔄</div>
                  <div>
                    <h3 className="card-title text-lg">Converter</h3>
                    <p className="text-sm text-base-content/60">Unit and measurement converters</p>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/calculators/chemistry" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">🧪</div>
                  <div>
                    <h3 className="card-title text-lg">Chemistry</h3>
                    <p className="text-sm text-base-content/60">Chemical calculations and formulas</p>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/calculators/physics" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">⚡</div>
                  <div>
                    <h3 className="card-title text-lg">Physics</h3>
                    <p className="text-sm text-base-content/60">Physics calculations and formulas</p>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/calculators/biology" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">🧬</div>
                  <div>
                    <h3 className="card-title text-lg">Biology</h3>
                    <p className="text-sm text-base-content/60">Biological calculations and conversions</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
} 