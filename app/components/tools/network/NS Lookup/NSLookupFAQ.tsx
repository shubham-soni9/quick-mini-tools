"use client"

import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: "What are NS records?",
    answer: "NS (Name Server) records specify which name servers are authoritative for a domain. They tell the internet where to find DNS information for your domain and are essential for domain delegation."
  },
  {
    question: "Why are NS records important?",
    answer: "NS records are crucial because they enable domain delegation, allowing you to use different DNS providers for your domain. They also provide redundancy when multiple NS records are configured."
  },
  {
    question: "How many NS records should I have?",
    answer: "It's recommended to have at least 2 NS records for redundancy. Most domains use 2-4 NS records. Having more than 4 can sometimes impact performance, so 2-4 is the optimal range."
  },
  {
    question: "What's the difference between primary and secondary NS?",
    answer: "Primary NS records are the main authoritative name servers, while secondary NS records provide backup and redundancy. Both are equally important for DNS resolution."
  },
  {
    question: "How do I change my NS records?",
    answer: "NS records are typically changed through your domain registrar or DNS provider. You'll need to update the NS records at your domain registrar to point to your new DNS provider's name servers."
  },
  {
    question: "What does TTL mean in NS records?",
    answer: "TTL (Time To Live) specifies how long DNS resolvers should cache the NS record information. Lower TTL values allow faster changes but increase DNS query load."
  },
  {
    question: "Can I use NS records from different providers?",
    answer: "Yes, you can use NS records from different providers, but it's generally recommended to use NS records from the same provider for consistency and easier management."
  },
  {
    question: "What happens if my NS records are incorrect?",
    answer: "Incorrect NS records can cause DNS resolution failures, making your website and email services unavailable. Always verify NS record changes before making them live."
  },
  {
    question: "How long do NS record changes take to propagate?",
    answer: "NS record changes can take 24-48 hours to fully propagate worldwide, though many resolvers will pick up changes much sooner. The propagation time depends on TTL values and individual DNS resolvers."
  },
  {
    question: "What's the difference between NS and A records?",
    answer: "NS records specify which name servers are authoritative for a domain, while A records map domain names to IPv4 addresses. NS records are used for delegation, A records for actual IP resolution."
  },
  {
    question: "Can I check NS records for subdomains?",
    answer: "Yes, you can check NS records for subdomains if they have their own NS records (delegated subdomains). Otherwise, subdomains inherit the NS records from the parent domain."
  },
  {
    question: "What are the best practices for NS record configuration?",
    answer: "Best practices include: having at least 2 NS records, using geographically diverse name servers, ensuring NS servers are reliable and fast, monitoring NS record health, and keeping appropriate TTL values."
  }
];

export default function NSLookupFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="card bg-base-100 shadow-xs">
      <div className="card-body">
        <h3 className="card-title text-base">
          <span className="text-2xl">❓</span>
          Frequently Asked Questions
        </h3>
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div key={index} className="collapse collapse-arrow bg-base-200">
              <input
                type="radio"
                name="faq-accordion"
                checked={openIndex === index}
                onChange={() => toggleFAQ(index)}
              />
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