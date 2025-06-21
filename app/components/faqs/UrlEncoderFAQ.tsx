import React from "react";
import type { FAQItem } from "./types";
import { FAQContainer } from "./shared-components";

const URL_ENCODER_FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is URL encoding?",
    content: {
      type: "text",
      text: "URL encoding (also called percent-encoding) is a method to encode special characters in URLs so they can be safely transmitted over the internet. It converts characters that are not allowed in URLs into a percent sign (%) followed by two hexadecimal digits representing the character's ASCII value."
    }
  },
  {
    id: 2,
    question: "When do I need to encode URLs?",
    content: {
      type: "text",
      text: "You need to encode URLs when:",
      list: [
        "URLs contain spaces or special characters",
        "Passing data in query parameters",
        "Working with non-ASCII characters (Unicode)",
        "Creating API endpoints with dynamic parameters",
        "Handling file paths with special characters"
      ]
    }
  },
  {
    id: 3,
    question: "What characters are automatically encoded?",
    content: {
      type: "text",
      text: "Common characters that get encoded include:",
      list: [
        "Spaces → %20",
        "Ampersand (&) → %26",
        "Equals (=) → %3D",
        "Question mark (?) → %3F",
        "Hash (#) → %23",
        "Plus (+) → %2B",
        "Forward slash (/) → %2F"
      ]
    }
  },
  {
    id: 4,
    question: "What are reserved characters in URLs?",
    content: {
      type: "text",
      text: "Reserved characters have special meaning in URLs and should be preserved:",
      list: [
        "! * ' ( ) ; : @ & = + $ , / ? # [ ]",
        "These characters are used for URL structure",
        "They should not be encoded unless necessary",
        "The tool can preserve these characters automatically"
      ]
    }
  },
  {
    id: 5,
    question: "What's the difference between encodeURI and encodeURIComponent?",
    content: {
      type: "text",
      text: "The main differences are:",
      list: [
        "encodeURI: Encodes a complete URL, preserves reserved characters",
        "encodeURIComponent: Encodes a URL component, encodes reserved characters",
        "Use encodeURI for complete URLs",
        "Use encodeURIComponent for query parameters or path segments"
      ]
    }
  },
  {
    id: 6,
    question: "How do I handle Unicode characters in URLs?",
    content: {
      type: "text",
      text: "Unicode characters (non-ASCII) are automatically encoded using UTF-8 encoding. For example, 'José' becomes 'Jos%C3%A9' and Chinese characters like '北京' become '%E5%8C%97%E4%BA%AC'. The tool handles this automatically when the 'Encode Unicode' option is enabled."
    }
  },
  {
    id: 7,
    question: "Can I decode malformed URLs?",
    content: {
      type: "text",
      text: "The tool uses a lenient decoding approach that tries multiple methods. If the standard decodeURIComponent fails, it falls back to decodeURI. However, severely malformed URLs may still fail to decode properly."
    }
  },
  {
    id: 8,
    question: "What are the encoding options for?",
    content: {
      type: "text",
      text: "The encoding options give you fine control:",
      list: [
        "Encode Spaces: Convert spaces to %20",
        "Encode Unicode: Handle non-ASCII characters",
        "Encode Special Chars: Encode potentially dangerous characters",
        "Preserve Reserved: Keep URL structure characters intact"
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
          title: "JavaScript URL Encoding:",
          code: `// Encode a complete URL
const url = "https://example.com/path with spaces?param=value";
const encoded = encodeURI(url);

// Encode a URL component
const param = "value with & and = signs";
const encodedParam = encodeURIComponent(param);

// Decode
const decoded = decodeURIComponent(encodedParam);`
        },
        {
          title: "Python URL Encoding:",
          code: `from urllib.parse import quote, unquote, urlencode

# Encode
encoded = quote("path with spaces")
print(encoded)  # path%20with%20spaces

# Decode
decoded = unquote(encoded)
print(decoded)  # path with spaces

# Encode query parameters
params = {"name": "John Doe", "city": "New York"}
query = urlencode(params)`
        }
      ]
    }
  },
  {
    id: 10,
    question: "What's the URL Analysis feature?",
    content: {
      type: "text",
      text: "The URL Analysis feature breaks down a URL into its components:",
      list: [
        "Protocol: http, https, ftp, etc.",
        "Hostname: The domain name",
        "Port: The port number (if specified)",
        "Path: The file path",
        "Query: The query parameters",
        "Hash: The fragment identifier"
      ]
    }
  }
];

const UrlEncoderFAQ = () => (
  <FAQContainer title="URL Encoder/Decoder FAQ" faqData={URL_ENCODER_FAQ_DATA} />
);

export default UrlEncoderFAQ; 