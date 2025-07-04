import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Math Tools - Quick Mini Tools',
  description: 'Mathematical calculators, converters, and computational tools for students and professionals.',
};

export default function MathToolsPage() {
  return (
    <CategoryPage
      categorySlug="math-tools"
      title="Math Tools"
      description="Mathematical calculators, converters, and computational tools for students and professionals."
      metadata={metadata}
    />
  );
} 