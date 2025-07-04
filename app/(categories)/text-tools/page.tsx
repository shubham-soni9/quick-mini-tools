import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'text-tools',
  'Text Tools',
  'Text processing, formatting, encryption, and generation tools for content creators and developers.'
);

export default function TextToolsPage() {
  return (
    <CategoryPage
      categorySlug="text-tools"
      title="Text Tools"
      description="Text processing, formatting, encryption, and generation tools for content creators and developers."
    />
  );
} 