import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'development',
  'Development Tools',
  'Essential tools for developers including code generators, formatters, encoders, and debugging utilities.'
);

export default function DevelopmentPage() {
  return (
    <CategoryPage
      categorySlug="development"
      title="Development Tools"
      description="Essential tools for developers including code generators, formatters, encoders, and debugging utilities."
    />
  );
} 