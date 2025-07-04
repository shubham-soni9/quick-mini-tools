import { MetadataRoute } from 'next';
import { getAllToolIds, getToolById } from './components/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://quickminitools.com'; // Replace with your actual domain
  
  // Get all ready tool IDs for generating tool pages
  const toolIds = getAllToolIds(); // This now only returns ready tools
  
  // Generate sitemap entries for all ready tool pages
  const toolPages = toolIds.map((toolId) => {
    const tool = getToolById(toolId);
    return {
      url: `${baseUrl}/${toolId}`,
      lastModified: tool?.updatedAt || new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    };
  });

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