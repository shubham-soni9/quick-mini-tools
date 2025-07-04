import { Metadata } from 'next';
import ToolPage from '@/app/components/ToolPage';
import { textTools } from '../components/text-tools';

interface PageProps {
  params: Promise<{
    tool: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tool } = await params;
  return {
    title: `Text Tools - Quick Mini Tools`,
    description: 'Text processing, formatting, encryption, and generation tools for content creators and developers.',
  };
}



export default async function TextToolsToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="text-tools"
      toolSlug={tool}
      categoryTitle="Text Tools"
      metadata={{
        title: 'Text Tools - Quick Mini Tools',
        description: 'Text processing, formatting, encryption, and generation tools for content creators and developers.',
      }}
      commonTools={textTools.map(t => t.id)}
    />
  );
} 