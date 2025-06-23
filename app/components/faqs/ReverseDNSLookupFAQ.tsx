import { FAQ } from './types';
import { getToolById } from '../tools-categories';

const reverseDNSLookupFAQs: FAQ[] = [
  {
    question: "What is a reverse DNS lookup?",
    answer: "A reverse DNS lookup is the process of converting an IP address back to a hostname using PTR (Pointer) records. It's the opposite of forward DNS lookup, which converts hostnames to IP addresses."
  },
  {
    question: "What are PTR records?",
    answer: "PTR (Pointer) records are DNS records that map IP addresses to hostnames. They are used in reverse DNS lookups and are stored in reverse zones (like .in-addr.arpa for IPv4 or .ip6.arpa for IPv6)."
  },
  {
    question: "Why do some IP addresses not have PTR records?",
    answer: "Not all IP addresses have PTR records because they are optional and must be manually configured by the network administrator. Many private IP addresses, dynamic IPs, and some public IPs may not have PTR records configured."
  },
  {
    question: "What is the difference between forward and reverse DNS?",
    answer: "Forward DNS converts hostnames to IP addresses (e.g., google.com → 142.250.191.78), while reverse DNS converts IP addresses to hostnames (e.g., 142.250.191.78 → google.com) using PTR records."
  },
  {
    question: "Why is reverse DNS important for email?",
    answer: "Many email servers check reverse DNS records as part of spam filtering. If an IP address doesn't have a proper PTR record or the hostname doesn't match the sending domain, emails may be rejected or flagged as spam."
  },
  {
    question: "How do I create a PTR record?",
    answer: "PTR records are typically created by your ISP or hosting provider, not by domain owners. You need to contact your network administrator or ISP to request PTR record creation for your IP addresses."
  },
  {
    question: "What does 'reverse zone' mean?",
    answer: "A reverse zone is a special DNS zone that contains PTR records. For IPv4, it uses the .in-addr.arpa suffix with the IP address octets reversed. For example, 192.168.1.1 becomes 1.1.168.192.in-addr.arpa."
  },
  {
    question: "Can I perform reverse DNS lookup on any IP address?",
    answer: "You can attempt reverse DNS lookup on any IP address, but not all IPs will have PTR records configured. Private IP ranges (like 192.168.x.x, 10.x.x.x) typically don't have public PTR records."
  },
  {
    question: "What tools can I use for reverse DNS lookup?",
    answer: "Common tools include nslookup, dig, host commands in terminal, online reverse DNS lookup tools, and various network diagnostic applications. Each tool queries PTR records in the appropriate reverse zone."
  },
  {
    question: "How long do PTR records take to propagate?",
    answer: "PTR records follow the same TTL (Time To Live) rules as other DNS records. Changes typically propagate within the TTL period, which is usually 300-3600 seconds (5 minutes to 1 hour)."
  },
  {
    question: "What is the difference between IPv4 and IPv6 reverse DNS?",
    answer: "IPv4 reverse DNS uses .in-addr.arpa zones with reversed octets, while IPv6 uses .ip6.arpa zones with reversed hexadecimal digits. IPv6 reverse zones are more complex due to the longer address format."
  },
  {
    question: "Can reverse DNS be used for security?",
    answer: "Yes, reverse DNS can be used for security purposes like email spam filtering, network monitoring, and identifying suspicious IP addresses. However, it should not be relied upon as the sole security measure since PTR records can be spoofed."
  }
];

export default function ReverseDNSLookupFAQ() {
  const tool = getToolById('reverse-dns-lookup-ptr-records');
  
  return (
    <div className="card bg-base-100 shadow-xs">
      <div className="card-body">
        <h3 className="card-title text-base">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {reverseDNSLookupFAQs.map((faq, index) => (
            <div key={index} className="collapse collapse-arrow bg-base-200">
              <input type="radio" name="reverse-dns-faq-accordion" defaultChecked={index === 0} />
              <div className="collapse-title text-sm font-medium">
                {faq.question}
              </div>
              <div className="collapse-content">
                <p className="text-sm text-base-content/80 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 