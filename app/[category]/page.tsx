import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CategoryPage from '@/app/components/CategoryPage';
import { generateCategoryMetadata } from '@/app/components/utils/metadataUtils';
import { categories } from '@/app/components/constants';

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

// Generate static params for all categories
export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryData = categories.find(cat => cat.slug === category);
  
  if (!categoryData) {
    return {
      title: 'Category Not Found',
      description: 'The requested category could not be found.'
    };
  }

  return generateCategoryMetadata(
    category,
    categoryData.name,
    categoryData.description
  );
}

export default async function CategoryPageDynamic({ params }: PageProps) {
  const { category } = await params;
  const categoryData = categories.find(cat => cat.slug === category);

  if (!categoryData) {
    notFound();
  }

  return (
    <CategoryPage
      categorySlug={category}
      title={categoryData.name}
      description={categoryData.description}
    />
  );
} 