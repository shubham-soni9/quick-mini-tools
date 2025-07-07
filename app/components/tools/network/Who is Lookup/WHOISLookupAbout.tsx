import React from "react";

const WHOISLookupAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is WHOIS?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              WHOIS (pronounced "who is") is a query and response protocol used to retrieve information about domain names, IP addresses, and autonomous system numbers from databases. It serves as a fundamental tool for internet governance, allowing users to access publicly available registration information about domain names and their owners. The WHOIS protocol was originally developed in the early 1980s as a simple directory service for ARPANET users to look up contact information for other users on the network.
            </p>

            <h4 className="text-xl font-semibold mb-3">How WHOIS Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              WHOIS operates through a client-server architecture where WHOIS clients send queries to WHOIS servers, which then respond with relevant registration information. When you perform a WHOIS lookup, your query is sent to the appropriate WHOIS server based on the domain's top-level domain (TLD). For example, queries for .com domains are typically sent to Verisign's WHOIS servers, while .org queries go to PIR's servers. The server processes the query and returns structured information about the domain, including registration dates, contact information, name servers, and domain status.
            </p>

            <h4 className="text-xl font-semibold mb-3">Essential WHOIS Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Domain Registration Details</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  WHOIS provides comprehensive domain registration information including the domain name, registrar details, registrant information, creation date, expiration date, and last updated date. This information is crucial for understanding domain ownership and registration status.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Contact Information</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  WHOIS records contain contact details for the domain registrant, administrative contact, technical contact, and billing contact. This information is essential for resolving technical issues, legal disputes, and domain-related communications.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Name Servers</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  WHOIS displays the authoritative name servers for the domain, which are responsible for resolving the domain name to IP addresses. This information is critical for DNS configuration and troubleshooting.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Domain Status</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  WHOIS shows the current status of the domain, including whether it's active, pending deletion, transfer prohibited, or under other restrictions. This helps determine the domain's availability and operational state.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Uses of WHOIS Lookups</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              WHOIS lookups serve multiple purposes across various domains including cybersecurity, legal compliance, technical troubleshooting, and business intelligence. Understanding these applications helps users leverage WHOIS data effectively for their specific needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cybersecurity and Threat Intelligence</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Identify malicious domains and phishing attempts</li>
                  <li>• Track domain ownership changes for suspicious activity</li>
                  <li>• Investigate cyber attacks and security incidents</li>
                  <li>• Monitor domain registration patterns</li>
                  <li>• Verify domain legitimacy and authenticity</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Legal and Compliance</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Resolve trademark and intellectual property disputes</li>
                  <li>• Identify domain owners for legal proceedings</li>
                  <li>• Ensure compliance with domain registration policies</li>
                  <li>• Investigate copyright infringement cases</li>
                  <li>• Support law enforcement investigations</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Technical Troubleshooting</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Diagnose DNS configuration issues</li>
                  <li>• Verify name server settings</li>
                  <li>• Troubleshoot email delivery problems</li>
                  <li>• Resolve domain resolution issues</li>
                  <li>• Check domain expiration status</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Business Intelligence</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Research competitor domain portfolios</li>
                  <li>• Identify potential domain acquisition opportunities</li>
                  <li>• Analyze domain registration trends</li>
                  <li>• Monitor brand protection and cybersquatting</li>
                  <li>• Conduct market research and analysis</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding WHOIS Data Structure</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Registrar Information</h5>
                <p className="text-sm text-base-content/70">
                  The registrar is the organization accredited by ICANN to register domain names. WHOIS records show the registrar name, WHOIS server, and registration service provider. This information helps identify who is responsible for managing the domain registration and where to direct inquiries or complaints.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Registrant Details</h5>
                <p className="text-sm text-base-content/70">
                  The registrant is the legal owner of the domain name. WHOIS records include the registrant's name, organization, email address, phone number, and postal address. However, many registrants use privacy protection services that hide their actual contact information behind proxy details.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Important Dates</h5>
                <p className="text-sm text-base-content/70">
                  WHOIS records contain three critical dates: creation date (when the domain was first registered), expiration date (when the current registration period ends), and updated date (when the record was last modified). These dates are essential for domain management and renewal planning.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">WHOIS Privacy and Protection</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Privacy Protection Services</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Hide personal contact information from public view</li>
                  <li>• Protect against spam and unwanted solicitations</li>
                  <li>• Reduce risk of identity theft and harassment</li>
                  <li>• Maintain domain ownership while protecting privacy</li>
                  <li>• Comply with privacy regulations like GDPR</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Limitations of Privacy Protection</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• May not protect against legal proceedings</li>
                  <li>• Some information remains publicly accessible</li>
                  <li>• Can complicate legitimate business communications</li>
                  <li>• May affect domain transfer processes</li>
                  <li>• Additional cost for privacy protection services</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">WHOIS Status Codes Explained</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                WHOIS status codes provide information about the current state and restrictions on a domain. Understanding these codes is essential for interpreting WHOIS data and determining domain availability and transferability.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Active Status Codes</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• OK - Domain is active and operational</li>
                    <li>• ACTIVE - Domain is registered and active</li>
                    <li>• REGISTERED - Domain is properly registered</li>
                    <li>• CLIENT_TRANSFER_PROHIBITED - Transfer locked</li>
                    <li>• CLIENT_UPDATE_PROHIBITED - Updates locked</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Restricted Status Codes</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• PENDING_DELETE - Scheduled for deletion</li>
                    <li>• PENDING_TRANSFER - Transfer in progress</li>
                    <li>• CLIENT_HOLD - Suspended by registrar</li>
                    <li>• SERVER_HOLD - Suspended by registry</li>
                    <li>• REDEMPTION_PERIOD - In redemption period</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">DNSSEC and WHOIS</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                DNSSEC (DNS Security Extensions) is a security protocol that adds cryptographic signatures to DNS records to prevent DNS spoofing and cache poisoning attacks. WHOIS records often include DNSSEC status information to indicate whether a domain has DNSSEC enabled.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">DNSSEC Status Indicators</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• signedDelegation - DNSSEC is properly configured</li>
                    <li>• unsigned - DNSSEC is not enabled</li>
                    <li>• incomplete - DNSSEC configuration is partial</li>
                    <li>• bogus - DNSSEC validation failed</li>
                    <li>• indeterminate - DNSSEC status unclear</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Benefits of DNSSEC</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Prevents DNS cache poisoning attacks</li>
                    <li>• Ensures DNS response authenticity</li>
                    <li>• Protects against man-in-the-middle attacks</li>
                    <li>• Improves overall internet security</li>
                    <li>• Required for some security protocols</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">WHOIS Accuracy and Reliability</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While WHOIS data is generally reliable, there are several factors that can affect its accuracy and completeness. Understanding these limitations helps users interpret WHOIS information correctly and make informed decisions based on the data.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Factors Affecting Accuracy</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Privacy protection services hiding real data</li>
                    <li>• Outdated or incorrect contact information</li>
                    <li>• Delays in WHOIS database updates</li>
                    <li>• Different WHOIS server response formats</li>
                    <li>• Regional privacy regulations (GDPR, etc.)</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Verification Methods</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Cross-reference multiple WHOIS sources</li>
                    <li>• Check domain DNS records directly</li>
                    <li>• Verify through registrar's website</li>
                    <li>• Use historical WHOIS data services</li>
                    <li>• Contact registrar for verification</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">WHOIS and GDPR Compliance</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                The General Data Protection Regulation (GDPR) has significantly impacted WHOIS data availability, particularly for European registrants. The regulation requires protection of personal data, which has led to changes in how WHOIS information is displayed and accessed.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">GDPR Impact on WHOIS</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Reduced public access to personal data</li>
                    <li>• Increased use of privacy protection services</li>
                    <li>• Changes in WHOIS data retention policies</li>
                    <li>• New requirements for lawful access to data</li>
                    <li>• Implementation of tiered access systems</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Accessing Protected Data</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Legitimate interest requests to registrars</li>
                    <li>• Law enforcement access procedures</li>
                    <li>• Intellectual property protection requests</li>
                    <li>• Technical issue resolution processes</li>
                    <li>• Legal dispute resolution mechanisms</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Best Practices for WHOIS Lookups</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Following best practices when performing WHOIS lookups ensures accurate results, efficient workflows, and compliance with relevant policies and regulations. These practices help users make the most of WHOIS data while respecting privacy and legal requirements.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Technical Best Practices</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Use appropriate WHOIS servers for different TLDs</li>
                    <li>• Implement rate limiting to avoid server blocks</li>
                    <li>• Cache results to reduce server load</li>
                    <li>• Handle different WHOIS response formats</li>
                    <li>• Validate domain names before querying</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Legal and Ethical Considerations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Respect privacy protection and GDPR requirements</li>
                    <li>• Use data only for legitimate purposes</li>
                    <li>• Avoid excessive or automated queries</li>
                    <li>• Comply with terms of service of WHOIS providers</li>
                    <li>• Handle sensitive information appropriately</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our WHOIS Lookup Tool</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive WHOIS lookup tool provides easy access to domain registration information with advanced features for detailed analysis. Simply enter a domain name to retrieve comprehensive WHOIS data including registration details, contact information, name servers, and domain status. The tool supports multiple TLDs and provides real-time results with detailed analytics and visualization options.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're investigating domain ownership, troubleshooting technical issues, conducting security research, or performing due diligence, our WHOIS lookup tool provides the information you need in a user-friendly format. The tool includes features like search history, data export options, and detailed analytics to help you make informed decisions about domain-related matters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WHOISLookupAbout; 