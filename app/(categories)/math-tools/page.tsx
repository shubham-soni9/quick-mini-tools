import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'math-tools',
  'Math Tools',
  'Mathematical calculators and computational tools for various mathematical operations.'
);

export default function MathToolsPage() {
  return (
    <CategoryPage
      categorySlug="math-tools"
      title="Math Tools"
      description="Mathematical calculators and computational tools for various mathematical operations."
    />
  );
} 