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
    title: `Biology Tool - Tiny Tools`,
    description: 'Biological calculators for genetics, physiology, microbiology, and evolutionary biology.',
  };
}

export async function generateStaticParams() {
  const commonBiologyTools = [
    'genetic-calculator',
    'cell-calculator',
    'enzyme-calculator',
    'population-calculator',
    'metabolism-calculator',
    'evolution-calculator',
    'microbiology-calculator'
  ];
  
  return commonBiologyTools.map((tool) => ({
    tool: tool.replace('biology-', ''),
  }));
}

export default async function BiologyToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="biology"
      toolSlug={tool}
      categoryTitle="Biology Tools"
      metadata={{
        title: 'Biology Tool - Tiny Tools',
        description: 'Biological calculators for genetics, physiology, microbiology, and evolutionary biology.',
      }}
      commonTools={[
        'genetic-calculator',
        'cell-calculator',
        'enzyme-calculator',
        'population-calculator',
        'metabolism-calculator',
        'evolution-calculator',
        'microbiology-calculator'
      ]}
    />
  );
} 