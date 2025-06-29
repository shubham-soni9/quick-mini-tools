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

  // Calculate tool counts for each category
  const getToolCount = (categorySlug: string) => {
    if (categorySlug === "all") {
      return tools.filter(tool => tool.ready !== false).length;
    }
    return tools.filter(tool => tool.category === categorySlug && tool.ready !== false).length;
  };

  const filteredTools = tools
    .filter(tool => activeCategory === "all" || tool.category === activeCategory)
    .filter(tool => tool.ready !== false);

  return (
    <section id="tools" className="scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Category Navigation - improved mobile scrolling */}
        <div className="mb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Browse Tools</h2>
          <div className="relative">
            <div className="flex space-x-2 pb-3 overflow-x-auto scrollbar-hide">
              {categories.map((cat) => {
                const toolCount = getToolCount(cat.slug);
                return (
                  <button
                    key={cat.slug}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`btn btn-sm ${
                      activeCategory === cat.slug
                        ? "btn-primary btn-success"
                        : "btn-soft btn-primary"
                    }`}
                  >
                    {cat.icon && <span className="text-sm">{cat.icon}</span>}
                    <span>{cat.name}</span>
                    <span className="badge badge-sm ml-1 bg-transparent text-base-content/70">
                      {toolCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Enhanced Grid - responsive columns with DaisyUI cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredTools.map((tool) => {
            const category = categories.find(c => c.slug === tool.category);
            const lightColor = category?.lightColor || "bg-gray-50 dark:bg-gray-800";
            
            return (
              <div key={tool.id} className="h-full">
                <Link href={`/${tool.id}`} className="block h-full">
                  <div className={`card h-full duration-200 ${lightColor}`}>
                    <div className="card-body p-3 sm:p-4">
                      {/* Tool content */}
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="flex-shrink-0">
                            <div className="w-6 h-6
                             flex items-center justify-center">
                              <span className="text-lg text-primary">{tool.icon}</span>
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
              </div>
            );
          })}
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