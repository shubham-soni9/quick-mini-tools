import { Tool } from '../constants';
import { developmentTools } from '../../development/components/development-tools';
import { healthTools } from './health-tools';
import { converterTools } from './converter-tools';
import { networkTools } from './network-tools';
import { financeTools } from './finance-tools';
import { textTools } from './text-tools';
import { chemistryTools } from './chemistry-tools';
import { physicsTools } from './physics-tools';
import { biologyTools } from '../../biology/components/biology-tools';
import { constructionTools } from '../../construction/components/construction-tools';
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

// Helper function to get tools by tags
export function getToolsByTags(category: string, tags: string): Tool[] {
  return tools.filter(tool => 
    tool.category === category && 
    tool.tags === tags && 
    tool.ready !== false
  );
}

// Helper function to get all tags for a category
export function getTagsForCategory(category: string): string[] {
  const tags = new Set<string>();
  tools
    .filter(tool => tool.category === category && tool.ready !== false)
    .forEach(tool => {
      if (tool.tags) {
        tags.add(tool.tags);
      }
    });
  return Array.from(tags);
}

// Helper function to get tool count by category and tags
export function getToolCount(category: string, tags?: string): number {
  if (tags) {
    return tools.filter(tool => 
      tool.category === category && 
      tool.tags === tags && 
      tool.ready !== false
    ).length;
  }
  return tools.filter(tool => tool.category === category && tool.ready !== false).length;
} 
