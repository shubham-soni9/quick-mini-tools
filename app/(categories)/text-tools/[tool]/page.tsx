import { Metadata } from 'next';
import ToolPage from '@/app/components/ToolPage';

interface PageProps {
  params: Promise<{
    tool: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tool } = await params;
  return {
    title: `Text Tool - Tiny Tools`,
    description: 'Text processing, formatting, encryption, and generation tools for content creators and developers.',
  };
}

export async function generateStaticParams() {
  const commonTextTools = [
    'text-formatter',
    'text-encryptor',
    'text-generator',
    'text-analyzer',
    'text-converter',
    'text-compressor',
    'text-diff-checker'
  ];
  
  return commonTextTools.map((tool) => ({
    tool: tool.replace('text-tools-', ''),
  }));
}

export default async function TextToolsToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="text-tools"
      toolSlug={tool}
      categoryTitle="Text Tools"
      metadata={{
        title: 'Text Tool - Tiny Tools',
        description: 'Text processing, formatting, encryption, and generation tools for content creators and developers.',
      }}
      commonTools={[
        'text-formatter',
        'text-encryptor',
        'text-generator',
        'text-analyzer',
        'text-converter',
        'text-compressor',
        'text-diff-checker'
      ]}
    />
  );
} 