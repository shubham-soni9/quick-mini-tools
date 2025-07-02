"use client";

import Link from "next/link";
import { categories, tools } from "./constants";

export default function ToolsSection() {
  // Get category description for collection cards
  const getCategoryDescription = (categorySlug: string): string => {
    const descriptions: Record<string, string> = {
      'development': 'Essential tools for developers including code utilities, data formats, security tools, and web development resources.',
      'finance': 'Comprehensive financial calculators for loans, mortgages, investments, taxes, retirement planning, and currency conversion.',
      'network': 'Network diagnostics, DNS tools, HTTP analysis, and developer utilities for network management and troubleshooting.',
      'health': 'Health and fitness calculators covering body measurements, nutrition, mental health, pregnancy, and medical monitoring.',
      'chemistry': 'Advanced chemistry calculators for stoichiometry, thermodynamics, electrochemistry, and molecular calculations.',
      'physics': 'Physics calculators covering mechanics, thermodynamics, electromagnetism, optics, and modern physics concepts.',
      'converter': 'Unit converters for numerical systems, scientific units, weights, financial calculations, and lifestyle measurements.',
      'text-tools': 'Text processing, formatting, encryption, and generation tools for content creation and manipulation.',
      'data-tools': 'Data conversion, analysis, generation, and validation tools for working with various data formats.',
      'productivity-tools': 'Time management, task tracking, goal setting, and habit building tools to boost productivity.',
      'biology': 'Biological calculators for genetics, physiology, ecology, microbiology, and laboratory calculations.',
      'ecology': 'Ecological tools for population dynamics, ecosystem analysis, environmental impact, and conservation planning.',
      'construction': 'Construction calculators for area/volume, concrete, cost estimation, structural analysis, and materials.'
    };
    
    return descriptions[categorySlug] || 'A comprehensive collection of specialized tools and calculators for various applications.';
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
              {tools.filter(tool => tool.ready !== false).length} tools available across all collections
            </div>
          </div>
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
          {categories.filter(cat => cat.slug !== "all").map((category) => {
            const categoryTools = tools.filter(tool => 
              tool.category === category.slug && tool.ready !== false
            );
            const toolCount = categoryTools.length;
            const lightColor = category.lightColor || "bg-gray-50 dark:bg-gray-800";
            
            return (
              <div key={category.slug} className="group">
                <Link href={
                  // Use new calculator structure for calculator categories
                  ['finance', 'health', 'chemistry', 'physics', 'biology', 'ecology', 'converter', 'construction'].includes(category.slug)
                    ? `/calculators/${category.slug}`
                    : `#tools?category=${category.slug}`
                } className="block">
                  <div className={`
                    card h-full transition-all duration-200 hover:shadow-md 
                    ${lightColor} border border-gray-200 dark:border-gray-700
                    hover:border-primary/30
                  `}>
                    <div className="card-body p-4">
                      {/* Category content */}
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <span className="text-2xl text-primary">
                              {category.icon}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-lg line-clamp-2 mb-2 group-hover:text-primary transition-colors duration-150">
                            {category.name} Collection
                          </h3>
                          <p className="text-sm text-base-content/70 line-clamp-3 leading-relaxed mb-3">
                            {getCategoryDescription(category.slug)}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {toolCount} tool{toolCount !== 1 ? 's' : ''} available
                            </span>
                            <div className="btn btn-primary btn-sm">
                              Explore
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}