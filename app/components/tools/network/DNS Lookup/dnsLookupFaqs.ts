export const dnsLookupFAQs = [
  {
    question: "What is DNS Lookup?",
    answer: "DNS Lookup is a tool that queries the Domain Name System (DNS) to retrieve various types of DNS records for any domain. It translates human-readable domain names into IP addresses and provides detailed information about domain configuration, including A records, MX records, NS records, and more."
  },
  {
    question: "How does DNS Lookup work?",
    answer: "DNS Lookup works by sending queries to DNS servers to retrieve specific record types for a domain. The process involves checking local cache first, then querying recursive DNS resolvers, which contact authoritative name servers to get the actual DNS records. The tool displays the results in an organized format."
  },
  {
    question: "What are A records in DNS?",
    answer: "A records (Address records) map domain names to IPv4 addresses. They are the most fundamental DNS records that tell browsers and applications where to find the server hosting a website. For example, an A record for 'example.com' might point to '93.184.216.34'."
  },
  {
    question: "What are AAAA records?",
    answer: "AAAA records are similar to A records but map domain names to IPv6 addresses instead of IPv4. They're essential for modern networking as the internet transitions to IPv6 to address IPv4 address space exhaustion. AAAA records support the newer IPv6 protocol."
  },
  {
    question: "What is a CNAME record?",
    answer: "CNAME (Canonical Name) records create aliases for domain names, allowing one domain to point to another. They're commonly used for subdomains like 'www.example.com' pointing to 'example.com', or for creating multiple domain names that all point to the same website."
  },
  {
    question: "What are MX records used for?",
    answer: "MX (Mail Exchange) records specify which mail servers are responsible for receiving email for a domain. They include priority values to determine the order in which mail servers should be tried, ensuring email delivery reliability and redundancy."
  },
  {
    question: "What are NS records?",
    answer: "NS (Name Server) records identify the authoritative name servers for a domain. These servers contain the definitive DNS records for the domain and are responsible for answering DNS queries about that domain. Every domain must have at least two NS records for redundancy."
  },
  {
    question: "What are TXT records used for?",
    answer: "TXT records contain arbitrary text information. They're commonly used for domain verification, email authentication (SPF, DKIM), and other security purposes. TXT records can also store human-readable information about a domain and are often used for Google site verification."
  },
  {
    question: "What is DNS propagation?",
    answer: "DNS propagation is the time it takes for DNS changes to spread across all DNS servers worldwide. Due to caching mechanisms, DNS changes don't take effect immediately and can take anywhere from a few minutes to 48 hours to fully propagate across the internet."
  },
  {
    question: "What is TTL in DNS records?",
    answer: "TTL (Time To Live) is a value in DNS records that specifies how long DNS resolvers should cache the record information. Lower TTL values mean faster propagation but more DNS queries, while higher TTL values reduce DNS load but slow down propagation of changes."
  },
  {
    question: "How do I check if DNS changes have propagated?",
    answer: "You can check DNS propagation by using DNS lookup tools from different locations or using online DNS propagation checkers. These tools query multiple DNS servers worldwide to see if your changes have reached different parts of the internet."
  },
  {
    question: "What is a reverse DNS lookup?",
    answer: "Reverse DNS lookup (PTR records) maps IP addresses back to domain names. It's the opposite of regular DNS lookup and is essential for email authentication, security logging, and network troubleshooting. PTR records are typically managed by the organization that owns the IP address range."
  },
  {
    question: "What are SOA records?",
    answer: "SOA (Start of Authority) records contain administrative information about a DNS zone, including the primary name server, administrator email, serial number for zone transfers, and various timing parameters. Every DNS zone must have exactly one SOA record."
  },
  {
    question: "What are SRV records?",
    answer: "SRV (Service) records specify the location of services within a domain, such as SIP, XMPP, or LDAP servers. They include priority, weight, port, and target information, allowing for load balancing and service discovery across multiple servers."
  },
  {
    question: "What are CAA records?",
    answer: "CAA (Certification Authority Authorization) records specify which Certificate Authorities (CAs) are allowed to issue SSL/TLS certificates for a domain. This security feature helps prevent unauthorized certificate issuance and improves domain security posture."
  },
  {
    question: "How do I troubleshoot DNS resolution issues?",
    answer: "To troubleshoot DNS resolution issues: check if the domain exists and is properly configured, verify DNS server connectivity, clear local DNS cache, try alternative DNS resolvers like 8.8.8.8 or 1.1.1.1, and use DNS lookup tools to verify record configuration."
  },
  {
    question: "What is DNSSEC?",
    answer: "DNSSEC (DNS Security Extensions) adds cryptographic signatures to DNS records, ensuring their authenticity and integrity. It prevents DNS spoofing and cache poisoning attacks by allowing resolvers to verify that DNS responses come from authorized sources and haven't been tampered with."
  },
  {
    question: "What is DNS over HTTPS (DoH)?",
    answer: "DNS over HTTPS (DoH) encrypts DNS queries and responses using HTTPS protocol. It prevents eavesdropping and manipulation of DNS traffic, providing privacy and security benefits over traditional unencrypted DNS. DoH is supported by modern browsers and DNS providers."
  },
  {
    question: "What is DNS over TLS (DoT)?",
    answer: "DNS over TLS (DoT) encrypts DNS queries and responses using TLS encryption. Similar to DoH, it provides privacy and security for DNS traffic. DoT operates on port 853 and is supported by many DNS resolvers and network devices."
  },
  {
    question: "How do I configure email authentication with DNS?",
    answer: "Email authentication is configured using TXT records: SPF records specify authorized mail servers, DKIM records provide digital signatures for email verification, and DMARC records define email authentication policies. These records help prevent email spoofing and improve deliverability."
  },
  {
    question: "What is DNS caching?",
    answer: "DNS caching stores DNS query results temporarily to improve performance and reduce DNS server load. Caching occurs at multiple levels: local device cache, ISP DNS resolver cache, and various intermediate DNS servers. TTL values determine how long records are cached."
  },
  {
    question: "How do I clear DNS cache?",
    answer: "To clear DNS cache: on Windows use 'ipconfig /flushdns', on macOS use 'sudo dscacheutil -flushcache', on Linux use 'sudo systemctl restart systemd-resolved' or 'sudo service network-manager restart'. Clearing cache forces fresh DNS lookups."
  },
  {
    question: "What is a DNS zone?",
    answer: "A DNS zone is a portion of the DNS namespace that is managed by a specific organization or administrator. It contains DNS records for a domain and its subdomains. Zones are defined by zone files that contain the actual DNS records and configuration."
  },
  {
    question: "What is DNS delegation?",
    answer: "DNS delegation is the process of assigning responsibility for a portion of the DNS namespace to different name servers. It allows different organizations to manage their own DNS records while maintaining the hierarchical structure of the DNS system."
  },
  {
    question: "What are authoritative name servers?",
    answer: "Authoritative name servers contain the definitive DNS records for a domain and are responsible for answering DNS queries about that domain. They are specified in NS records and are the final authority for DNS information about the domain."
  },
  {
    question: "What are recursive DNS resolvers?",
    answer: "Recursive DNS resolvers are DNS servers that perform the complete DNS resolution process on behalf of clients. They query multiple DNS servers to find the answer to a DNS query and cache the results for future use. Examples include ISP DNS servers and public resolvers like 8.8.8.8."
  },
  {
    question: "What is DNS load balancing?",
    answer: "DNS load balancing distributes traffic across multiple servers by returning different IP addresses for the same domain name. It can be implemented using multiple A records or specialized DNS services that return different IPs based on geographic location or server health."
  },
  {
    question: "What is DNS failover?",
    answer: "DNS failover automatically switches traffic from a failed server to a backup server by changing DNS records. It's implemented using health checks and automated DNS updates to ensure high availability and minimize downtime when servers fail."
  },
  {
    question: "What is DNS hijacking?",
    answer: "DNS hijacking is a cyber attack where attackers redirect DNS queries to malicious servers by compromising DNS settings or DNS servers. This can redirect users to fake websites for phishing attacks or intercept internet traffic for surveillance purposes."
  },
  {
    question: "What is DNS tunneling?",
    answer: "DNS tunneling is a technique that encodes data within DNS queries and responses to bypass network security controls. It can be used for legitimate purposes like circumventing firewalls or malicious purposes like data exfiltration and command-and-control communication."
  },
  {
    question: "How do I secure my DNS infrastructure?",
    answer: "To secure DNS infrastructure: enable DNSSEC, use DNS over HTTPS or TLS, implement strong authentication for DNS management, regularly update DNS software, monitor DNS traffic for anomalies, use DNS filtering for threat protection, and backup DNS configurations regularly."
  },
  {
    question: "What is DNS amplification attack?",
    answer: "DNS amplification attacks use DNS servers to amplify the volume of traffic sent to a target. Attackers send small DNS queries with spoofed source IP addresses, causing DNS servers to send large responses to the victim, overwhelming their network bandwidth."
  },
  {
    question: "What is DNS rebinding?",
    answer: "DNS rebinding is an attack where malicious websites use very short TTL values to change their IP addresses rapidly. This can bypass security controls that check IP addresses at the time of initial connection but don't re-check when the IP changes."
  },
  {
    question: "How do I monitor DNS performance?",
    answer: "Monitor DNS performance by tracking response times, query volumes, error rates, and cache hit ratios. Use DNS monitoring tools to measure resolution speed, check DNS server health, and identify performance bottlenecks in your DNS infrastructure."
  },
  {
    question: "What is DNS prefetching?",
    answer: "DNS prefetching is a browser optimization that resolves domain names before users click on links. It reduces perceived page load times by performing DNS lookups in the background while users are browsing, making subsequent page loads faster."
  },
  {
    question: "What is DNS over WIFI?",
    answer: "DNS over WiFi refers to DNS queries made over wireless networks. It's important to ensure secure DNS resolution on public WiFi networks by using encrypted DNS protocols like DoH or DoT to prevent DNS hijacking and traffic interception."
  },
  {
    question: "How do I configure DNS for a domain?",
    answer: "To configure DNS for a domain: register the domain with a domain registrar, set up authoritative name servers, create DNS records (A, MX, NS, etc.) in your DNS provider's control panel, configure email authentication records, and set appropriate TTL values."
  },
  {
    question: "What is DNS round-robin?",
    answer: "DNS round-robin is a simple load balancing technique where multiple A records with different IP addresses are returned for the same domain name. DNS resolvers distribute requests across the different IPs, providing basic load balancing without additional infrastructure."
  },
  {
    question: "What is DNS anycast?",
    answer: "DNS anycast is a networking technique where the same IP address is announced from multiple locations. Users are automatically routed to the nearest location, reducing latency and providing redundancy. It's commonly used for root DNS servers and public DNS resolvers."
  },
  {
    question: "How do I troubleshoot email delivery issues with DNS?",
    answer: "To troubleshoot email delivery issues: verify MX record configuration, check SPF and DKIM records, ensure proper mail server setup, test email authentication using online tools, verify reverse DNS (PTR) records, and check for DNS propagation issues."
  },
  {
    question: "What is DNS blacklisting?",
    answer: "DNS blacklisting (DNSBL) uses DNS to publish lists of IP addresses or domains that are known for sending spam or engaging in malicious activities. Email servers and other services can query these lists to block or filter traffic from blacklisted sources."
  },
  {
    question: "What is DNS whitelisting?",
    answer: "DNS whitelisting is the opposite of blacklisting, where DNS is used to maintain lists of trusted IP addresses or domains. Only traffic from whitelisted sources is allowed, providing strict access control for security-sensitive environments."
  },
  {
    question: "How do I optimize DNS for performance?",
    answer: "To optimize DNS performance: use fast DNS resolvers, implement appropriate TTL values, use DNS caching, consider DNS prefetching, use CDN services, implement DNS load balancing, monitor DNS metrics, and optimize DNS server configuration."
  },
  {
    question: "What is DNS zone transfer?",
    answer: "DNS zone transfer (AXFR) is the process of copying DNS zone data from a primary name server to secondary name servers. It ensures that all name servers have consistent DNS records and provides redundancy for DNS resolution."
  },
  {
    question: "What is DNS incremental zone transfer?",
    answer: "Incremental zone transfer (IXFR) is an optimized version of zone transfer that only transfers changes to DNS records rather than the entire zone. It reduces bandwidth usage and improves efficiency when updating DNS records across multiple servers."
  },
  {
    question: "How do I backup DNS configuration?",
    answer: "Backup DNS configuration by exporting zone files from your DNS provider, documenting DNS record configurations, using version control for DNS changes, implementing automated backups, and testing restoration procedures regularly."
  },
  {
    question: "What is DNS logging?",
    answer: "DNS logging records DNS queries and responses for monitoring, troubleshooting, and security analysis. It can help identify performance issues, detect security threats, audit DNS usage, and comply with regulatory requirements."
  },
  {
    question: "What is DNS rate limiting?",
    answer: "DNS rate limiting restricts the number of DNS queries that can be made from a single source within a specified time period. It helps prevent DNS abuse, protects against DDoS attacks, and ensures fair resource usage across all users."
  },
  {
    question: "How do I implement DNS redundancy?",
    answer: "Implement DNS redundancy by using multiple authoritative name servers, configuring secondary DNS providers, using DNS anycast, implementing geographic distribution, setting up monitoring and failover procedures, and testing redundancy regularly."
  },
  {
    question: "What is DNS geolocation?",
    answer: "DNS geolocation returns different IP addresses based on the geographic location of the DNS resolver. It's used for content delivery networks (CDNs), load balancing, and providing location-specific services by directing users to the nearest server."
  },
  {
    question: "What is DNS split-horizon?",
    answer: "DNS split-horizon provides different DNS responses based on the source of the query. It's commonly used to give internal users different IP addresses than external users, allowing access to internal services while maintaining security."
  },
  {
    question: "How do I configure DNS for subdomains?",
    answer: "To configure DNS for subdomains: create A records for each subdomain pointing to the appropriate IP address, use CNAME records for aliases, configure MX records for subdomain email if needed, and ensure proper DNS delegation if subdomains are managed separately."
  },
  {
    question: "What is DNS wildcard?",
    answer: "DNS wildcard records (using * as a subdomain) automatically handle queries for any subdomain that doesn't have a specific record. They're useful for catching typos, providing fallback services, and simplifying DNS management for dynamic subdomains."
  },
  {
    question: "How do I migrate DNS providers?",
    answer: "To migrate DNS providers: export DNS records from the current provider, import records to the new provider, update NS records at the domain registrar, set low TTL values before migration, monitor DNS propagation, and update NS records after confirming the new provider is working."
  },
  {
    question: "What is DNS health checking?",
    answer: "DNS health checking monitors the availability and performance of DNS servers and records. It can automatically update DNS records based on server health, implement failover procedures, and provide alerts when DNS issues are detected."
  },
  {
    question: "How do I configure DNS for IPv6?",
    answer: "To configure DNS for IPv6: add AAAA records for your domain pointing to IPv6 addresses, ensure your DNS servers support IPv6, configure IPv6 connectivity for your servers, test IPv6 DNS resolution, and consider dual-stack deployment for compatibility."
  },
  {
    question: "What is DNS query minimization?",
    answer: "DNS query minimization reduces the amount of information revealed in DNS queries by only requesting the specific information needed. It improves privacy by preventing DNS servers from learning about other domains you might be interested in."
  },
  {
    question: "How do I implement DNS security monitoring?",
    answer: "Implement DNS security monitoring by tracking unusual query patterns, monitoring for DNS tunneling attempts, checking for unauthorized DNS changes, analyzing DNS traffic for malware indicators, and using threat intelligence feeds to identify malicious domains."
  },
  {
    question: "What is DNS over QUIC?",
    answer: "DNS over QUIC (DoQ) is an emerging protocol that uses QUIC transport for DNS queries. It provides encryption and improved performance compared to traditional DNS, with faster connection establishment and better handling of network changes."
  },
  {
    question: "How do I configure DNS for a CDN?",
    answer: "To configure DNS for a CDN: create CNAME records pointing your domain to the CDN provider's domain, configure the CDN provider with your origin server details, set appropriate TTL values, and verify that the CDN is properly serving your content."
  },
  {
    question: "What is DNS-based service discovery?",
    answer: "DNS-based service discovery uses DNS records (particularly SRV records) to automatically locate services within a network. It allows applications to find services like databases, email servers, or web services without hardcoding server addresses."
  },
  {
    question: "How do I troubleshoot slow DNS resolution?",
    answer: "To troubleshoot slow DNS resolution: check network connectivity, use faster DNS resolvers, clear DNS cache, check for DNS server issues, optimize DNS configuration, use DNS prefetching, and consider using a local DNS cache server."
  },
  {
    question: "What is DNS over ICMP?",
    answer: "DNS over ICMP is a technique that encodes DNS queries within ICMP packets to bypass network restrictions. It's sometimes used in penetration testing and security research to test network security controls and DNS filtering mechanisms."
  },
  {
    question: "How do I configure DNS for email authentication?",
    answer: "To configure DNS for email authentication: add SPF TXT records specifying authorized mail servers, configure DKIM records with public keys, set up DMARC records defining authentication policies, and test email authentication using online tools."
  },
  {
    question: "What is DNS-based load balancing?",
    answer: "DNS-based load balancing distributes traffic across multiple servers by returning different IP addresses for DNS queries. It can be implemented using multiple A records, geographic distribution, health-based responses, or specialized DNS services that provide intelligent load balancing."
  },
  {
    question: "How do I implement DNS redundancy for high availability?",
    answer: "Implement DNS redundancy by using multiple authoritative name servers in different locations, configuring secondary DNS providers, using DNS anycast for geographic distribution, setting up monitoring and automated failover, and regularly testing redundancy procedures."
  },
  {
    question: "What is DNS query logging and analysis?",
    answer: "DNS query logging records all DNS queries and responses for analysis. It helps identify performance issues, detect security threats, understand user behavior, audit DNS usage, and comply with regulatory requirements. Analysis tools can provide insights into DNS patterns and anomalies."
  }
]; 