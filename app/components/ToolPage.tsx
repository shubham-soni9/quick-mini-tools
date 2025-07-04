"use client";

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getToolById } from '@/app/components/constants';
import ToolSkeleton from '@/app/components/ToolSkeleton';
import { getToolComponent, getToolAboutComponent, getToolFaqData } from '@/app/components/utils/toolComponentRegistry';
import GenericFAQ from '@/app/components/tools/helper/GenericFAQ';

interface ToolPageProps {
  categorySlug: string;
  toolSlug: string;
  categoryTitle: string;
  commonTools?: string[];
}

export default function ToolPage({ 
  categorySlug, 
  toolSlug, 
  categoryTitle,
  commonTools = []
}: ToolPageProps) {
  const toolId = `${categorySlug}-${toolSlug}`;
  const toolData = getToolById(toolId);

  if (!toolData) {
    notFound();
  }

  // Get the components from the registry
  const ToolComponent = getToolComponent(toolId);
  const AboutComponent = getToolAboutComponent(toolId);
  const faqData = getToolFaqData(toolId);

  // If component not found, show error
  if (!ToolComponent) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-error">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Tool component not found for ID: {toolId}. Please check if the component exists in the registry.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <div className="breadcrumbs text-sm">
          <ul>
            <li>
              <Link href="/" className="text-primary hover:text-primary-focus">
                Home
              </Link>
            </li>
            <li>
              <Link href={`/${categorySlug}`} className="text-primary hover:text-primary-focus">
                {categoryTitle}
              </Link>
            </li>
            <li>
              <span className="text-base-content">{toolData.name}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center space-y-4 mb-8">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="text-4xl">{toolData.icon}</div>
          <h1 className="text-3xl font-bold text-base-content">{toolData.name}</h1>
        </div>
        <p className="text-base-content/60 max-w-2xl mx-auto">
          {toolData.description}
        </p>
        <div className="flex items-center justify-center space-x-2 text-sm text-base-content/50">
          <span>Category:</span>
          <span className="badge badge-outline">{toolData.category}</span>
        </div>
      </div>

      {/* Main Tool Component */}
      <div className="bg-base-100 rounded-lg shadow-xl p-6 mb-8">
        <ToolComponent />
      </div>

      {/* About Section */}
      {AboutComponent && (
        <div className="bg-base-100 rounded-lg shadow-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-base-content mb-4">About {toolData.name}</h2>
          <AboutComponent />
        </div>
      )}

      {/* FAQ Section */}
      {faqData && (
        <div className="bg-base-100 rounded-lg shadow-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-base-content mb-4">Frequently Asked Questions</h2>
          <GenericFAQ faqs={faqData} />
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 flex justify-between items-center">
        <a 
          href={`/${categorySlug}`} 
          className="btn btn-outline"
        >
          ← Back to {categoryTitle}
        </a>
        <a 
          href="/" 
          className="btn btn-outline"
        >
          Home
        </a>
      </div>
    </div>
  );
} 