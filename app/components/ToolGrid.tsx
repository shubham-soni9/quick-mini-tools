"use client";

import { useState } from "react";
import { categories, tools } from "./constants";

interface Category {
  name: string;
  slug: string;
}

interface Tool {
  name: string;
  description: string;
  icon: string;
  category: string;
  link: string;
}

export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredTools = activeCategory === "all" 
    ? tools 
    : tools.filter((tool: Tool) => tool.category === activeCategory);

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Category Navigation */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Browse Tools</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat: Category) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool: Tool) => (
            <a
              key={tool.link}
              href={tool.link}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all hover:border-blue-500 dark:hover:border-blue-400 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors">
                  <img src={tool.icon} alt="" className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{tool.name}</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">{tool.description}</p>
              <div className="mt-4">
                <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                  {categories.find((c: Category) => c.slug === tool.category)?.name}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}