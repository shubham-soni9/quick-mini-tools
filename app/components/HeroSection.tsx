"use client";

export default function HeroSection() {
  return (
    <section className="bg-base-100 py-8 md:py-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          {/* Compact headline with inline metrics */}
          <div className="mb-4 flex flex-wrap justify-center items-baseline gap-x-6 gap-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-primary">
              <span className="text-primary">Essential Tools</span> for Modern Work
            </h1>
          </div>
          
          {/* Single-line description */}
          <p className="text-sm sm:text-base text-base-content/70 max-w-2xl mx-auto leading-tight mb-4">
            Free, fast online tools to simplify your workflow. AI utilities • Converters • No clutter
          </p>
          
          {/* Compact buttons with remaining metrics */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex gap-2">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const el = document.getElementById('tools');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Browse Tools
              </button>
              <button className="btn btn-outline btn-sm hidden">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}