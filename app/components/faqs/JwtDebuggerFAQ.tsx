import React from "react";

// Type definitions for FAQ content
type TextContent = {
  type: "text";
  text: string;
  list?: string[];
  listType?: "ordered" | "unordered";
  subText?: string;
};

type ListContent = {
  type: "list";
  list: string[];
  listType?: "ordered" | "unordered";
};

type CodeContent = {
  type: "code";
  text?: string;
  code?: string;
  note?: string;
  codeBlocks?: Array<{
    title: string;
    code: string;
  }>;
};

type MixedContent = {
  type: "mixed";
  list: string[];
  listType?: "ordered" | "unordered";
  code?: {
    title: string;
    code: string;
  };
};

type TableContent = {
  type: "table";
  tableData: {
    headers: string[];
    rows: string[][];
  };
};

type FAQContent = TextContent | ListContent | CodeContent | MixedContent | TableContent;

type FAQItem = {
  id: number;
  question: string;
  content: FAQContent;
};

// Constants for reusability
const FAQ_STYLES = {
  container: "card bg-base-100 shadow-lg p-6 mb-6",
  title: "text-2xl font-bold mb-6 text-primary",
  question: "font-semibold text-lg mb-2 text-base-content",
  answer: "mb-3 text-base-content/80",
  list: "list-disc list-inside ml-4 space-y-1 text-base-content/80",
  orderedList: "list-decimal list-inside ml-4 space-y-1 text-base-content/80",
  codeBlock: "bg-base-200 p-3 rounded-lg text-sm overflow-x-auto font-mono",
  inlineCode: "bg-base-200 px-1 py-0.5 rounded text-xs font-mono",
  table: "table table-zebra w-full text-sm",
  tableHeader: "bg-base-200",
  note: "text-xs text-base-content/60 italic",
  section: "space-y-6",
  divider: "divider"
} as const;

const FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is a JWT token and how does it work?",
    content: {
      type: "text",
      text: "A JWT (JSON Web Token) is a compact, URL-safe token used for securely transmitting information between parties as a JSON object. It consists of three parts: Header, Payload, and Signature, separated by dots (e.g., xxxxx.yyyyy.zzzzz).",
      list: [
        "Client logs in and sends credentials.",
        "Server validates credentials and generates a JWT.",
        "Client stores the JWT (e.g., in localStorage or cookies) and sends it with each request.",
        "Server verifies the JWT's signature and grants access if valid."
      ],
      listType: "ordered"
    }
  },
  {
    id: 2,
    question: "Is JWT secure for authentication?",
    content: {
      type: "text",
      text: "Yes, JWT is secure if implemented correctly:",
      list: [
        "Use HTTPS to prevent interception.",
        "Sign tokens with a strong algorithm (e.g., HS256, RS256).",
        "Set short expiration times for tokens.",
        "Store tokens securely (avoid localStorage if vulnerable to XSS)."
      ]
    }
  },
  {
    id: 3,
    question: "How to decode a JWT token?",
    content: {
      type: "code",
      text: "A JWT can be decoded (not decrypted) since it's Base64Url-encoded.",
      code: `const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
const payload = JSON.parse(atob(token.split('.')[1]));
console.log(payload); // { "sub": "1234567890", "name": "John Doe", "iat": 1516239022 }`,
      note: "Note: Decoding does not verify the signature."
    }
  },
  {
    id: 4,
    question: "What is the structure of a JWT token?",
    content: {
      type: "text",
      text: "A JWT has 3 parts:",
      list: [
        "Header – Algorithm & token type (e.g., {\"alg\": \"HS256\", \"typ\": \"JWT\"}).",
        "Payload – Claims (e.g., {\"sub\": \"123\", \"name\": \"Alice\", \"exp\": 1735689600}).",
        "Signature – Ensures integrity (e.g., HMACSHA256(base64UrlEncode(header) + \".\" + base64UrlEncode(payload), secret))."
      ]
    }
  },
  {
    id: 5,
    question: "What is the difference between JWT and OAuth?",
    content: {
      type: "list",
      list: [
        "JWT is a token format (compact, self-contained).",
        "OAuth 2.0 is an authorization framework (defines how tokens are issued & used).",
        "JWT can be used within OAuth (e.g., as an access token)."
      ]
    }
  },
  {
    id: 6,
    question: "How to validate a JWT token in backend?",
    content: {
      type: "mixed",
      list: [
        "Check token structure (header.payload.signature).",
        "Verify signature (e.g., using jsonwebtoken in Node.js).",
        "Validate claims (exp, iss, aud)."
      ],
      listType: "ordered",
      code: {
        title: "Example (Node.js):",
        code: `const jwt = require('jsonwebtoken');
try {
  const decoded = jwt.verify(token, 'secret-key');
  console.log(decoded); // Valid payload
} catch (err) {
  console.error("Invalid token!");
}`
      }
    }
  },
  {
    id: 7,
    question: "What does \"HS256\" mean in a JWT token?",
    content: {
      type: "list",
      list: [
        "HS256 = HMAC + SHA-256 (symmetric signing).",
        "A secret key is used for both signing & verification.",
        "Alternative: RS256 (asymmetric, uses private/public keys)."
      ]
    }
  },
  {
    id: 8,
    question: "Is it safe to store JWT in localStorage or cookies?",
    content: {
      type: "list",
      list: [
        "localStorage: Vulnerable to XSS (JavaScript can steal it).",
        "Cookies: Secure + HttpOnly cookies prevent XSS but need CSRF protection.",
        "Best practice: Use HttpOnly cookies for better security."
      ]
    }
  },
  {
    id: 9,
    question: "How to refresh JWT tokens securely?",
    content: {
      type: "list",
      list: [
        "Issue a short-lived access token (e.g., 15 min).",
        "Issue a long-lived refresh token (stored securely in HTTP-only cookie).",
        "When access token expires, client sends refresh token to get a new one."
      ],
      listType: "ordered"
    }
  },
  {
    id: 10,
    question: "Can JWT be used for session management?",
    content: {
      type: "text",
      text: "Yes, but:",
      list: [
        "Pros: Stateless, scalable.",
        "Cons: Hard to revoke (use short expiry + refresh tokens)."
      ]
    }
  },
  {
    id: 11,
    question: "What are the best practices for using JWT?",
    content: {
      type: "list",
      list: [
        "✔ Use HTTPS.",
        "✔ Set short expiry (e.g., 15-30 mins).",
        "✔ Use strong algorithms (avoid none).",
        "✔ Store tokens securely (HttpOnly cookies).",
        "✔ Validate all claims (iss, aud, exp)."
      ]
    }
  },
  {
    id: 12,
    question: "How long should a JWT token be valid?",
    content: {
      type: "list",
      list: [
        "Access token: 15-30 mins (short-lived).",
        "Refresh token: 7-30 days (long-lived, stored securely)."
      ]
    }
  },
  {
    id: 13,
    question: "What is the difference between access token and refresh token in JWT?",
    content: {
      type: "table",
      tableData: {
        headers: ["Access Token", "Refresh Token"],
        rows: [
          ["Short-lived (e.g., 15 min)", "Long-lived (e.g., 7 days)"],
          ["Used for API access", "Used to get new access tokens"],
          ["Stored in memory/cookie", "Stored securely (HTTP-only cookie)"]
        ]
      }
    }
  },
  {
    id: 14,
    question: "How to sign and verify JWT in Node.js / Python / PHP / Java?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "Node.js:",
          code: `// Sign
const token = jwt.sign({ id: 1 }, 'secret', { expiresIn: '1h' });

// Verify
jwt.verify(token, 'secret');`
        },
        {
          title: "Python (PyJWT):",
          code: `import jwt
token = jwt.encode({"user_id": 1}, "secret", algorithm="HS256")
decoded = jwt.decode(token, "secret", algorithms=["HS256"])`
        }
      ]
    }
  },
  {
    id: 15,
    question: "Why is my JWT token not working or showing \"Invalid Signature\"?",
    content: {
      type: "text",
      text: "Possible reasons:",
      list: [
        "❌ Wrong secret/key used.",
        "❌ Token expired (exp claim).",
        "❌ Algorithm mismatch (e.g., server expects RS256 but token uses HS256)."
      ]
    }
  },
  {
    id: 16,
    question: "What is the difference between JWS, JWT, and JWE?",
    content: {
      type: "list",
      list: [
        "JWT = JSON Web Token (data format).",
        "JWS = Signed JWT (has signature).",
        "JWE = Encrypted JWT (payload encrypted)."
      ]
    }
  },
  {
    id: 17,
    question: "How can I blacklist or revoke a JWT token?",
    content: {
      type: "list",
      list: [
        "Short expiry + refresh tokens.",
        "Token blacklist (store invalidated tokens in DB/Redis).",
        "Opaque tokens (store session state on server)."
      ]
    }
  },
  {
    id: 18,
    question: "What are the common vulnerabilities in JWT implementation?",
    content: {
      type: "list",
      list: [
        "Algorithm \"none\" attack (disable none alg).",
        "Weak secret keys (use strong keys).",
        "XSS token theft (use HttpOnly cookies).",
        "No expiration (always set exp)."
      ]
    }
  },
  {
    id: 19,
    question: "Can JWT tokens be reused across domains?",
    content: {
      type: "text",
      text: "Yes, but not recommended for security:",
      list: [
        "CORS must be configured properly.",
        "SameSite cookies prevent CSRF."
      ]
    }
  },
  {
    id: 20,
    question: "What happens if someone steals my JWT token?",
    content: {
      type: "text",
      text: "Attacker can impersonate you until token expires.",
      subText: "Mitigations:",
      list: [
        "Use short-lived tokens.",
        "Implement token blacklisting.",
        "Use HTTPS + Secure cookies."
      ]
    }
  }
];

// Helper components
const CodeBlock = ({ code, title }: { code: string; title?: string }) => (
  <div className="mb-3">
    {title && <span className="font-semibold">{title}</span>}
    <pre className={FAQ_STYLES.codeBlock}>
      <code>{code}</code>
    </pre>
  </div>
);

const InlineCode = ({ children }: { children: React.ReactNode }) => (
  <code className={FAQ_STYLES.inlineCode}>{children}</code>
);

const FAQItem = ({ faq }: { faq: FAQItem }) => {
  const renderContent = () => {
    const { content } = faq;

    switch (content.type) {
      case "text":
        return (
          <>
            <p className={FAQ_STYLES.answer}>{content.text}</p>
            {content.list && (
              <ul className={content.listType === "ordered" ? FAQ_STYLES.orderedList : FAQ_STYLES.list}>
                {content.list.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
            {content.subText && <p className="mt-2 font-semibold">{content.subText}</p>}
          </>
        );

      case "list":
        const ListComponent = content.listType === "ordered" ? "ol" : "ul";
        const listClass = content.listType === "ordered" ? FAQ_STYLES.orderedList : FAQ_STYLES.list;
        return (
          <ListComponent className={listClass}>
            {content.list.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ListComponent>
        );

      case "code":
        return (
          <>
            {content.text && <p className={FAQ_STYLES.answer}>{content.text}</p>}
            {content.code && <CodeBlock code={content.code} />}
            {content.codeBlocks && content.codeBlocks.map((block, index) => (
              <CodeBlock key={index} code={block.code} title={block.title} />
            ))}
            {content.note && <p className={FAQ_STYLES.note}>{content.note}</p>}
          </>
        );

      case "mixed":
        return (
          <>
            <ul className={content.listType === "ordered" ? FAQ_STYLES.orderedList : FAQ_STYLES.list}>
              {content.list.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            {content.code && <CodeBlock code={content.code.code} title={content.code.title} />}
          </>
        );

      case "table":
        return (
          <div className="overflow-x-auto">
            <table className={FAQ_STYLES.table}>
              <thead>
                <tr className={FAQ_STYLES.tableHeader}>
                  {content.tableData.headers.map((header, index) => (
                    <th key={index} className="px-4 py-2">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.tableData.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-2 border-t">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mb-8">
      <h3 className={FAQ_STYLES.question}>
        {faq.id}. {faq.question}
      </h3>
      {renderContent()}
    </div>
  );
};

const JwtDebuggerFAQ = () => (
  <div className={FAQ_STYLES.container}>
    <div className={FAQ_STYLES.section}>
      <h2 className={FAQ_STYLES.title}>JWT Debugger FAQ</h2>
      
      {FAQ_DATA.map((faq) => (
        <FAQItem key={faq.id} faq={faq} />
      ))}
    </div>
  </div>
);

export default JwtDebuggerFAQ; 