export interface Category {
  name: string;
  slug: string;
  icon?: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  link: string;
  hidden?: boolean;
  comingSoon?: boolean;
  featured?: boolean;
  faqs?: { question: string; answer: string }[];
}

export const categories: Category[] = [
  { name: "All", slug: "all", icon: "🧰" },
  { name: "Converters", slug: "converters", icon: "🔄" },
  { name: "Generators", slug: "generators", icon: "🎲" },
  { name: "AI Tools", slug: "ai-tools", icon: "🤖" },
  { name: "Financial", slug: "financial", icon: "💰" },
  { name: "Development", slug: "development", icon: "💻" },
  { name: "Design", slug: "design", icon: "🎨" },
  { name: "Data", slug: "data", icon: "📊" },
  { name: "Productivity", slug: "productivity", icon: "⚡" },
  { name: "Text", slug: "text", icon: "📝" },
];

export const tools: Tool[] = [
  // Converters
  {
    id: "json-to-csv",
    name: "JSON to CSV",
    description: "Convert JSON data to CSV format instantly.",
    icon: "📄",
    category: "converters",
    link: "/tools/json-to-csv",
    featured: true
  },
  {
    id: "csv-to-json",
    name: "CSV to JSON",
    description: "Convert CSV files to JSON format.",
    icon: "📄",
    category: "converters",
    link: "/tools/csv-to-json"
  },
  {
    id: "xml-to-json",
    name: "XML to JSON",
    description: "Convert XML data to JSON format.",
    icon: "📄",
    category: "converters",
    link: "/tools/xml-to-json",
    hidden: true
  },

  // Generators
  {
    id: "random-json-generator",
    name: "Random JSON Generator",
    description: "Generate random JSON data for testing.",
    icon: "🎲",
    category: "generators",
    link: "/tools/random-json-generator",
    featured: true
  },
  {
    id: "random-csv-generator",
    name: "Random CSV Generator",
    description: "Create random CSV files for your needs.",
    icon: "🎲",
    category: "generators",
    link: "/tools/random-csv-generator"
  },
  {
    id: "mock-api-generator",
    name: "Mock API Generator",
    description: "Generate mock API endpoints instantly.",
    icon: "🎲",
    category: "generators",
    link: "/tools/mock-api-generator",
  },

  // AI Tools
  {
    id: "ai-text-to-image",
    name: "AI Text to Image",
    description: "Generate images from text using AI.",
    icon: "🤖",
    category: "ai-tools",
    link: "/tools/ai-text-to-image",
    featured: true
  },
  {
    id: "ai-code-assistant",
    name: "AI Code Assistant",
    description: "Get AI-powered code suggestions.",
    icon: "🤖",
    category: "ai-tools",
    link: "/tools/ai-code-assistant",
  },

  // Financial
  {
    id: "loan-calculator",
    name: "Loan Calculator",
    description: "Calculate your loan payments easily.",
    icon: "💰",
    category: "financial",
    link: "/tools/loan-calculator"
  },
  {
    id: "currency-converter",
    name: "Currency Converter",
    description: "Convert between world currencies.",
    icon: "💰",
    category: "financial",
    link: "/tools/currency-converter",
    hidden: true
  },

  // Development
  {
    id: "base64",
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings.",
    icon: "💻",
    category: "development",
    link: "/tools/base64",
    featured: true
  },
  {
    id: "jwt-debugger",
    name: "JWT Debugger",
    description: "Inspect and debug JWT tokens.",
    icon: "💻",
    category: "development",
    link: "/tools/jwt-debugger"
  },

  // More tools can be added following the same pattern
];

// Helper function to get tool by ID
export function getToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id);
}

// Helper function to get all tool IDs for static generation
export function getAllToolIds(): string[] {
  return tools.filter(tool => !tool.comingSoon).map(tool => tool.id);
}