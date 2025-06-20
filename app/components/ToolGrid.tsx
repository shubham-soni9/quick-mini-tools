"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { categories, tools } from "./constants";

export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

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
    .filter(tool => !tool.hidden);

  return (
    <section id="tools" className="scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Category Navigation - improved mobile scrolling */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Browse Tools</h2>
          <div className="relative">
            <div className="flex space-x-2 pb-3 overflow-x-auto scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`btn btn-sm ${
                    activeCategory === cat.slug
                      ? "btn-primary"
                      : "btn-outline"
                  }`}
                >
                  {cat.icon && <span className="text-sm">{cat.icon}</span>}
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Grid - responsive columns with DaisyUI cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTools.map((tool) => (
            <div key={tool.link} className="h-full">
              {tool.comingSoon ? (
                <div className="card h-full bg-base-100 shadow-sm border border-warning/20">
                  <div className="card-body p-3 sm:p-4">
                    {/* Status badges */}
                    <div className="flex justify-between items-start mb-2">
                      <div className={`badge badge-sm ${
                        tool.category === 'ai-tools' ? 'badge-primary' :
                        tool.category === 'financial' ? 'badge-success' :
                        'badge-neutral'
                      }`}>
                        {categories.find(c => c.slug === tool.category)?.name}
                      </div>
                    </div>

                    {/* Tool content */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="avatar placeholder">
                          <div className="bg-warning/20 text-warning rounded-lg w-7 h-7 sm:w-8 sm:h-8">
                            <span className="text-sm">{tool.icon}</span>
                          </div>
                        </div>
                        <h3 className="card-title text-sm line-clamp-2">
                          {tool.name}
                        </h3>
                      </div>
                      <p className="text-xs text-base-content/70 line-clamp-2">
                        {tool.description}
                      </p>
                    </div>

                    {/* Coming soon footer */}
                    <div className="card-actions justify-end mt-2 pt-2 border-t border-warning/20">
                      <div className="badge badge-warning badge-sm gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        Coming soon
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link href={`/${tool.id}`} className="block h-full">
                  <div className="card h-full bg-base-100 shadow-sm hover:shadow-md transition-shadow duration-200 hover:border-primary/30">
                    <div className="card-body p-3 sm:p-4">
                      {/* Status badges */}
                      <div className="flex justify-between items-start mb-2">
                        <div className={`badge badge-sm ${
                          tool.category === 'ai-tools' ? 'badge-primary' :
                          tool.category === 'financial' ? 'badge-success' :
                          'badge-neutral'
                        }`}>
                          {categories.find(c => c.slug === tool.category)?.name}
                        </div>
                      </div>

                      {/* Tool content */}
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="avatar placeholder">
                            <div className="bg-primary/20 text-primary rounded-lg w-7 h-7 sm:w-8 sm:h-8">
                              <span className="text-sm">{tool.icon}</span>
                            </div>
                          </div>
                          <h3 className="card-title text-sm line-clamp-2">
                            {tool.name}
                          </h3>
                        </div>
                        <p className="text-xs text-base-content/70 line-clamp-2">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-10 sm:py-12">
            <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 mb-4 text-base-content/40">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-medium text-base-content mb-1">
              No tools found
            </h3>
            <p className="text-sm sm:text-base text-base-content/70 max-w-md mx-auto">
              No available tools in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}