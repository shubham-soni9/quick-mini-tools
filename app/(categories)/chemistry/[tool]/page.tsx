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
    title: `Chemistry Tools - Quick Mini Tools`,
    description: 'Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis.',
  };
}



export default async function ChemistryToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="chemistry"
      toolSlug={tool}
      categoryTitle="Chemistry Tools"
      metadata={{
        title: 'Chemistry Tools - Quick Mini Tools',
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