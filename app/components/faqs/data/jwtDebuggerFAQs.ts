export const jwtDebuggerFAQs = [
  {
    question: "What is a JWT token and how does it work?",
    answer: "A JWT (JSON Web Token) is a compact, URL-safe token used for securely transmitting information between parties as a JSON object. It consists of three parts: Header, Payload, and Signature, separated by dots. The process involves: 1) Client logs in and sends credentials, 2) Server validates credentials and generates a JWT, 3) Client stores the JWT and sends it with each request, 4) Server verifies the JWT's signature and grants access if valid."
  },
  {
    question: "Is JWT secure for authentication?",
    answer: "Yes, JWT is secure if implemented correctly. Use HTTPS to prevent interception, sign tokens with a strong algorithm (e.g., HS256, RS256), set short expiration times for tokens, and store tokens securely (avoid localStorage if vulnerable to XSS)."
  },
  {
    question: "How to decode a JWT token?",
    answer: "A JWT can be decoded (not decrypted) since it's Base64Url-encoded. You can split the token by dots and decode the payload part using base64 decoding. However, decoding does not verify the signature - it only shows the contents."
  },
  {
    question: "What is the structure of a JWT token?",
    answer: "A JWT has 3 parts: 1) Header – Algorithm & token type (e.g., {\"alg\": \"HS256\", \"typ\": \"JWT\"}), 2) Payload – Claims (e.g., {\"sub\": \"123\", \"name\": \"Alice\", \"exp\": 1735689600}), 3) Signature – Ensures integrity using HMACSHA256."
  },
  {
    question: "What is the difference between JWT and OAuth?",
    answer: "JWT is a token format (compact, self-contained), while OAuth 2.0 is an authorization framework (defines how tokens are issued & used). JWT can be used within OAuth as an access token."
  },
  {
    question: "How to validate a JWT token in backend?",
    answer: "To validate a JWT: 1) Check token structure (header.payload.signature), 2) Verify signature using the secret key, 3) Validate claims (exp, iss, aud). Use libraries like jsonwebtoken in Node.js for proper validation."
  },
  {
    question: "What does \"HS256\" mean in a JWT token?",
    answer: "HS256 = HMAC + SHA-256 (symmetric signing). A secret key is used for both signing & verification. Alternative: RS256 (asymmetric, uses private/public keys)."
  },
  {
    question: "Is it safe to store JWT in localStorage or cookies?",
    answer: "localStorage is vulnerable to XSS (JavaScript can steal it). Cookies with HttpOnly flag prevent XSS but need CSRF protection. Best practice: Use HttpOnly cookies for better security."
  },
  {
    question: "How to refresh JWT tokens securely?",
    answer: "Issue a short-lived access token (e.g., 15 min) and a long-lived refresh token (stored securely in HTTP-only cookie). When access token expires, client sends refresh token to get a new one."
  },
  {
    question: "What are the best practices for using JWT?",
    answer: "Use HTTPS, set short expiry (e.g., 15-30 mins), use strong algorithms (avoid none), store tokens securely (HttpOnly cookies), and validate all claims (iss, aud, exp)."
  }
]; 