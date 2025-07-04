import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Chemistry Tools - Quick Mini Tools',
  description: 'Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis.',
};

export default function ChemistryPage() {
  return (
    <CategoryPage
      categorySlug="chemistry"
      title="Chemistry Tools"
      description="Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis."
      metadata={metadata}
    />
  );
} 