import { FAQ } from './types';
import { getToolById } from '@/app/components/tools-categories';

const mxRecordCheckerFAQs: FAQ[] = [
  {
    question: "What are MX records?",
    answer: "MX (Mail Exchange) records are DNS records that specify which mail servers are responsible for receiving email for a domain. They tell other mail servers where to deliver email messages for your domain."
  },
  {
    question: "Why are MX records important for email delivery?",
    answer: "MX records are essential for email delivery because they provide the routing information that tells sending mail servers where to deliver messages. Without proper MX records, email sent to your domain will bounce or be undeliverable."
  },
  {
    question: "What does MX record priority mean?",
    answer: "MX record priority determines the order in which mail servers are used. Lower priority numbers (like 0 or 10) are used first, while higher numbers (like 20 or 30) are used as backups. Multiple servers with the same priority provide load balancing."
  },
  {
    question: "How many MX records should I have?",
    answer: "It's recommended to have at least 2-3 MX records: one primary server (priority 0-10) and one or more backup servers (priority 11-20). This ensures email delivery continues even if the primary server is down."
  },
  {
    question: "What happens if I don't have any MX records?",
    answer: "If you don't have any MX records, email sent to your domain will fail to deliver and will typically bounce back to the sender with an error message. Your domain will be unable to receive email."
  },
  {
    question: "Can I use the same server for multiple MX records?",
    answer: "Yes, you can use the same server for multiple MX records with different priorities. This is sometimes done for load balancing or when using mail services that require multiple MX records pointing to the same infrastructure."
  },
  {
    question: "How long do MX record changes take to propagate?",
    answer: "MX record changes typically propagate within the TTL (Time To Live) period, which is usually 300-3600 seconds (5 minutes to 1 hour). However, some mail servers may cache records longer, so full propagation can take up to 24-48 hours."
  },
  {
    question: "What's the difference between MX and A records for email?",
    answer: "MX records specifically tell mail servers where to deliver email, while A records map hostnames to IP addresses. MX records are required for email delivery, while A records are used for general DNS resolution. Some mail servers may fall back to A records if no MX records exist."
  },
  {
    question: "How do I set up MX records for Gmail or Office 365?",
    answer: "For Gmail, you typically add MX records pointing to Google's mail servers (like aspmx.l.google.com). For Office 365, you add MX records pointing to Microsoft's mail protection servers. The exact records depend on your specific setup and are provided by the email service."
  },
  {
    question: "What should I do if my MX records are not working?",
    answer: "If MX records aren't working, check that the records are properly configured in your DNS, verify the mail servers are running and accessible, ensure the priority values are correct, and confirm that the TTL values allow for proper propagation."
  },
  {
    question: "Can I have MX records for subdomains?",
    answer: "Yes, you can have MX records for subdomains. Each subdomain can have its own MX records that are separate from the main domain. This is useful when you want different email handling for different parts of your organization."
  },
  {
    question: "What is the maximum number of MX records I can have?",
    answer: "There's no strict limit on the number of MX records, but most DNS systems support up to 10-15 MX records per domain. However, it's recommended to keep it simple with 2-5 records for better manageability and performance."
  }
];

export default function MXRecordCheckerFAQ() {
  const tool = getToolById('mx-record-checker-email-dns');
  
  return (
    <div className="card bg-base-100 shadow-xs">
      <div className="card-body">
        <h3 className="card-title text-base">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {mxRecordCheckerFAQs.map((faq, index) => (
            <div key={index} className="collapse collapse-arrow bg-base-200">
              <input type="radio" name="mx-record-faq-accordion" defaultChecked={index === 0} />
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