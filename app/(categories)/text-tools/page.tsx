import { Metadata } from 'next';
import CategoryPage from '@/app/components/CategoryPage';

export const metadata: Metadata = {
  title: 'Text Tools - Quick Mini Tools',
  description: 'Text processing, formatting, encryption, and generation tools for content creators and developers.',
};

export default function TextToolsPage() {
  return (
    <CategoryPage
      categorySlug="text-tools"
      title="Text Tools"
      description="Text processing, formatting, encryption, and generation tools for content creators and developers."
      metadata={metadata}
    />
  );
} 