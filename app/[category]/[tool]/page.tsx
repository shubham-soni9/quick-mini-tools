import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolPage from '@/app/components/ToolPage';
import { generateToolMetadata } from '@/app/components/utils/metadataUtils';
import { categories, tools, getToolReadyStatus } from '@/app/components/constants';
import HorseWeightCalculator from '@/app/components/tools/biology/Horse Weight Calculator/HorseWeightCalculator';

interface PageProps {
  params: Promise<{
    category: string;
    tool: string;
  }>;
}

// Generate static params for all ready tools
export async function generateStaticParams() {
  const readyTools = tools.filter(tool => getToolReadyStatus(tool));
  
  return readyTools.map((tool) => ({
    category: tool.category,
    tool: tool.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, tool } = await params;
  const categoryData = categories.find(cat => cat.slug === category);
  
  if (!categoryData) {
    return {
      title: 'Category Not Found',
      description: 'The requested category could not be found.'
    };
  }

  return generateToolMetadata({
    categorySlug: category,
    toolSlug: tool
  });
}

export default async function ToolPageDynamic({ params }: PageProps) {
  const { category, tool } = await params;
  const categoryData = categories.find(cat => cat.slug === category);

  if (!categoryData) {
    notFound();
  }

  return (
    <ToolPage
      categorySlug={category}
      toolSlug={tool}
      categoryTitle={categoryData.name}
    />
  );
} 