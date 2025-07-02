import { FAQ } from './types';
import { getToolById } from '@/app/components/tools-categories';

const whoisLookupFAQs: FAQ[] = [
  {
    question: "What is a WHOIS lookup?",
    answer: "A WHOIS lookup is a query to retrieve information about a domain name, including its registrant, registrar, creation date, expiration date, and name servers. This information is stored in a WHOIS database and is publicly accessible."
  },
  {
    question: "What information can I find with a WHOIS lookup?",
    answer: "WHOIS lookups provide domain registration details including registrar information, registrant contact details, creation and expiration dates, domain status, name servers, DNSSEC status, and administrative/technical contact information."
  },
  {
    question: "Is WHOIS information always accurate?",
    answer: "WHOIS information should be accurate as registrars are required to maintain current data. However, some registrants use privacy protection services that hide their actual contact information, and there can be delays in updates."
  },
  {
    question: "Why would I need to perform a WHOIS lookup?",
    answer: "WHOIS lookups are useful for domain research, legal disputes, technical troubleshooting, security investigations, domain acquisition research, and verifying domain ownership or registration status."
  },
  {
    question: "Can I lookup any domain?",
    answer: "Yes, you can lookup any registered domain name. However, some domains may have privacy protection enabled, which will show proxy contact information instead of the actual registrant details."
  },
  {
    question: "What does 'clientTransferProhibited' status mean?",
    answer: "This status indicates that the domain cannot be transferred to another registrar without explicit authorization from the current registrar. This is a common protection measure to prevent unauthorized transfers."
  },
  {
    question: "How often is WHOIS information updated?",
    answer: "WHOIS information is updated in real-time when changes are made by the registrar or registrant. However, there can be propagation delays of up to 24-48 hours for changes to appear across all WHOIS servers."
  },
  {
    question: "What is DNSSEC status?",
    answer: "DNSSEC (DNS Security Extensions) status indicates whether the domain uses cryptographic signatures to verify DNS responses. 'Signed' means DNSSEC is enabled, while 'unsigned' means it's not configured."
  },
  {
    question: "Can I find the owner's personal information?",
    answer: "WHOIS typically shows registrant contact information, but many registrants use privacy protection services that replace personal details with proxy information. Additionally, GDPR regulations in Europe have limited the public display of personal data."
  },
  {
    question: "What should I do if a domain is available?",
    answer: "If a domain is available, you can register it through any domain registrar. Check multiple registrars for the best pricing and features. Consider factors like renewal costs, transfer policies, and additional services offered."
  },
  {
    question: "How can I protect my domain information?",
    answer: "You can protect your domain information by using WHOIS privacy protection services offered by most registrars. This replaces your personal contact information with proxy details while maintaining your ownership of the domain."
  },
  {
    question: "What's the difference between creation date and expiration date?",
    answer: "The creation date is when the domain was first registered, while the expiration date is when the current registration period ends. Domains must be renewed before expiration to maintain ownership."
  }
];

export default function WHOISLookupFAQ() {
  const tool = getToolById('whois-lookup-domain-information');
  
  return (
    <div className="card bg-base-100 shadow-xs">
      <div className="card-body">
        <h3 className="card-title text-base">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {whoisLookupFAQs.map((faq, index) => (
            <div key={index} className="collapse collapse-arrow bg-base-200">
              <input type="radio" name="whois-faq-accordion" defaultChecked={index === 0} />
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