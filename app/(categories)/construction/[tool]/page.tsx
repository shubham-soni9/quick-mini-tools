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
    categorySlug: 'construction',
    toolSlug: tool
  });
}

export default async function ConstructionToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="construction"
      toolSlug={tool}
      categoryTitle="Construction Tools"
    />
  );
} 