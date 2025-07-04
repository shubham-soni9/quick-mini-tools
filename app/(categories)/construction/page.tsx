import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Construction Tools - Quick Mini Tools',
  description: 'Construction and engineering calculators for building projects, materials, and structural analysis.',
};

export default function ConstructionPage() {
  return (
    <CategoryPage
      categorySlug="construction"
      title="Construction Tools"
      description="Construction and engineering calculators for building projects, materials, and structural analysis."
      metadata={metadata}
    />
  );
} 