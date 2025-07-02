import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center space-y-8">
        <div className="text-6xl">🧮</div>
        <h1 className="text-4xl font-bold text-base-content">
          Calculator Not Found
        </h1>
        <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
          Sorry, the calculator you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/calculators" className="btn btn-primary btn-lg">
            Browse All Calculators
          </Link>
          <Link href="/" className="btn btn-outline btn-lg">
            Go Home
          </Link>
        </div>

        <div className="mt-12 bg-base-200 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold text-base-content mb-4">
            Popular Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/calculators/finance/emi-calculator" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">💰</div>
                  <div>
                    <h3 className="card-title text-lg">EMI Calculator</h3>
                    <p className="text-sm text-base-content/60">Calculate loan EMIs</p>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/calculators/health/bmi-calculator" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">❤️</div>
                  <div>
                    <h3 className="card-title text-lg">BMI Calculator</h3>
                    <p className="text-sm text-base-content/60">Calculate body mass index</p>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/calculators/converter/temperature-converter" className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="card-body">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">🌡️</div>
                  <div>
                    <h3 className="card-title text-lg">Temperature Converter</h3>
                    <p className="text-sm text-base-content/60">Convert temperature units</p>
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