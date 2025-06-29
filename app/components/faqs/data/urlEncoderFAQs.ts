export const urlEncoderFAQs = [
  {
    question: "What is a URL Encoder?",
    answer: "A URL Encoder converts special characters in URLs to their percent-encoded equivalents. It ensures URLs are properly formatted for web browsers and servers, preventing errors when transmitting data over the internet."
  },
  {
    question: "What is URL encoding?",
    answer: "URL encoding (percent-encoding) replaces unsafe characters with % followed by two hexadecimal digits. For example, space becomes %20, & becomes %26. This ensures URLs work correctly across all systems and browsers."
  },
  {
    question: "What characters need to be URL encoded?",
    answer: "Characters that need encoding include: spaces, special symbols (&, =, ?, #, %), non-ASCII characters, and reserved characters. Safe characters include: A-Z, a-z, 0-9, and some symbols (-, _, ., ~)."
  },
  {
    question: "What is the difference between encoding and decoding?",
    answer: "Encoding converts special characters to percent-encoded format (%20 for space). Decoding converts percent-encoded characters back to their original form. Encoding is used when creating URLs, decoding when reading them."
  },
  {
    question: "Why do URLs need to be encoded?",
    answer: "URLs must follow specific syntax rules. Special characters can break URL parsing, cause security issues, or be misinterpreted by servers. Encoding ensures URLs are safe, readable, and work consistently across all systems."
  },
  {
    question: "What is the difference between URL encoding and HTML encoding?",
    answer: "URL encoding uses %XX format for special characters in URLs. HTML encoding uses &entity; format for characters in HTML content. They serve different purposes and are not interchangeable."
  },
  {
    question: "How do I encode a URL in JavaScript?",
    answer: "Use encodeURI() for complete URLs or encodeURIComponent() for URL components: encodeURI('https://example.com/path with spaces') or encodeURIComponent('user input'). decodeURI() and decodeURIComponent() for decoding."
  },
  {
    question: "What is the difference between encodeURI and encodeURIComponent?",
    answer: "encodeURI() preserves URL structure and doesn't encode :, /, ?, #, @, &, =, +, $, ,, ;. encodeURIComponent() encodes all special characters except - _ . ~. Use encodeURIComponent() for query parameters."
  },
  {
    question: "How do I encode URLs in Python?",
    answer: "Use urllib.parse: from urllib.parse import quote, unquote; encoded = quote('text with spaces'); decoded = unquote(encoded). For complete URLs, use urlencode() for query parameters."
  },
  {
    question: "What is the difference between URL encoding and base64 encoding?",
    answer: "URL encoding is for making URLs safe and readable. Base64 encoding converts binary data to ASCII text for transmission. URL encoding is reversible and human-readable, base64 is for data encoding."
  },
  {
    question: "How do I handle international characters in URLs?",
    answer: "Use UTF-8 encoding for international characters. URL encode the UTF-8 bytes: 'café' becomes 'caf%C3%A9'. Modern browsers handle this automatically, but server-side encoding may be needed."
  },
  {
    question: "What is the difference between URL encoding and URI encoding?",
    answer: "URL encoding and URI encoding are the same thing. URL (Uniform Resource Locator) is a type of URI (Uniform Resource Identifier). The encoding process is identical for both."
  },
  {
    question: "How do I encode URLs in PHP?",
    answer: "Use urlencode() for query parameters: $encoded = urlencode('text with spaces'); rawurlencode() for path segments: $encoded = rawurlencode('path/with spaces'); urldecode() for decoding."
  },
  {
    question: "What is the difference between URL encoding and form encoding?",
    answer: "URL encoding uses %XX format. Form encoding (application/x-www-form-urlencoded) uses the same format but with specific rules for form data. Both serve similar purposes but in different contexts."
  },
  {
    question: "How do I handle URL encoding in web forms?",
    answer: "Browsers automatically encode form data when submitting. Use proper form encoding type: application/x-www-form-urlencoded. For file uploads, use multipart/form-data. Server-side code handles decoding automatically."
  },
  {
    question: "What is the difference between URL encoding and escaping?",
    answer: "URL encoding is a specific type of escaping for URLs. Escaping is a broader term for making data safe for transmission. URL encoding uses percent-encoding, other escaping methods use different formats."
  },
  {
    question: "How do I encode URLs in Java?",
    answer: "Use URLEncoder.encode() for query parameters: String encoded = URLEncoder.encode('text with spaces', 'UTF-8'); URLDecoder.decode() for decoding. For complete URLs, use URI class."
  },
  {
    question: "What is the difference between URL encoding and URL rewriting?",
    answer: "URL encoding makes URLs safe for transmission. URL rewriting modifies URL structure for SEO or routing purposes (e.g., /product/123 instead of /product.php?id=123). They serve different purposes."
  },
  {
    question: "How do I handle URL encoding in REST APIs?",
    answer: "Use proper encoding for query parameters and path variables. Most frameworks handle encoding automatically. For custom parameters, encode values before adding to URLs. Consider using JSON for complex data instead of URL parameters."
  },
  {
    question: "What is the difference between URL encoding and URL shortening?",
    answer: "URL encoding makes URLs safe and readable. URL shortening creates shorter URLs that redirect to longer ones. Encoding preserves the original URL, shortening creates a new, shorter URL."
  }
]; 