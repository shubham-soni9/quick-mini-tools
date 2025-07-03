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
    title: `Physics Tool - Tiny Tools`,
    description: 'Advanced physics calculators covering mechanics, thermodynamics, electromagnetism, and modern physics.',
  };
}

export async function generateStaticParams() {
  const commonPhysicsTools = [
    'kinematics-calculator',
    'force-calculator',
    'energy-calculator',
    'power-calculator',
    'momentum-calculator',
    'wave-calculator',
    'optics-calculator'
  ];
  
  return commonPhysicsTools.map((tool) => ({
    tool: tool.replace('physics-', ''),
  }));
}

export default async function PhysicsToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="physics"
      toolSlug={tool}
      categoryTitle="Physics Tools"
      metadata={{
        title: 'Physics Tool - Tiny Tools',
        description: 'Advanced physics calculators covering mechanics, thermodynamics, electromagnetism, and modern physics.',
      }}
      commonTools={[
        'kinematics-calculator',
        'force-calculator',
        'energy-calculator',
        'power-calculator',
        'momentum-calculator',
        'wave-calculator',
        'optics-calculator'
      ]}
    />
  );
} 