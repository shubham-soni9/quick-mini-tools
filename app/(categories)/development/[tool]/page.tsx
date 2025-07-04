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
    title: `Development Tools - Quick Mini Tools`,
    description: 'Essential tools for developers including code generators, formatters, encoders, and debugging utilities.',
  };
}



export default async function DevelopmentToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="development"
      toolSlug={tool}
      categoryTitle="Development Tools"
      metadata={{
        title: 'Development Tools - Quick Mini Tools',
        description: 'Essential tools for developers including code generators, formatters, encoders, and debugging utilities.',
      }}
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