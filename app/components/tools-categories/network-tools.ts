import { Tool } from '@/app/components/constants';
import { tree } from 'next/dist/build/templates/app-page';

export const networkTools: Tool[] = [
  // Network Tools - IP, DNS & Domain
  {
    id: "what-is-my-ip-address-checker",
    name: "What is My IP",
    description: "Check your public IP address and location information using browser detection methods.",
    icon: "🌍",
    category: "network",
    subcategory: "dns-domain",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "local-ip-finder-private-ip-detector",
    name: "Local IP Finder",
    description: "Discover your local/private IP address using WebRTC technology for network diagnostics.",
    icon: "🏠",
    category: "network",
    subcategory: "network-diagnostics",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "dns-lookup-tool-online",
    name: "DNS Lookup",
    description: "Query DNS records including A, AAAA, MX, CNAME, TXT, and NS records for any domain.",
    icon: "🔍",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "whois-lookup-domain-information",
    name: "WHOIS Lookup",
    description: "Get domain registration information, owner details, and registration dates for any domain.",
    icon: "📋",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "reverse-dns-lookup-ptr-records",
    name: "Reverse DNS Lookup",
    description: "Convert IP addresses to hostnames using PTR records for reverse DNS resolution.",
    icon: "🔄",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "mx-record-checker-email-dns",
    name: "MX Record Checker",
    description: "Verify email server configuration by checking MX records for proper email delivery setup.",
    icon: "📧",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ns-lookup-name-server-checker",
    name: "NS Lookup (Name Server)",
    description: "Check name server configuration and domain delegation using NS record queries.",
    icon: "🏢",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "cname-lookup-canonical-name",
    name: "CNAME Lookup",
    description: "Resolve canonical name records and trace CNAME chains for domain aliases.",
    icon: "🔗",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ip-to-hostname-lookup-reverse",
    name: "IP to Hostname Lookup",
    description: "Convert IP addresses to hostnames and get reverse DNS information.",
    icon: "🖥️",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "geo-ip-lookup-location-finder",
    name: "Geo IP Lookup",
    description: "Find geographical location, country, city, and ISP information for any IP address.",
    icon: "📍",
    category: "network",
    subcategory: "dns-domain",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Network Tools - Connectivity
  {
    id: "ping-simulator-online-tool",
    name: "Ping Simulator",
    description: "Simulate network ping tests with response times and packet loss statistics.",
    icon: "📡",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "traceroute-visualizer-network-path",
    name: "Traceroute Visualizer",
    description: "Visualize network path and hop-by-hop routing between your location and target servers.",
    icon: "🛣️",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "port-scanner-visual-network-tool",
    name: "Port Scanner (Visual)",
    description: "Check common ports and services on network devices with visual port status display.",
    icon: "🔌",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "bandwidth-speed-test-online",
    name: "Bandwidth Speed Test",
    description: "Measure your internet download and upload speeds with real-time performance metrics.",
    icon: "⚡",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "packet-loss-test-network-diagnostics",
    name: "Packet Loss Test (Visual)",
    description: "Monitor packet loss rates and network stability with visual packet flow analysis.",
    icon: "📦",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "latency-monitor-ping-chart",
    name: "Latency Monitor",
    description: "Track network latency over time with real-time ping monitoring and charts.",
    icon: "⏱️",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "websocket-test-tool-online",
    name: "WebSocket Test Tool",
    description: "Test WebSocket connections, measure latency, and verify real-time communication.",
    icon: "🔌",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "internet-health-check-dashboard",
    name: "Internet Health Check",
    description: "Comprehensive network diagnostics including ping, DNS, speed, and connectivity tests.",
    icon: "🏥",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "connection-type-detector-network-info",
    name: "Connection Type Detector",
    description: "Detect your internet connection type (WiFi, 4G, 3G, Ethernet) and network capabilities.",
    icon: "📶",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ipv6-support-checker-online",
    name: "IPv6 Support Checker",
    description: "Check if your network and browser support IPv6 addressing and connectivity.",
    icon: "🌐",
    category: "network",
    subcategory: "network-diagnostics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Network Tools - Browser & HTTP
  {
    id: "user-agent-parser-browser-info",
    name: "User-Agent Parser",
    description: "Parse and display detailed browser, operating system, and device information from User-Agent strings.",
    icon: "🔍",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "referrer-checker-http-headers",
    name: "Referrer Checker",
    description: "Check HTTP referrer information and track how users arrived at your website.",
    icon: "📤",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "http-header-viewer-online",
    name: "HTTP Header Viewer",
    description: "View and analyze HTTP request and response headers for debugging and optimization.",
    icon: "📋",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "content-type-checker-mime-types",
    name: "Content-Type Checker",
    description: "Check and validate MIME types and content-type headers for proper file handling.",
    icon: "📄",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "request-method-tester-http",
    name: "Request Method Tester",
    description: "Test different HTTP methods (GET, POST, PUT, DELETE) and their request/response behavior.",
    icon: "🧪",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "fetch-cors-tester-cross-origin",
    name: "Fetch & CORS Tester",
    description: "Test cross-origin requests and CORS policies with detailed error analysis.",
    icon: "🌐",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "http-status-code-tester-online",
    name: "HTTP Status Code Tester",
    description: "Learn about HTTP status codes and test different response codes with explanations.",
    icon: "📊",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "redirect-checker-url-redirection",
    name: "Redirect Checker",
    description: "Check URL redirections and follow redirect chains to analyze website redirect behavior.",
    icon: "🔄",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ssl-certificate-checker-online",
    name: "SSL Certificate Checker",
    description: "Verify SSL certificate validity, expiration dates, and security configuration for websites.",
    icon: "🔒",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "http-compression-tester-gzip",
    name: "HTTP Compression Tester",
    description: "Test if websites use compression (gzip, deflate) to optimize loading speeds.",
    icon: "🗜️",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "cache-control-header-checker",
    name: "Cache Control Header Checker",
    description: "Analyze cache control headers and browser caching behavior for web optimization.",
    icon: "💾",
    category: "network",
    subcategory: "browser-http",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Network Tools - Network Utilities
  {
    id: "subnet-calculator-ipv4-ipv6",
    name: "Subnet Calculator",
    description: "Calculate subnet masks, network addresses, and IP ranges for IPv4 and IPv6 networks.",
    icon: "🔢",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ip-range-calculator-network-planning",
    name: "IP Range Calculator",
    description: "Calculate IP address ranges and CIDR notation for network planning and configuration.",
    icon: "📊",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "mac-address-lookup-vendor-finder",
    name: "MAC Address Lookup",
    description: "Find vendor information and manufacturer details from MAC address prefixes.",
    icon: "🏷️",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "network-bandwidth-calculator",
    name: "Network Bandwidth Calculator",
    description: "Calculate bandwidth requirements, transfer times, and network capacity planning.",
    icon: "📈",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "data-transfer-time-calculator",
    name: "Data Transfer Time Calculator",
    description: "Calculate time required to transfer data based on file size and network speed.",
    icon: "⏱️",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "network-protocol-analyzer",
    name: "Network Protocol Analyzer",
    description: "Analyze network protocols and packet structures for educational and debugging purposes.",
    icon: "🔬",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ip-address-validator-checker",
    name: "IP Address Validator",
    description: "Validate IP addresses and check if they are in correct format for IPv4 and IPv6.",
    icon: "✅",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "url-validator-online-tool",
    name: "URL Validator",
    description: "Validate URL format, check accessibility, and verify URL structure and components.",
    icon: "🔗",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "email-validator-syntax-checker",
    name: "Email Validator",
    description: "Validate email address format and check email syntax for proper structure.",
    icon: "📧",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "domain-availability-checker",
    name: "Domain Availability Checker",
    description: "Check domain name availability and registration status for website planning.",
    icon: "🌐",
    category: "network",
    subcategory: "network-utilities",
    ready: false,
    updatedAt: new Date("2025-04-07")
  }
]; 
