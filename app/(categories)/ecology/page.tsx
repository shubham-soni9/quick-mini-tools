import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Ecology Tools - Quick Mini Tools',
  description: 'Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation.',
};

export default function EcologyPage() {
  return (
    <CategoryPage
      categorySlug="ecology"
      title="Ecology Tools"
      description="Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation."
      metadata={metadata}
    />
  );
} 