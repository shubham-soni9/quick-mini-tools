import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categories, getToolsByCategory, getSubcategoriesForCategory, getToolsBySubcategory, getToolsByCategoryAndSubcategory } from '@/app/components/constants';

interface CategoryPageProps {
  categorySlug: string;
  title: string;
  description: string;
  metadata: Metadata;
}

export default function CategoryPage({ 
  categorySlug, 
  title, 
  description, 
  metadata 
}: CategoryPageProps) {
  const categoryData = categories.find(cat => cat.slug === categorySlug);
  const tools = getToolsByCategory(categorySlug);
  const subcategories = getSubcategoriesForCategory(categorySlug);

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
              <span className="text-base-content">{title}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center space-y-6 mb-12">
        <div className="flex items-center justify-center space-x-4 mb-4">
          <div className="text-5xl">{categoryData.icon}</div>
          <h1 className="text-4xl font-bold text-base-content">
            {title}
          </h1>
        </div>
        <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
          {description}
        </p>
      </div>

      {/* Subcategories Section */}
      {categoryData.subcategories && categoryData.subcategories.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-base-content mb-6">Subcategories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryData.subcategories.map((subcategory) => {
              const subcategoryTools = getToolsByCategoryAndSubcategory(categorySlug, subcategory.slug);
              return (
                <div 
                  key={subcategory.slug}
                  className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="card-body">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{subcategory.icon}</div>
                      <div className="flex-1">
                        <h3 className="card-title text-lg font-semibold text-base-content">
                          {subcategory.name}
                        </h3>
                        <p className="text-sm text-base-content/60 mb-2">
                          {subcategory.description}
                        </p>
                        <div className="text-xs text-base-content/50">
                          {subcategoryTools.length} tools available
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tools by Subcategories */}
      {subcategories.map((subcategory) => {
        const subcategoryTools = getToolsByCategoryAndSubcategory(categorySlug, subcategory);
        const subcategoryData = categoryData.subcategories?.find(s => s.slug === subcategory);
        
        return (
          <div key={subcategory} className="mb-12">
            <h2 className="text-2xl font-bold text-base-content mb-6 flex items-center space-x-3">
              {subcategoryData?.icon && <span className="text-2xl">{subcategoryData.icon}</span>}
              <span>{subcategoryData?.name || subcategory}</span>
              <span className="badge badge-primary">{subcategoryTools.length}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subcategoryTools.map((tool) => (
                <Link 
                  key={tool.id}
                  href={`/${categorySlug}/${tool.id.replace(`${categorySlug}-`, '')}`}
                  className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <div className="card-body">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="text-3xl">{tool.icon}</div>
                      <div>
                        <h3 className="card-title text-lg font-semibold text-base-content">
                          {tool.name}
                        </h3>
                        <div className="badge badge-outline badge-sm">
                          {tool.subcategory}
                        </div>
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
        );
      })}

      {/* All Tools Section */}
      <div>
        <h2 className="text-2xl font-bold text-base-content mb-6">All {title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link 
              key={tool.id}
              href={`/${categorySlug}/${tool.id.replace(`${categorySlug}-`, '')}`}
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

      {/* Back to Home */}
      <div className="mt-12 text-center">
        <Link href="/" className="btn btn-outline btn-lg">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
} 