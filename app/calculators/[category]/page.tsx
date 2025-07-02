import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categories, getToolsByCategory } from '@/app/components/constants';

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryData = categories.find(cat => cat.slug === category);
  
  if (!categoryData) {
    return {
      title: 'Category Not Found - Tiny Tools',
    };
  }

  return {
    title: `${categoryData.name} Calculators - Tiny Tools`,
    description: `Explore our ${categoryData.name.toLowerCase()} calculators and tools.`,
  };
}

export async function generateStaticParams() {
  return categories
    .filter(cat => cat.slug !== 'all')
    .map((category) => ({
      category: category.slug,
    }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categoryData = categories.find(cat => cat.slug === category);
  const tools = getToolsByCategory(category);

  if (!categoryData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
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
            <li>
              <span className="text-base-content">{categoryData.name}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center space-y-6 mb-12">
        <div className="flex items-center justify-center space-x-4 mb-4">
          <div className="text-5xl">{categoryData.icon}</div>
          <h1 className="text-4xl font-bold text-base-content">
            {categoryData.name} Calculators
          </h1>
        </div>
        <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
          Explore our comprehensive collection of {categoryData.name.toLowerCase()} calculators and tools.
        </p>
      </div>

      {/* Subcategories Section */}
      {categoryData.subcategories && categoryData.subcategories.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-base-content mb-6">Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryData.subcategories.map((subcategory) => (
              <div 
                key={subcategory.slug}
                className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="card-body">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{subcategory.icon}</div>
                    <div>
                      <h3 className="card-title text-lg font-semibold text-base-content">
                        {subcategory.name}
                      </h3>
                      <p className="text-sm text-base-content/60">
                        {subcategory.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tools Section */}
      <div>
        <h2 className="text-2xl font-bold text-base-content mb-6">All {categoryData.name} Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link 
              key={tool.id}
              href={`/calculators/${category}/${tool.id.replace(`${category}-`, '')}`}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="card-body">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-3xl">{tool.icon}</div>
                  <div>
                    <h3 className="card-title text-lg font-semibold text-base-content">
                      {tool.name}
                    </h3>
                    {tool.subcategory && (
                      <div className="badge badge-outline badge-sm">
                        {tool.subcategory}
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-base-content/70 text-sm mb-4">
                  {tool.description}
                </p>
                <div className="card-actions justify-end">
                  <div className="btn btn-primary btn-sm">
                    Use Tool
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Back to Calculators */}
      <div className="mt-12 text-center">
        <Link href="/calculators" className="btn btn-outline btn-lg">
          ← Back to All Calculators
        </Link>
      </div>
    </div>
  );
}
