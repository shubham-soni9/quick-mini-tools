import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'chemistry',
  'Chemistry Tools',
  'Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis.'
);

export default function ChemistryPage() {
  return (
    <CategoryPage
      categorySlug="chemistry"
      title="Chemistry Tools"
      description="Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis."
    />
  );
} 