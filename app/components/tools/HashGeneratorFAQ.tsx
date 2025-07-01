import React from "react";
import type { FAQItem } from "./types";
import { FAQContainer } from "./shared-components";

const HASH_GENERATOR_FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is a hash function?",
    content: {
      type: "text",
      text: "A hash function is a mathematical function that converts data of any size into a fixed-size string of characters (hash). It's a one-way function, meaning you can't reverse the process to get the original data from the hash. Hash functions are used for data integrity verification, password storage, digital signatures, and more."
    }
  },
  {
    id: 2,
    question: "What are the different hash algorithms available?",
    content: {
      type: "text",
      text: "The tool supports several hash algorithms:",
      list: [
        "MD5: 128-bit hash (deprecated for security, use only for legacy compatibility)",
        "SHA-1: 160-bit hash (deprecated for security)",
        "SHA-224: 224-bit hash (part of SHA-2 family)",
        "SHA-256: 256-bit hash (recommended for most uses)",
        "SHA-384: 384-bit hash (high security)",
        "SHA-512: 512-bit hash (highest security)"
      ]
    }
  },
  {
    id: 3,
    question: "Which hash algorithm should I use?",
    content: {
      type: "text",
      text: "The choice depends on your security requirements:",
      list: [
        "SHA-256: Recommended for most applications (file integrity, data verification)",
        "SHA-512: Use for high-security applications (cryptocurrency, digital signatures)",
        "SHA-384: Good balance between security and performance",
        "Avoid MD5 and SHA-1: These are cryptographically broken and not secure"
      ]
    }
  },
  {
    id: 4,
    question: "What is a salt and why should I use it?",
    content: {
      type: "text",
      text: "A salt is additional random data added to the input before hashing. It's crucial for password security because:",
      list: [
        "Prevents rainbow table attacks (pre-computed hash tables)",
        "Ensures identical passwords produce different hashes",
        "Makes brute force attacks much more difficult",
        "Should be unique for each password and stored alongside the hash"
      ]
    }
  },
  {
    id: 5,
    question: "Can I reverse a hash to get the original data?",
    content: {
      type: "text",
      text: "No, hash functions are designed to be one-way functions. You cannot reverse a hash to get the original data. This is a fundamental property of cryptographic hash functions. However, attackers can use techniques like rainbow tables or brute force to find inputs that produce a specific hash."
    }
  },
  {
    id: 6,
    question: "What are the common uses of hash functions?",
    content: {
      type: "text",
      text: "Hash functions are used in many applications:",
      list: [
        "File integrity verification (checksums)",
        "Password storage (with salt)",
        "Digital signatures and certificates",
        "Blockchain and cryptocurrency",
        "Data deduplication",
        "Message authentication codes (HMAC)"
      ]
    }
  },
  {
    id: 7,
    question: "How do I verify file integrity with hashes?",
    content: {
      type: "text",
      text: "To verify file integrity:",
      list: [
        "Generate a hash of the original file",
        "Store or share this hash securely",
        "When you receive the file, generate its hash",
        "Compare the two hashes - if they match, the file is intact",
        "Any change to the file will produce a completely different hash"
      ]
    }
  },
  {
    id: 8,
    question: "What's the difference between hashing and encryption?",
    content: {
      type: "text",
      text: "Key differences:",
      list: [
        "Hashing: One-way function, cannot be reversed",
        "Encryption: Two-way function, can be decrypted with the right key",
        "Hashing: Fixed output size regardless of input size",
        "Encryption: Output size depends on input size and algorithm",
        "Hashing: Used for integrity and verification",
        "Encryption: Used for confidentiality and privacy"
      ]
    }
  },
  {
    id: 9,
    question: "How do I use this tool in my code?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "JavaScript (Web Crypto API):",
          code: `// Generate SHA-256 hash
async function generateHash(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Usage
const hash = await generateHash('Hello, World!');
console.log(hash);`
        },
        {
          title: "Python (hashlib):",
          code: `import hashlib

# Generate SHA-256 hash
def generate_hash(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()

# Usage
hash_value = generate_hash('Hello, World!')
print(hash_value)

# With salt
def generate_hash_with_salt(text, salt):
    return hashlib.sha256((text + salt).encode('utf-8')).hexdigest()`
        },
        {
          title: "Node.js (crypto):",
          code: `const crypto = require('crypto');

// Generate SHA-256 hash
function generateHash(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

// Usage
const hash = generateHash('Hello, World!');
console.log(hash);

// With salt
function generateHashWithSalt(text, salt) {
  return crypto.createHash('sha256').update(text + salt).digest('hex');
}`
        }
      ]
    }
  },
  {
    id: 10,
    question: "What are collision attacks?",
    content: {
      type: "text",
      text: "A collision attack occurs when two different inputs produce the same hash output. This is a security vulnerability because:",
      list: [
        "Attackers can substitute malicious data that produces the same hash",
        "Digital signatures can be forged",
        "File integrity verification becomes unreliable",
        "Modern hash functions like SHA-256 are designed to be collision-resistant"
      ]
    }
  }
];

const HashGeneratorFAQ = () => (
  <FAQContainer title="Hash Generator FAQ" faqData={HASH_GENERATOR_FAQ_DATA} />
);

export default HashGeneratorFAQ; 