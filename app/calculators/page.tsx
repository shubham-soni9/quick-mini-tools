import { Metadata } from 'next';
import Link from 'next/link';
import { categories } from '@/app/components/constants';

export const metadata: Metadata = {
  title: 'Calculators - Tiny Tools',
  description: 'Explore our comprehensive collection of calculators for finance, health, science, and more.',
};

export default function CalculatorsPage() {
  // Filter out non-calculator categories and "All" category
  const calculatorCategories = categories.filter(cat => 
    cat.slug !== 'all' && 
    cat.slug !== 'development' && 
    cat.slug !== 'network' && 
    cat.slug !== 'text-tools' && 
    cat.slug !== 'data-tools' && 
    cat.slug !== 'productivity-tools'
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center space-y-6 mb-12">
        <h1 className="text-4xl font-bold text-base-content">
          🧮 Calculators
        </h1>
        <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
          Discover our comprehensive collection of calculators for finance, health, science, and everyday calculations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {calculatorCategories.map((category) => (
          <Link 
            key={category.slug}
            href={`/calculators/${category.slug}`}
            className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <div className={`card-body ${category.lightColor} rounded-t-2xl`}>
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{category.icon}</div>
                <div>
                  <h2 className="card-title text-xl font-bold text-base-content">
                    {category.name}
                  </h2>
                  {category.subcategories && (
                    <p className="text-sm text-base-content/60">
                      {category.subcategories.length} subcategories
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="card-body">
              <div className="flex justify-between items-center">
                <span className="text-base-content/70">
                  Explore {category.name.toLowerCase()} calculators
                </span>
                <div className="btn btn-primary btn-sm">
                  View All
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-16 text-center">
        <div className="bg-base-200 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-base-content mb-4">
            Need a specific calculator?
          </h3>
          <p className="text-base-content/70 mb-6">
            Can't find what you're looking for? Let us know and we'll add it to our collection.
          </p>
          <button className="btn btn-primary btn-lg">
            Request Calculator
          </button>
        </div>
      </div>
    </div>
  );
}
