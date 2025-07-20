"use client";

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getToolById, getToolsByCategory, categories } from '@/components/constants';
import AdSlot from './AdSlot';
import GenericFAQ from '@/components/tools/helper/GenericFAQ';
import { getToolComponent } from './utils/toolListRegistry';
import { getToolAboutComponent } from './utils/aboutRegistry';
import { getToolFaqData } from './utils/faqRegistry';

interface ToolPageProps {
  categorySlug: string;
  toolSlug: string;
  categoryTitle: string;
  commonTools?: string[];
}

// Component for individual tool card in interlinking sections
const ToolCard = ({ tool, categorySlug }: { tool: any; categorySlug: string }) => (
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
const CategoryCard = ({ category }: { category: any }) => (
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

export default function ToolPage({ 
  categorySlug, 
  toolSlug, 
  categoryTitle
}: ToolPageProps) {
  const toolId = toolSlug;
  const toolData = getToolById(toolId);

  if (!toolData) {
    notFound();
  }

  // Get the components from the registry
  const ToolComponent = getToolComponent(toolId);
  const AboutComponent = getToolAboutComponent(toolId);
  const faqData = getToolFaqData(toolId);

  // Get related tools from the same category (excluding current tool)
  const relatedTools = getToolsByCategory(categorySlug)
    .filter(tool => tool.id !== toolId)
    .slice(0, 6);

  // Get popular tools from other categories for cross-linking
  const otherCategories = categories
    .filter(cat => cat.slug !== categorySlug)
    .slice(0, 4);

  const popularToolsFromOtherCategories = otherCategories
    .map(category => {
      const tools = getToolsByCategory(category.slug).slice(0, 2);
      return { category, tools };
    })
    .filter(item => item.tools.length > 0);

  // If component not found, show error
  if (!ToolComponent) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="flex max-w-[1920px] mx-auto">
          <AdSlot id="left-ad-container" position="left" className="border-r" />
          <div className="flex-1 min-w-0 max-w-[1600px] mx-auto">
            <div className="px-4 sm:px-6 py-4 w-full">
              <div className="card shadow-sm bg-white dark:bg-gray-800 p-4">
                <div className="alert alert-error">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Tool component not found for ID: {toolId}. Please check if the component exists in the registry.</span>
                </div>
              </div>
            </div>
          </div>
          <AdSlot id="right-ad-container" position="right" className="border-l" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative">
      {/* Breadcrumb - Sticky and contained */}
      <div className="sticky top-16 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="mx-auto px-4 max-w-7xl">
          <div className="breadcrumbs text-xs md:text-sm py-2 overflow-x-auto whitespace-nowrap">
            <ul>
              <li>
                <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${categorySlug}`} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                  {categoryTitle}
                </Link>
              </li>
              <li>
                <span className="text-gray-900 dark:text-white font-medium">{toolData.name}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex max-w-[1920px] mx-auto">
        {/* Left Ad */}
        <AdSlot 
          id="left-ad-container" 
          position="left" 
          className="border-r"
        />

        {/* Center Content */}
        <div className="flex-1 min-w-0 max-w-[1600px] mx-auto">
          <div className="px-4 sm:px-6 py-4 w-full">
            {/* Tool Header */}
            <div className="card shadow-sm bg-white dark:bg-gray-800 p-4 mb-3">
              <div className="flex flex-col sm:flex-row justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-md bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-lg">
                    {toolData.icon}
                  </div>
                  <div>
                    <h1 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                      {toolData.name}
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {toolData.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tool Content */}
            <div className="space-y-3">
              <div className="card bg-white dark:bg-gray-800">
                <ToolComponent />
              </div>
            </div>

            {/* About Section */}
            {AboutComponent && (
              <div className="mt-3">
                <div className="card bg-white dark:bg-gray-800">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-4 ml-4">About {toolData.name}</h2>
                  <AboutComponent />
                </div>
              </div>
            )}

            {/* FAQ Section */}
            {faqData && faqData.length > 0 && (
              <div className="mt-3">
                <div className="card bg-white dark:bg-gray-800">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-4 ml-4">Frequently Asked Questions</h2>
                  <GenericFAQ 
                    faqs={faqData} 
                    accordionName={`${toolData.id}-faq-accordion`}
                  />
                </div>
              </div>
            )}

            {/* SEO Interlinking Section */}
            <div className="mt-6 space-y-6">
              {/* Related Tools from Same Category */}
              {relatedTools.length > 0 && (
                <div className="card bg-white dark:bg-gray-800">
                  <div className="card-body p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-md bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                        <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                      </div>
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        More {categoryTitle}
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {relatedTools.map((tool) => (
                        <ToolCard key={tool.id} tool={tool} categorySlug={categorySlug} />
                      ))}
                    </div>
                    <div className="mt-4 text-center">
                      <Link 
                        href={`/${categorySlug}`}
                        className="btn btn-outline btn-sm btn-primary"
                      >
                        View All {categoryTitle}
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Popular Tools from Other Categories */}
              {popularToolsFromOtherCategories.length > 0 && (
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
            </div>
          </div>
        </div>

        {/* Right Ad */}
        <AdSlot 
          id="right-ad-container" 
          position="right" 
          className="border-l"
        />
      </div>
    </div>
  );
} 