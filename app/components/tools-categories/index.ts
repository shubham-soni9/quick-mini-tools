import { Tool } from '../constants';
import { developmentTools } from './development-tools';
import { healthTools } from './health-tools';
import { converterTools } from './converter-tools';
import { networkTools } from './network-tools';
import { financeTools } from './finance-tools';
import { textTools } from './text-tools';
import { chemistryTools } from './chemistry-tools';
import { physicsTools } from './physics-tools';
import { biologyTools } from './biology-tools';
import { constructionTools } from './construction-tools';
import { ecologyTools } from './ecology-tools';

// Combine all tools from different categories
export const tools: Tool[] = [
  ...developmentTools,
  ...healthTools,
  ...converterTools,
  ...networkTools,
  ...financeTools,
  ...textTools,
  ...chemistryTools,
  ...physicsTools,
  ...biologyTools,
  ...constructionTools,
  ...ecologyTools
];

// Export individual category tools for specific use cases
export {
  developmentTools,
  healthTools,
  converterTools,
  networkTools,
  financeTools,
  textTools,
  chemistryTools,
  physicsTools,
  biologyTools,
  constructionTools,
  ecologyTools
};

// Helper function to get tool by ID
export function getToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id && tool.ready !== false);
}

// Helper function to get all tool IDs for static generation
export function getAllToolIds(): string[] {
  return tools
    .filter(tool => tool.ready !== false)
    .map(tool => tool.id);
}

// Helper function to get tools by category
export function getToolsByCategory(category: string): Tool[] {
  return tools.filter(tool => tool.category === category && tool.ready !== false);
}

// Helper function to get tools by subcategory
export function getToolsBySubcategory(category: string, subcategory: string): Tool[] {
  return tools.filter(tool => 
    tool.category === category && 
    tool.subcategory === subcategory && 
    tool.ready !== false
  );
}

// Helper function to get all subcategories for a category
export function getSubcategoriesForCategory(category: string): string[] {
  const subcategories = new Set<string>();
  tools
    .filter(tool => tool.category === category && tool.ready !== false)
    .forEach(tool => {
      if (tool.subcategory) {
        subcategories.add(tool.subcategory);
      }
    });
  return Array.from(subcategories);
}

// Helper function to get tool count by category and subcategory
export function getToolCount(category: string, subcategory?: string): number {
  if (subcategory) {
    return tools.filter(tool => 
      tool.category === category && 
      tool.subcategory === subcategory && 
      tool.ready !== false
    ).length;
  }
  return tools.filter(tool => tool.category === category && tool.ready !== false).length;
} 