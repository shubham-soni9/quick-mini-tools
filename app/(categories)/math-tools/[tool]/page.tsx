import { Metadata } from 'next';
import ToolPage from '@/app/components/ToolPage';
import { generateToolMetadata } from '@/app/components/utils/metadataUtils';

interface PageProps {
  params: Promise<{
    tool: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tool } = await params;
  return generateToolMetadata({
    categorySlug: 'math-tools',
    toolSlug: tool
  });
}

export default async function MathToolsPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="math-tools"
      toolSlug={tool}
      categoryTitle="Math Tools"
    />
  );
} 