import React from "react";
import type { FAQItem } from "./types";
import { FAQContainer } from "./shared-components";

const BASE64_FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is Base64 Encoding?",
    content: {
      type: "text",
      text: "Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format. It converts binary data into a set of 64 printable characters (A-Z, a-z, 0-9, '+', '/', and '=' for padding).",
      list: [
        "Example: The string \"Hello\" in Base64 is \"SGVsbG8=\"."
      ]
    }
  },
  {
    id: 2,
    question: "Why is Base64 Encoding Used?",
    content: {
      type: "list",
      list: [
        "Safely transmit binary data over text-based protocols (e.g., email, JSON, XML)",
        "Embed binary files (images, PDFs) in text formats like HTML or CSS",
        "Avoid data corruption in systems that only support ASCII"
      ]
    }
  },
  {
    id: 3,
    question: "How Does Base64 Encoding Work?",
    content: {
      type: "text",
      text: "Base64 encoding works by:",
      list: [
        "Take 3 bytes (24 bits) of binary data",
        "Split into four 6-bit chunks",
        "Convert each 6-bit chunk into a corresponding Base64 character",
        "If input isn't divisible by 3, padding (=) is added"
      ]
    }
  },
  {
    id: 4,
    question: "What Characters Are Used in Base64?",
    content: {
      type: "list",
      list: [
        "Uppercase letters: A-Z",
        "Lowercase letters: a-z",
        "Digits: 0-9",
        "Special characters: +, /",
        "Padding: ="
      ]
    }
  },
  {
    id: 5,
    question: "What is Base64 Padding (=)?",
    content: {
      type: "text",
      text: "Padding (=) ensures the encoded string length is a multiple of 4:",
      list: [
        "If input length % 3 = 1 → Two = added",
        "If input length % 3 = 2 → One = added",
        "Example: \"A\" → \"QQ==\"",
        "Example: \"AB\" → \"QUI=\""
      ]
    }
  },
  {
    id: 6,
    question: "Is Base64 Encryption?",
    content: {
      type: "text",
      text: "No, Base64 is encoding, not encryption. It does not provide security; it only changes data representation."
    }
  },
  {
    id: 7,
    question: "How to Encode a String to Base64 in Python?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "Python Encoding:",
          code: `import base64
encoded = base64.b64encode(b"Hello").decode('utf-8')
print(encoded)  # Output: "SGVsbG8="`
        }
      ]
    }
  },
  {
    id: 8,
    question: "How to Decode Base64 in Python?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "Python Decoding:",
          code: `import base64
decoded = base64.b64decode("SGVsbG8=").decode('utf-8')
print(decoded)  # Output: "Hello"`
        }
      ]
    }
  },
  {
    id: 9,
    question: "Can Base64 Data Contain Line Breaks?",
    content: {
      type: "text",
      text: "Yes, some implementations (e.g., MIME email) insert line breaks every 76 characters for readability."
    }
  },
  {
    id: 10,
    question: "How to Encode/Decode Base64 in JavaScript?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "JavaScript Encoding/Decoding:",
          code: `// Encode
let encoded = btoa("Hello");  // "SGVsbG8="  

// Decode
let decoded = atob("SGVsbG8=");  // "Hello"`
        }
      ]
    }
  },
  {
    id: 11,
    question: "Does Base64 Increase Data Size?",
    content: {
      type: "text",
      text: "Yes, by ~33%:",
      list: [
        "3 bytes → 4 Base64 characters",
        "Example: 6-byte input → 8-byte output"
      ]
    }
  },
  {
    id: 12,
    question: "How to Encode a File to Base64?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "Python File Encoding:",
          code: `import base64
with open("image.png", "rb") as file:
    encoded = base64.b64encode(file.read()).decode('utf-8')`
        }
      ]
    }
  },
  {
    id: 13,
    question: "Is Base64 URL-Safe?",
    content: {
      type: "text",
      text: "Standard Base64 uses + and /, which are unsafe in URLs. Use Base64URL (-, _, no padding).",
      list: [
        "Example: \"Hello!\" → \"SGVsbG8h\" (standard) → \"SGVsbG8h\" (Base64URL)"
      ]
    }
  },
  {
    id: 14,
    question: "How to Handle Base64 in JSON?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "JSON with Base64:",
          code: `{
  "image": "SGVsbG8="
}`
        }
      ]
    }
  },
  {
    id: 15,
    question: "Can Base64 Decoding Fail?",
    content: {
      type: "text",
      text: "Yes, if:",
      list: [
        "The string has invalid characters",
        "Padding is incorrect"
      ]
    }
  },
  {
    id: 16,
    question: "How to Remove Padding in Base64?",
    content: {
      type: "text",
      text: "Some libraries allow encoding without padding (e.g., base64.urlsafe_b64encode in Python with omit_padding=True)."
    }
  },
  {
    id: 17,
    question: "What's the Difference Between Base64 and Hex?",
    content: {
      type: "text",
      text: "Comparison between Base64 and Hex encoding:",
      list: [
        "Base64: 6 bits/char (33% size increase)",
        "Hex (Base16): 4 bits/char (100% size increase)",
        "Example: \"A\" → Hex: \"41\", Base64: \"QQ==\""
      ]
    }
  },
  {
    id: 18,
    question: "How to Check if a String is Base64?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "Python Validation:",
          code: `import re
pattern = r'^[A-Za-z0-9+/]+={0,2}$'
is_base64 = bool(re.match(pattern, "SGVsbG8="))`
        }
      ]
    }
  },
  {
    id: 19,
    question: "Why Does Base64 Use = for Padding?",
    content: {
      type: "text",
      text: "= is unused in Base64, making it a safe choice for padding."
    }
  },
  {
    id: 20,
    question: "How to Decode Base64 in Command Line (Linux)?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "Linux Command Line:",
          code: `echo "SGVsbG8=" | base64 --decode  # Output: "Hello"`
        }
      ]
    }
  }
];

const Base64ToolFAQ = () => (
  <FAQContainer title="Base64 Tool FAQ" faqData={BASE64_FAQ_DATA} />
);

export default Base64ToolFAQ; 