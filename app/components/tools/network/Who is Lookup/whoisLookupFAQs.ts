export const whoisLookupFAQs = [
  {
    question: "What is a WHOIS lookup?",
    answer: "A WHOIS lookup is a query to retrieve information about a domain name, IP address, or autonomous system number. It provides details like domain owner, registration dates, name servers, and contact information from public WHOIS databases."
  },
  {
    question: "What information does WHOIS provide?",
    answer: "WHOIS provides domain registration details including: registrant name and contact info, creation/expiration dates, name servers, registrar information, domain status, and technical/administrative contacts."
  },
  {
    question: "Why is WHOIS information important?",
    answer: "WHOIS information is crucial for: identifying domain ownership, resolving technical issues, investigating cybercrime, ensuring domain legitimacy, and contacting domain administrators for business or legal purposes."
  },
  {
    question: "Is WHOIS information always public?",
    answer: "Most WHOIS information is public, but some registrars offer privacy protection services that hide personal contact details. However, the domain name, registration dates, and name servers are typically always visible."
  },
  {
    question: "How often is WHOIS data updated?",
    answer: "WHOIS data is updated in real-time when changes are made to domain registration. However, there can be propagation delays of a few minutes to several hours across different WHOIS servers."
  },
  {
    question: "Can I perform WHOIS lookup on any domain?",
    answer: "Yes, you can perform WHOIS lookup on any registered domain name. However, some domains may have privacy protection that hides personal information, and some country-code domains may have restricted access."
  },
  {
    question: "What is the difference between WHOIS and DNS lookup?",
    answer: "WHOIS provides registration and ownership information about a domain, while DNS lookup resolves domain names to IP addresses and provides technical information about how the domain is configured."
  },
  {
    question: "How do I interpret WHOIS status codes?",
    answer: "Common WHOIS status codes include: OK (active domain), PENDING_DELETE (scheduled for deletion), TRANSFER_PROHIBITED (transfer locked), and CLIENT_HOLD (suspended by registrar)."
  },
  {
    question: "Can WHOIS be used for security purposes?",
    answer: "Yes, WHOIS can be used for security investigations, identifying malicious domains, tracking domain ownership changes, and verifying domain legitimacy. However, it should be used alongside other security tools."
  },
  {
    question: "What are the limitations of WHOIS?",
    answer: "WHOIS limitations include: privacy protection hiding contact details, incomplete or outdated information, different formats across registrars, and some domains having restricted access or no public WHOIS data."
  },
  {
    question: "What is WHOIS privacy protection?",
    answer: "WHOIS privacy protection is a service offered by registrars that replaces the registrant's personal contact information with proxy details, protecting privacy while maintaining domain ownership."
  },
  {
    question: "How does GDPR affect WHOIS data?",
    answer: "GDPR has reduced public access to personal WHOIS data for European registrants. Many registrars now hide personal information by default and require legitimate interest requests for access."
  },
  {
    question: "What is DNSSEC status in WHOIS?",
    answer: "DNSSEC status indicates whether a domain uses DNS Security Extensions. 'Signed' means DNSSEC is enabled for security, while 'unsigned' means it's not configured."
  },
  {
    question: "How do I find the domain owner's contact information?",
    answer: "Contact information is available in WHOIS records unless privacy protection is enabled. Look for registrant, administrative, or technical contact fields in the WHOIS data."
  },
  {
    question: "What does 'clientTransferProhibited' mean?",
    answer: "This status means the domain cannot be transferred to another registrar without explicit authorization from the current registrar, providing protection against unauthorized transfers."
  },
  {
    question: "How do I check if a domain is available?",
    answer: "Perform a WHOIS lookup on the domain. If it returns 'No match' or 'Domain not found', the domain is likely available for registration."
  },
  {
    question: "What is the difference between creation date and expiration date?",
    answer: "Creation date is when the domain was first registered, while expiration date is when the current registration period ends. Domains must be renewed before expiration."
  },
  {
    question: "How do I protect my domain information?",
    answer: "Use WHOIS privacy protection services offered by your registrar, which replace personal contact details with proxy information while maintaining your domain ownership."
  },
  {
    question: "What are name servers in WHOIS?",
    answer: "Name servers are the authoritative DNS servers for the domain. They handle DNS queries and resolve the domain name to IP addresses. Multiple name servers provide redundancy."
  },
  {
    question: "How do I handle WHOIS data accuracy issues?",
    answer: "Contact your registrar to update incorrect information, use privacy protection services, and regularly review your WHOIS data to ensure it's current and accurate."
  },
  {
    question: "What is the difference between registrant and registrar?",
    answer: "The registrant is the legal owner of the domain, while the registrar is the company accredited by ICANN to register domain names on behalf of registrants."
  },
  {
    question: "How do I perform bulk WHOIS lookups?",
    answer: "Use specialized tools or APIs that support bulk queries, implement rate limiting to avoid server blocks, and respect the terms of service of WHOIS providers."
  },
  {
    question: "What does 'pendingDelete' status mean?",
    answer: "This status indicates the domain is scheduled for deletion and will be removed from the registry after a grace period, typically 30-45 days after expiration."
  },
  {
    question: "How do I verify WHOIS information?",
    answer: "Cross-reference multiple WHOIS sources, check the registrar's website directly, use historical WHOIS data services, and contact the registrar for verification."
  },
  {
    question: "What is the redemption period?",
    answer: "The redemption period is a 30-day grace period after domain expiration where the registrant can still renew the domain, usually at an additional cost."
  },
  {
    question: "How do I access protected WHOIS data?",
    answer: "Submit legitimate interest requests to registrars, use law enforcement procedures, or follow intellectual property protection processes to access GDPR-protected data."
  },
  {
    question: "What is the difference between .com and .org WHOIS data?",
    answer: "Both provide similar WHOIS information, but .com domains are managed by Verisign while .org domains are managed by PIR. The data structure and privacy policies may differ slightly."
  },
  {
    question: "How do I track domain ownership changes?",
    answer: "Use historical WHOIS services, monitor WHOIS records regularly, set up alerts for changes, and use domain monitoring tools to track ownership transfers."
  },
  {
    question: "What does 'clientUpdateProhibited' mean?",
    answer: "This status prevents updates to the WHOIS record, protecting against unauthorized modifications to domain registration information."
  },
  {
    question: "How do I resolve WHOIS server errors?",
    answer: "Try alternative WHOIS servers, check your internet connection, verify the domain name format, and ensure you're not being rate-limited by the server."
  },
  {
    question: "What is the difference between WHOIS and RDAP?",
    answer: "RDAP (Registration Data Access Protocol) is the modern replacement for WHOIS, providing structured data in JSON format with better security and privacy features."
  },
  {
    question: "How do I find the registrar for a domain?",
    answer: "The registrar information is listed in the WHOIS record under 'Registrar' or 'Sponsoring Registrar' fields, along with the registrar's WHOIS server."
  },
  {
    question: "What does 'serverHold' status mean?",
    answer: "This status indicates the domain is suspended by the registry, preventing it from resolving or being transferred. This is usually due to policy violations or legal issues."
  },
  {
    question: "How do I check domain expiration status?",
    answer: "Look for the 'Registry Expiry Date' or 'Expiration Date' field in the WHOIS record. Compare this date with the current date to determine if the domain is expired or expiring soon."
  },
  {
    question: "What is the difference between administrative and technical contacts?",
    answer: "Administrative contacts handle business and legal matters, while technical contacts handle DNS and technical issues. Both may be the same person or different individuals."
  },
  {
    question: "How do I handle WHOIS rate limiting?",
    answer: "Implement delays between queries, use multiple WHOIS servers, cache results, and respect the rate limits specified by WHOIS providers to avoid being blocked."
  },
  {
    question: "What does 'addPeriod' status mean?",
    answer: "This status indicates the domain is in the initial registration period, typically 5 days after registration, during which some changes may be restricted."
  },
  {
    question: "How do I find historical WHOIS data?",
    answer: "Use specialized historical WHOIS services, domain monitoring tools, or contact the registrar directly to access historical registration information."
  },
  {
    question: "What is the difference between WHOIS and domain availability check?",
    answer: "WHOIS provides detailed registration information for existing domains, while availability checks simply determine if a domain name is available for registration."
  },
  {
    question: "How do I interpret WHOIS response formats?",
    answer: "WHOIS responses vary by registrar and TLD. Look for standardized fields like 'Domain Name', 'Registrar', 'Creation Date', 'Expiration Date', and 'Name Servers'."
  },
  {
    question: "What does 'autoRenewPeriod' status mean?",
    answer: "This status indicates the domain is in an automatic renewal period, typically 45 days after expiration, during which the registrar may automatically renew the domain."
  },
  {
    question: "How do I protect against WHOIS data mining?",
    answer: "Use privacy protection services, limit public exposure of contact information, use generic contact details, and regularly monitor your WHOIS data for unauthorized changes."
  },
  {
    question: "What is the difference between WHOIS and domain transfer?",
    answer: "WHOIS provides information about domain registration, while domain transfer is the process of moving a domain from one registrar to another, which requires specific procedures."
  },
  {
    question: "How do I handle WHOIS server timeouts?",
    answer: "Try alternative WHOIS servers, check your network connection, reduce query frequency, and use different WHOIS tools or services if timeouts persist."
  },
  {
    question: "What does 'renewPeriod' status mean?",
    answer: "This status indicates the domain is in the renewal period, typically 30 days after expiration, during which the registrant can renew the domain at normal cost."
  },
  {
    question: "How do I verify domain ownership through WHOIS?",
    answer: "Compare the registrant information in WHOIS with known contact details, check for privacy protection indicators, and contact the registrar directly for verification."
  },
  {
    question: "What is the difference between WHOIS and domain monitoring?",
    answer: "WHOIS provides current registration information, while domain monitoring tracks changes over time, alerting you to ownership transfers, status changes, or expiration events."
  },
  {
    question: "How do I handle incomplete WHOIS data?",
    answer: "Contact the registrar directly, use alternative WHOIS servers, check the registrar's website, or use specialized WHOIS tools that may have more complete data."
  },
  {
    question: "What does 'transferPeriod' status mean?",
    answer: "This status indicates the domain is in a transfer period, typically 60 days after registration or previous transfer, during which transfers may be restricted."
  },
  {
    question: "How do I use WHOIS for cybersecurity investigations?",
    answer: "Use WHOIS to identify domain ownership, track registration patterns, verify domain legitimacy, investigate phishing attempts, and gather intelligence on malicious domains."
  },
  {
    question: "What is the difference between WHOIS and domain valuation?",
    answer: "WHOIS provides registration information, while domain valuation assesses the market value of a domain based on factors like length, keywords, traffic, and commercial potential."
  },
  {
    question: "How do I handle WHOIS data for legal purposes?",
    answer: "Document all WHOIS queries, preserve evidence, use multiple sources for verification, and follow proper legal procedures for accessing protected information."
  },
  {
    question: "What does 'redemptionPeriod' status mean?",
    answer: "This status indicates the domain is in the redemption period, typically 30 days after expiration, during which the registrant can still recover the domain at additional cost."
  },
  {
    question: "How do I use WHOIS for brand protection?",
    answer: "Monitor WHOIS data for similar domains, track ownership changes, identify potential cybersquatting, and use WHOIS information to contact domain owners about trademark issues."
  },
  {
    question: "What is the difference between WHOIS and domain appraisal?",
    answer: "WHOIS provides factual registration data, while domain appraisal estimates the commercial value of a domain based on various market factors and comparable sales."
  },
  {
    question: "How do I handle WHOIS data for due diligence?",
    answer: "Verify all WHOIS information through multiple sources, check for privacy protection, validate contact details, and use WHOIS data as part of comprehensive domain research."
  },
  {
    question: "What does 'pendingTransfer' status mean?",
    answer: "This status indicates a domain transfer is in progress between registrars. The transfer typically takes 5-7 days to complete, during which the domain remains functional."
  },
  {
    question: "How do I use WHOIS for market research?",
    answer: "Analyze domain registration patterns, track competitor domain portfolios, identify industry trends, and use WHOIS data to understand market dynamics and opportunities."
  },
  {
    question: "What is the difference between WHOIS and domain brokerage?",
    answer: "WHOIS provides registration information, while domain brokerage involves facilitating the sale and transfer of domain names between parties, often using WHOIS data for research."
  },
  {
    question: "How do I handle WHOIS data for intellectual property?",
    answer: "Use WHOIS to identify domain owners for trademark disputes, track domain registrations that may infringe on IP rights, and gather evidence for legal proceedings."
  },
  {
    question: "What does 'clientDeleteProhibited' status mean?",
    answer: "This status prevents the domain from being deleted by the registrant, providing protection against accidental or unauthorized domain deletions."
  },
  {
    question: "How do I use WHOIS for network administration?",
    answer: "Use WHOIS to verify domain ownership, troubleshoot DNS issues, identify name server configurations, and contact domain administrators for technical coordination."
  },
  {
    question: "What is the difference between WHOIS and domain parking?",
    answer: "WHOIS provides registration information, while domain parking involves placing ads on unused domains to generate revenue while the domain is not actively used for a website."
  },
  {
    question: "How do I handle WHOIS data for compliance?",
    answer: "Ensure WHOIS data accuracy, maintain proper contact information, comply with registrar policies, and use WHOIS data responsibly according to applicable regulations."
  },
  {
    question: "What does 'serverDeleteProhibited' status mean?",
    answer: "This status prevents the domain from being deleted by the registry, typically due to policy violations, legal issues, or other administrative restrictions."
  },
  {
    question: "How do I use WHOIS for domain acquisition?",
    answer: "Research domain ownership, identify contact information, assess domain value, track expiration dates, and use WHOIS data to negotiate domain purchases or transfers."
  },
  {
    question: "What is the difference between WHOIS and domain development?",
    answer: "WHOIS provides registration information, while domain development involves building websites, applications, or services on registered domains to create value and generate traffic."
  },
  {
    question: "How do I handle WHOIS data for security monitoring?",
    answer: "Monitor WHOIS changes for suspicious activity, track domain registration patterns, identify potential threats, and use WHOIS data as part of comprehensive security monitoring programs."
  }
]; 