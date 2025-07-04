import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Physics Tools - Quick Mini Tools',
  description: 'Advanced physics calculators covering mechanics, thermodynamics, electromagnetism, and modern physics.',
};

export default function PhysicsPage() {
  return (
    <CategoryPage
      categorySlug="physics"
      title="Physics Tools"
      description="Advanced physics calculators covering mechanics, thermodynamics, electromagnetism, and modern physics."
      metadata={metadata}
    />
  );
} 