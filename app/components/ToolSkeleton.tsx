import { Tool, Category } from './constants';

interface ToolSkeletonProps {
  tool: Tool;
  category?: Category;
  children: React.ReactNode;
}

export default function ToolSkeleton({ tool, category, children }: ToolSkeletonProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 0">
      {/* Simple Breadcrumb - Top Center */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav className="flex items-center space-x-2 py-1 text-sm">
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

      {/* Main Layout */}
      <div className="flex">
        {/* Left Ad - Fixed Width */}
        <div className="hidden lg:block w-40 xl:w-48 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <div className="sticky top-0 h-screen flex items-center justify-center p-2">
            <div className="text-xs text-gray-400 h-[600px] w-full flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-600">
              Ad Space (160x600)
            </div>
          </div>
        </div>

        {/* Center Content */}
        <div className="flex-1">
          <div className="container mx-auto px-4 py-6 max-w-4xl">
            {/* Tool Header */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-5 mb-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-2xl">
                  {tool.icon}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {tool.name}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    {tool.description}
                  </p>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    <span>{category?.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tool Content */}
            <div className="space-y-6">
              {children}
            </div>
          </div>
        </div>

        {/* Right Ad - Fixed Width */}
        <div className="hidden lg:block w-40 xl:w-48 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
          <div className="sticky top-0 h-screen flex items-center justify-center p-2">
            <div className="text-xs text-gray-400 h-[600px] w-full flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-600">
              Ad Space (160x600)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
