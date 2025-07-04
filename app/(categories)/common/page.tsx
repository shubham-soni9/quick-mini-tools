import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';

export const metadata: Metadata = generateCategoryMetadata(
  'common',
  'Common Tools',
  'General-purpose converters and utilities for everyday use including units, measurements, and formats.'
);

export default function CommonPage() {
  return (
    <CategoryPage
      categorySlug="common"
      title="Common Tools"
      description="General-purpose converters and utilities for everyday use including units, measurements, and formats."
    />
  );
} 