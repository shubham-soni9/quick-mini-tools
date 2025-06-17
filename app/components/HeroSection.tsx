+'use client';

export default function HeroSection() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-8 md:py-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          {/* Compact headline with inline metrics */}
          <div className="mb-4 flex flex-wrap justify-center items-baseline gap-x-6 gap-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              <span className="text-blue-600">Essential Tools</span> for Modern Work
            </h1>
          </div>
          
          {/* Single-line description */}
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-tight mb-4">
            Free, fast online tools to simplify your workflow. AI utilities • Converters • No clutter
          </p>
          
          {/* Compact buttons with remaining metrics */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex gap-2">
              <button
                className="px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
                onClick={() => {
                  const el = document.getElementById('tools');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Browse Tools
              </button>
              <button className="px-4 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors hidden">
                Learn More
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}