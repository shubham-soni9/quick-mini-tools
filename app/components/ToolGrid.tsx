"use client";

import Link from "next/link";
import { categories, tools } from "./constants";

export default function ToolsSection() {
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
      </div>
    </section>
  );
}