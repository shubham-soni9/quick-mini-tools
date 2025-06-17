import { Tool, Category } from './constants';

interface ToolSkeletonProps {
  tool: Tool;
  category?: Category;
  children: React.ReactNode;
}

export default function ToolSkeleton({ tool, category, children }: ToolSkeletonProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumb - Tight and contained */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="mx-auto px-4 max-w-7xl">
          <nav className="flex items-center space-x-2 py-2 text-xs md:text-sm overflow-x-auto whitespace-nowrap">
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
                <a 
                  href={`/#tools?category=${tool.category}`}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                >
                  {category.name}
                </a>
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
      <div className="flex max-w-full mx-20">
        {/* Left Ad - Fixed with proper spacing */}
        <div className="hidden lg:block w-48 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 my-6">
          <div className="sticky top-0 h-screen flex items-center justify-center p-4">
            <div className="text-xs text-gray-400 h-[600px] w-full flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-600 rounded">
              Ad Space (160x600)
            </div>
          </div>
        </div>

        {/* Center Content - Perfectly balanced */}
        <div className="flex-1 min-w-0"> {/* min-w-0 prevents flex overflow */}
          <div className="mx-auto px-4 sm:px-6 py-6 w-full">
            {/* Tool Header - Consistent padding */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-5 mb-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-2xl">
                  {tool.icon}
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1.5">
                    {tool.name}
                  </h1>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-2">
                    {tool.description}
                  </p>
                  <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    <span className="inline-flex items-center gap-1">
                      {category?.icon && <span>{category.icon}</span>}
                      {category?.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tool Content - Clean spacing */}
            <div className="space-y-6">
              {children}
            </div>
          </div>
        </div>

        {/* Right Ad - Mirrors left */}
        <div className="hidden lg:block w-48 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 my-6">
          <div className="sticky top-0 h-screen flex items-center justify-center p-4">
            <div className="text-xs text-gray-400 h-[600px] w-full flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-600 rounded">
              Ad Space (160x600)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
