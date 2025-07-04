import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'construction',
  'Construction Tools',
  'Construction and engineering calculators for building projects, materials, and structural analysis.'
);

export default function ConstructionPage() {
  return (
    <CategoryPage
      categorySlug="construction"
      title="Construction Tools"
      description="Construction and engineering calculators for building projects, materials, and structural analysis."
    />
  );
} 