export const base64ToolFAQs = [
  {
    question: "What is Base64 encoding?",
    answer: "Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format. It uses 64 characters (A-Z, a-z, 0-9, +, /) to represent any binary data, making it safe for transmission over text-based protocols."
  },
  {
    question: "When should I use Base64 encoding?",
    answer: "Use Base64 when you need to: transmit binary data over text-only protocols (email, HTTP), embed images in HTML/CSS, store binary data in JSON, or encode data for URLs (using URL-safe Base64)."
  },
  {
    question: "What is the difference between encoding and decoding?",
    answer: "Encoding converts binary data to Base64 text format, while decoding converts Base64 text back to the original binary data. Encoding makes data safe for text transmission, decoding restores the original data."
  },
  {
    question: "Is Base64 encryption?",
    answer: "No, Base64 is not encryption. It's encoding - a reversible transformation that doesn't provide security. Anyone can decode Base64 data. For security, use proper encryption algorithms like AES."
  },
  {
    question: "What is URL-safe Base64?",
    answer: "URL-safe Base64 replaces '+' with '-' and '/' with '_' to make the encoded string safe for URLs and filenames. It also removes padding characters (=) at the end."
  },
  {
    question: "Why does Base64 increase file size?",
    answer: "Base64 increases size by approximately 33% because it represents 3 bytes of binary data using 4 ASCII characters. This overhead is necessary to represent binary data as text."
  },
  {
    question: "What are the common uses of Base64?",
    answer: "Common uses include: embedding images in HTML/CSS, encoding email attachments, storing binary data in databases, encoding API responses, and data transmission over text protocols."
  },
  {
    question: "How do I decode Base64 in different programming languages?",
    answer: "Most languages have built-in Base64 functions: JavaScript (atob/btoa), Python (base64 module), Java (Base64 class), PHP (base64_encode/decode), and C# (Convert.ToBase64String/FromBase64String)."
  },
  {
    question: "What are the padding characters in Base64?",
    answer: "Base64 uses '=' as padding characters at the end to ensure the total length is a multiple of 4. Padding is added when the input length is not divisible by 3."
  },
  {
    question: "Can Base64 contain special characters?",
    answer: "Standard Base64 only uses A-Z, a-z, 0-9, +, and /. Special characters in the output indicate either URL-safe encoding (using - and _) or an invalid Base64 string."
  }
]; 