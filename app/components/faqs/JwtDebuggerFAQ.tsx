import React from "react";

const JwtDebuggerFAQ = () => (
  <div className="space-y-6">
    <h2 className="text-xl font-bold mb-4">JWT Debugger FAQ</h2>
    <div>
      <h3 className="font-semibold">What is a JWT?</h3>
      <p>A JWT (JSON Web Token) is a compact, URL-safe means of representing claims to be transferred between two parties.</p>
    </div>
    <div>
      <h3 className="font-semibold">What are the parts of a JWT?</h3>
      <p>A JWT consists of three parts: header, payload, and signature, separated by dots (<code>.</code>).</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded"><code>{`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`}</code></pre>
    </div>
    <div>
      <h3 className="font-semibold">Is a JWT secure?</h3>
      <p>JWTs are secure for transmitting information if signed and optionally encrypted, but the payload is only base64 encoded, not encrypted by default.</p>
    </div>
    <div>
      <h3 className="font-semibold">How do I decode a JWT?</h3>
      <p>You can decode a JWT by splitting it into its parts and base64-decoding the header and payload.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded"><code>{`const [header, payload, signature] = jwt.split('.');
const decodedHeader = atob(header);
const decodedPayload = atob(payload);`}</code></pre>
    </div>
    <div>
      <h3 className="font-semibold">What is the header in a JWT?</h3>
      <p>The header typically consists of the type of the token (JWT) and the signing algorithm being used, such as HMAC SHA256 or RSA.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded"><code>{`{
  "alg": "HS256",
  "typ": "JWT"
}`}</code></pre>
    </div>
    <div>
      <h3 className="font-semibold">What is the payload in a JWT?</h3>
      <p>The payload contains the claims. Claims are statements about an entity (typically, the user) and additional data.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded"><code>{`{
  "sub": "1234567890",
  "name": "John Doe",
  "iat": 1516239022
}`}</code></pre>
    </div>
    <div>
      <h3 className="font-semibold">What is the signature in a JWT?</h3>
      <p>The signature is used to verify that the sender of the JWT is who it says it is and to ensure that the message wasn't changed along the way.</p>
    </div>
    <div>
      <h3 className="font-semibold">Can I use JWT for authentication?</h3>
      <p>Yes, JWTs are commonly used for authentication and information exchange in web applications.</p>
    </div>
    <div>
      <h3 className="font-semibold">What does 'exp' mean in a JWT?</h3>
      <p>'exp' is a claim that defines the expiration time of the token as a Unix timestamp.</p>
    </div>
    <div>
      <h3 className="font-semibold">How do I verify a JWT?</h3>
      <p>To verify a JWT, you need the secret or public key used to sign it, and you must check the signature and claims.</p>
    </div>
    <div>
      <h3 className="font-semibold">Can I modify the payload of a JWT?</h3>
      <p>You can decode and modify the payload, but the signature will become invalid unless you re-sign it with the correct key.</p>
    </div>
    <div>
      <h3 className="font-semibold">Are JWTs encrypted?</h3>
      <p>JWTs are not encrypted by default; they are only encoded and signed. Use JWE (JSON Web Encryption) for encryption.</p>
    </div>
    <div>
      <h3 className="font-semibold">What is the 'iat' claim?</h3>
      <p>'iat' stands for 'issued at' and indicates the time at which the JWT was issued.</p>
    </div>
    <div>
      <h3 className="font-semibold">What is the 'nbf' claim?</h3>
      <p>'nbf' stands for 'not before' and identifies the time before which the JWT must not be accepted for processing.</p>
    </div>
    <div>
      <h3 className="font-semibold">What is the 'aud' claim?</h3>
      <p>'aud' stands for 'audience' and identifies the recipients that the JWT is intended for.</p>
    </div>
    <div>
      <h3 className="font-semibold">What is the 'iss' claim?</h3>
      <p>'iss' stands for 'issuer' and identifies the principal that issued the JWT.</p>
    </div>
    <div>
      <h3 className="font-semibold">What is the 'sub' claim?</h3>
      <p>'sub' stands for 'subject' and identifies the principal that is the subject of the JWT.</p>
    </div>
    <div>
      <h3 className="font-semibold">Can JWTs be used for sessions?</h3>
      <p>Yes, JWTs are often used as session tokens in stateless authentication systems.</p>
    </div>
    <div>
      <h3 className="font-semibold">What happens if a JWT expires?</h3>
      <p>If a JWT is expired, it should be rejected by the server and the user should be asked to re-authenticate.</p>
    </div>
    <div>
      <h3 className="font-semibold">Can I refresh a JWT?</h3>
      <p>JWTs themselves cannot be refreshed, but you can implement a refresh token mechanism to issue new JWTs.</p>
    </div>
  </div>
);

export default JwtDebuggerFAQ; 