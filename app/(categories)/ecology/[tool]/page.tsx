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
    title: `Ecology Tool - Tiny Tools`,
    description: 'Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation.',
  };
}

export async function generateStaticParams() {
  const commonEcologyTools = [
    'population-calculator',
    'biodiversity-calculator',
    'ecosystem-calculator',
    'carbon-calculator',
    'water-calculator',
    'soil-calculator',
    'energy-calculator'
  ];
  
  return commonEcologyTools.map((tool) => ({
    tool: tool.replace('ecology-', ''),
  }));
}

export default async function EcologyToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="ecology"
      toolSlug={tool}
      categoryTitle="Ecology Tools"
      metadata={{
        title: 'Ecology Tool - Tiny Tools',
        description: 'Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation.',
      }}
      commonTools={[
        'population-calculator',
        'biodiversity-calculator',
        'ecosystem-calculator',
        'carbon-calculator',
        'water-calculator',
        'soil-calculator',
        'energy-calculator'
      ]}
    />
  );
} 