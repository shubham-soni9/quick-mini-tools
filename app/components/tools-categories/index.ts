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
  return tools.find(tool => tool.id === id && tool.ready !== false);
};

export const getAllToolIds = (): string[] => {
  return tools.filter(tool => tool.ready !== false).map(tool => tool.id);
};

export const getToolsByCategory = (category: string): Tool[] => {
  return tools.filter(tool => tool.category === category && tool.ready !== false);
};

export const getToolsBySubcategory = (subcategories: string[] | string): Tool[] => {
  const subcategoriesArray = Array.isArray(subcategories) ? subcategories : [subcategories];
  return tools.filter(tool => {
    if (!tool.subcategory || tool.ready === false) return false;
    return subcategoriesArray.some(subcategory => tool.subcategory === subcategory);
  });
};

export const getToolsByCategoryAndSubcategory = (category: string, subcategory: string): Tool[] => {
  return tools.filter(tool => {
    if (tool.category !== category || tool.ready === false) return false;
    if (!tool.subcategory) return false;
    return tool.subcategory === subcategory;
  });
};

export const getSubcategoriesForCategory = (category: string): string[] => {
  const categoryTools = getToolsByCategory(category);
  const subcategories = new Set<string>();
  
  categoryTools.forEach(tool => {
    if (tool.subcategory) {
      subcategories.add(tool.subcategory);
    }
  });
  
  return Array.from(subcategories);
};

export const getToolCount = (): number => {
  return tools.filter(tool => tool.ready !== false).length;
};

export const getToolCountByCategory = (category: string): number => {
  return getToolsByCategory(category).length;
};

export const getToolCountsByCategory = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  
  // Get unique categories from ready tools only
  const readyTools = tools.filter(tool => tool.ready !== false);
  const categories = new Set(readyTools.map(tool => tool.category));
  
  categories.forEach(category => {
    counts[category] = getToolCountByCategory(category);
  });
  
  return counts;
};