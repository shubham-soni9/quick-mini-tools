import { getToolReadyStatus } from '@/app/components/constants';

// Import all tool arrays from their respective category directories
import { converterTools } from './converter-tools';
import { developmentTools } from './development-tools';
import { healthTools } from './health-tools';
import { networkTools } from './network-tools';
import { financeTools } from './finance-tools';
import { textTools } from './text-tools';
import { chemistryTools } from './chemistry-tools';
import { physicsTools } from './physics-tools';
import { biologyTools } from './biology-tools';
import { ecologyTools } from './ecology-tools';
import { constructionTools } from './construction-tools';

// Re-export all tool arrays and utility functions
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
  constructionTools,
  getToolReadyStatus
};

// Combine all tools into a single array
export const tools = [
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
export const getToolById = (id) => {
  return tools.find(tool => tool.id === id && getToolReadyStatus(tool));
};

export const getAllToolIds = () => {
  return tools.filter(tool => getToolReadyStatus(tool)).map(tool => tool.id);
};

export const getToolsByCategory = (category) => {
  return tools.filter(tool => tool.category === category && getToolReadyStatus(tool));
};

export const getToolsBySubcategory = (subcategories) => {
  const subcategoriesArray = Array.isArray(subcategories) ? subcategories : [subcategories];
  return tools.filter(tool => {
    if (!tool.subcategory || !getToolReadyStatus(tool)) return false;
    return subcategoriesArray.some(subcategory => tool.subcategory === subcategory);
  });
};

export const getToolsByCategoryAndSubcategory = (category, subcategory) => {
  return tools.filter(tool => {
    if (tool.category !== category || !getToolReadyStatus(tool)) return false;
    if (!tool.subcategory) return false;
    return tool.subcategory === subcategory;
  });
};

export const getSubcategoriesForCategory = (category) => {
  const categoryTools = getToolsByCategory(category);
  const subcategories = new Set();
  
  categoryTools.forEach(tool => {
    if (tool.subcategory) {
      subcategories.add(tool.subcategory);
    }
  });
  
  return Array.from(subcategories);
};

export const getToolCount = () => {
  return tools.filter(tool => getToolReadyStatus(tool)).length;
};

export const getToolCountByCategory = (category) => {
  return getToolsByCategory(category).length;
};

export const getToolCountsByCategory = () => {
  const counts = {};
  
  // Get unique categories from ready tools only
  const readyTools = tools.filter(tool => getToolReadyStatus(tool));
  const categories = new Set(readyTools.map(tool => tool.category));
  
  categories.forEach(category => {
    counts[category] = getToolCountByCategory(category);
  });
  
  return counts;
};
