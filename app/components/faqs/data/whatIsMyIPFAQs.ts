export const whatIsMyIPFAQs = [
  {
    question: "What is an IP address?",
    answer: "An IP (Internet Protocol) address is a unique numerical identifier assigned to devices connected to a network. It serves as a digital address that allows devices to communicate with each other over the internet or local networks. IP addresses can be public (visible to the internet) or private (used within local networks)."
  },
  {
    question: "What's the difference between public and private IP addresses?",
    answer: "Public IP addresses are assigned by your Internet Service Provider (ISP) and are visible to the internet. They can reveal your general location and are used for external communication. Private IP addresses (like 192.168.x.x) are used within your local network and are not directly accessible from the internet."
  },
  {
    question: "Why does my IP address change?",
    answer: "Your IP address can change for several reasons: your ISP uses dynamic IP assignment, you reconnect to the internet, you switch networks (WiFi to mobile data), or your ISP rotates IP addresses for load balancing. Some ISPs also change IPs periodically for security reasons."
  },
  {
    question: "Can someone track me using my IP address?",
    answer: "Your IP address can reveal your general location (city/region) and ISP, but not your exact address. However, it can be used to track your online activities by websites, advertisers, and potentially law enforcement. Using VPNs, proxy servers, or Tor can help protect your privacy."
  },
  {
    question: "What information can websites see from my IP address?",
    answer: "Websites can see your public IP address, general location (country/city), ISP name, and sometimes your organization. They can also track your browsing patterns, serve location-based content, and potentially identify you across different sessions if you don't use privacy tools."
  },
  {
    question: "How accurate is IP-based geolocation?",
    answer: "IP-based geolocation is generally accurate to the city or region level, but not precise. Accuracy varies by ISP and location - urban areas are usually more accurate than rural areas. The tool shows approximate coordinates, but these may not reflect your exact physical location."
  },
  {
    question: "What is an ISP and why is it shown?",
    answer: "ISP stands for Internet Service Provider - the company that provides your internet connection (like Comcast, Verizon, etc.). It's shown because your IP address is assigned by your ISP, and knowing your ISP helps identify your internet service provider and can be useful for troubleshooting connection issues."
  },
  {
    question: "What does the AS number mean?",
    answer: "AS (Autonomous System) number is a unique identifier for a collection of IP networks operated by a single organization (usually an ISP). It helps identify which organization controls the IP address range and is useful for network routing and troubleshooting."
  },
  {
    question: "Why is my local IP address different from my public IP?",
    answer: "Your local IP (like 192.168.1.100) is assigned by your router for internal network communication, while your public IP is assigned by your ISP for internet communication. Your router uses Network Address Translation (NAT) to translate between these addresses."
  },
  {
    question: "How does the tool detect my local IP address?",
    answer: "The tool uses WebRTC (Web Real-Time Communication) technology to detect your local IP address. It creates a peer connection and analyzes the ICE candidates to find your local network address. This method works in most modern browsers but may not work if WebRTC is disabled."
  },
  {
    question: "What is a User Agent string?",
    answer: "A User Agent string is a text identifier that your browser sends to websites, containing information about your browser type, version, operating system, and sometimes device details. It helps websites provide appropriate content and functionality for your specific browser and device."
  },
  {
    question: "Can I hide my IP address?",
    answer: "Yes, you can hide your IP address using VPNs (Virtual Private Networks), proxy servers, or the Tor network. These tools route your internet traffic through different servers, making it appear as if you're connecting from a different location. However, some services may detect and block these methods."
  },
  {
    question: "What is IPv4 vs IPv6?",
    answer: "IPv4 uses 32-bit addresses (like 192.168.1.1) and can support about 4 billion unique addresses. IPv6 uses 128-bit addresses (like 2001:0db8:85a3:0000:0000:8a2e:0370:7334) and can support trillions of addresses. IPv6 is the newer standard designed to replace IPv4 due to address exhaustion."
  },
  {
    question: "Why do I see different IP addresses on different tools?",
    answer: "Different IP lookup tools may use different databases, update frequencies, or detection methods. Some tools may show cached results, while others provide real-time data. Additionally, if you're using a VPN or proxy, different tools might detect different aspects of your connection."
  },
  {
    question: "What is a static vs dynamic IP address?",
    answer: "A static IP address remains the same and doesn't change, while a dynamic IP address can change periodically. Most home users have dynamic IPs assigned by their ISP. Static IPs are typically used for servers, businesses, or when you need a consistent address for remote access."
  },
  {
    question: "How can I check if my IP address is blacklisted?",
    answer: "You can check if your IP is blacklisted using online blacklist checking tools, email server reputation services, or by contacting your ISP. Common reasons for blacklisting include sending spam, being part of a botnet, or having malware. Most home users don't need to worry about this."
  },
  {
    question: "What is DNS and how does it relate to IP addresses?",
    answer: "DNS (Domain Name System) translates human-readable domain names (like google.com) into IP addresses. When you visit a website, your browser first queries DNS servers to get the IP address, then connects to that IP. DNS is like a phone book for the internet."
  },
  {
    question: "Can my IP address reveal my identity?",
    answer: "Your IP address alone cannot directly reveal your personal identity, but it can be combined with other data (browsing history, social media activity, etc.) to potentially identify you. Law enforcement can subpoena ISPs to get subscriber information associated with an IP address."
  },
  {
    question: "What should I do if I see an IP address I don't recognize?",
    answer: "If you see an IP address you don't recognize, it could mean: your ISP changed your IP, you're connected to a different network, you're using a VPN/proxy, or there's an error in the detection. Check your network connection and try refreshing the tool."
  },
  {
    question: "How often should I check my IP address?",
    answer: "You don't need to regularly check your IP address unless you're troubleshooting network issues, setting up remote access, or need to know your current IP for specific applications. Most people only need to check when they need the information for a specific purpose."
  }
]; 