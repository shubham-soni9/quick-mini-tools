import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categories, getToolsByCategory, getSubcategoriesForCategory, getToolsByCategoryAndSubcategory } from '@/app/components/constants';
import { toTitleCase } from '@/lib/utils';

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

  // Filter subcategories to only include those with ready tools
  const subcategoriesWithReadyTools = subcategories.filter(subcategory => {
    const subcategoryTools = getToolsByCategoryAndSubcategory(categorySlug, subcategory);
    return subcategoryTools.length > 0;
  });

  // If no subcategories have ready tools, show coming soon page
  if (subcategoriesWithReadyTools.length === 0) {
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

        {/* Coming Soon Content */}
        <div className="text-center space-y-8 py-16">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="text-6xl">{categoryData.icon}</div>
            <h1 className="text-4xl font-bold text-base-content">
              {title}
            </h1>
          </div>
          
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-8xl mb-6">🚧</div>
            <h2 className="text-3xl font-bold text-base-content">
              Coming Soon!
            </h2>
            <p className="text-xl text-base-content/70">
              We're working hard to bring you amazing {title.toLowerCase()} tools. 
              Our team is currently developing and testing these utilities to ensure 
              they meet our high standards for accuracy and ease of use.
            </p>
            <div className="bg-base-200 rounded-lg p-6 mt-8">
              <h3 className="text-lg font-semibold text-base-content mb-3">
                What to expect:
              </h3>
              <ul className="text-left space-y-2 text-base-content/80">
                <li className="flex items-center space-x-2">
                  <span className="text-primary">✓</span>
                  <span>Professional-grade calculations and conversions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary">✓</span>
                  <span>User-friendly interface with instant results</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary">✓</span>
                  <span>Comprehensive tool categories and subcategories</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary">✓</span>
                  <span>Mobile-responsive design for all devices</span>
                </li>
              </ul>
            </div>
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

      {/* Category Header */}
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
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-base-content mb-8 text-center">Subcategories</h2>
        
        {subcategoriesWithReadyTools.map((subcategory) => {
          const subcategoryTools = getToolsByCategoryAndSubcategory(categorySlug, subcategory);
          const subcategoryData = categoryData.subcategories?.find(s => s.slug === subcategory);
          
          return (
            <div key={subcategory} className="mb-8">
              {/* Subcategory Header */}
              <div className="flex items-center space-x-3 mb-4">
                {subcategoryData?.icon && <span className="text-2xl">{subcategoryData.icon}</span>}
                <h3 className="text-xl font-semibold text-base-content">
                  {subcategoryData?.name || toTitleCase(subcategory)}
                </h3>
                <span className="text-sm text-base-content/50 font-medium">
                  ({subcategoryTools.length} tools)
                </span>
              </div>
              
              {/* Tools List */}
              <div className="ml-8 space-y-2 lg:hidden">
                {subcategoryTools.map((tool, index) => (
                  <div key={tool.id} className="flex items-center space-x-3">
                    <span className="text-base-content/60 font-medium min-w-[2rem]">
                      {index + 1}.
                    </span>
                    <Link 
                      href={`/${categorySlug}/${tool.id.replace(`${categorySlug}-`, '')}`}
                      className="flex items-center space-x-3 hover:text-primary transition-colors duration-200"
                    >
                      <span className="text-lg">{tool.icon}</span>
                      <span className="font-medium text-base-content hover:text-primary">
                        {tool.name}
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
              
              {/* Tools Grid for Desktop/Laptop */}
              <div className="hidden lg:grid lg:grid-cols-2 2xl:grid-cols-3 lg:gap-4 lg:ml-8">
                {subcategoryTools.map((tool, index) => (
                  <Link 
                    key={tool.id}
                    href={`/${categorySlug}/${tool.id.replace(`${categorySlug}-`, '')}`}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-base-200 transition-all duration-200 hover:scale-105"
                  >
                    <span className="text-base-content/60 font-medium min-w-[2rem]">
                      {index + 1}.
                    </span>
                    <span className="text-lg">{tool.icon}</span>
                    <span className="font-medium text-base-content hover:text-primary">
                      {tool.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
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