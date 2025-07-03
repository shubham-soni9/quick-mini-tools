import { Tool } from '@/app/components/constants';

// Import all tool arrays from their respective category directories
import { converterTools } from './converter-tools';
import { developmentTools } from '@/app/(categories)/development/components/development-tools';
import { healthTools } from '@/app/(categories)/health/components/health-tools';
import { networkTools } from '@/app/(categories)/network/components/network-tools';
import { financeTools } from '@/app/(categories)/finance/components/finance-tools';
import { textTools } from '@/app/(categories)/text-tools/components/text-tools';
import { chemistryTools } from '@/app/(categories)/chemistry/components/chemistry-tools';
import { physicsTools } from '@/app/(categories)/physics/components/physics-tools';
import { biologyTools } from '@/app/(categories)/biology/components/biology-tools';
import { ecologyTools } from '@/app/(categories)/ecology/components/ecology-tools';
import { constructionTools } from '@/app/(categories)/construction/components/construction-tools';

// Re-export all tool arrays
export { 
  converterTools,
  developmentTools,
  healthTools,
  networkTools,
  financeTools,
  textTools,
  chemistryTools,
  physicsTools,
  biologyTools,
  ecologyTools,
  constructionTools
};

// Combine all tools into a single array
export const tools: Tool[] = [
  ...converterTools,
  ...developmentTools,
  ...healthTools,
  ...networkTools,
  ...financeTools,
  ...textTools,
  ...chemistryTools,
  ...physicsTools,
  ...biologyTools,
  ...ecologyTools,
  ...constructionTools
];

// Utility functions
export const getToolById = (id: string): Tool | undefined => {
  return tools.find(tool => tool.id === id);
};

export const getAllToolIds = (): string[] => {
  return tools.map(tool => tool.id);
};

export const getToolsByCategory = (category: string): Tool[] => {
  return tools.filter(tool => tool.category === category);
};

export const getToolsByTags = (tags: string[] | string): Tool[] => {
  const tagsArray = Array.isArray(tags) ? tags : [tags];
  return tools.filter(tool => {
    if (!tool.tags) return false;
    return tagsArray.some(tag => tool.tags?.includes(tag));
  });
};

export const getToolsByCategoryAndTag = (category: string, tag: string): Tool[] => {
  return tools.filter(tool => {
    if (tool.category !== category) return false;
    if (!tool.tags) return false;
    return tool.tags.includes(tag);
  });
};

export const getTagsForCategory = (category: string): string[] => {
  const categoryTools = getToolsByCategory(category);
  const tags = new Set<string>();
  
  categoryTools.forEach(tool => {
    if (tool.tags) {
      tool.tags.split(',').forEach(tag => {
        tags.add(tag.trim());
      });
    }
  });
  
  return Array.from(tags);
};

export const getToolCount = (): number => {
  return tools.length;
};