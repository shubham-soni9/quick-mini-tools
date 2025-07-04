import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'health',
  'Health Tools',
  'Health and medical calculators and tools for fitness, nutrition, and wellness.'
);

export default function HealthPage() {
  return (
    <CategoryPage
      categorySlug="health"
      title="Health Tools"
      description="Health and medical calculators and tools for fitness, nutrition, and wellness."
    />
  );
} 