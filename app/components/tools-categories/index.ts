import { Tool } from '../constants';
import { developmentTools } from './development-tools';
import { healthTools } from './health-tools';
import { converterTools } from './converter-tools';
import { networkTools } from './network-tools';
import { financeTools } from './finance-tools';

// Combine all tools from different categories
export const tools: Tool[] = [
  ...developmentTools,
  ...healthTools,
  ...converterTools,
  ...networkTools,
  ...financeTools
];

// Export individual category tools for specific use cases
export {
  developmentTools,
  healthTools,
  converterTools,
  networkTools,
  financeTools
};

// Helper function to get tool by ID
export function getToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id && tool.ready !== false);
}

// Helper function to get all tool IDs for static generation
export function getAllToolIds(): string[] {
  return tools
    .filter(tool => !tool.comingSoon && tool.ready !== false)
    .map(tool => tool.id);
}

// Helper function to get tools by category
export function getToolsByCategory(category: string): Tool[] {
  return tools.filter(tool => tool.category === category && tool.ready !== false);
} 