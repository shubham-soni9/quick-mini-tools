import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Health Tools - Quick Mini Tools',
  description: 'Health and fitness calculators for body measurements, nutrition, pregnancy, and medical monitoring.',
};

export default function HealthPage() {
  return (
    <CategoryPage
      categorySlug="health"
      title="Health Tools"
      description="Health and fitness calculators for body measurements, nutrition, pregnancy, and medical monitoring."
      metadata={metadata}
    />
  );
} 