import { Tool, Category } from './constants';
import AdSlot from './AdSlot';
import GenericFAQ from "@/components/tools/helper/GenericFAQ";

interface ToolSkeletonProps {
  tool: Tool;
  category?: Category;
  children: React.ReactNode;
  faqData?: any[];
  aboutContent?: React.ReactNode;
}

export default function ToolSkeleton({ tool, category, children, faqData, aboutContent }: ToolSkeletonProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative">
      {/* Breadcrumb - Sticky and contained */}
      <div className="sticky top-16 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="mx-auto px-4 max-w-7xl">
          <div className="breadcrumbs text-xs md:text-sm py-2 overflow-x-auto whitespace-nowrap">
            <ul>
              <li>
                <a href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">Home</a>
              </li>
              <li>
                <a href="/#tools" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">Tools</a>
              </li>
              {category && (
                <li>
                  <a 
                    href={`/#tools?category=${tool.category}`}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                  >
                    {category.name}
                  </a>
                </li>
              )}
              <li>
                <span className="text-gray-900 dark:text-white font-medium">{tool.name}</span>
              </li>
            </ul>
          </div>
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
            <div className="card shadow-sm bg-white dark:bg-gray-800 p-4 mb-3">
              <div className="flex flex-col sm:flex-row  justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-md bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-lg">
                    {tool.icon}
                  </div>
                  <div>
                    <h1 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                      {tool.name}
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {tool.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tool Content */}
            <div className="space-y-3">
              {children}
            </div>

            {/* About Section */}
            {aboutContent && (
              <div className="mt-3">
                {aboutContent}
              </div>
            )}

            {/* FAQ Section */}
            {faqData && faqData.length > 0 && (
              <div className="mt-3">
                <GenericFAQ 
                  faqs={faqData} 
                  accordionName={`${tool.id}-faq-accordion`}
                />
              </div>
            )}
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