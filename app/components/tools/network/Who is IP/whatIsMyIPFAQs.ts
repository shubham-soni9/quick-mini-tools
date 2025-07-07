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
  },
  {
    question: "What is a reverse DNS lookup?",
    answer: "A reverse DNS lookup converts an IP address back to a domain name. While forward DNS converts domain names to IP addresses, reverse DNS does the opposite. This is useful for identifying the owner of an IP address and verifying the legitimacy of email servers."
  },
  {
    question: "What are reserved IP address ranges?",
    answer: "Reserved IP ranges are addresses set aside for specific purposes and not routable on the public internet. Common reserved ranges include: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 for private networks; 127.0.0.0/8 for localhost; and 169.254.0.0/16 for link-local addresses."
  },
  {
    question: "What is a subnet mask and how does it work?",
    answer: "A subnet mask determines which part of an IP address belongs to the network and which part belongs to the host. It's written as four numbers (like 255.255.255.0) and uses binary logic to divide the IP address into network and host portions. This helps routers determine how to route traffic."
  },
  {
    question: "What is NAT (Network Address Translation)?",
    answer: "NAT allows multiple devices on a private network to share a single public IP address. Your router translates private IP addresses to the public IP when sending traffic to the internet, and translates responses back to the correct private IP. This conserves public IP addresses and provides some security."
  },
  {
    question: "What is a MAC address and how is it different from IP?",
    answer: "A MAC (Media Access Control) address is a unique hardware identifier assigned to network interfaces, while an IP address is a logical address for network communication. MAC addresses are permanent and tied to hardware, while IP addresses can change and are assigned by network administrators or DHCP servers."
  },
  {
    question: "What is DHCP and how does it assign IP addresses?",
    answer: "DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses to devices on a network. When a device connects, it requests an IP address from a DHCP server, which assigns an available address from a pool. This eliminates the need to manually configure IP addresses on each device."
  },
  {
    question: "What is a gateway IP address?",
    answer: "A gateway IP address is the address of the router that connects your local network to the internet. It's typically the first or last address in your subnet (like 192.168.1.1). All traffic from your local network to the internet goes through this gateway."
  },
  {
    question: "What is a loopback address?",
    answer: "A loopback address (127.0.0.1) allows a device to communicate with itself. It's used for testing network applications, accessing local services, and troubleshooting. Any traffic sent to 127.0.0.1 stays on the local device and doesn't go out to the network."
  },
  {
    question: "What is IP spoofing and how can I protect against it?",
    answer: "IP spoofing is when someone forges the source IP address in network packets to hide their identity or impersonate another device. Protection includes using firewalls, monitoring network traffic, implementing proper authentication, and using encrypted connections (HTTPS, VPNs)."
  },
  {
    question: "What is a proxy server and how does it work?",
    answer: "A proxy server acts as an intermediary between your device and the internet. It receives your requests, forwards them to the destination, and returns the responses. Proxies can hide your IP address, cache content, filter traffic, and provide additional security layers."
  },
  {
    question: "What is the difference between a VPN and a proxy?",
    answer: "A VPN creates an encrypted tunnel between your device and a remote server, encrypting all your traffic. A proxy simply forwards your requests without encryption. VPNs provide better security and privacy, while proxies are faster but less secure. VPNs work at the operating system level, while proxies work at the application level."
  },
  {
    question: "What is a firewall and how does it protect my IP?",
    answer: "A firewall monitors and controls incoming and outgoing network traffic based on security rules. It can block malicious traffic, prevent unauthorized access to your network, and hide your internal network structure. Firewalls can be hardware-based (routers) or software-based (applications)."
  },
  {
    question: "What is port forwarding and when is it used?",
    answer: "Port forwarding redirects traffic from a specific port on your router to a device on your local network. It's used for hosting servers, remote access, gaming, and other applications that need external access. However, it can also expose your network to security risks if not configured properly."
  },
  {
    question: "What is a DNS leak and how can I prevent it?",
    answer: "A DNS leak occurs when your DNS queries bypass your VPN and go directly to your ISP's DNS servers, potentially revealing your real location. To prevent this, use DNS servers provided by your VPN service, configure your VPN to handle DNS, or use DNS over HTTPS (DoH)."
  },
  {
    question: "What is IPv6 tunneling and why is it used?",
    answer: "IPv6 tunneling encapsulates IPv6 packets within IPv4 packets to allow IPv6 communication over IPv4 networks. This is used during the transition from IPv4 to IPv6 when not all networks support IPv6 natively. Common tunneling protocols include 6to4, Teredo, and 6in4."
  },
  {
    question: "What is a broadcast address?",
    answer: "A broadcast address is used to send a message to all devices on a network. In IPv4, it's typically the last address in a subnet (like 192.168.1.255). When a packet is sent to the broadcast address, all devices on that network receive it. This is used for network discovery and configuration."
  },
  {
    question: "What is multicast and how does it work?",
    answer: "Multicast allows one-to-many communication where a single packet is sent to multiple recipients simultaneously. It's more efficient than unicast (one-to-one) or broadcast (one-to-all) for applications like video streaming, online gaming, and software updates. Multicast addresses range from 224.0.0.0 to 239.255.255.255."
  },
  {
    question: "What is QoS (Quality of Service) and how does it affect IP traffic?",
    answer: "QoS prioritizes certain types of network traffic over others to ensure better performance for critical applications. It can prioritize voice calls, video streaming, or gaming traffic over file downloads. QoS works by marking packets with priority levels and configuring routers to handle them accordingly."
  },
  {
    question: "What is a packet and how does IP routing work?",
    answer: "A packet is a small unit of data that contains both the data being transmitted and control information (headers). IP routing determines the best path for packets to travel from source to destination across multiple networks. Routers examine packet headers and forward them based on routing tables."
  },
  {
    question: "What is traceroute and how does it work?",
    answer: "Traceroute shows the path that packets take from your device to a destination, displaying each router (hop) along the way. It works by sending packets with increasing TTL (Time To Live) values and measuring response times. This helps diagnose network problems and understand routing paths."
  },
  {
    question: "What is ping and what does it tell you about your connection?",
    answer: "Ping measures the round-trip time for packets to travel to a destination and back. It helps determine network latency, connectivity, and response times. Lower ping times indicate better performance, while high ping or packet loss can indicate network problems or congestion."
  },
  {
    question: "What is a hostname and how does it relate to IP addresses?",
    answer: "A hostname is a human-readable name for a device on a network (like 'mycomputer.local' or 'server.example.com'). Hostnames are resolved to IP addresses through DNS. You can have multiple hostnames pointing to the same IP address, and one hostname can point to multiple IP addresses for load balancing."
  },
  {
    question: "What is a domain name and how is it different from a hostname?",
    answer: "A domain name is part of the hierarchical naming system for the internet (like 'example.com'). A hostname is the specific name of a device within that domain (like 'www.example.com'). Domain names are registered and managed through domain registrars, while hostnames are configured locally or by network administrators."
  },
  {
    question: "What is SSL/TLS and how does it protect IP communications?",
    answer: "SSL/TLS (Secure Sockets Layer/Transport Layer Security) encrypts data transmitted between devices over the internet. It ensures that even if someone intercepts your traffic, they cannot read the contents. SSL/TLS is used for HTTPS websites, secure email, VPNs, and other secure communications."
  },
  {
    question: "What is a certificate authority and why is it important?",
    answer: "A Certificate Authority (CA) is an organization that issues digital certificates to verify the identity of websites and services. These certificates are used in SSL/TLS to establish secure connections. CAs are trusted by browsers and operating systems to validate that you're connecting to the legitimate website, not an impostor."
  },
  {
    question: "What is a man-in-the-middle attack and how can I prevent it?",
    answer: "A man-in-the-middle attack occurs when an attacker intercepts communication between two parties, potentially reading or modifying the data. Prevention includes using HTTPS, verifying SSL certificates, using VPNs, avoiding public WiFi for sensitive transactions, and being cautious of certificate warnings in your browser."
  },
  {
    question: "What is a botnet and how does it relate to IP addresses?",
    answer: "A botnet is a network of compromised devices controlled by an attacker. Each device in the botnet has an IP address that can be used for distributed attacks, spam sending, or other malicious activities. Botnets can be detected by monitoring unusual traffic patterns from specific IP addresses."
  },
  {
    question: "What is DDoS protection and how does it work?",
    answer: "DDoS (Distributed Denial of Service) protection defends against attacks that flood servers with traffic from multiple sources. Protection methods include traffic filtering, rate limiting, geographic blocking, and using CDN services. DDoS protection can block traffic from suspicious IP addresses or regions."
  },
  {
    question: "What is geoblocking and how does it work?",
    answer: "Geoblocking restricts access to content based on the user's geographic location, determined by their IP address. Services like Netflix, Hulu, and some websites use geoblocking to comply with licensing agreements or regional regulations. Users can bypass geoblocking using VPNs or proxy servers."
  },
  {
    question: "What is a CDN and how does it use IP addresses?",
    answer: "A CDN (Content Delivery Network) distributes content across multiple servers worldwide. When you access content through a CDN, you're connected to the nearest server based on your IP address location. This reduces latency and improves loading times by serving content from servers closer to your geographic location."
  },
  {
    question: "What is load balancing and how does it distribute traffic?",
    answer: "Load balancing distributes incoming network traffic across multiple servers to ensure no single server becomes overwhelmed. It can use various methods including round-robin, geographic location (based on IP), server health, and current load. Load balancers often appear as a single IP address to clients while distributing requests to backend servers."
  },
  {
    question: "What is a reverse proxy and how does it work?",
    answer: "A reverse proxy sits between clients and servers, forwarding client requests to appropriate backend servers. It can provide load balancing, SSL termination, caching, and security benefits. Clients connect to the reverse proxy's IP address, which then routes requests to the actual servers based on configuration rules."
  },
  {
    question: "What is a webhook and how does it use IP addresses?",
    answer: "A webhook is a way for one application to send real-time data to another application via HTTP requests. When a webhook is triggered, it sends a POST request to a specified URL (IP address/domain). The receiving application processes the data and responds accordingly. Webhooks are commonly used for integrations between services."
  },
  {
    question: "What is API rate limiting and how does it work?",
    answer: "API rate limiting restricts how many requests a client can make to an API within a specific time period. It's typically implemented by tracking requests per IP address or API key. Rate limiting prevents abuse, ensures fair usage, and protects servers from being overwhelmed. Common limits include requests per minute, hour, or day."
  },
  {
    question: "What is a web crawler and how does it use IP addresses?",
    answer: "A web crawler (spider) automatically browses websites to index content for search engines. Crawlers identify themselves through User-Agent strings and are often rate-limited by websites to prevent server overload. Some websites block or restrict crawlers based on their IP addresses or require special access permissions."
  },
  {
    question: "What is a honeypot and how does it relate to IP security?",
    answer: "A honeypot is a decoy system designed to attract and monitor cyber attacks. It appears to be a legitimate target but is actually isolated and monitored. Honeypots can help identify attack patterns, malicious IP addresses, and new threats. They're used by security researchers and organizations to improve their security posture."
  },
  {
    question: "What is IP reputation and how is it calculated?",
    answer: "IP reputation is a score that indicates how trustworthy an IP address is based on its historical behavior. Factors include spam activity, malware distribution, botnet participation, and other malicious activities. High-reputation IPs are less likely to be blocked, while low-reputation IPs may face restrictions or blacklisting."
  },
  {
    question: "What is a virtual private cloud and how does it use IP addressing?",
    answer: "A Virtual Private Cloud (VPC) is a private network within a public cloud provider. It uses private IP address ranges (like 10.0.0.0/8) for internal communication while providing public IP addresses for internet access. VPCs offer isolation, security, and control over network configuration while leveraging cloud infrastructure."
  },
  {
    question: "What is container networking and how does it handle IP addresses?",
    answer: "Container networking allows containers (like Docker) to communicate with each other and external networks. Containers can share the host's IP address through port mapping, use bridge networks with private IP ranges, or have their own IP addresses in overlay networks. This enables scalable, isolated application deployment."
  },
  {
    question: "What is SDN (Software-Defined Networking) and how does it change IP management?",
    answer: "SDN separates the control plane from the data plane in networking, allowing centralized management of network resources. It can dynamically assign IP addresses, create virtual networks, and implement policies based on application needs. SDN makes IP address management more flexible and programmable compared to traditional networking."
  },
  {
    question: "What is zero-trust networking and how does it affect IP security?",
    answer: "Zero-trust networking assumes no device or user is inherently trustworthy, regardless of their IP address or network location. It requires continuous verification of identity and authorization for every access attempt. This approach reduces reliance on IP-based security and focuses on identity, device health, and contextual factors."
  },
  {
    question: "What is the future of IP addressing with IoT and 5G?",
    answer: "The growth of IoT devices and 5G networks is driving the adoption of IPv6 due to the massive number of connected devices. IPv6 provides enough addresses for every device and enables features like auto-configuration and improved security. The transition from IPv4 to IPv6 is accelerating to support the expanding internet of things."
  }
]; 