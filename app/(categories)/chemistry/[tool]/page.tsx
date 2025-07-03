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
    title: `Chemistry Tool - Tiny Tools`,
    description: 'Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis.',
  };
}

export async function generateStaticParams() {
  const commonChemistryTools = [
    'molar-mass-calculator',
    'mole-calculator',
    'concentration-calculator',
    'ph-calculator',
    'equilibrium-calculator',
    'reaction-calculator',
    'stoichiometry-calculator'
  ];
  
  return commonChemistryTools.map((tool) => ({
    tool: tool.replace('chemistry-', ''),
  }));
}

export default async function ChemistryToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="chemistry"
      toolSlug={tool}
      categoryTitle="Chemistry Tools"
      metadata={{
        title: 'Chemistry Tool - Tiny Tools',
        description: 'Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis.',
      }}
      commonTools={[
        'molar-mass-calculator',
        'mole-calculator',
        'concentration-calculator',
        'ph-calculator',
        'equilibrium-calculator',
        'reaction-calculator',
        'stoichiometry-calculator'
      ]}
    />
  );
} 