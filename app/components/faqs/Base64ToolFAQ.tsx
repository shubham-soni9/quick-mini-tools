import React from "react";
import type { FAQItem } from "./types";
import { FAQContainer } from "./shared-components";

const BASE64_FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is Base64 encoding?",
    content: {
      type: "text",
      text: "Base64 is a group of binary-to-text encoding schemes that represent binary data in an ASCII string format by translating it into a radix-64 representation.",
      list: [
        "Converts binary data to ASCII characters",
        "Uses 64 printable characters (A-Z, a-z, 0-9, +, /)",
        "Commonly used for encoding images, files, and data in URLs",
        "Adds approximately 33% overhead to the original data size"
      ]
    }
  },
  {
    id: 2,
    question: "When should I use Base64 encoding?",
    content: {
      type: "list",
      list: [
        "Embedding images in HTML/CSS (data URLs)",
        "Sending binary data in JSON APIs",
        "Storing binary data in text-based formats",
        "Email attachments (MIME encoding)",
        "URL-safe encoding for web applications"
      ]
    }
  },
  {
    id: 3,
    question: "How to encode/decode Base64 in JavaScript?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "Encoding:",
          code: `// Encode string to Base64
const text = "Hello, World!";
const encoded = btoa(text);
console.log(encoded); // "SGVsbG8sIFdvcmxkIQ=="

// Encode binary data (Uint8Array)
const binaryData = new Uint8Array([72, 101, 108, 108, 111]);
const encodedBinary = btoa(String.fromCharCode(...binaryData));
console.log(encodedBinary); // "SGVsbG8="`
        },
        {
          title: "Decoding:",
          code: `// Decode Base64 to string
const encoded = "SGVsbG8sIFdvcmxkIQ==";
const decoded = atob(encoded);
console.log(decoded); // "Hello, World!"

// Decode to binary data
const encodedBinary = "SGVsbG8=";
const binaryString = atob(encodedBinary);
const binaryArray = new Uint8Array(binaryString.length);
for (let i = 0; i < binaryString.length; i++) {
  binaryArray[i] = binaryString.charCodeAt(i);
}
console.log(binaryArray); // Uint8Array [72, 101, 108, 108, 111]`
        }
      ]
    }
  },
  {
    id: 4,
    question: "What are the different Base64 variants?",
    content: {
      type: "table",
      tableData: {
        headers: ["Variant", "Padding", "URL Safe", "Use Case"],
        rows: [
          ["Standard Base64", "Yes (=)", "No", "General purpose"],
          ["Base64URL", "No", "Yes", "URLs and filenames"],
          ["Base64URL (RFC 4648)", "Yes (=)", "Yes", "Web standards"],
          ["MIME Base64", "Yes (=)", "No", "Email attachments"]
        ]
      }
    }
  },
  {
    id: 5,
    question: "Is Base64 encoding secure?",
    content: {
      type: "text",
      text: "Base64 encoding is NOT encryption or hashing. It's a reversible encoding scheme:",
      list: [
        "❌ NOT secure for sensitive data",
        "❌ Can be easily decoded by anyone",
        "❌ No confidentiality protection",
        "✅ Use for data transport, not security",
        "✅ Combine with encryption for secure storage"
      ]
    }
  }
];

const Base64ToolFAQ = () => (
  <FAQContainer title="Base64 Tool FAQ" faqData={BASE64_FAQ_DATA} />
);

export default Base64ToolFAQ; 