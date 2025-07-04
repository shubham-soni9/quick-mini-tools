import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Biology Tools - Quick Mini Tools',
  description: 'Biological calculators for genetics, physiology, microbiology, and evolutionary biology.',
};

export default function BiologyPage() {
  return (
    <CategoryPage
      categorySlug="biology"
      title="Biology Tools"
      description="Biological calculators for genetics, physiology, microbiology, and evolutionary biology."
      metadata={metadata}
    />
  );
} 