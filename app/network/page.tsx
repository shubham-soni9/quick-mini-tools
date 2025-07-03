import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Network Tools - Tiny Tools',
  description: 'Network utilities for DNS lookup, diagnostics, browser analysis, and developer tools.',
};

export default function NetworkPage() {
  return (
    <CategoryPage
      categorySlug="network"
      title="Network Tools"
      description="Network utilities for DNS lookup, diagnostics, browser analysis, and developer tools."
      metadata={metadata}
    />
  );
} 