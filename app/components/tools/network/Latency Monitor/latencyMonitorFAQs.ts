export const latencyMonitorFAQs = [
  {
    question: "What is network latency?",
    answer: "Network latency is the time it takes for a data packet to travel from one point to another across a network. It's typically measured in milliseconds (ms) and represents the delay between sending a request and receiving a response."
  },
  {
    question: "Why is monitoring latency important?",
    answer: "Latency monitoring is crucial for identifying network performance issues, troubleshooting connectivity problems, ensuring optimal user experience for online applications, and maintaining service quality standards."
  },
  {
    question: "What is a good latency value?",
    answer: "Generally, latency under 20ms is excellent, 20-50ms is good, 50-100ms is fair, and over 100ms is poor. However, acceptable latency depends on the application - gaming requires very low latency while web browsing can tolerate higher values."
  },
  {
    question: "What causes high latency?",
    answer: "High latency can be caused by network congestion, long physical distances, poor routing, outdated network equipment, wireless interference, server overload, or ISP issues."
  },
  {
    question: "What is jitter in network monitoring?",
    answer: "Jitter is the variation in latency over time. It measures how consistent the network delay is. High jitter can cause issues with real-time applications like VoIP or video conferencing."
  },
  {
    question: "What is packet loss?",
    answer: "Packet loss occurs when data packets fail to reach their destination. It's measured as a percentage and can indicate network problems, congestion, or hardware issues."
  },
  {
    question: "How does the Latency Monitor tool work?",
    answer: "The tool simulates network ping tests by sending requests to specified targets at regular intervals, measuring response times, and tracking statistics like average latency, jitter, and packet loss over time."
  },
  {
    question: "What targets can I monitor?",
    answer: "You can monitor any IP address or domain name. Common targets include DNS servers (8.8.8.8, 1.1.1.1), your router's IP, or any web server you want to test connectivity to."
  },
  {
    question: "How often should I test latency?",
    answer: "For continuous monitoring, test every 5-30 seconds. For periodic checks, every few minutes is sufficient. More frequent testing provides better resolution but may not be necessary for all use cases."
  },
  {
    question: "What is the timeout setting?",
    answer: "Timeout is the maximum time to wait for a response before considering the test failed. Set it based on your network's typical response times - 5000ms (5 seconds) is usually adequate."
  },
  {
    question: "How do I interpret the latency chart?",
    answer: "The chart shows latency over time. Look for patterns like spikes (temporary issues), trends (improving or degrading performance), or consistent high values (ongoing problems)."
  },
  {
    question: "What does success rate mean?",
    answer: "Success rate is the percentage of tests that completed successfully. A low success rate indicates network connectivity issues or that the target is unreachable."
  },
  {
    question: "How can I reduce latency?",
    answer: "Use wired connections instead of Wi-Fi, upgrade your internet plan, optimize router settings, use closer servers, reduce network congestion, or upgrade network equipment."
  },
  {
    question: "What's the difference between ping and latency?",
    answer: "Ping is a specific tool/command used to measure latency. Latency is the actual measurement of network delay. Ping is one way to measure latency, but there are other methods too."
  },
  {
    question: "Why does latency vary throughout the day?",
    answer: "Latency varies due to network congestion during peak hours, varying server loads, different routing paths, and changes in network conditions based on usage patterns."
  },
  {
    question: "What is a CNAME chain?",
    answer: "A CNAME chain is a series of DNS redirects where one domain points to another, which points to another, etc. Long chains can increase latency due to multiple DNS lookups."
  },
  {
    question: "How does DNS affect latency?",
    answer: "DNS resolution adds latency to web requests. Using faster DNS servers (like 8.8.8.8 or 1.1.1.1) can reduce this delay, and DNS caching can improve subsequent requests."
  },
  {
    question: "What is the impact of distance on latency?",
    answer: "Physical distance affects latency due to the speed of light and network routing. Generally, longer distances mean higher latency, though modern networks can minimize this impact."
  },
  {
    question: "How do I troubleshoot high latency?",
    answer: "Check your internet connection, test with different targets, restart your router, check for background downloads, test at different times, and contact your ISP if problems persist."
  },
  {
    question: "What is bufferbloat?",
    answer: "Bufferbloat occurs when network buffers become full, causing increased latency. It's common in home routers and can be mitigated with proper QoS settings or buffer management."
  },
  {
    question: "How does Wi-Fi affect latency?",
    answer: "Wi-Fi can introduce additional latency due to interference, signal strength issues, channel congestion, and the overhead of wireless protocols compared to wired connections."
  },
  {
    question: "What is the difference between upload and download latency?",
    answer: "Upload latency is the time to send data to a server, while download latency is the time to receive data. They can differ due to asymmetric internet connections or routing differences."
  },
  {
    question: "How do I set up continuous monitoring?",
    answer: "Use the auto-start feature, set an appropriate interval (5-30 seconds), choose reliable targets, and let the tool run continuously to track network performance over time."
  },
  {
    question: "What should I do if packet loss is high?",
    answer: "Check physical connections, restart network equipment, test with different cables, check for interference, update firmware, or contact your ISP if the problem persists."
  },
  {
    question: "How does latency affect online gaming?",
    answer: "High latency in gaming causes lag, delayed responses, and poor gameplay experience. Gamers typically need latency under 50ms for optimal performance."
  },
  {
    question: "What is the impact of latency on VoIP calls?",
    answer: "High latency in VoIP causes delays in conversation, making it difficult to have natural conversations. Latency should be under 150ms for acceptable voice quality."
  },
  {
    question: "How do I export monitoring data?",
    answer: "Use the 'Copy Summary' or 'Copy JSON' buttons to export data. The summary provides key statistics, while JSON includes detailed data points for further analysis."
  },
  {
    question: "What is the maximum data points setting?",
    answer: "This controls how many historical data points to keep in memory. Higher values provide more history but use more memory. 100 points is usually sufficient for most monitoring needs."
  },
  {
    question: "How do I clear monitoring data?",
    answer: "Click the 'Clear Data' button to reset all statistics and remove historical data points. This is useful when starting a new monitoring session."
  },
  {
    question: "What does the status indicator show?",
    answer: "The status shows whether each test was successful, timed out, or failed. This helps identify patterns in network reliability and connectivity issues."
  },
  {
    question: "How do I interpret jitter values?",
    answer: "Low jitter (under 10ms) is good for real-time applications. High jitter indicates inconsistent network performance and may cause issues with VoIP, gaming, or video streaming."
  },
  {
    question: "What is the difference between latency and bandwidth?",
    answer: "Latency measures time delay, while bandwidth measures data transfer capacity. You can have high bandwidth but poor latency, or vice versa. Both affect network performance."
  },
  {
    question: "How does network congestion affect latency?",
    answer: "Network congestion increases latency as packets wait in queues. This is common during peak usage times and can be mitigated with traffic management or upgrading network capacity."
  },
  {
    question: "What is the impact of server location on latency?",
    answer: "Servers closer to your location typically provide lower latency. This is why CDNs and edge computing are used to bring content closer to users geographically."
  },
  {
    question: "How do I test latency to different regions?",
    answer: "Use different target servers in various geographic locations. Test to servers in your region, other countries, or specific locations to understand global network performance."
  },
  {
    question: "What is the relationship between latency and throughput?",
    answer: "Latency affects how quickly you can start receiving data, while throughput determines how much data you can receive. High latency can reduce effective throughput for small transfers."
  },
  {
    question: "How do I monitor latency for specific applications?",
    answer: "Test latency to the servers your applications use. For web apps, test to the hosting provider. For games, test to game servers. For streaming, test to content delivery networks."
  },
  {
    question: "What is the impact of VPN on latency?",
    answer: "VPNs typically increase latency due to additional routing and encryption overhead. The impact depends on server location, VPN provider, and network conditions."
  },
  {
    question: "How do I set up alerts for high latency?",
    answer: "While this tool doesn't have built-in alerts, you can monitor the interface and set thresholds mentally. For automated alerts, consider dedicated network monitoring solutions."
  },
  {
    question: "What is the difference between round-trip and one-way latency?",
    answer: "Round-trip latency measures the time for a request to reach the destination and return. One-way latency measures only the outbound or inbound direction, but requires synchronized clocks."
  },
  {
    question: "How does latency affect cloud services?",
    answer: "High latency to cloud services can impact application performance, user experience, and data synchronization. Cloud providers offer regional data centers to minimize latency."
  },
  {
    question: "What is the impact of network protocols on latency?",
    answer: "Different protocols have different latency characteristics. TCP has connection overhead but reliability, while UDP has lower latency but no guarantees. HTTP/2 and HTTP/3 reduce latency compared to HTTP/1.1."
  },
  {
    question: "How do I optimize network settings for low latency?",
    answer: "Enable QoS settings, optimize DNS settings, use wired connections, update firmware, configure proper MTU sizes, and minimize network hops where possible."
  },
  {
    question: "What is the impact of browser caching on latency?",
    answer: "Browser caching reduces latency for repeated requests by serving content locally instead of downloading it again. This significantly improves perceived performance for web applications."
  },
  {
    question: "How do I test latency during different network conditions?",
    answer: "Run tests during peak hours, off-peak hours, while downloading large files, during video calls, and with different devices connected to understand how network usage affects latency."
  },
  {
    question: "What is the relationship between latency and reliability?",
    answer: "Low latency doesn't guarantee reliability, and high reliability doesn't guarantee low latency. Both are important for network performance, but they measure different aspects of network quality."
  },
  {
    question: "How do I interpret latency spikes?",
    answer: "Latency spikes indicate temporary network issues. Look for patterns in timing, check what was happening on your network, and correlate with other network events or usage patterns."
  },
  {
    question: "What is the impact of network equipment on latency?",
    answer: "Older or poorly configured network equipment can introduce latency. Upgrading routers, switches, and network cards can improve performance, as can proper configuration and maintenance."
  },
  {
    question: "How do I test latency for mobile networks?",
    answer: "Use mobile devices or tethering to test latency over cellular networks. Mobile latency is typically higher than wired connections due to wireless transmission and network routing."
  },
  {
    question: "What is the impact of network security on latency?",
    answer: "Security measures like firewalls, VPNs, and encryption can add latency. Balance security needs with performance requirements, and optimize security configurations where possible."
  },
  {
    question: "How do I create a baseline for network performance?",
    answer: "Run latency tests during normal conditions to establish baseline performance. Use this baseline to identify when performance degrades and to measure the impact of network changes."
  },
  {
    question: "What is the impact of network topology on latency?",
    answer: "Network topology affects latency through the number of hops, routing efficiency, and path optimization. Direct connections have lower latency than connections through multiple routers or switches."
  },
  {
    question: "How do I test latency for specific ports or services?",
    answer: "While this tool focuses on general network latency, you can test to specific servers that host particular services. For port-specific testing, consider using dedicated port scanning or service testing tools."
  },
  {
    question: "What is the impact of network virtualization on latency?",
    answer: "Network virtualization can add latency due to additional processing overhead, but modern virtualization technologies minimize this impact. Proper configuration is key to maintaining performance."
  },
  {
    question: "How do I monitor latency for IoT devices?",
    answer: "Test latency to the servers your IoT devices communicate with. Many IoT devices use cloud services, so monitor latency to those specific endpoints to ensure reliable device operation."
  },
  {
    question: "What is the impact of network redundancy on latency?",
    answer: "Network redundancy can increase latency if traffic is routed through backup paths that are longer or less optimized. However, it provides reliability benefits that may outweigh the latency cost."
  },
  {
    question: "How do I test latency for different network segments?",
    answer: "Test to different targets to isolate issues in specific network segments. Test to your router, ISP gateway, external servers, and different geographic locations to identify where latency issues occur."
  },
  {
    question: "What is the impact of network monitoring on performance?",
    answer: "The monitoring tool itself has minimal impact on network performance. It uses small test packets and infrequent intervals to avoid affecting normal network usage while providing valuable performance data."
  }
]; 