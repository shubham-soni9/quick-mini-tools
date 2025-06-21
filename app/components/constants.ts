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
  link: string;
  hidden?: boolean;
  comingSoon?: boolean;
  featured?: boolean;
  faqs?: { question: string; answer: string }[];
}

export const categories: Category[] = [
  { name: "All", slug: "all", icon: "🧰", lightColor: "bg-gray-50 dark:bg-gray-800" },
  { name: "Development", slug: "development", icon: "💻", lightColor: "bg-blue-50 dark:bg-blue-900/20" },
  // { name: "AI Tools", slug: "ai-tools", icon: "🤖", lightColor: "bg-purple-50 dark:bg-purple-900/20" },
  // { name: "Financial", slug: "financial", icon: "💰", lightColor: "bg-green-50 dark:bg-green-900/20" },
  // { name: "Text Tools", slug: "text-tools", icon: "📝", lightColor: "bg-orange-50 dark:bg-orange-900/20" },
  // { name: "Image Tools", slug: "image-tools", icon: "🖼️", lightColor: "bg-pink-50 dark:bg-pink-900/20" },
  // { name: "Data Tools", slug: "data-tools", icon: "📊", lightColor: "bg-indigo-50 dark:bg-indigo-900/20" },
  // { name: "Network Tools", slug: "network-tools", icon: "🌐", lightColor: "bg-cyan-50 dark:bg-cyan-900/20" },
];

export const tools: Tool[] = [
  {
    id: "base64-encoder-decoder-online",
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings.",
    icon: "💻",
    category: "development",
    link: "/base64",
    featured: true
  },
  {
    id: "jwt-debugger-online",
    name: "JWT Debugger",
    description: "Inspect and debug JWT tokens.",
    icon: "💻",
    category: "development",
    link: "/jwt-debugger"
  },
  {
    id: "text-diff-checker-online-tool",
    name: "Text Diff Checker",
    description: "Compare and find differences between two text files or strings with highlighted changes.",
    icon: "📝",
    category: "development",
    link: "/text-diff-checker"
  },
  {
    id: "uuid-generator-online-tool",
    name: "UUID Generator",
    description: "Generate unique identifiers (UUIDs) in various formats for database records and API endpoints.",
    icon: "🆔",
    category: "development",
    link: "/uuid-generator"
  },
  {
    id: "color-converter-hex-rgb-hsl-online",
    name: "Color Converter",
    description: "Convert colors between HEX, RGB, and HSL formats with real-time preview and color picker.",
    icon: "🎨",
    category: "development",
    link: "/color-converter"
  },
  {
    id: "json-formatter-validator-online-tool",
    name: "JSON Formatter & Validator",
    description: "Format, validate, and beautify JSON data with syntax highlighting and error detection.",
    icon: "📋",
    category: "development",
    link: "/json-formatter"
  },
  {
    id: "url-encoder-decoder-online-tool",
    name: "URL Encoder/Decoder",
    description: "Encode and decode URLs, handle special characters, and convert between URL-safe formats.",
    icon: "🔗",
    category: "development",
    link: "/url-encoder",
    faqs: [
      {
        question: "What is URL encoding?",
        answer: "URL encoding (percent-encoding) converts special characters in URLs to a format that can be safely transmitted over the internet. It replaces characters with a percent sign (%) followed by two hexadecimal digits."
      },
      {
        question: "When do I need to encode URLs?",
        answer: "You need to encode URLs when they contain spaces, special characters, non-ASCII characters (Unicode), or when passing data in query parameters for web applications and API calls."
      },
      {
        question: "What's the difference between encodeURI and encodeURIComponent?",
        answer: "encodeURI encodes a complete URL while preserving reserved characters. encodeURIComponent encodes URL components and encodes reserved characters. Use encodeURI for complete URLs and encodeURIComponent for query parameters."
      },
      {
        question: "How does the tool handle Unicode characters?",
        answer: "The tool automatically encodes Unicode characters using UTF-8 encoding. For example, 'José' becomes 'Jos%C3%A9' and Chinese characters like '北京' become '%E5%8C%97%E4%BA%AC'."
      },
      {
        question: "What are the encoding options for?",
        answer: "The encoding options give you fine control: Encode Spaces (convert to %20), Encode Unicode (handle non-ASCII), Encode Special Chars (dangerous characters), and Preserve Reserved (keep URL structure characters intact)."
      }
    ]
  },
  {
    id: "hash-generator-md5-sha1-sha256-online",
    name: "Hash Generator",
    description: "Generate cryptographic hashes (MD5, SHA-1, SHA-256, SHA-512) for data integrity and security.",
    icon: "🔐",
    category: "development",
    link: "/hash-generator",
    faqs: [
      {
        question: "What is a hash function?",
        answer: "A hash function converts data of any size into a fixed-size string of characters. It's a one-way function used for data integrity verification, password storage, digital signatures, and more."
      },
      {
        question: "Which hash algorithm should I use?",
        answer: "SHA-256 is recommended for most applications. SHA-512 for high-security needs. Avoid MD5 and SHA-1 as they are cryptographically broken and not secure."
      },
      {
        question: "What is a salt and why should I use it?",
        answer: "A salt is random data added to input before hashing. It prevents rainbow table attacks, ensures identical passwords produce different hashes, and makes brute force attacks much more difficult."
      },
      {
        question: "Can I reverse a hash to get the original data?",
        answer: "No, hash functions are one-way functions. You cannot reverse a hash to get the original data. This is a fundamental property of cryptographic hash functions."
      },
      {
        question: "What are the common uses of hash functions?",
        answer: "File integrity verification (checksums), password storage (with salt), digital signatures, blockchain/cryptocurrency, data deduplication, and message authentication codes (HMAC)."
      }
    ]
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