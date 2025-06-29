import { Tool } from '../constants';

export const networkTools: Tool[] = [
  // Network Tools - IP, DNS & Domain
  {
    id: "what-is-my-ip-address-checker",
    name: "What is My IP",
    description: "Check your public IP address and location information using browser detection methods.",
    icon: "🌍",
    category: "network",
    ready: false
  },
  {
    id: "local-ip-finder-private-ip-detector",
    name: "Local IP Finder",
    description: "Discover your local/private IP address using WebRTC technology for network diagnostics.",
    icon: "🏠",
    category: "network",
    ready: false
  },
  {
    id: "dns-lookup-tool-online",
    name: "DNS Lookup",
    description: "Query DNS records including A, AAAA, MX, CNAME, TXT, and NS records for any domain.",
    icon: "🔍",
    category: "network",
    ready: false
  },
  {
    id: "whois-lookup-domain-information",
    name: "WHOIS Lookup",
    description: "Get domain registration information, owner details, and registration dates for any domain.",
    icon: "📋",
    category: "network",
    ready: false
  },
  {
    id: "reverse-dns-lookup-ptr-records",
    name: "Reverse DNS Lookup",
    description: "Convert IP addresses to hostnames using PTR records for reverse DNS resolution.",
    icon: "🔄",
    category: "network",
    ready: false
  },
  {
    id: "mx-record-checker-email-dns",
    name: "MX Record Checker",
    description: "Verify email server configuration by checking MX records for proper email delivery setup.",
    icon: "📧",
    category: "network",
    ready: false
  },
  {
    id: "ns-lookup-name-server-checker",
    name: "NS Lookup (Name Server)",
    description: "Check name server configuration and domain delegation using NS record queries.",
    icon: "🏢",
    category: "network",
    ready: false
  },
  {
    id: "cname-lookup-canonical-name",
    name: "CNAME Lookup",
    description: "Resolve canonical name records and trace CNAME chains for domain aliases.",
    icon: "🔗",
    category: "network",
    ready: false
  },
  {
    id: "ip-to-hostname-lookup-reverse",
    name: "IP to Hostname Lookup",
    description: "Convert IP addresses to hostnames and get reverse DNS information.",
    icon: "🖥️",
    category: "network",
    ready: false
  },
  {
    id: "geo-ip-lookup-location-finder",
    name: "Geo IP Lookup",
    description: "Find geographical location, country, city, and ISP information for any IP address.",
    icon: "📍",
    category: "network",
    ready: false
  },

  // Network Tools - Connectivity
  {
    id: "ping-simulator-online-tool",
    name: "Ping Simulator",
    description: "Simulate network ping tests with response times and packet loss statistics.",
    icon: "📡",
    category: "network",
    ready: false
  },
  {
    id: "traceroute-visualizer-network-path",
    name: "Traceroute Visualizer",
    description: "Visualize network path and hop-by-hop routing between your location and target servers.",
    icon: "🛣️",
    category: "network",
    ready: false
  },
  {
    id: "port-scanner-visual-network-tool",
    name: "Port Scanner (Visual)",
    description: "Check common ports and services on network devices with visual port status display.",
    icon: "🔌",
    category: "network",
    ready: false
  },
  {
    id: "bandwidth-speed-test-online",
    name: "Bandwidth Speed Test",
    description: "Measure your internet download and upload speeds with real-time performance metrics.",
    icon: "⚡",
    category: "network",
    ready: false
  },
  {
    id: "packet-loss-test-network-diagnostics",
    name: "Packet Loss Test (Visual)",
    description: "Monitor packet loss rates and network stability with visual packet flow analysis.",
    icon: "📦",
    category: "network",
    ready: false
  },
  {
    id: "latency-monitor-ping-chart",
    name: "Latency Monitor",
    description: "Track network latency over time with real-time ping monitoring and charts.",
    icon: "⏱️",
    category: "network",
    ready: false
  },
  {
    id: "websocket-test-tool-online",
    name: "WebSocket Test Tool",
    description: "Test WebSocket connections, measure latency, and verify real-time communication.",
    icon: "🔌",
    category: "network",
    ready: false
  },
  {
    id: "internet-health-check-dashboard",
    name: "Internet Health Check",
    description: "Comprehensive network diagnostics including ping, DNS, speed, and connectivity tests.",
    icon: "🏥",
    category: "network",
    ready: false
  },
  {
    id: "connection-type-detector-network-info",
    name: "Connection Type Detector",
    description: "Detect your internet connection type (WiFi, 4G, 3G, Ethernet) and network capabilities.",
    icon: "📶",
    category: "network",
    ready: false
  },
  {
    id: "ipv6-support-checker-online",
    name: "IPv6 Support Checker",
    description: "Check if your network and browser support IPv6 addressing and connectivity.",
    icon: "🌐",
    category: "network",
    ready: false
  },

  // Network Tools - Browser & HTTP
  {
    id: "user-agent-parser-browser-info",
    name: "User-Agent Parser",
    description: "Parse and display detailed browser, operating system, and device information from User-Agent strings.",
    icon: "🔍",
    category: "network",
    ready: false
  },
  {
    id: "referrer-checker-http-headers",
    name: "Referrer Checker",
    description: "Check HTTP referrer information and track how users arrived at your website.",
    icon: "📤",
    category: "network",
    ready: false
  },
  {
    id: "http-header-viewer-online",
    name: "HTTP Header Viewer",
    description: "View and analyze HTTP request and response headers for debugging and optimization.",
    icon: "📋",
    category: "network",
    ready: false
  },
  {
    id: "content-type-checker-mime-types",
    name: "Content-Type Checker",
    description: "Check and validate MIME types and content-type headers for proper file handling.",
    icon: "📄",
    category: "network",
    ready: false
  },
  {
    id: "request-method-tester-http",
    name: "Request Method Tester",
    description: "Test different HTTP methods (GET, POST, PUT, DELETE) and their request/response behavior.",
    icon: "🧪",
    category: "network",
    ready: false
  },
  {
    id: "fetch-cors-tester-cross-origin",
    name: "Fetch & CORS Tester",
    description: "Test cross-origin requests and CORS policies with detailed error analysis.",
    icon: "🌐",
    category: "network",
    ready: false
  },
  {
    id: "http-status-code-tester-online",
    name: "HTTP Status Code Tester",
    description: "Learn about HTTP status codes and test different response codes with explanations.",
    icon: "📊",
    category: "network",
    ready: false
  },
  {
    id: "redirect-checker-url-redirection",
    name: "Redirect Checker",
    description: "Track URL redirections and analyze redirect chains for SEO and debugging purposes.",
    icon: "🔄",
    category: "network",
    ready: false
  },

  // Network Tools - Network Utilities
  {
    id: "subnet-calculator-cidr-tool",
    name: "Subnet Calculator",
    description: "Calculate subnet masks, CIDR notation, and IP address ranges for network planning.",
    icon: "🧮",
    category: "network",
    ready: false
  },
  {
    id: "ip-range-calculator-cidr-blocks",
    name: "IP Range Calculator",
    description: "Generate start and end IP addresses from CIDR blocks and subnet ranges.",
    icon: "📊",
    category: "network",
    ready: false
  },
  {
    id: "ipv4-ipv6-converter-online",
    name: "IPv4 vs IPv6 Converter",
    description: "Convert between IPv4 and IPv6 addresses and understand the differences between protocols.",
    icon: "🔄",
    category: "network",
    ready: false
  },
  {
    id: "ip-binary-decimal-converter",
    name: "IP Binary/Decimal Converter",
    description: "Convert IP addresses between binary, decimal, and hexadecimal formats.",
    icon: "🔢",
    category: "network",
    ready: false
  },
  {
    id: "mac-address-generator-online",
    name: "MAC Address Generator",
    description: "Generate random MAC addresses with vendor prefixes for network testing and development.",
    icon: "🏷️",
    category: "network",
    ready: false
  },
  {
    id: "mac-vendor-lookup-identifier",
    name: "MAC Vendor Lookup",
    description: "Identify device manufacturers and vendors based on MAC address prefixes.",
    icon: "🏭",
    category: "network",
    ready: false
  },
  {
    id: "network-speed-unit-converter",
    name: "Network Speed Unit Converter",
    description: "Convert between different network speed units (Mbps, KBps, Gbps, etc.) for easy comparison.",
    icon: "⚡",
    category: "network",
    ready: false
  },
  {
    id: "bitwise-calculator-network-tool",
    name: "Bitwise Calculator",
    description: "Perform bitwise operations (AND, OR, XOR, NOT) on IP addresses and network values.",
    icon: "🔧",
    category: "network",
    ready: false
  },
  {
    id: "ttl-value-decoder-ip-packets",
    name: "TTL Value Decoder",
    description: "Decode and understand Time To Live values in IP packets and their network implications.",
    icon: "⏰",
    category: "network",
    ready: false
  },
  {
    id: "mtu-checker-simulator-network",
    name: "MTU Checker Simulator",
    description: "Simulate Maximum Transmission Unit testing and understand packet fragmentation concepts.",
    icon: "📦",
    category: "network",
    ready: false
  },

  // Network Tools - Developer & Diagnostic
  {
    id: "network-request-logger-online",
    name: "Network Request Logger",
    description: "Capture and log all network requests made by your browser for debugging and analysis.",
    icon: "📝",
    category: "network",
    ready: false
  },
  {
    id: "online-packet-builder-tcp-udp",
    name: "Online Packet Builder",
    description: "Create and visualize custom TCP/UDP/IP packets for educational and testing purposes.",
    icon: "📦",
    category: "network",
    ready: false
  },
  {
    id: "html-form-tester-online",
    name: "HTML Form Tester",
    description: "Test HTML form submissions with different methods and analyze form data handling.",
    icon: "📋",
    category: "network",
    ready: false
  },
  {
    id: "query-string-parser-url-parameters",
    name: "Query String Parser",
    description: "Parse and extract key-value pairs from URL query strings for debugging and analysis.",
    icon: "🔍",
    category: "network",
    ready: false
  },
  {
    id: "webrtc-leak-tester-privacy",
    name: "WebRTC Leak Tester",
    description: "Test if your browser leaks local IP addresses through WebRTC connections for privacy assessment.",
    icon: "🔒",
    category: "network",
    ready: false
  },
  {
    id: "cookie-inspector-browser-tool",
    name: "Cookie Inspector",
    description: "View, edit, and manage browser cookies for the current domain with detailed analysis.",
    icon: "🍪",
    category: "network",
    ready: false
  },
  {
    id: "local-storage-viewer-browser",
    name: "Local Storage Viewer",
    description: "Inspect and modify browser localStorage and sessionStorage data for web development.",
    icon: "💾",
    category: "network",
    ready: false
  },
  {
    id: "dns-propagation-simulator-online",
    name: "DNS Propagation Simulator",
    description: "Simulate DNS propagation timeline and understand how DNS changes spread globally.",
    icon: "🌍",
    category: "network",
    ready: false
  },
  {
    id: "ssl-checker-visual-demo",
    name: "SSL Checker (Visual Demo)",
    description: "Visual demonstration of SSL certificate validation and security certificate flow.",
    icon: "🔒",
    category: "network",
    ready: false
  },
  {
    id: "firewall-port-explanation-tool",
    name: "Firewall Port Explanation Tool",
    description: "Learn about common firewall ports and their purposes with visual explanations.",
    icon: "🛡️",
    category: "network",
    ready: false
  }
]; 
