import React from "react";

const JwtDebuggerFAQ = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-5 mb-6">
    <div className="space-y-8">
      <h2 className="text-xl font-bold mb-6">JWT Debugger FAQ</h2>

      {/* 1 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">1. What is a JWT token and how does it work?</h3>
        <p className="mb-2">A JWT (JSON Web Token) is a compact, URL-safe token used for securely transmitting information between parties as a JSON object. It consists of three parts: <b>Header</b>, <b>Payload</b>, and <b>Signature</b>, separated by dots (e.g., <code>xxxxx.yyyyy.zzzzz</code>).</p>
        <ol className="list-decimal list-inside space-y-1 ml-4">
          <li>Client logs in and sends credentials.</li>
          <li>Server validates credentials and generates a JWT.</li>
          <li>Client stores the JWT (e.g., in <code>localStorage</code> or cookies) and sends it with each request.</li>
          <li>Server verifies the JWT's signature and grants access if valid.</li>
        </ol>
      </div>

      {/* 2 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">2. Is JWT secure for authentication?</h3>
        <p>Yes, JWT is secure if implemented correctly:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>Use <b>HTTPS</b> to prevent interception.</li>
          <li>Sign tokens with a strong algorithm (e.g., <b>HS256</b>, <b>RS256</b>).</li>
          <li>Set short expiration times for tokens.</li>
          <li>Store tokens securely (avoid <code>localStorage</code> if vulnerable to XSS).</li>
        </ul>
      </div>

      {/* 3 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">3. How to decode a JWT token?</h3>
        <p>A JWT can be decoded (not decrypted) since it's Base64Url-encoded.</p>
        <div className="mb-2" />
        <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-sm overflow-x-auto"><code>{`const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
const payload = JSON.parse(atob(token.split('.')[1]));
console.log(payload); // { "sub": "1234567890", "name": "John Doe", "iat": 1516239022 }`}</code></pre>
        <p className="text-xs text-gray-500">(Note: Decoding does not verify the signature.)</p>
      </div>

      {/* 4 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">4. What is the structure of a JWT token?</h3>
        <p>A JWT has 3 parts:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li><b>Header</b> – Algorithm & token type (e.g., <code>{`{"alg": "HS256", "typ": "JWT"}`}</code>).</li>
          <li><b>Payload</b> – Claims (e.g., <code>{`{"sub": "123", "name": "Alice", "exp": 1735689600}`}</code>).</li>
          <li><b>Signature</b> – Ensures integrity (e.g., <code>HMACSHA256(base64UrlEncode(header) + "." + base64UrlEncode(payload), secret)</code>).</li>
        </ul>
      </div>

      {/* 5 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">5. What is the difference between JWT and OAuth?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li><b>JWT</b> is a token format (compact, self-contained).</li>
          <li><b>OAuth 2.0</b> is an authorization framework (defines how tokens are issued & used).</li>
          <li>JWT can be used within OAuth (e.g., as an access token).</li>
        </ul>
      </div>

      {/* 6 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">6. How to validate a JWT token in backend?</h3>
        <ol className="list-decimal list-inside ml-4 space-y-1">
          <li>Check token structure (<code>header.payload.signature</code>).</li>
          <li>Verify signature (e.g., using <code>jsonwebtoken</code> in Node.js).</li>
          <li>Validate claims (<code>exp</code>, <code>iss</code>, <code>aud</code>).</li>
        </ol>
        <div className="mt-2">
          <span className="font-semibold">Example (Node.js):</span>
          <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-sm overflow-x-auto mt-1"><code>{`const jwt = require('jsonwebtoken');
try {
  const decoded = jwt.verify(token, 'secret-key');
  console.log(decoded); // Valid payload
} catch (err) {
  console.error("Invalid token!");
}`}</code></pre>
        </div>
      </div>

      {/* 7 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">7. What does "HS256" mean in a JWT token?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li><b>HS256</b> = HMAC + SHA-256 (symmetric signing).</li>
          <li>A secret key is used for both signing & verification.</li>
          <li>Alternative: <b>RS256</b> (asymmetric, uses private/public keys).</li>
        </ul>
      </div>

      {/* 8 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">8. Is it safe to store JWT in localStorage or cookies?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li><b>localStorage:</b> Vulnerable to XSS (JavaScript can steal it).</li>
          <li><b>Cookies:</b> Secure + HttpOnly cookies prevent XSS but need CSRF protection.</li>
          <li><b>Best practice:</b> Use HttpOnly cookies for better security.</li>
        </ul>
      </div>

      {/* 9 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">9. How to refresh JWT tokens securely?</h3>
        <ol className="list-decimal list-inside ml-4 space-y-1">
          <li>Issue a short-lived access token (e.g., 15 min).</li>
          <li>Issue a long-lived refresh token (stored securely in HTTP-only cookie).</li>
          <li>When access token expires, client sends refresh token to get a new one.</li>
        </ol>
      </div>

      {/* 10 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">10. Can JWT be used for session management?</h3>
        <p>Yes, but:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li><b>Pros:</b> Stateless, scalable.</li>
          <li><b>Cons:</b> Hard to revoke (use short expiry + refresh tokens).</li>
        </ul>
      </div>

      {/* 11 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">11. What are the best practices for using JWT?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>✔ Use HTTPS.</li>
          <li>✔ Set short expiry (e.g., 15-30 mins).</li>
          <li>✔ Use strong algorithms (avoid <code>none</code>).</li>
          <li>✔ Store tokens securely (HttpOnly cookies).</li>
          <li>✔ Validate all claims (<code>iss</code>, <code>aud</code>, <code>exp</code>).</li>
        </ul>
      </div>

      {/* 12 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">12. How long should a JWT token be valid?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li><b>Access token:</b> 15-30 mins (short-lived).</li>
          <li><b>Refresh token:</b> 7-30 days (long-lived, stored securely).</li>
        </ul>
      </div>

      {/* 13 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">13. What is the difference between access token and refresh token in JWT?</h3>
        <div className="overflow-x-auto">
          <table className="min-w-[320px] border border-gray-300 text-sm">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800">
                <th className="border px-2 py-1">Access Token</th>
                <th className="border px-2 py-1">Refresh Token</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-2 py-1">Short-lived (e.g., 15 min)</td>
                <td className="border px-2 py-1">Long-lived (e.g., 7 days)</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">Used for API access</td>
                <td className="border px-2 py-1">Used to get new access tokens</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">Stored in memory/cookie</td>
                <td className="border px-2 py-1">Stored securely (HTTP-only cookie)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 14 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">14. How to sign and verify JWT in Node.js / Python / PHP / Java?</h3>
        <div className="mb-2">
          <span className="font-semibold">Node.js:</span>
          <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-sm overflow-x-auto mt-1"><code>{`// Sign
const token = jwt.sign({ id: 1 }, 'secret', { expiresIn: '1h' });

// Verify
jwt.verify(token, 'secret');`}</code></pre>
        </div>
        <div className="mb-2">
          <span className="font-semibold">Python (PyJWT):</span>
          <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-sm overflow-x-auto mt-1"><code>{`import jwt
token = jwt.encode({"user_id": 1}, "secret", algorithm="HS256")
decoded = jwt.decode(token, "secret", algorithms=["HS256"])`}</code></pre>
        </div>
        {/* Add PHP/Java if needed */}
      </div>

      {/* 15 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">15. Why is my JWT token not working or showing "Invalid Signature"?</h3>
        <p>Possible reasons:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>❌ Wrong secret/key used.</li>
          <li>❌ Token expired (<code>exp</code> claim).</li>
          <li>❌ Algorithm mismatch (e.g., server expects RS256 but token uses HS256).</li>
        </ul>
      </div>

      {/* 16 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">16. What is the difference between JWS, JWT, and JWE?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li><b>JWT</b> = JSON Web Token (data format).</li>
          <li><b>JWS</b> = Signed JWT (has signature).</li>
          <li><b>JWE</b> = Encrypted JWT (payload encrypted).</li>
        </ul>
      </div>

      {/* 17 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">17. How can I blacklist or revoke a JWT token?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>Short expiry + refresh tokens.</li>
          <li>Token blacklist (store invalidated tokens in DB/Redis).</li>
          <li>Opaque tokens (store session state on server).</li>
        </ul>
      </div>

      {/* 18 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">18. What are the common vulnerabilities in JWT implementation?</h3>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>Algorithm "none" attack (disable <code>none</code> alg).</li>
          <li>Weak secret keys (use strong keys).</li>
          <li>XSS token theft (use HttpOnly cookies).</li>
          <li>No expiration (always set <code>exp</code>).</li>
        </ul>
      </div>

      {/* 19 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">19. Can JWT tokens be reused across domains?</h3>
        <p>Yes, but not recommended for security:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>CORS must be configured properly.</li>
          <li>SameSite cookies prevent CSRF.</li>
        </ul>
      </div>

      {/* 20 */}
      <div>
        <h3 className="font-semibold text-lg mb-1">20. What happens if someone steals my JWT token?</h3>
        <p>Attacker can impersonate you until token expires.</p>
        <p className="mt-1">Mitigations:</p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>Use short-lived tokens.</li>
          <li>Implement token blacklisting.</li>
          <li>Use HTTPS + Secure cookies.</li>
        </ul>
      </div>
    </div>
  </div>
);

export default JwtDebuggerFAQ; 