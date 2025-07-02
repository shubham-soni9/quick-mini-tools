import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getToolById, categories } from '@/app/components/constants';
import ToolSkeleton from '@/app/components/ToolSkeleton';
import dynamic from 'next/dynamic';

interface PageProps {
  params: Promise<{
    category: string;
    tool: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, tool } = await params;
  const toolId = `${category}-${tool}`;
  const toolData = getToolById(toolId);

  if (!toolData) {
    return {
      title: 'Tool Not Found - Tiny Tools',
    };
  }

  return {
    title: `${toolData.name} - ${toolData.category} Calculator - Tiny Tools`,
    description: toolData.description,
  };
}

export async function generateStaticParams() {
  const allParams: { category: string; tool: string }[] = [];
  
  categories.forEach(category => {
    if (category.slug !== 'all') {
      // This would need to be implemented based on your tool structure
      // For now, we'll generate some common patterns
      const commonTools = ['calculator', 'converter', 'analyzer'];
      commonTools.forEach(tool => {
        allParams.push({ category: category.slug, tool });
      });
    }
  });
  
  return allParams;
}

export default async function CalculatorToolPage({ params }: PageProps) {
  const { category, tool } = await params;
  const toolId = `${category}-${tool}`;
  const toolData = getToolById(toolId);

  if (!toolData) {
    notFound();
  }

  // Dynamic import of the tool component
  const ToolComponent = dynamic(
    () => import(`@/app/components/tools/${category}/${toolData.name}/${toolData.name.replace(/\s+/g, '')}`),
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
              <Link href="/calculators" className="text-primary hover:text-primary-focus">
                Calculators
              </Link>
            </li>
            <li>
              <Link href={`/calculators/${category}`} className="text-primary hover:text-primary-focus">
                {toolData.category}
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
          {toolData.subcategory && (
            <>
              <span>•</span>
              <span className="badge badge-outline">{toolData.subcategory}</span>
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
          href={`/calculators/${category}`} 
          className="btn btn-outline"
        >
          ← Back to {toolData.category}
        </a>
        <a 
          href="/calculators" 
          className="btn btn-outline"
        >
          All Calculators
        </a>
      </div>
    </div>
  );
}
