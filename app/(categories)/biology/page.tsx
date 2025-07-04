import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'biology',
  'Biology Tools',
  'Biological calculators for genetics, physiology, microbiology, and evolutionary biology.'
);

export default function BiologyPage() {
  return (
    <CategoryPage
      categorySlug="biology"
      title="Biology Tools"
      description="Biological calculators for genetics, physiology, microbiology, and evolutionary biology."
    />
  );
} 