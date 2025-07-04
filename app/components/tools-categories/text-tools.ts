import { Tool } from '@/app/components/constants';

export const textTools: Tool[] = [
  // Text Processing Tools
  {
    id: "text-diff-checker-online-tool",
    name: "Text Diff Checker",
    description: "Compare and find differences between two text files or strings with highlighted changes.",
    icon: "📝",
    category: "text-tools",
    subcategory: "text-processing",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "text-case-converter",
    name: "Text Case Converter",
    description: "Convert text between different cases: UPPERCASE, lowercase, Title Case, and more.",
    icon: "🔄",
    category: "text-tools",
    subcategory: "text-processing",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "text-counter-character-word-line",
    name: "Text Counter",
    description: "Count characters, words, lines, and paragraphs in text with detailed statistics.",
    icon: "📊",
    category: "text-tools",
    subcategory: "text-processing",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "text-reverser-online",
    name: "Text Reverser",
    description: "Reverse text characters, words, or lines for creative writing and analysis.",
    icon: "🔄",
    category: "text-tools",
    subcategory: "text-processing",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Formatting Tools
  {
    id: "json-formatter-validator-online-tool",
    name: "JSON Formatter & Validator",
    description: "Format, validate, and beautify JSON data with syntax highlighting and error detection.",
    icon: "📋",
    category: "text-tools",
    subcategory: "formatting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "xml-formatter-validator",
    name: "XML Formatter & Validator",
    description: "Format and validate XML documents with proper indentation and syntax checking.",
    icon: "📄",
    category: "text-tools",
    subcategory: "formatting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "sql-formatter-beautifier",
    name: "SQL Formatter & Beautifier",
    description: "Format SQL queries with proper indentation, capitalization, and readability.",
    icon: "🗄️",
    category: "text-tools",
    subcategory: "formatting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "css-formatter-beautifier",
    name: "CSS Formatter & Beautifier",
    description: "Format CSS code with proper indentation and organization for better readability.",
    icon: "🎨",
    category: "text-tools",
    subcategory: "formatting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Encryption & Security Tools
  {
    id: "base64-encoder-decoder-online",
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings for data transmission and storage.",
    icon: "🔐",
    category: "text-tools",
    subcategory: "encryption-security",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "hash-generator-md5-sha1-sha256-online",
    name: "Hash Generator",
    description: "Generate cryptographic hashes (MD5, SHA-1, SHA-256, SHA-512) for data integrity.",
    icon: "🔒",
    category: "text-tools",
    subcategory: "encryption-security",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "url-encoder-decoder-online-tool",
    name: "URL Encoder/Decoder",
    description: "Encode and decode URLs, handle special characters, and convert between URL-safe formats.",
    icon: "🔗",
    category: "text-tools",
    subcategory: "encryption-security",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "jwt-debugger-online",
    name: "JWT Debugger",
    description: "Inspect and debug JWT tokens with header and payload analysis.",
    icon: "🔍",
    category: "text-tools",
    subcategory: "encryption-security",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Generators
  {
    id: "uuid-generator-online-tool",
    name: "UUID Generator",
    description: "Generate unique identifiers (UUIDs) in various formats for database records and APIs.",
    icon: "🆔",
    category: "text-tools",
    subcategory: "generators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    description: "Generate placeholder text in Lorem Ipsum format for design and development.",
    icon: "📄",
    category: "text-tools",
    subcategory: "generators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "password-generator-online",
    name: "Password Generator",
    description: "Generate secure passwords with customizable length and character types.",
    icon: "🔑",
    category: "text-tools",
    subcategory: "generators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "random-text-generator",
    name: "Random Text Generator",
    description: "Generate random text strings for testing and placeholder content.",
    icon: "🎲",
    category: "text-tools",
    subcategory: "generators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  }
]; 
