"use client";

import { useState } from "react";
import { categories, tools } from "./constants";

export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [adminMode, setAdminMode] = useState(false); // Toggle for admin view

  // Filter tools based on category and visibility
  const filteredTools = tools
    .filter(tool => activeCategory === "all" || tool.category === activeCategory)
    .filter(tool => adminMode || !tool.hidden); // Hide tools marked as hidden unless in admin mode

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Admin toggle (could be moved to a more secure location) */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setAdminMode(!adminMode)}
            className={`px-3 py-1 text-xs rounded-full ${adminMode ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}
          >
            {adminMode ? 'Admin Mode: ON' : 'Admin Mode: OFF'}
          </button>
        </div>

        {/* Category Navigation */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Browse Tools</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {cat.icon && <span>{cat.icon}</span>}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <a
              key={tool.link}
              href={tool.comingSoon ? '#' : tool.link}
              className={`relative bg-white dark:bg-gray-800 border rounded-xl p-6 hover:shadow-lg transition-all group ${
                tool.hidden ? 'border-red-200 dark:border-red-900/50' : 
                tool.comingSoon ? 'border-yellow-200 dark:border-yellow-900/50' :
                'border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400'
              }`}
              aria-disabled={tool.comingSoon}
            >
              {/* Admin/hidden indicators */}
              {tool.hidden && adminMode && (
                <span className="absolute top-2 right-2 bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                  Hidden
                </span>
              )}
              {tool.comingSoon && (
                <span className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                  Coming Soon
                </span>
              )}
              {tool.featured && (
                <span className="absolute top-2 left-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  Featured
                </span>
              )}

              <div className="flex items-center gap-4 mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  tool.comingSoon ? 'bg-yellow-100 dark:bg-yellow-900/50' :
                  tool.hidden ? 'bg-red-100 dark:bg-red-900/50' :
                  'bg-blue-100 dark:bg-blue-900/50 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50'
                }`}>
                  <span className="text-lg">{tool.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {tool.name}
                  {tool.comingSoon && <span className="text-yellow-500 ml-2">🔜</span>}
                </h3>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400">{tool.description}</p>
              
              <div className="mt-4 flex justify-between items-center">
                <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                  {categories.find(c => c.slug === tool.category)?.name}
                </span>
                {tool.comingSoon && (
                  <span className="text-xs text-yellow-600 dark:text-yellow-400">
                    Coming soon
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No tools found in this category{adminMode ? '' : ' (some tools may be hidden)'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}