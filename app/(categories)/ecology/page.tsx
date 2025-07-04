import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'ecology',
  'Ecology Tools',
  'Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation.'
);

export default function EcologyPage() {
  return (
    <CategoryPage
      categorySlug="ecology"
      title="Ecology Tools"
      description="Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation."
    />
  );
} 