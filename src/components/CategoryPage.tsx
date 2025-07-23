'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { categories, getSubcategoriesForCategory, getToolsByCategoryAndSubcategory } from '@/components/constants';
import { toTitleCase } from '@/lib/utils';

interface CategoryPageProps {
  categorySlug: string;
  title: string;
  description: string;
}

export default function CategoryPage({ 
  categorySlug, 
  title, 
  description
}: CategoryPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const categoryData = categories.find(cat => cat.slug === categorySlug);
  const subcategories = getSubcategoriesForCategory(categorySlug);

  if (!categoryData) {
    notFound();
  }

  // Filter subcategories to only include those with ready tools
  const subcategoriesWithReadyTools = subcategories.filter(subcategory => {
    const subcategoryTools = getToolsByCategoryAndSubcategory(categorySlug, subcategory);
    return subcategoryTools.length > 0;
  });

  // Filter tools based on search query
  const filteredSubcategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return subcategoriesWithReadyTools;
    }

    const query = searchQuery.toLowerCase();
    return subcategoriesWithReadyTools.filter(subcategory => {
      const subcategoryTools = getToolsByCategoryAndSubcategory(categorySlug, subcategory);
      const subcategoryData = categoryData.subcategories?.find(s => s.slug === subcategory);
      
      // Check if subcategory name matches
      const subcategoryName = subcategoryData?.name || toTitleCase(subcategory);
      if (subcategoryName.toLowerCase().includes(query)) {
        return true;
      }
      
      // Check if any tool in this subcategory matches
      return subcategoryTools.some(tool => 
        tool.name.toLowerCase().includes(query) ||
        tool.description?.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, subcategoriesWithReadyTools, categorySlug, categoryData]);

  // Filter tools within each subcategory based on search query
  const getFilteredTools = (subcategory: string) => {
    const tools = getToolsByCategoryAndSubcategory(categorySlug, subcategory);
    if (!searchQuery.trim()) {
      return tools;
    }
    
    const query = searchQuery.toLowerCase();
    return tools.filter(tool => 
      tool.name.toLowerCase().includes(query) ||
      tool.description?.toLowerCase().includes(query)
    );
  };

  // If no subcategories have ready tools, show coming soon page
  if (subcategoriesWithReadyTools.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative">
        {/* Breadcrumb - Sticky and contained */}
        <div className="sticky top-16 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="mx-auto px-4">
            <div className="breadcrumbs text-xs md:text-sm py-2 overflow-x-auto whitespace-nowrap">
              <ul>
                <li>
                  <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                    Home
                  </Link>
                </li>
                <li>
                  <span className="text-gray-900 dark:text-white font-medium">{title}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">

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
    </div>
  );
}

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative">
      {/* Breadcrumb - Sticky and contained */}
      <div className="sticky top-16 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="mx-auto px-4">
          <div className="breadcrumbs text-xs md:text-sm py-2 overflow-x-auto whitespace-nowrap">
            <ul>
              <li>
                <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                  Home
                </Link>
              </li>
              <li>
                <span className="text-gray-900 dark:text-white font-medium">{title}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">

      {/* Category Header */}
      <div className="text-center space-y-6 mb-12">
        <div className="flex items-center justify-center space-x-4 mb-4">
          <div className="text-2xl md:text-5xl">{categoryData.icon}</div>
          <h1 className="text-2xl lg:text-4xl font-bold text-base-content">
            {title}
          </h1>
        </div>
        <p className="text-md md:text-xl text-base-content/70 max-w-3xl mx-auto">
          {description}
        </p>
      </div>

      {/* Search Section */}
      <div className="mb-8">
        <div className="max-w-md mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search tools..."
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              onClick={() => searchQuery.trim() ? setSearchQuery('') : null}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-all duration-200"
              type="button"
            >
              {searchQuery.trim() ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
            </button>
          </div>
          
          {/* Search Results Summary */}
          {searchQuery.trim() && (
            <div className="mt-4 text-center">
              <p className="text-sm text-base-content/70">
                {filteredSubcategories.length === 0 ? (
                  <span className="text-error">No tools found for "{searchQuery}"</span>
                ) : (
                  <span>Found {filteredSubcategories.length} subcategory{filteredSubcategories.length !== 1 ? 's' : ''} with matching tools</span>
                )}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Subcategories Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-base-content mb-8 text-center">
          {searchQuery.trim() ? 'Search Results' : 'Subcategories'}
        </h2>
        
        {filteredSubcategories.length === 0 && searchQuery.trim() ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-base-content mb-2">
              No tools found
            </h3>
            <p className="text-base-content/70 mb-4">
              Try searching with different keywords or browse all available tools.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="btn btn-primary"
            >
              Show all tools
            </button>
          </div>
        ) : (
          filteredSubcategories.map((subcategory) => {
            const subcategoryTools = getFilteredTools(subcategory);
            const subcategoryData = categoryData.subcategories?.find(s => s.slug === subcategory);
            
            // Don't show subcategory if no tools match the search
            if (subcategoryTools.length === 0) {
              return null;
            }
            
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
                <div className="ml-8 space-y-2 md:hidden">
                  {subcategoryTools.map((tool, index) => (
                    <div key={tool.id} className="flex items-center space-x-3">
                      <span className="text-base-content/60 font-medium min-w-[2rem]">
                        {index + 1}.
                      </span>
                      <Link 
                        href={`/${categorySlug}/${tool.id}`}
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
                <div className="hidden md:grid md:grid-cols-2 2xl:grid-cols-3 lg:gap-4 md:ml-8">
                  {subcategoryTools.map((tool, index) => (
                    <Link 
                      key={tool.id}
                      href={`/${categorySlug}/${tool.id}`}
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
          })
        )}
      </div>

              {/* Back to Home */}
        <div className="mt-12 text-center">
          <Link href="/" className="btn btn-outline btn-lg">
            ← Back to Home
          </Link>
        </div>
        </div>
      </div>
    );
} 