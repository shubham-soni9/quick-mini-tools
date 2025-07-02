import { notFound } from 'next/navigation';
import { getToolById } from '@/app/components/tools-categories';

interface PageProps {
  params: Promise<{
    category: string;
    tool: string;
  }>;
}

export default async function CalculatorPage({ params }: PageProps) {
  const { category, tool } = await params;
  const toolId = `${category}-${tool}`;
  const toolData = getToolById(toolId);

  if (!toolData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-base-content">{toolData.name}</h1>
        <p className="text-base-content/60 max-w-2xl mx-auto">
          {toolData.description}
        </p>
        <div className="bg-base-200 p-6 rounded-lg">
          <p className="text-base-content/70">
            This calculator tool is available at: <a href={`/${toolId}`} className="link link-primary">/{toolId}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
