import { Tool } from '../constants';

export const developmentTools: Tool[] = [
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
    link: "/url-encoder"
  },
  {
    id: "hash-generator-md5-sha1-sha256-online",
    name: "Hash Generator",
    description: "Generate cryptographic hashes (MD5, SHA-1, SHA-256, SHA-512) for data integrity and security.",
    icon: "🔐",
    category: "development",
    link: "/hash-generator"
  }
]; 