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
    title: `Construction Tool - Tiny Tools`,
    description: 'Construction and engineering calculators for building projects, materials, and structural analysis.',
  };
}

export async function generateStaticParams() {
  const commonConstructionTools = [
    'concrete-calculator',
    'steel-calculator',
    'beam-calculator',
    'column-calculator',
    'foundation-calculator',
    'roof-calculator',
    'material-calculator'
  ];
  
  return commonConstructionTools.map((tool) => ({
    tool: tool.replace('construction-', ''),
  }));
}

export default async function ConstructionToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="construction"
      toolSlug={tool}
      categoryTitle="Construction Tools"
      metadata={{
        title: 'Construction Tool - Tiny Tools',
        description: 'Construction and engineering calculators for building projects, materials, and structural analysis.',
      }}
      commonTools={[
        'concrete-calculator',
        'steel-calculator',
        'beam-calculator',
        'column-calculator',
        'foundation-calculator',
        'roof-calculator',
        'material-calculator'
      ]}
    />
  );
} 