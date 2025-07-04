import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'finance',
  'Finance Tools',
  'Financial calculators and tools for loans, investments, taxes, and personal finance management.'
);

export default function FinancePage() {
  return (
    <CategoryPage
      categorySlug="finance"
      title="Finance Tools"
      description="Financial calculators and tools for loans, investments, taxes, and personal finance management."
    />
  );
} 