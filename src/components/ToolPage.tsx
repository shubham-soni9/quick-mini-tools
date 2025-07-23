import React from 'react';
import AdSlot from './AdSlot';
import { getToolComponent } from './utils/toolListRegistry';
import { getToolAboutComponent } from './utils/aboutRegistry';
import { getToolFaqData } from './utils/faqRegistry';
import SEOInterlinkingSection from './SEOInterlinkingSection';
import { getToolById } from './tools-categories';
import GenericFAQ from './tools/helper/GenericFAQ';

interface ToolPageProps {
  categorySlug: string;
  toolSlug: string;
  categoryTitle: string;
  commonTools?: string[];
}

export default function ToolPage({ 
  categorySlug, 
  toolSlug, 
  categoryTitle
}: ToolPageProps) {
  const toolId = toolSlug;
  const toolData = getToolById(toolId);

  if (!toolData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="flex max-w-[1920px] mx-auto">
          <AdSlot id="left-ad-container" position="left" className="border-r" />
          <div className="flex-1 min-w-0 max-w-[1600px] mx-auto">
            <div className="px-4 sm:px-6 py-4 w-full">
              <div className="card shadow-sm bg-white dark:bg-gray-800 p-4">
                <div className="alert alert-error">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Tool not found for ID: {toolId}. Please check if the tool exists.</span>
                </div>
              </div>
            </div>
          </div>
          <AdSlot id="right-ad-container" position="right" className="border-l" />
        </div>
      </div>
    );
  }

  // Get the components from the registry
  const ToolComponent = getToolComponent(toolId);
  const AboutComponent = getToolAboutComponent(toolId);
  const faqData = getToolFaqData(toolId);

  // If component not found, show error
  if (!ToolComponent) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="flex max-w-[1920px] mx-auto">
          <AdSlot id="left-ad-container" position="left" className="border-r" />
          <div className="flex-1 min-w-0 max-w-[1600px] mx-auto">
            <div className="px-4 sm:px-6 py-4 w-full">
              <div className="card shadow-sm bg-white dark:bg-gray-800 p-4">
                <div className="alert alert-error">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Tool component not found for ID: {toolId}. Please check if the component exists in the registry.</span>
                </div>
              </div>
            </div>
          </div>
          <AdSlot id="right-ad-container" position="right" className="border-l" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative">
      {/* Breadcrumb - Sticky and contained */}
      <div className="sticky top-16 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="mx-auto px-4">
          <div className="breadcrumbs text-xs md:text-sm py-2 overflow-x-auto whitespace-nowrap">
            <ul>
              <li>
                <a href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                  Home
                </a>
              </li>
              <li>
                <a href={`/${categorySlug}`} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                  {categoryTitle}
                </a>
              </li>
              <li>
                <span className="text-gray-900 dark:text-white font-medium">{toolData.name}</span>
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
              <div className="flex flex-col sm:flex-row justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-md bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-lg">
                    {toolData.icon}
                  </div>
                  <div>
                    <h1 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                      {toolData.name}
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {toolData.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tool Content */}
            <div className="space-y-3">
              <div className="card bg-white dark:bg-gray-800">
                <ToolComponent />
              </div>
            </div>

            {/* About Section */}
            {AboutComponent && (
              <div className="mt-3">
                <div className="card bg-white dark:bg-gray-800">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-4 ml-4">About {toolData.name}</h2>
                  <AboutComponent />
                </div>
              </div>
            )}

            {/* FAQ Section */}
            {faqData && faqData.length > 0 && (
              <div className="mt-3">
                <div className="card bg-white dark:bg-gray-800">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-4 ml-4">Frequently Asked Questions</h2>
                  <GenericFAQ 
                    faqs={faqData} 
                    accordionName={`${toolData.id}-faq-accordion`}
                  />
                </div>
              </div>
            )}

            {/* SEO Interlinking Section */}
            <SEOInterlinkingSection
              currentToolId={toolId}
              currentCategorySlug={categorySlug}
              currentCategoryTitle={categoryTitle}
              showRelatedTools={true}
              showPopularTools={true}
              showCategoryNavigation={true}
              maxRelatedTools={6}
              maxCategories={4}
              maxToolsPerCategory={2}
            />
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