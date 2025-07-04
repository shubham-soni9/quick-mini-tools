import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'physics',
  'Physics Tools',
  'Advanced physics calculators covering mechanics, thermodynamics, electromagnetism, and modern physics.'
);

export default function PhysicsPage() {
  return (
    <CategoryPage
      categorySlug="physics"
      title="Physics Tools"
      description="Advanced physics calculators covering mechanics, thermodynamics, electromagnetism, and modern physics."
    />
  );
} 