export interface Category {
  name: string;
  slug: string;
}

export interface Tool {
  name: string;
  description: string;
  icon: string;
  category: string;
  link: string;
}

export const categories: Category[] = [
  { name: "All", slug: "all" },
  { name: "Converters", slug: "converters" },
  { name: "Generators", slug: "generators" },
  { name: "AI Tools", slug: "ai-tools" },
  { name: "Financial", slug: "financial" },
];

export const tools: Tool[] = [
  {
    name: "JSON to CSV",
    description: "Convert JSON data to CSV format instantly.",
    icon: "/file.svg",
    category: "converters",
    link: "/tools/json-to-csv",
  },
  {
    name: "Random JSON Generator",
    description: "Generate random JSON data for testing.",
    icon: "/file.svg",
    category: "generators",
    link: "/tools/random-json-generator",
  },
  {
    name: "Random CSV Generator",
    description: "Create random CSV files for your needs.",
    icon: "/file.svg",
    category: "generators",
    link: "/tools/random-csv-generator",
  },
  {
    name: "AI Text to Image",
    description: "Generate images from text using AI.",
    icon: "/globe.svg",
    category: "ai-tools",
    link: "/tools/ai-text-to-image",
  },
  {
    name: "Loan Calculator",
    description: "Calculate your loan payments easily.",
    icon: "/file.svg",
    category: "financial",
    link: "/tools/loan-calculator",
  },
]; 