import { Metadata } from 'next';
import { getToolById, categories, Category } from '@/app/components/constants';

export interface ToolMetadataParams {
  categorySlug: string;
  toolSlug: string;
}

export function generateToolMetadata({ categorySlug, toolSlug }: ToolMetadataParams): Metadata {
  const toolId = `${categorySlug}-${toolSlug}`;
  const toolData = getToolById(toolId);
  
  if (!toolData) {
    return {
      title: 'Tool Not Found - Quick Mini Tools',
      description: 'The requested tool could not be found.',
    };
  }

  const category = categories.find((c: Category) => c.slug === categorySlug);
  
  // Generate SEO-optimized title
  const title = `${toolData.name} - Free Online Tool | Quick Mini Tools`;
  
  // Generate SEO-optimized description
  const description = `${toolData.description} Use our free ${toolData.name.toLowerCase()} online tool. Fast, secure, and easy to use. No registration required.`;
  
  // Generate relevant keywords
  const keywords = [
    toolData.name.toLowerCase(),
    categorySlug,
    category?.name.toLowerCase() || '',
    'online tool',
    'free tool',
    'web tool',
    'calculator',
    'converter',
    'generator',
    'utility',
    'no registration',
    'instant results'
  ];

  // Generate canonical URL
  const canonicalUrl = `https://quickminitools.com/${categorySlug}/${toolSlug}`;
  
  return {
    title,
    description,
    keywords,
    authors: [{ name: 'Quick Mini Tools' }],
    creator: 'Quick Mini Tools',
    publisher: 'Quick Mini Tools',
    metadataBase: new URL('https://quickminitools.com'),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: `${toolData.name} - Quick Mini Tools`,
      description: toolData.description,
      url: canonicalUrl,
      siteName: 'Quick Mini Tools',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: '/home.svg',
          width: 64,
          height: 64,
          alt: 'Quick Mini Tools Logo',
        },
      ],
    },
    twitter: {
      card: 'summary',
      title: `${toolData.name} - Quick Mini Tools`,
      description: toolData.description,
      images: ['/home.svg'],
    },
    alternates: {
      canonical: canonicalUrl,
    },
    other: {
      'application-name': 'Quick Mini Tools',
      'apple-mobile-web-app-title': 'Quick Mini Tools',
      'mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'default',
    },
  };
}

export function generateCategoryMetadata(categorySlug: string, categoryTitle: string, categoryDescription: string): Metadata {
  const title = `${categoryTitle} - Free Online Tools | Quick Mini Tools`;
  const description = `${categoryDescription} Access our collection of free, fast, and easy-to-use ${categoryTitle.toLowerCase()} online. No registration required.`;
  
  const canonicalUrl = `https://quickminitools.com/${categorySlug}`;
  
  return {
    title,
    description,
    keywords: [
      categorySlug,
      categoryTitle.toLowerCase(),
      'online tools',
      'free tools',
      'web tools',
      'utilities',
      'calculators',
      'converters',
      'generators',
      'no registration',
      'instant results'
    ],
    authors: [{ name: 'Quick Mini Tools' }],
    creator: 'Quick Mini Tools',
    publisher: 'Quick Mini Tools',
    metadataBase: new URL('https://quickminitools.com'),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: `${categoryTitle} - Quick Mini Tools`,
      description: categoryDescription,
      url: canonicalUrl,
      siteName: 'Quick Mini Tools',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: '/home.svg',
          width: 64,
          height: 64,
          alt: 'Quick Mini Tools Logo',
        },
      ],
    },
    twitter: {
      card: 'summary',
      title: `${categoryTitle} - Quick Mini Tools`,
      description: categoryDescription,
      images: ['/home.svg'],
    },
    alternates: {
      canonical: canonicalUrl,
    },
    other: {
      'application-name': 'Quick Mini Tools',
      'apple-mobile-web-app-title': 'Quick Mini Tools',
      'mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'default',
    },
  };
} 