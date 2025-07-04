export const localIPFinderFAQs = [
  {
    question: "What is a Local IP Finder?",
    answer: "A Local IP Finder is a tool that detects and displays your device's local (private) IP address, public IP address, network information, and connection details. It helps you identify your device's position in the network and troubleshoot connectivity issues."
  },
  {
    question: "What is the difference between local IP and public IP?",
    answer: "Local IP (private IP) is assigned by your router and only works within your local network (e.g., 192.168.1.100). Public IP is assigned by your ISP and is visible to the internet (e.g., 203.0.113.1). Your router translates between them using NAT (Network Address Translation)."
  },
  {
    question: "How does the Local IP Finder detect my IP address?",
    answer: "The tool uses multiple detection methods: WebRTC STUN servers to discover local and public IPs, public IP APIs as fallback, Network Information API for connection details, and browser APIs for hostname detection. This ensures reliable detection across different network configurations."
  },
  {
    question: "What are private IP address ranges?",
    answer: "Private IP ranges are: Class A (10.0.0.0 to 10.255.255.255), Class B (172.16.0.0 to 172.31.255.255), Class C (192.168.0.0 to 192.168.255.255), and Link-Local (169.254.0.0 to 169.254.255.255). These addresses are not routable on the public internet."
  },
  {
    question: "Why can't I see my local IP address?",
    answer: "This can happen due to: browser security restrictions, firewall blocking WebRTC, VPN interference, corporate network policies, or network configuration issues. Try refreshing the page or checking your browser's privacy settings."
  },
  {
    question: "What is WebRTC and why is it used?",
    answer: "WebRTC (Web Real-Time Communication) is a technology that enables peer-to-peer communication in browsers. The tool uses WebRTC STUN servers to discover your local and public IP addresses by analyzing network candidates during connection establishment."
  },
  {
    question: "How do I find my local IP address manually?",
    answer: "On Windows: Open Command Prompt and type 'ipconfig'. On Mac/Linux: Open Terminal and type 'ifconfig' or 'ip addr'. Look for your active network interface (Wi-Fi or Ethernet) and find the 'inet' address."
  },
  {
    question: "What is the loopback address (127.0.0.1)?",
    answer: "127.0.0.1 is the loopback address that refers to your own device. It's used for testing network connectivity on your local machine and is always available regardless of network status."
  },
  {
    question: "How do I change my local IP address?",
    answer: "You can change it by: accessing your router's admin panel and modifying DHCP settings, setting a static IP on your device, or releasing/renewing your DHCP lease. Most home networks use 192.168.1.x or 192.168.0.x ranges."
  },
  {
    question: "What is DHCP and how does it work?",
    answer: "DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses to devices on your network. Your router acts as a DHCP server, leasing addresses to connected devices for a specific time period and managing the address pool."
  },
  {
    question: "Why do I have multiple network interfaces?",
    answer: "Your device may have multiple interfaces: Wi-Fi adapter, Ethernet adapter, virtual adapters (VPN, virtualization), and loopback. Each interface can have its own IP address and network configuration."
  },
  {
    question: "What is a subnet mask?",
    answer: "A subnet mask (e.g., 255.255.255.0) defines which part of an IP address belongs to the network and which part belongs to the device. It helps determine if two devices are on the same network segment."
  },
  {
    question: "How do I troubleshoot network connectivity issues?",
    answer: "Start by: checking if you have a valid IP address, testing connectivity with ping, verifying DNS resolution, checking router status, and ensuring no firewall is blocking connections. The Local IP Finder helps identify basic network configuration."
  },
  {
    question: "What is NAT (Network Address Translation)?",
    answer: "NAT allows multiple devices on a local network to share a single public IP address. Your router translates local IP addresses to the public IP when accessing the internet, and routes responses back to the correct local device."
  },
  {
    question: "How do I secure my local network?",
    answer: "Secure your network by: changing default router passwords, using strong Wi-Fi encryption (WPA3), enabling firewall, updating firmware regularly, monitoring connected devices, and using network segmentation for different device types."
  },
  {
    question: "What is port forwarding?",
    answer: "Port forwarding allows external traffic to reach specific devices on your local network by forwarding incoming connections from your router to a local device. It's used for hosting services like web servers or gaming servers."
  },
  {
    question: "How do I set up a static IP address?",
    answer: "Set a static IP by: accessing your device's network settings, disabling DHCP, entering the desired IP address, subnet mask, gateway, and DNS servers. Ensure the IP is outside your router's DHCP range to avoid conflicts."
  },
  {
    question: "What is a gateway address?",
    answer: "The gateway address (usually your router's IP) is the device that connects your local network to the internet. All traffic from your local network to the internet goes through this gateway, which performs NAT translation."
  },
  {
    question: "How do I find devices on my local network?",
    answer: "Use network scanning tools, check your router's admin panel for connected devices, use command line tools like 'arp -a' (Windows) or 'arp -n' (Mac/Linux), or install network discovery software to map your network."
  },
  {
    question: "What is DNS and how does it work?",
    answer: "DNS (Domain Name System) translates human-readable domain names to IP addresses. When you visit a website, your device queries DNS servers to find the IP address, then connects to that address to load the website."
  },
  {
    question: "How do I check my network speed?",
    answer: "Use online speed test websites, your router's admin panel, or built-in network tools. The Local IP Finder shows basic connection information, but for detailed speed testing, use dedicated speed test services."
  },
  {
    question: "What is a MAC address?",
    answer: "A MAC (Media Access Control) address is a unique hardware identifier assigned to network interfaces. Unlike IP addresses, MAC addresses are permanent and don't change when you move between networks."
  },
  {
    question: "How do I reset my network settings?",
    answer: "Reset network settings by: restarting your router, releasing/renewing DHCP lease, resetting network adapters, or performing a factory reset on your router. This can resolve many connectivity issues."
  },
  {
    question: "What is a VPN and how does it affect IP detection?",
    answer: "A VPN (Virtual Private Network) creates a secure tunnel and may change your apparent IP address. VPNs can interfere with local IP detection by routing traffic through different interfaces or masking your true network configuration."
  },
  {
    question: "How do I configure my router?",
    answer: "Access your router's admin panel by entering its IP address in a browser (usually 192.168.1.1 or 192.168.0.1), log in with admin credentials, and configure settings like DHCP range, Wi-Fi settings, security, and port forwarding."
  },
  {
    question: "What is Quality of Service (QoS)?",
    answer: "QoS allows you to prioritize certain types of network traffic over others. For example, you can prioritize video calls over file downloads to ensure smooth communication. Configure QoS in your router's admin panel."
  },
  {
    question: "How do I create a guest network?",
    answer: "Most modern routers support guest networks. Enable it in your router's admin panel, set a separate Wi-Fi name and password, and configure isolation settings to keep guest devices separate from your main network."
  },
  {
    question: "What is network segmentation?",
    answer: "Network segmentation divides your network into separate segments (VLANs) for different purposes: main network, guest network, IoT devices, or work devices. This improves security and performance by isolating traffic between segments."
  },
  {
    question: "How do I monitor network usage?",
    answer: "Monitor usage through: your router's admin panel, network monitoring software, ISP's usage portal, or third-party apps. Track bandwidth usage, connected devices, and traffic patterns to identify issues or unauthorized usage."
  },
  {
    question: "What is a firewall and how does it work?",
    answer: "A firewall filters network traffic based on rules. It can block unwanted connections, allow specific services, and protect against attacks. Firewalls can be hardware-based (router) or software-based (on your device)."
  },
  {
    question: "How do I troubleshoot slow network speeds?",
    answer: "Check for: interference from other devices, distance from router, outdated firmware, too many connected devices, ISP issues, or hardware problems. Use speed tests to identify bottlenecks and optimize your network configuration."
  },
  {
    question: "What is a mesh network?",
    answer: "A mesh network uses multiple access points to provide better coverage throughout your home. Devices automatically connect to the strongest signal, and traffic is routed through the most efficient path, improving coverage and performance."
  },
  {
    question: "How do I backup my router settings?",
    answer: "Access your router's admin panel, look for backup/restore options, and save your current configuration to a file. This allows you to restore settings if you need to reset your router or replace it."
  },
  {
    question: "What is IPv6 and should I enable it?",
    answer: "IPv6 is the next generation internet protocol that provides more addresses and better features than IPv4. Enable it if your ISP and devices support it, as it can improve performance and future-proof your network."
  },
  {
    question: "How do I secure my Wi-Fi network?",
    answer: "Secure your Wi-Fi by: using WPA3 encryption, creating a strong password, hiding your network name (SSID), enabling MAC filtering, regularly updating firmware, and monitoring connected devices for unauthorized access."
  },
  {
    question: "What is a network bridge?",
    answer: "A network bridge connects two network segments, allowing devices on different networks to communicate as if they were on the same network. It's useful for extending network coverage or connecting different network types."
  },
  {
    question: "How do I set up parental controls?",
    answer: "Configure parental controls in your router's admin panel by: setting time limits, blocking specific websites, filtering content, monitoring usage, and creating separate profiles for different family members."
  },
  {
    question: "What is a network switch?",
    answer: "A network switch connects multiple devices on a local network, allowing them to communicate with each other. Unlike a hub, a switch intelligently routes traffic only to the intended destination, improving network performance."
  },
  {
    question: "How do I optimize my network for gaming?",
    answer: "Optimize for gaming by: using wired connections when possible, enabling QoS for gaming traffic, forwarding necessary ports, reducing interference, updating firmware, and ensuring adequate bandwidth for your gaming needs."
  },
  {
    question: "What is a network adapter?",
    answer: "A network adapter (NIC) is hardware that allows your device to connect to a network. It can be built-in (like Wi-Fi in laptops) or external (like USB Wi-Fi adapters or Ethernet cards). Each adapter has a unique MAC address."
  },
  {
    question: "How do I troubleshoot DNS issues?",
    answer: "Troubleshoot DNS by: changing DNS servers (try 8.8.8.8 or 1.1.1.1), flushing DNS cache, checking router DNS settings, testing with different devices, and contacting your ISP if issues persist."
  },
  {
    question: "What is network latency?",
    answer: "Network latency is the time it takes for data to travel from your device to its destination and back. Lower latency is better for real-time applications like gaming and video calls. Factors affecting latency include distance, network congestion, and routing."
  },
  {
    question: "How do I set up a home server?",
    answer: "Set up a home server by: assigning a static IP, configuring port forwarding for required services, setting up proper security, installing server software, and ensuring reliable power and internet connectivity."
  },
  {
    question: "What is a network protocol?",
    answer: "A network protocol defines rules for communication between devices. Common protocols include TCP/IP (internet), HTTP (web), FTP (file transfer), and SMTP (email). Protocols ensure devices can understand each other's messages."
  },
  {
    question: "How do I check for network interference?",
    answer: "Check for interference by: using Wi-Fi analyzer apps, changing Wi-Fi channels, moving devices away from sources of interference (microwaves, cordless phones), and using 5GHz instead of 2.4GHz when possible."
  },
  {
    question: "What is a network topology?",
    answer: "Network topology describes how devices are connected in a network. Common topologies include star (devices connected to central hub), mesh (devices connected to multiple others), and bus (devices connected in a line)."
  },
  {
    question: "How do I set up network storage (NAS)?",
    answer: "Set up NAS by: connecting a NAS device to your network, configuring it with a static IP, setting up user accounts and permissions, configuring backup schedules, and ensuring proper security settings for file sharing."
  },
  {
    question: "What is bandwidth throttling?",
    answer: "Bandwidth throttling is when your ISP intentionally slows down your internet connection. This can happen during peak hours, when using certain services, or if you exceed data caps. Use speed tests to detect throttling."
  },
  {
    question: "How do I create a network diagram?",
    answer: "Create a network diagram by: mapping all connected devices, noting their IP addresses and MAC addresses, showing connections between devices, documenting network segments, and updating it when you add or remove devices."
  },
  {
    question: "What is a network administrator?",
    answer: "A network administrator manages and maintains computer networks. Responsibilities include: configuring network devices, monitoring performance, troubleshooting issues, implementing security measures, and ensuring network reliability and efficiency."
  }
];
