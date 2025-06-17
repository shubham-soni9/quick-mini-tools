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
    link: "/tools/jwt-debugger",
    faqs: [
      { question: "What is a JWT?", answer: "A JWT (JSON Web Token) is a compact, URL-safe means of representing claims to be transferred between two parties." },
      { question: "What are the parts of a JWT?", answer: "A JWT consists of three parts: header, payload, and signature, separated by dots ('.')." },
      { question: "Is a JWT secure?", answer: "JWTs are secure for transmitting information if signed and optionally encrypted, but the payload is only base64 encoded, not encrypted by default." },
      { question: "How do I decode a JWT?", answer: "You can decode a JWT by splitting it into its parts and base64-decoding the header and payload." },
      { question: "What is the header in a JWT?", answer: "The header typically consists of the type of the token (JWT) and the signing algorithm being used, such as HMAC SHA256 or RSA." },
      { question: "What is the payload in a JWT?", answer: "The payload contains the claims. Claims are statements about an entity (typically, the user) and additional data." },
      { question: "What is the signature in a JWT?", answer: "The signature is used to verify that the sender of the JWT is who it says it is and to ensure that the message wasn't changed along the way." },
      { question: "Can I use JWT for authentication?", answer: "Yes, JWTs are commonly used for authentication and information exchange in web applications." },
      { question: "What does 'exp' mean in a JWT?", answer: "'exp' is a claim that defines the expiration time of the token as a Unix timestamp." },
      { question: "How do I verify a JWT?", answer: "To verify a JWT, you need the secret or public key used to sign it, and you must check the signature and claims." },
      { question: "Can I modify the payload of a JWT?", answer: "You can decode and modify the payload, but the signature will become invalid unless you re-sign it with the correct key." },
      { question: "Are JWTs encrypted?", answer: "JWTs are not encrypted by default; they are only encoded and signed. Use JWE (JSON Web Encryption) for encryption." },
      { question: "What is the 'iat' claim?", answer: "'iat' stands for 'issued at' and indicates the time at which the JWT was issued." },
      { question: "What is the 'nbf' claim?", answer: "'nbf' stands for 'not before' and identifies the time before which the JWT must not be accepted for processing." },
      { question: "What is the 'aud' claim?", answer: "'aud' stands for 'audience' and identifies the recipients that the JWT is intended for." },
      { question: "What is the 'iss' claim?", answer: "'iss' stands for 'issuer' and identifies the principal that issued the JWT." },
      { question: "What is the 'sub' claim?", answer: "'sub' stands for 'subject' and identifies the principal that is the subject of the JWT." },
      { question: "Can JWTs be used for sessions?", answer: "Yes, JWTs are often used as session tokens in stateless authentication systems." },
      { question: "What happens if a JWT expires?", answer: "If a JWT is expired, it should be rejected by the server and the user should be asked to re-authenticate." },
      { question: "Can I refresh a JWT?", answer: "JWTs themselves cannot be refreshed, but you can implement a refresh token mechanism to issue new JWTs." }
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