import { Tool, Category } from './constants';
import AdSlot from './AdSlot';

interface ToolSkeletonProps {
  tool: Tool;
  category?: Category;
  children: React.ReactNode;
}

export default function ToolSkeleton({ tool, category, children }: ToolSkeletonProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="mx-auto px-4 max-w-7xl">
          <nav className="flex items-center space-x-2 py-2 text-xs md:text-sm overflow-x-auto whitespace-nowrap">
            {/* ... breadcrumb content remains the same ... */}
          </nav>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex max-w-[1920px] mx-auto">
        {/* Left Ad */}
        <AdSlot 
          id="left-ad-container" 
          position="left" 
          className="border-r"
        />

        {/* Center Content */}
        <div className="flex-1 min-w-0 max-w-[1600px] mx-auto">
          <div className="px-4 sm:px-6 py-4 w-full">
            {/* Tool Header */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 mb-6">
              {/* ... header content remains the same ... */}
            </div>

            {/* Tool Content */}
            <div className="space-y-6">
              {children}
            </div>
          </div>
        </div>

        {/* Right Ad */}
        <AdSlot 
          id="right-ad-container" 
          position="right" 
          className="border-l"
        />
      </div>
    </div>
  );
}