export interface Category {
  name: string;
  slug: string;
  icon?: string;
}

export interface Tool {
  name: string;
  description: string;
  icon: string;
  category: string;
  link: string;
  hidden?: boolean;
  comingSoon?: boolean;
  featured?: boolean;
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
    name: "JSON to CSV",
    description: "Convert JSON data to CSV format instantly.",
    icon: "📄",
    category: "converters",
    link: "/tools/json-to-csv",
    featured: true
  },
  {
    name: "CSV to JSON",
    description: "Convert CSV files to JSON format.",
    icon: "📄",
    category: "converters",
    link: "/tools/csv-to-json"
  },
  {
    name: "XML to JSON",
    description: "Convert XML data to JSON format.",
    icon: "📄",
    category: "converters",
    link: "/tools/xml-to-json",
    hidden: true
  },

  // Generators
  {
    name: "Random JSON Generator",
    description: "Generate random JSON data for testing.",
    icon: "🎲",
    category: "generators",
    link: "/tools/random-json-generator",
    featured: true
  },
  {
    name: "Random CSV Generator",
    description: "Create random CSV files for your needs.",
    icon: "🎲",
    category: "generators",
    link: "/tools/random-csv-generator"
  },
  {
    name: "Mock API Generator",
    description: "Generate mock API endpoints instantly.",
    icon: "🎲",
    category: "generators",
    link: "/tools/mock-api-generator",
    comingSoon: true
  },

  // AI Tools
  {
    name: "AI Text to Image",
    description: "Generate images from text using AI.",
    icon: "🤖",
    category: "ai-tools",
    link: "/tools/ai-text-to-image",
    featured: true
  },
  {
    name: "AI Code Assistant",
    description: "Get AI-powered code suggestions.",
    icon: "🤖",
    category: "ai-tools",
    link: "/tools/ai-code-assistant",
    comingSoon: true
  },

  // Financial
  {
    name: "Loan Calculator",
    description: "Calculate your loan payments easily.",
    icon: "💰",
    category: "financial",
    link: "/tools/loan-calculator"
  },
  {
    name: "Currency Converter",
    description: "Convert between world currencies.",
    icon: "💰",
    category: "financial",
    link: "/tools/currency-converter",
    hidden: true
  },

  // Development
  {
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings.",
    icon: "💻",
    category: "development",
    link: "/tools/base64",
    featured: true
  },
  {
    name: "JWT Debugger",
    description: "Inspect and debug JWT tokens.",
    icon: "💻",
    category: "development",
    link: "/tools/jwt-debugger"
  },

  // More tools can be added following the same pattern
];