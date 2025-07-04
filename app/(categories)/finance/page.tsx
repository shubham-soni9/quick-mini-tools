import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Finance Tools - Quick Mini Tools',
  description: 'Explore our comprehensive collection of finance calculators and tools for loans, investments, mortgages, and personal finance planning.',
};

export default function FinancePage() {
  return (
    <CategoryPage
      categorySlug="finance"
      title="Finance Tools"
      description="Comprehensive financial calculators for loans, investments, mortgages, and personal finance planning."
      metadata={metadata}
    />
  );
} 