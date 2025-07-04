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
    categorySlug: 'chemistry',
    toolSlug: tool
  });
}

export default async function ChemistryToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="chemistry"
      toolSlug={tool}
      categoryTitle="Chemistry Tools"
    />
  );
} 