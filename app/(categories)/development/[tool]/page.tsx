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
    categorySlug: 'development',
    toolSlug: tool
  });
}

export default async function DevelopmentToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="development"
      toolSlug={tool}
      categoryTitle="Development Tools"
      commonTools={[
        'base64-encoder',
        'color-converter',
        'hash-generator',
        'json-formatter',
        'jwt-debugger',
        'url-encoder',
        'uuid-generator'
      ]}
    />
  );
} 