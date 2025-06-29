export interface Category {
  name: string;
  slug: string;
  icon?: string;
  lightColor?: string; // Light background color for the category
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  hidden?: boolean;
  comingSoon?: boolean;
  featured?: boolean;
  ready?: boolean; // defaults to true - set to false to hide from website and sitemap
  faqs?: { question: string; answer: string }[];
}

export const categories: Category[] = [
  { name: "All", slug: "all", icon: "🧰", lightColor: "bg-gray-50 dark:bg-gray-800" },
  { name: "Development", slug: "development", icon: "💻", lightColor: "bg-blue-50 dark:bg-blue-900/20" },
  { name: "Finance", slug: "finance", icon: "💰", lightColor: "bg-green-50 dark:bg-green-900/20" },
  { name: "Network", slug: "network", icon: "🌐", lightColor: "bg-cyan-50 dark:bg-cyan-900/20" },
  { name: "Health", slug: "health", icon: "❤️", lightColor: "bg-red-50 dark:bg-red-900/20" },
  { name: "Converter", slug: "converter", icon: "🔄", lightColor: "bg-purple-50 dark:bg-purple-900/20" },
  // { name: "AI Tools", slug: "ai-tools", icon: "🤖", lightColor: "bg-purple-50 dark:bg-purple-900/20" },
  // { name: "Text Tools", slug: "text-tools", icon: "📝", lightColor: "bg-orange-50 dark:bg-orange-900/20" },
  // { name: "Image Tools", slug: "image-tools", icon: "🖼️", lightColor: "bg-pink-50 dark:bg-pink-900/20" },
  // { name: "Data Tools", slug: "data-tools", icon: "📊", lightColor: "bg-indigo-50 dark:bg-indigo-900/20" },
];

// Import tools from the modular structure
export { 
  tools, 
  getToolById, 
  getAllToolIds, 
  getToolsByCategory,
  developmentTools,
  healthTools,
  converterTools,
  networkTools,
  financeTools
} from './tools-categories'; 