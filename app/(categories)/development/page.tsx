import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Development Tools - Quick Mini Tools',
  description: 'Essential tools for developers including code generators, formatters, encoders, and debugging utilities.',
};

export default function DevelopmentPage() {
  return (
    <CategoryPage
      categorySlug="development"
      title="Development Tools"
      description="Essential tools for developers including code generators, formatters, encoders, and debugging utilities."
      metadata={metadata}
    />
  );
} 