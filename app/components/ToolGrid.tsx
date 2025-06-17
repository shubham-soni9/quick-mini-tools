"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { categories, tools } from "./constants";

export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [adminMode, setAdminMode] = useState(false);

  // Listen for hash changes and set category from URL
  useEffect(() => {
    function updateCategoryFromHash() {
      if (typeof window !== 'undefined') {
        const hash = window.location.hash;
        if (hash.startsWith('#tools')) {
          const match = hash.match(/category=([\w-]+)/);
          if (match && match[1]) {
            setActiveCategory(match[1]);
          } else {
            setActiveCategory('all');
          }
        }
      }
    }
    updateCategoryFromHash();
    window.addEventListener('hashchange', updateCategoryFromHash);
    return () => window.removeEventListener('hashchange', updateCategoryFromHash);
  }, []);

  const filteredTools = tools
    .filter(tool => activeCategory === "all" || tool.category === activeCategory)
    .filter(tool => adminMode || !tool.hidden);

  return (
    <section id="tools" className="py-8 md:py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Admin toggle - more discreet */}
        <div className="flex justify-end mb-2">
          <button
            onClick={() => setAdminMode(!adminMode)}
            className={`px-2 py-1 text-[0.65rem] rounded-full ${adminMode ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}
            aria-label="Toggle admin mode"
          >
            {adminMode ? '👁️ Admin' : '👁️'}
          </button>
        </div>

        {/* Category Navigation - improved mobile scrolling */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Browse Tools</h2>
          <div className="relative">
            <div className="flex space-x-2 pb-3 overflow-x-auto scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    activeCategory === cat.slug
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {cat.icon && <span className="text-sm">{cat.icon}</span>}
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Grid - responsive columns with better card sizing */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredTools.map((tool) => (
            <div
              key={tool.link}
              className={`relative flex flex-col h-full border rounded-xl transition-all ${
                tool.hidden 
                  ? 'border-red-200 dark:border-red-900/50 bg-red-50/30 dark:bg-red-900/10' 
                  : tool.comingSoon 
                    ? 'border-yellow-200 dark:border-yellow-900/50 bg-yellow-50/30 dark:bg-yellow-900/10'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 bg-white dark:bg-gray-800 hover:shadow-md'
              }`}
            >
              {tool.comingSoon ? (
                <div className="flex flex-col h-full p-4 sm:p-5 cursor-not-allowed">
                  {/* Status badges */}
                  <div className="flex justify-between items-start mb-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded text-[0.65rem] sm:text-xs font-medium ${
                      tool.category === 'ai-tools' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                      tool.category === 'financial' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}>
                      {categories.find(c => c.slug === tool.category)?.name}
                    </span>
                    
                    <div className="flex space-x-1">
                      {tool.hidden && adminMode && (
                        <span className="bg-red-100 text-red-800 text-[0.65rem] px-1.5 py-0.5 rounded-full">
                          Hidden
                        </span>
                      )}
                      {tool.comingSoon && (
                        <span className="bg-yellow-100 text-yellow-800 text-[0.65rem] px-1.5 py-0.5 rounded-full">
                          Soon
                        </span>
                      )}
                      {tool.featured && (
                        <span className="bg-blue-100 text-blue-800 text-[0.65rem] px-1.5 py-0.5 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Tool content */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center text-lg ${
                        tool.comingSoon ? 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-600' :
                        tool.hidden ? 'bg-red-100 dark:bg-red-900/50 text-red-600' :
                        'bg-blue-100 dark:bg-blue-900/50 text-blue-600'
                      }`}>
                        {tool.icon}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                        {tool.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                      {tool.description}
                    </p>
                  </div>

                  {/* Coming soon footer */}
                  <div className="mt-3 pt-2 border-t border-yellow-200 dark:border-yellow-800">
                    <span className="text-xs text-yellow-600 dark:text-yellow-400">
                      Coming in next update
                    </span>
                  </div>
                </div>
              ) : (
                <Link
                  href={`/tools/${tool.id}`}
                  className="flex flex-col h-full p-4 sm:p-5"
                >
                  {/* Status badges */}
                  <div className="flex justify-between items-start mb-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded text-[0.65rem] sm:text-xs font-medium ${
                      tool.category === 'ai-tools' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                      tool.category === 'financial' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}>
                      {categories.find(c => c.slug === tool.category)?.name}
                    </span>
                    
                    <div className="flex space-x-1">
                      {tool.hidden && adminMode && (
                        <span className="bg-red-100 text-red-800 text-[0.65rem] px-1.5 py-0.5 rounded-full">
                          Hidden
                        </span>
                      )}
                      {tool.featured && (
                        <span className="bg-blue-100 text-blue-800 text-[0.65rem] px-1.5 py-0.5 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Tool content */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center text-lg ${
                        tool.hidden ? 'bg-red-100 dark:bg-red-900/50 text-red-600' :
                        'bg-blue-100 dark:bg-blue-900/50 text-blue-600'
                      }`}>
                        {tool.icon}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                        {tool.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                      {tool.description}
                    </p>
                  </div>
                </Link>
              )}
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-10 sm:py-12">
            <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 mb-4 text-gray-400 dark:text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-medium text-gray-900 dark:text-white mb-1">
              No tools found
            </h3>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              {adminMode 
                ? "No tools in this category yet" 
                : "No available tools in this category (some may be hidden)"}
            </p>
            {!adminMode && (
              <button 
                onClick={() => setAdminMode(true)}
                className="mt-4 text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Are you an admin? Click to view hidden tools
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}