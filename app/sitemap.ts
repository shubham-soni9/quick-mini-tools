import { MetadataRoute } from 'next';
import { getAllToolIds } from './components/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://quickminitools.com'; // Replace with your actual domain
  
  // Get all tool IDs for generating tool pages
  const toolIds = getAllToolIds();
  
  // Generate sitemap entries for all tool pages
  const toolPages = toolIds.map((toolId) => ({
    url: `${baseUrl}/${toolId}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...toolPages,
  ];
} 