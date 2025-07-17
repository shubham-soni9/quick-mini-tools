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
  },
  {
    question: "What are JWT claims?",
    answer: "Claims are statements about an entity and additional data. Registered claims include: iss (issuer), exp (expiration), sub (subject), aud (audience), iat (issued at), nbf (not before). Custom claims can be added for application-specific data."
  },
  {
    question: "How do I create a JWT token?",
    answer: "Use a JWT library in your preferred language. In Node.js: const jwt = require('jsonwebtoken'); const token = jwt.sign({userId: 123}, 'secret_key', {expiresIn: '1h'});. Include payload data and sign with a secret key."
  },
  {
    question: "What is the difference between HS256 and RS256?",
    answer: "HS256 uses symmetric encryption (same key for signing/verification), while RS256 uses asymmetric encryption (private key for signing, public key for verification). RS256 is more secure for distributed systems."
  },
  {
    question: "How do I verify a JWT signature?",
    answer: "Use your JWT library's verify function. In Node.js: const decoded = jwt.verify(token, 'secret_key');. The library will check the signature and return the payload if valid, or throw an error if invalid."
  },
  {
    question: "What is JWT token expiration?",
    answer: "JWT tokens have an expiration time (exp claim) after which they become invalid. Set short expiration times (15-60 minutes) for access tokens to limit the damage if a token is compromised."
  },
  {
    question: "How do I handle JWT token errors?",
    answer: "Common JWT errors include: TokenExpiredError (token expired), JsonWebTokenError (invalid signature), NotBeforeError (token not yet valid). Handle these gracefully and redirect to login when appropriate."
  },
  {
    question: "What is the JWT secret key?",
    answer: "The secret key is used to sign and verify JWT tokens. It should be kept secure and not exposed in client-side code. Use environment variables to store the secret key securely."
  },
  {
    question: "How do I decode a JWT without verification?",
    answer: "Use the decode function (not verify) to see the payload without checking the signature. In Node.js: const decoded = jwt.decode(token);. This is useful for debugging but doesn't verify authenticity."
  },
  {
    question: "What is the difference between JWT and session tokens?",
    answer: "JWT tokens are stateless (server doesn't store them), while session tokens require server-side storage. JWT tokens are self-contained and can be validated without database lookups."
  },
  {
    question: "How do I implement JWT authentication in React?",
    answer: "Store JWT in HttpOnly cookies or secure storage, send with requests in Authorization header, handle token expiration with refresh tokens, and implement logout by clearing tokens."
  },
  {
    question: "What is JWT token blacklisting?",
    answer: "Blacklisting invalidates tokens before expiration by storing them in a database or cache. This is useful for logout functionality but adds complexity to the stateless nature of JWTs."
  },
  {
    question: "How do I handle JWT in microservices?",
    answer: "Pass JWT tokens between services in headers, verify tokens at API gateways, use shared secrets or public keys for verification, and implement proper error handling for invalid tokens."
  },
  {
    question: "What is the JWT header?",
    answer: "The JWT header contains metadata about the token: alg (algorithm used), typ (token type, usually 'JWT'), and optionally kid (key ID) for key rotation. It's Base64Url encoded."
  },
  {
    question: "How do I implement JWT refresh tokens?",
    answer: "Issue short-lived access tokens (15-60 min) and long-lived refresh tokens (days/weeks). Store refresh tokens securely (HttpOnly cookies), validate them server-side, and issue new access tokens when needed."
  },
  {
    question: "What is JWT token rotation?",
    answer: "Token rotation involves issuing new tokens before the current ones expire. This limits the window of opportunity if a token is compromised and improves security."
  },
  {
    question: "How do I debug JWT token issues?",
    answer: "Use JWT debugger tools to decode tokens, check expiration times, verify signatures, examine claims, and identify common issues like incorrect algorithms or malformed tokens."
  },
  {
    question: "What is the difference between JWT and API keys?",
    answer: "JWT tokens contain user information and can expire, while API keys are typically long-lived and don't contain user data. JWT tokens are more suitable for user authentication."
  },
  {
    question: "How do I implement JWT in Python?",
    answer: "Use PyJWT library: import jwt; token = jwt.encode({'user_id': 123}, 'secret_key', algorithm='HS256'). For verification: payload = jwt.decode(token, 'secret_key', algorithms=['HS256'])."
  },
  {
    question: "What is JWT token size limit?",
    answer: "JWT tokens should be kept small (under 8KB) to avoid HTTP header size limits and performance issues. Keep payload data minimal and consider using references for large data."
  },
  {
    question: "How do I handle JWT in mobile apps?",
    answer: "Store JWT tokens securely using platform-specific secure storage (Keychain for iOS, Keystore for Android), implement token refresh logic, and handle network errors gracefully."
  },
  {
    question: "What is the JWT payload?",
    answer: "The JWT payload contains claims (statements about the entity). It includes registered claims (iss, exp, sub, aud, iat, nbf) and custom claims for application-specific data. It's Base64Url encoded."
  },
  {
    question: "How do I implement JWT in Java?",
    answer: "Use jjwt library: String token = Jwts.builder().setSubject('user123').setExpiration(new Date()).signWith(SignatureAlgorithm.HS256, 'secret_key').compact();. For verification: Claims claims = Jwts.parser().setSigningKey('secret_key').parseClaimsJws(token).getBody();"
  },
  {
    question: "What is JWT token replay attack?",
    answer: "A replay attack occurs when an attacker captures a valid JWT and reuses it. Prevent this by using short expiration times, implementing token blacklisting, and using nonces or timestamps."
  },
  {
    question: "How do I handle JWT in PHP?",
    answer: "Use firebase/php-jwt library: $token = JWT::encode($payload, $key, 'HS256');. For verification: $decoded = JWT::decode($token, $key, array('HS256'));"
  },
  {
    question: "What is JWT token signature?",
    answer: "The JWT signature is created by signing the header and payload with a secret key using the specified algorithm. It ensures the token hasn't been tampered with and verifies authenticity."
  },
  {
    question: "How do I implement JWT in C#?",
    answer: "Use System.IdentityModel.Tokens.Jwt: var token = new JwtSecurityToken(claims: claims, signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256)); var tokenString = new JwtSecurityTokenHandler().WriteToken(token);"
  },
  {
    question: "What is JWT token validation?",
    answer: "JWT validation involves checking the token structure, verifying the signature, validating claims (exp, iss, aud), and ensuring the token hasn't been tampered with or expired."
  },
  {
    question: "How do I handle JWT in Go?",
    answer: "Use golang-jwt/jwt library: token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims); tokenString, err := token.SignedString([]byte('secret_key')). For verification: token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) { return []byte('secret_key'), nil });"
  },
  {
    question: "What is JWT token security?",
    answer: "JWT security involves using HTTPS, strong algorithms (avoid 'none'), secure secret keys, short expiration times, proper token storage, and implementing refresh token rotation."
  },
  {
    question: "How do I implement JWT in Ruby?",
    answer: "Use jwt gem: token = JWT.encode(payload, 'secret_key', 'HS256'). For verification: decoded = JWT.decode(token, 'secret_key', true, { algorithm: 'HS256' });"
  },
  {
    question: "What is JWT token expiration handling?",
    answer: "Handle token expiration by implementing refresh token logic, catching TokenExpiredError exceptions, redirecting users to login, and providing clear error messages about expired sessions."
  },
  {
    question: "How do I handle JWT in Swift?",
    answer: "Use JWTDecode library or implement manually: let token = try JWTDecode.decode(jwt: tokenString); let claims = token.body; let expiration = token.expiresAt;"
  },
  {
    question: "What is JWT token debugging?",
    answer: "JWT debugging involves decoding tokens to examine their structure, checking claims for validity, verifying signatures, identifying common issues, and using tools like jwt.io for analysis."
  },
  {
    question: "How do I implement JWT in Kotlin?",
    answer: "Use jjwt library: val token = Jwts.builder().setSubject('user123').setExpiration(Date()).signWith(SignatureAlgorithm.HS256, 'secret_key'.toByteArray()).compact();"
  },
  {
    question: "What is JWT token storage?",
    answer: "Store JWT tokens securely using HttpOnly cookies (preferred), secure HTTP-only cookies, or platform-specific secure storage. Avoid localStorage due to XSS vulnerabilities."
  },
  {
    question: "How do I handle JWT in Rust?",
    answer: "Use jsonwebtoken crate: let token = encode(&Header::default(), &claims, &EncodingKey::from_secret('secret_key'.as_ref()))?;. For verification: let token_data = decode::<Claims>(&token, &DecodingKey::from_secret('secret_key'.as_ref()), &Validation::default())?;"
  },
  {
    question: "What is JWT token format?",
    answer: "JWT format is: header.payload.signature (three parts separated by dots). Each part is Base64Url encoded. The header contains algorithm info, payload contains claims, and signature ensures integrity."
  },
  {
    question: "How do I implement JWT in Scala?",
    answer: "Use pdi/jwt library: val token = Jwt.encode('{\"user\":\"123\"}', 'secret_key', JwtAlgorithm.HS256); val decoded = Jwt.decode(token, 'secret_key', Seq(JwtAlgorithm.HS256));"
  },
  {
    question: "What is JWT token verification?",
    answer: "JWT verification involves checking the token's signature using the secret key or public key, validating the algorithm, and ensuring the token hasn't been tampered with or expired."
  },
  {
    question: "How do I handle JWT in Perl?",
    answer: "Use JSON::WebToken module: my $token = encode_jwt(payload => $payload, key => $secret_key, alg => 'HS256'); my $decoded = decode_jwt(token => $token, key => $secret_key);"
  },
  {
    question: "What is JWT token algorithm?",
    answer: "JWT algorithms include HMAC (HS256, HS384, HS512), RSA (RS256, RS384, RS512), and ECDSA (ES256, ES384, ES512). Choose based on security requirements and key management capabilities."
  },
  {
    question: "How do I implement JWT in Haskell?",
    answer: "Use jwt library: let token = encodeSigned (hmacSecret 'secret_key') mempty claims; let result = decodeAndVerifySignature (hmacSecret 'secret_key') token;"
  },
  {
    question: "What is JWT token claims validation?",
    answer: "Claims validation involves checking registered claims (exp, iss, aud, iat, nbf) and custom claims for validity, ensuring they meet application requirements and haven't been tampered with."
  },
  {
    question: "How do I handle JWT in Lua?",
    answer: "Use lua-resty-jwt library or implement manually using crypto libraries for HMAC/SHA256 and base64 encoding/decoding functions."
  },
  {
    question: "What is JWT token header validation?",
    answer: "Header validation involves checking the algorithm (alg) claim matches the expected algorithm, verifying the token type (typ) is 'JWT', and ensuring no unexpected header claims are present."
  },
  {
    question: "How do I implement JWT in Elixir?",
    answer: "Use joken library: token = Joken.encode_and_sign(%{user_id: 123}, Joken.Signer.create('HS256', 'secret_key')); claims = Joken.verify_and_verify(token, Joken.Signer.create('HS256', 'secret_key'));"
  },
  {
    question: "What is JWT token signature verification?",
    answer: "Signature verification involves recreating the signature using the header, payload, and secret key, then comparing it with the provided signature to ensure the token hasn't been tampered with."
  },
  {
    question: "How do I handle JWT in Clojure?",
    answer: "Use buddy-sign library: (jwt/sign {:user-id 123} {:alg :hs256 :secret 'secret_key'}) for signing and (jwt/unsign token {:alg :hs256 :secret 'secret_key'}) for verification."
  },
  {
    question: "What is JWT token payload validation?",
    answer: "Payload validation involves checking that required claims are present, validating claim values (e.g., exp is in the future), ensuring custom claims meet application requirements, and handling missing or invalid claims appropriately."
  }
]; 