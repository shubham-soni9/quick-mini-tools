import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Common Tools - Quick Mini Tools',
  description: 'General-purpose converters and utilities for everyday use including units, measurements, and formats.',
};

export default function CommonPage() {
  return (
    <CategoryPage
      categorySlug="common"
      title="Common Tools"
      description="General-purpose converters and utilities for everyday use including units, measurements, and formats."
      metadata={metadata}
    />
  );
} 