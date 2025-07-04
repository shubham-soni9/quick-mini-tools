import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'network',
  'Network Tools',
  'Network utilities for DNS lookup, diagnostics, browser analysis, and developer tools.'
);

export default function NetworkPage() {
  return (
    <CategoryPage
      categorySlug="network"
      title="Network Tools"
      description="Network utilities for DNS lookup, diagnostics, browser analysis, and developer tools."
    />
  );
} 