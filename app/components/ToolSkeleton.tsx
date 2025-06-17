import { Tool, Category } from './constants';

interface ToolSkeletonProps {
  tool: Tool;
  category?: Category;
  children: React.ReactNode;
}

export default function ToolSkeleton({ tool, category, children }: ToolSkeletonProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumb Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <a href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
              Home
            </a>
            <span className="text-gray-400">/</span>
            <a href="/#tools" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
              Tools
            </a>
            {category && (
              <>
                <span className="text-gray-400">/</span>
                <span className="text-gray-600 dark:text-gray-400">
                  {category.name}
                </span>
              </>
            )}
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 dark:text-white font-medium">
              {tool.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Left Ad Space */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              {/* Ad Space 1 */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 mb-6">
                <div className="text-center text-gray-400 dark:text-gray-500">
                  <div className="h-64 flex items-center justify-center">
                    Ad Space
                    <br />
                    300x250
                  </div>
                </div>
              </div>

              {/* Related Tools */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Related Tools
                </h3>
                <div className="space-y-2 text-sm">
                  <a href="/" className="block text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                    Browse all tools
                  </a>
                  <a href={`/#tools?category=${tool.category}`} className="block text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                    {category?.name} tools
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Tool Header */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-2xl">
                  {tool.icon}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                      {tool.name}
                    </h1>
                    {tool.featured && (
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    {tool.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      {category?.icon} {category?.name}
                    </span>
                    <span>•</span>
                    <span>Free to use</span>
                    <span>•</span>
                    <span>No registration required</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tool Content */}
            <div className="space-y-6">
              {children}
            </div>

            {/* Bottom Ad Space - Mobile/Desktop */}
            <div className="mt-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                <div className="text-center text-gray-400 dark:text-gray-500">
                  <div className="h-24 flex items-center justify-center">
                    Ad Space - 728x90 (Desktop) / 320x50 (Mobile)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Ad Space 2 */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                <div className="text-center text-gray-400 dark:text-gray-500">
                  <div className="h-64 flex items-center justify-center">
                    Ad Space
                    <br />
                    300x250
                  </div>
                </div>
              </div>

              {/* Tool Info */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  About This Tool
                </h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex justify-between">
                    <span>Category:</span>
                    <span className="font-medium">{category?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="font-medium">Free Online Tool</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className="font-medium text-green-600">Active</span>
                  </div>
                </div>
              </div>

              {/* Ad Space 3 */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                <div className="text-center text-gray-400 dark:text-gray-500">
                  <div className="h-32 flex items-center justify-center">
                    Ad Space
                    <br />
                    300x100
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 