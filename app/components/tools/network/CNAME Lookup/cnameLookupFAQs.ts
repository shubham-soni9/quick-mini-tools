export const cnameLookupFAQs = [
  {
    question: "What is a CNAME Lookup Tool?",
    answer: "A CNAME Lookup Tool is a DNS utility that queries and displays CNAME (Canonical Name) records for domain names. It shows how domain aliases are configured and follows the chain of CNAME redirects to find the final destination domain."
  },
  {
    question: "What is a CNAME record?",
    answer: "A CNAME (Canonical Name) record is a DNS record that creates an alias for a domain name. It maps one domain name to another, allowing multiple domain names to point to the same destination. CNAME records are commonly used for subdomains like www, blog, or api."
  },
  {
    question: "How do CNAME records work?",
    answer: "CNAME records work by creating a pointer from one domain name to another. When a DNS resolver looks up a domain with a CNAME record, it follows the pointer to the target domain and resolves that instead. This allows one domain to act as an alias for another domain."
  },
  {
    question: "What is the difference between CNAME and A records?",
    answer: "A records point directly to IP addresses, while CNAME records point to other domain names. CNAME records create aliases between domain names, while A records provide the final IP address resolution. CNAME records cannot coexist with other record types for the same domain name."
  },
  {
    question: "What is a CNAME chain?",
    answer: "A CNAME chain occurs when multiple CNAME records are linked together. For example, if domain A points to domain B, and domain B points to domain C, this creates a chain. The lookup tool follows this chain to find the final destination domain."
  },
  {
    question: "Why are CNAME chains important?",
    answer: "CNAME chains are important because they can impact DNS resolution performance. Long chains require multiple DNS lookups, which can slow down website loading times. They're also used to understand how domain aliases are configured and troubleshoot DNS issues."
  },
  {
    question: "What is TTL in CNAME records?",
    answer: "TTL (Time To Live) specifies how long DNS resolvers should cache the CNAME record before querying the authoritative DNS server again. Lower TTL values mean faster propagation of changes but more frequent DNS queries. Higher TTL values improve performance but slow down changes."
  },
  {
    question: "Can CNAME records point to IP addresses?",
    answer: "No, CNAME records can only point to domain names, not directly to IP addresses. If you need to point a domain to an IP address, you should use an A record instead. CNAME records are for creating aliases between domain names."
  },
  {
    question: "What are common uses for CNAME records?",
    answer: "Common uses include: creating www subdomains that point to the main domain, setting up CDN aliases for content delivery, creating blog or API subdomains, domain aliases for services like Google Workspace, and load balancing across multiple servers."
  },
  {
    question: "Can a domain have both CNAME and other DNS records?",
    answer: "No, a domain name cannot have both a CNAME record and other record types (A, MX, TXT, etc.) at the same time. CNAME records are exclusive - if a CNAME exists for a domain, no other record types can exist for that same domain name."
  },
  {
    question: "What is the difference between CNAME and ALIAS records?",
    answer: "CNAME records can only be used for subdomains and cannot coexist with other record types. ALIAS records (also called ANAME or CNAME flattening) can be used for root domains and can coexist with other record types. ALIAS records are resolved at the DNS provider level."
  },
  {
    question: "How do I troubleshoot CNAME issues?",
    answer: "To troubleshoot CNAME issues: check for circular references in the chain, verify the target domain exists and is accessible, ensure no conflicting DNS records exist, check TTL values for propagation delays, and use DNS lookup tools to trace the entire chain."
  },
  {
    question: "What is a circular CNAME reference?",
    answer: "A circular CNAME reference occurs when CNAME records create a loop. For example, if domain A points to domain B, and domain B points back to domain A. This causes infinite loops in DNS resolution and should be avoided."
  },
  {
    question: "How long do CNAME changes take to propagate?",
    answer: "CNAME changes typically propagate within the TTL (Time To Live) period, which is usually 300-3600 seconds (5 minutes to 1 hour). However, some DNS resolvers may cache records longer, and full global propagation can take up to 48 hours."
  },
  {
    question: "What is the difference between CNAME and URL redirects?",
    answer: "CNAME records work at the DNS level and are transparent to users - the browser still shows the original domain. URL redirects work at the HTTP level and change the URL in the browser address bar. CNAME records are faster but don't change the visible URL."
  },
  {
    question: "Can I use CNAME for email domains?",
    answer: "CNAME records cannot be used for the root domain if you have MX records for email. However, you can use CNAME records for subdomains that don't handle email. For email domains, you typically use MX records pointing to mail servers."
  },
  {
    question: "What is CNAME flattening?",
    answer: "CNAME flattening (also called ALIAS or ANAME) is a technique where DNS providers automatically resolve CNAME records to their final IP addresses. This allows root domains to effectively use CNAME-like functionality while maintaining compatibility with other DNS records."
  },
  {
    question: "How do CDNs use CNAME records?",
    answer: "CDNs use CNAME records to create aliases that point to their servers. For example, cdn.example.com might have a CNAME record pointing to d1234.cloudfront.net. This allows the CDN to serve content while maintaining the original domain name."
  },
  {
    question: "What is the maximum length of a CNAME chain?",
    answer: "There's no strict limit, but most DNS providers recommend keeping CNAME chains short (under 10 hops) for performance reasons. Long chains increase DNS lookup time and can cause timeouts. Some providers may have their own limits."
  },
  {
    question: "How do I check if a CNAME record exists?",
    answer: "You can check CNAME records using: DNS lookup tools like this one, command line tools like dig or nslookup, online DNS checkers, or your domain registrar's DNS management interface. The tool will show if a CNAME record exists and where it points."
  },
  {
    question: "What should I do if my CNAME lookup fails?",
    answer: "If CNAME lookup fails: verify the domain name is correct, check if the CNAME record actually exists, ensure the target domain is accessible, look for DNS propagation delays, check for conflicting DNS records, and contact your DNS provider if issues persist."
  }
]; 