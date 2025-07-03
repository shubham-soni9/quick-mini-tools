"use client";

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getToolById } from '@/app/components/constants';
import ToolSkeleton from '@/app/components/ToolSkeleton';
import dynamic from 'next/dynamic';

interface ToolPageProps {
  categorySlug: string;
  toolSlug: string;
  categoryTitle: string;
  metadata: Metadata;
  commonTools?: string[];
}

export default function ToolPage({ 
  categorySlug, 
  toolSlug, 
  categoryTitle,
  metadata,
  commonTools = []
}: ToolPageProps) {
  const toolId = `${categorySlug}-${toolSlug}`;
  const toolData = getToolById(toolId);

  if (!toolData) {
    notFound();
  }

  // Dynamic import of the tool component
  const ToolComponent = dynamic(
    () => import(`@/app/components/tools/${categorySlug}/${toolData.name}/${toolData.name.replace(/\s+/g, '')}`),
    {
      loading: () => <ToolSkeleton tool={toolData} children={<div>Loading...</div>} />,
      ssr: false,
    }
  );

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
          {toolData.tags && (
            <>
              <span>•</span>
              <span className="badge badge-outline">{toolData.tags}</span>
            </>
          )}
        </div>
      </div>

      <div className="bg-base-100 rounded-lg shadow-xl p-6">
        <ToolComponent />
      </div>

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