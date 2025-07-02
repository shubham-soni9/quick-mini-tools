"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { categories, tools, Category, Tag } from "./constants";

export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTag, setActiveTag] = useState<string>("all");
  const [showTags, setShowTags] = useState<boolean>(false);

  // Listen for hash changes and set category from URL
  useEffect(() => {
    function updateCategoryFromHash() {
      if (typeof window !== 'undefined') {
        const hash = window.location.hash;
        if (hash.startsWith('#tools')) {
          const categoryMatch = hash.match(/category=([\w-]+)/);
          const tagMatch = hash.match(/tag=([\w-]+)/);
          
          if (categoryMatch && categoryMatch[1]) {
            setActiveCategory(categoryMatch[1]);
            setShowTags(true);
          } else {
            setActiveCategory('all');
            setShowTags(false);
          }
          
          if (tagMatch && tagMatch[1]) {
            setActiveTag(tagMatch[1]);
          } else {
            setActiveTag('all');
          }
        }
      }
    }
    updateCategoryFromHash();
    window.addEventListener('hashchange', updateCategoryFromHash);
    return () => window.removeEventListener('hashchange', updateCategoryFromHash);
  }, []);

  // Calculate tool counts for each category
  const getToolCount = (categorySlug: string, tagSlug?: string) => {
    if (categorySlug === "all") {
      return tools.filter(tool => tool.ready !== false).length;
    }
    
    if (tagSlug && tagSlug !== "all") {
      return tools.filter(tool => 
        tool.category === categorySlug && 
        tool.tags === tagSlug && 
        tool.ready !== false
      ).length;
    }
    
    return tools.filter(tool => 
      tool.category === categorySlug && 
      tool.ready !== false
    ).length;
  };

  // Get current category object
  const currentCategory = categories.find(cat => cat.slug === activeCategory);

  // Filter tools based on active category and tag
  const filteredTools = tools
    .filter(tool => {
      if (activeCategory === "all") return tool.ready !== false;
      if (activeTag === "all") {
        return tool.category === activeCategory && tool.ready !== false;
      }
      return tool.category === activeCategory && 
             tool.tags === activeTag && 
             tool.ready !== false;
    });

  const handleCategoryClick = (categorySlug: string) => {
    setActiveCategory(categorySlug);
    setActiveTag("all");
    setShowTags(categorySlug !== "all");
    
    // Update URL hash
    if (categorySlug === "all") {
      window.location.hash = "#tools";
    } else {
      window.location.hash = `#tools?category=${categorySlug}`;
    }
  };

  const handleTagClick = (tagSlug: string) => {
    setActiveTag(tagSlug);
    
    // Update URL hash
    if (tagSlug === "all") {
      window.location.hash = `#tools?category=${activeCategory}`;
    } else {
      window.location.hash = `#tools?category=${activeCategory}&tag=${tagSlug}`;
    }
  };

  return (
    <section id="tools" className="scroll-mt-16 mt-8">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Enhanced Category Navigation */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-0">
              Browse Tools
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {filteredTools.length} tool{filteredTools.length !== 1 ? 's' : ''} available
            </div>
          </div>
          
          {/* Main Categories - Professional Design */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const toolCount = getToolCount(cat.slug);
                const isActive = activeCategory === cat.slug;
                
                return (
                  <button
                    key={cat.slug}
                    onClick={() => handleCategoryClick(cat.slug)}
                    className={`
                      group relative px-3 py-2 rounded-lg border transition-all duration-150 
                      hover:shadow-sm
                      ${isActive 
                        ? 'border-primary bg-primary text-primary-content' 
                        : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-primary/50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-2">
                      {cat.icon && (
                        <span className="text-sm">
                          {cat.icon}
                        </span>
                      )}
                      <span className={`font-medium text-sm ${isActive ? 'text-primary-content' : 'text-gray-900 dark:text-white'}`}>
                        {cat.name}
                      </span>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                        isActive 
                          ? 'bg-primary-content/20 text-primary-content' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                      }`}>
                        {toolCount}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tags - Professional Design */}
          {showTags && currentCategory?.tags && (
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-4 bg-primary rounded-full"></div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {currentCategory.name} Tags
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleTagClick("all")}
                  className={`
                    group px-2.5 py-1.5 rounded-md border transition-all duration-150 
                    hover:shadow-sm
                    ${activeTag === "all"
                      ? 'border-primary bg-primary/10 text-primary border-primary' 
                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-primary/50'
                    }
                  `}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium">
                      All {currentCategory.name}
                    </span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      activeTag === "all"
                        ? 'bg-primary text-primary-content'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}>
                      {getToolCount(currentCategory.slug)}
                    </span>
                  </div>
                </button>
                
                {currentCategory.tags.map((tag) => {
                  const toolCount = getToolCount(currentCategory.slug, tag.slug);
                  const isActive = activeTag === tag.slug;
                  
                  return (
                    <button
                      key={tag.slug}
                      onClick={() => handleTagClick(tag.slug)}
                      className={`
                        group px-2.5 py-1.5 rounded-md border transition-all duration-150 
                        hover:shadow-sm
                        ${isActive
                          ? 'border-primary bg-primary/10 text-primary border-primary' 
                          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-primary/50'
                        }
                      `}
                    >
                      <div className="flex items-center gap-1.5">
                        {tag.icon && (
                          <span className="text-xs">
                            {tag.icon}
                          </span>
                        )}
                        <span className="text-xs font-medium">
                          {tag.name}
                        </span>
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-primary text-primary-content'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                        }`}>
                          {toolCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Calculators Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">🧮</div>
                <div>
                  <h3 className="text-xl font-bold text-base-content mb-2">
                    Calculator Collection
                  </h3>
                  <p className="text-base-content/70">
                    Explore our comprehensive collection of calculators for finance, health, science, and more.
                  </p>
                </div>
              </div>
              <Link href="/calculators" className="btn btn-primary">
                Browse Calculators
              </Link>
            </div>
          </div>
        </div>

        {/* Professional 2-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredTools.map((tool) => {
            const category = categories.find(c => c.slug === tool.category);
            const lightColor = category?.lightColor || "bg-gray-50 dark:bg-gray-800";
            
            return (
              <div key={tool.id} className="group">
                <Link href={
                  // Use new calculator structure for calculator categories
                  ['finance', 'health', 'chemistry', 'physics', 'biology', 'ecology', 'converter', 'construction'].includes(tool.category)
                    ? `/calculators/${tool.category}/${tool.id.replace(`${tool.category}-`, '')}`
                    : `/${tool.id}`
                } className="block">
                  <div className={`
                    card h-full transition-all duration-200 hover:shadow-md 
                    ${lightColor} border border-gray-200 dark:border-gray-700
                    hover:border-primary/30
                  `}>
                    <div className="card-body p-3">
                      {/* Tool content */}
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                            <span className="text-base text-primary">
                              {tool.icon}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors duration-150">
                            {tool.name}
                          </h3>
                          <p className="text-xs text-base-content/70 line-clamp-2 leading-relaxed">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Category badge */}
                      {category && (
                        <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {category.name}
                          </span>
                          {tool.tags && (
                            <>
                              <span className="text-gray-300 dark:text-gray-600 text-xs">•</span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {currentCategory?.tags?.find(t => t.slug === tool.tags)?.name || tool.tags}
                              </span>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Professional No tools found message */}
        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 mb-4 text-base-content/30">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-base-content mb-2">
              No tools found
            </h3>
            <p className="text-sm text-base-content/70 max-w-md mx-auto mb-4">
              {activeTag !== "all" 
                ? `No available tools in ${currentCategory?.tags?.find(t => t.slug === activeTag)?.name || activeTag}.`
                : "No available tools in this category."
              }
            </p>
            <button
              onClick={() => handleCategoryClick("all")}
              className="btn btn-primary btn-sm"
            >
              View All Tools
            </button>
          </div>
        )}
      </div>
    </section>
  );
}