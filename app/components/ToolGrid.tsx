"use client";

import Link from "next/link";
import { categories, tools } from "./constants";

export default function ToolsSection() {
  return (
    <section id="tools" className="scroll-mt-16 mt-8">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Calculators Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div className="text-5xl">🧮</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-base-content mb-3">
                    Calculator Collection
                  </h3>
                  <p className="text-base-content/70 mb-4 text-lg">
                    Discover our extensive library of specialized calculators designed to solve real-world problems across multiple domains.
                  </p>
                  
                  {/* Feature highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Financial planning & investment tools</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Health & fitness calculators</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Scientific & engineering formulas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Unit converters & measurements</span>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">100+</span>
                      <span className="text-base-content/70">Specialized Calculators</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">15+</span>
                      <span className="text-base-content/70">Categories</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">24/7</span>
                      <span className="text-base-content/70">Available</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center lg:items-end space-y-4">
                <Link href="/calculators" className="btn btn-primary btn-lg">
                  Browse All Calculators
                </Link>
                <p className="text-xs text-base-content/60 text-center lg:text-right max-w-xs">
                  Free, accurate, and easy-to-use calculators for professionals, students, and everyday users
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Converters Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border border-green-200 dark:border-green-800">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div className="text-5xl">🔄</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-base-content mb-3">
                    Converters Collection
                  </h3>
                  <p className="text-base-content/70 mb-4 text-lg">
                    Transform values between different units, formats, and systems with our comprehensive converter tools.
                  </p>
                  
                  {/* Feature highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Unit & measurement converters</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Currency & exchange rates</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Data format conversions</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Time zone & date tools</span>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-green-600 dark:text-green-400">50+</span>
                      <span className="text-base-content/70">Converter Tools</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-green-600 dark:text-green-400">200+</span>
                      <span className="text-base-content/70">Unit Types</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-green-600 dark:text-green-400">Real-time</span>
                      <span className="text-base-content/70">Updates</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center lg:items-end space-y-4">
                <Link href="/converters" className="btn btn-success btn-lg">
                  Browse All Converters
                </Link>
                <p className="text-xs text-base-content/60 text-center lg:text-right max-w-xs">
                  Instant conversions with live rates and precise calculations for global use
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Generators Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 rounded-2xl p-8 border border-purple-200 dark:border-purple-800">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div className="text-5xl">⚡</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-base-content mb-3">
                    Generators Collection
                  </h3>
                  <p className="text-base-content/70 mb-4 text-lg">
                    Create, generate, and produce various types of content, codes, and data with our powerful generator tools.
                  </p>
                  
                  {/* Feature highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Password & security generators</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Code & hash generators</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">Data & text generators</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-base-content/80">ID & reference generators</span>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-purple-600 dark:text-purple-400">30+</span>
                      <span className="text-base-content/70">Generator Tools</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-purple-600 dark:text-purple-400">Secure</span>
                      <span className="text-base-content/70">Algorithms</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-purple-600 dark:text-purple-400">Instant</span>
                      <span className="text-base-content/70">Results</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center lg:items-end space-y-4">
                <Link href="/generators" className="btn btn-secondary btn-lg">
                  Browse All Generators
              </Link>
                <p className="text-xs text-base-content/60 text-center lg:text-right max-w-xs">
                  Professional-grade generators with customizable options and secure outputs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}