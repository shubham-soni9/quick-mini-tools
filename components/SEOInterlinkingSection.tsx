"use client";

import Link from 'next/link';
import { getToolsByCategory, categories, Tool, Category } from '@/components/constants';

interface ToolCardProps {
  tool: Tool;
  categorySlug: string;
}

interface CategoryCardProps {
  category: Category;
}

interface SEOInterlinkingSectionProps {
  currentToolId: string;
  currentCategorySlug: string;
  currentCategoryTitle: string;
  showRelatedTools?: boolean;
  showPopularTools?: boolean;
  showCategoryNavigation?: boolean;
  maxRelatedTools?: number;
  maxCategories?: number;
  maxToolsPerCategory?: number;
}

// Component for individual tool card in interlinking sections
const ToolCard = ({ tool, categorySlug }: ToolCardProps) => (
  <Link 
    href={`/${categorySlug}/${tool.id}`}
    className="card bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 group"
  >
    <div className="card-body p-4">
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-md bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-sm group-hover:scale-110 transition-transform duration-200">
          {tool.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 truncate">
            {tool.name}
          </h3>
          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1">
            {tool.description}
          </p>
        </div>
        <div className="flex-shrink-0">
          <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  </Link>
);

// Component for category card in interlinking sections
const CategoryCard = ({ category }: CategoryCardProps) => (
  <Link 
    href={`/${category.slug}`}
    className="card bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 group"
  >
    <div className="card-body p-4">
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-md bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-sm group-hover:scale-110 transition-transform duration-200">
          {category.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
            {category.name}
          </h3>
          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1">
            {category.description}
          </p>
        </div>
        <div className="flex-shrink-0">
          <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  </Link>
);

export default function SEOInterlinkingSection({
  currentToolId,
  currentCategorySlug,
  currentCategoryTitle,
  showRelatedTools = true,
  showPopularTools = true,
  showCategoryNavigation = true,
  maxRelatedTools = 6,
  maxCategories = 4,
  maxToolsPerCategory = 2
}: SEOInterlinkingSectionProps) {
  // Get related tools from the same category (excluding current tool)
  const relatedTools = getToolsByCategory(currentCategorySlug)
    .filter(tool => tool.id !== currentToolId)
    .slice(0, maxRelatedTools);

  // Get popular tools from other categories for cross-linking
  const otherCategories = categories
    .filter(cat => cat.slug !== currentCategorySlug)
    .slice(0, maxCategories);

  const popularToolsFromOtherCategories = otherCategories
    .map(category => {
      const tools = getToolsByCategory(category.slug).slice(0, maxToolsPerCategory);
      return { category, tools };
    })
    .filter(item => item.tools.length > 0);

  return (
    <div className="mt-6 space-y-6">
      {/* Related Tools from Same Category */}
      {showRelatedTools && relatedTools.length > 0 && (
        <div className="card bg-white dark:bg-gray-800">
          <div className="card-body p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-md bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                More {currentCategoryTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} categorySlug={currentCategorySlug} />
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link 
                href={`/${currentCategorySlug}`}
                className="btn btn-outline btn-sm btn-primary"
              >
                View All {currentCategoryTitle}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Popular Tools from Other Categories */}
      {showPopularTools && popularToolsFromOtherCategories.length > 0 && (
        <div className="card bg-white dark:bg-gray-800">
          <div className="card-body p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-md bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Popular Tools You Might Like
              </h2>
            </div>
            <div className="space-y-4">
              {popularToolsFromOtherCategories.map(({ category, tools }) => (
                <div key={category.slug} className="border-l-4 border-gray-200 dark:border-gray-700 pl-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {category.name}
                    </span>
                    <Link 
                      href={`/${category.slug}`}
                      className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                    >
                      View all →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {tools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} categorySlug={category.slug} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Category Navigation */}
      {showCategoryNavigation && (
        <div className="card bg-white dark:bg-gray-800">
          <div className="card-body p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-md bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Explore All Tool Categories
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {categories.slice(0, 8).map((category) => (
                <CategoryCard key={category.slug} category={category} />
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link 
                href="/"
                className="btn btn-outline btn-sm btn-primary"
              >
                View All Categories
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 