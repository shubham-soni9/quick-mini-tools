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
    title: `Ecology Tools - Quick Mini Tools`,
    description: 'Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation.',
  };
}



export default async function EcologyToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="ecology"
      toolSlug={tool}
      categoryTitle="Ecology Tools"
      metadata={{
        title: 'Ecology Tools - Quick Mini Tools',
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