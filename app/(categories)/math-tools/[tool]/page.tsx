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
    title: `Math Tools - Quick Mini Tools`,
    description: 'Mathematical calculators and computational tools.',
  };
}

export default async function MathToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="math-tools"
      toolSlug={tool}
      categoryTitle="Math Tools"
      metadata={{
        title: 'Math Tools - Quick Mini Tools',
        description: 'Mathematical calculators and computational tools.',
      }}
      commonTools={[]}
    />
  );
} 