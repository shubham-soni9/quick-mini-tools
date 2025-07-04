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
    title: `Health Tools - Quick Mini Tools`,
    description: 'Health and medical calculators and tools.',
  };
}

export default async function HealthToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="health"
      toolSlug={tool}
      categoryTitle="Health Tools"
      metadata={{
        title: 'Health Tools - Quick Mini Tools',
        description: 'Health and medical calculators and tools.',
      }}
      commonTools={[]}
    />
  );
} 