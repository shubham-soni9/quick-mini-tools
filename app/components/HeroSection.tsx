export default function HeroSection() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 mt-10">
      <div className="container mx-auto px-6 py-20 md:py-28 flex flex-col items-center text-center">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            <span className="text-blue-600">Essential Tools</span> for Modern Work
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Free, fast, and focused online tools to simplify your workflow. 
            From AI utilities to precise converters, get more done without the clutter.
          </p>
          
          <div className="pt-4 flex gap-4 justify-center">
            <button className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
              Browse Tools
            </button>
            <button className="px-6 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              Learn More
            </button>
          </div>
        </div>
        
        {/* Simple metrics */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
          {[
            { value: '50+', label: 'Tools' },
            { value: 'Free', label: 'Forever' },
            { value: 'Fast', label: 'Processing' },
            { value: 'Clean', label: 'Interface' }
          ].map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-xs">
              <p className="text-xl font-semibold text-blue-600">{item.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}