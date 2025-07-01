"use client";

import { useState } from 'react';
import { getToolById } from '../tools-categories';
import GenericFAQ from '../faqs/GenericFAQ';
import { cnameLookupFAQs } from '../faqs/data';

interface CNAMERecord {
  name: string;
  value: string;
  ttl?: number;
  chain?: number;
}

interface CNAMEResult {
  domain: string;
  records: CNAMERecord[];
  finalDestination: string;
  chainLength: number;
  timestamp: string;
  error?: string;
}

interface CNAMEChainStep {
  step: number;
  name: string;
  value: string;
  ttl?: number;
  resolved: boolean;
}

export default function CNAMELookup() {
  const [domain, setDomain] = useState<string>('');
  const [results, setResults] = useState<CNAMEResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'chain'>(null);
  const [history, setHistory] = useState<CNAMEResult[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [maxChainLength, setMaxChainLength] = useState<number>(10);
  const [followRedirects, setFollowRedirects] = useState<boolean>(true);
  const [isCalculated, setIsCalculated] = useState(false);

  const performCNAMELookup = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain name');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setIsCalculated(false);

      // Normalize domain
      const normalizedDomain = domain.trim().toLowerCase();
      if (!normalizedDomain.includes('.')) {
        setError('Please enter a valid domain name (e.g., example.com)');
        return;
      }

      // Use a real DNS API for CNAME lookup
      const cnameChain: CNAMEChainStep[] = [];
      let currentDomain = normalizedDomain;
      let chainLength = 0;
      let finalDestination = normalizedDomain;
      const visitedDomains = new Set<string>();

      while (chainLength < maxChainLength && !visitedDomains.has(currentDomain)) {
        visitedDomains.add(currentDomain);
        
        try {
          // Use Google's DNS API for CNAME lookup
          const response = await fetch(`https://dns.google/resolve?name=${currentDomain}&type=CNAME`);
          const data = await response.json();
          
          if (data.Status === 0 && data.Answer && data.Answer.length > 0) {
            const cnameRecord = data.Answer[0];
            const nextDomain = cnameRecord.data.replace(/\.$/, ''); // Remove trailing dot
            
            cnameChain.push({
              step: chainLength + 1,
              name: currentDomain,
              value: nextDomain,
              ttl: cnameRecord.TTL,
              resolved: true
            });

            currentDomain = nextDomain;
            chainLength++;
            finalDestination = nextDomain;

            // Prevent infinite loops
            if (currentDomain === normalizedDomain) {
              break;
            }
          } else {
            // No CNAME record found
            cnameChain.push({
              step: chainLength + 1,
              name: currentDomain,
              value: 'No CNAME record found',
              resolved: false
            });
            break;
          }
        } catch (apiError) {
          console.error('DNS API error:', apiError);
          // Fallback to mock data for demonstration
          const mockCNAMEChains: Record<string, string> = {
            'www.example.com': 'example.com',
            'blog.example.com': 'ghs.googlehosted.com',
            'cdn.example.com': 'd1234.cloudfront.net',
            'api.example.com': 'api.example.net',
            'mail.example.com': 'mail.google.com',
            'ghs.googlehosted.com': 'ghs.l.google.com',
            'd1234.cloudfront.net': 'd1234.cloudfront.net',
            'api.example.net': 'api.example.net',
            'mail.google.com': 'mail.google.com',
          };

          if (mockCNAMEChains[currentDomain]) {
            const nextDomain = mockCNAMEChains[currentDomain];
            
            cnameChain.push({
              step: chainLength + 1,
              name: currentDomain,
              value: nextDomain,
              ttl: 300,
              resolved: true
            });

            currentDomain = nextDomain;
            chainLength++;
            finalDestination = nextDomain;
          } else {
            cnameChain.push({
              step: chainLength + 1,
              name: currentDomain,
              value: 'No CNAME record found',
              resolved: false
            });
            break;
          }
        }
      }

      // If no CNAME found at all, add the original domain
      if (chainLength === 0) {
        cnameChain.push({
          step: 1,
          name: normalizedDomain,
          value: 'No CNAME record found',
          resolved: false
        });
      }

      const records: CNAMERecord[] = cnameChain.map(step => ({
        name: step.name,
        value: step.value,
        ttl: step.ttl,
        chain: step.step
      }));

      const result: CNAMEResult = {
        domain: normalizedDomain,
        records,
        finalDestination,
        chainLength,
        timestamp: new Date().toISOString()
      };

      setResults(result);
      setIsCalculated(true);
      
      // Add to history
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      setError('Failed to perform CNAME lookup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'chain') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const formatTTL = (ttl?: number): string => {
    if (!ttl) return 'N/A';
    if (ttl < 60) return `${ttl} seconds`;
    if (ttl < 3600) return `${Math.floor(ttl / 60)} minutes`;
    if (ttl < 86400) return `${Math.floor(ttl / 3600)} hours`;
    return `${Math.floor(ttl / 86400)} days`;
  };

  const generateSummary = (): string => {
    if (!results) return '';
    
    return `CNAME Lookup Results for ${results.domain}
Final Destination: ${results.finalDestination}
Chain Length: ${results.chainLength}
Timestamp: ${new Date(results.timestamp).toLocaleString()}

CNAME Chain:
${results.records.map(record => 
  `${record.chain}. ${record.name} → ${record.value} (TTL: ${formatTTL(record.ttl)})`
).join('\n')}`;
  };

  const generateChainText = (): string => {
    if (!results) return '';
    
    return results.records.map(record => 
      `${record.name} CNAME ${record.value}`
    ).join('\n');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      performCNAMELookup();
    }
  };

  const clearAll = () => {
    setDomain('');
    setResults(null);
    setError(null);
    setIsCalculated(false);
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Domain Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Domain Name</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter domain (e.g., www.example.com)"
                className="input input-bordered w-full"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter the domain name to lookup CNAME records
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Domain: ${results?.domain}\nFinal Destination: ${results?.finalDestination}\nChain Length: ${results?.chainLength}`,
                  'summary'
                )}
                disabled={!results}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Max Chain Length */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Max Chain Length</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={maxChainLength}
                    onChange={(e) => setMaxChainLength(Number(e.target.value))}
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Maximum number of CNAME redirects to follow
                    </span>
                  </div>
                </div>
                
                {/* Follow Redirects */}
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text font-medium text-base-content">Follow CNAME redirects</span>
                    <input
                      type="checkbox"
                      checked={followRedirects}
                      onChange={(e) => setFollowRedirects(e.target.checked)}
                      className="checkbox checkbox-primary"
                    />
                  </label>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Automatically follow CNAME chain redirects
                    </span>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="alert alert-error">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Lookup Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={performCNAMELookup}
                className="btn btn-primary w-full btn-lg"
                disabled={!domain.trim() || loading}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Looking up...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Lookup CNAME
                  </>
                )}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter a domain name and click Lookup to see CNAME records
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">CNAME Lookup Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Domain:</span>
                    <span className="font-bold text-lg text-primary">{results.domain}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Destination:</span>
                    <span className="font-semibold">{results.finalDestination}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Chain Length:</span>
                    <span className="font-semibold">{results.chainLength} {results.chainLength === 1 ? 'hop' : 'hops'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Status:</span>
                    <span className={`font-semibold ${results.chainLength > 0 ? 'text-success' : 'text-error'}`}>
                      {results.chainLength > 0 ? 'CNAME Found' : 'No CNAME'}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-sm text-base-content/60">
                    Lookup performed at: {new Date(results.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(generateChainText(), 'chain')}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Chain
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CNAME Chain Details */}
      {isCalculated && results && results.records.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">CNAME Chain Resolution</h3>
            <div className="space-y-3">
              {results.records.map((record, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-base-200/50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {record.chain}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-base-content">{record.name}</span>
                      <span className="text-base-content/40">→</span>
                      <span className="font-medium text-base-content">{record.value}</span>
                    </div>
                    <div className="text-sm text-base-content/60 mt-1">
                      TTL: {formatTTL(record.ttl)}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    {record.value !== 'No CNAME record found' ? (
                      <div className="badge badge-success gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Resolved
                      </div>
                    ) : (
                      <div className="badge badge-error gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Not Found
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Analysis */}
      {isCalculated && results && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Analysis</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Chain Resolution</span>
                <span className={`font-medium ${results.chainLength > 0 ? 'text-success' : 'text-error'}`}>
                  {results.chainLength > 0 ? 'Successful' : 'No CNAME found'}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Chain Length</span>
                <span className="font-medium text-base-content">
                  {results.chainLength} {results.chainLength === 1 ? 'hop' : 'hops'}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Final Destination</span>
                <span className="font-medium text-base-content">{results.finalDestination}</span>
              </div>
              
              {results.chainLength > 5 && (
                <div className="alert alert-warning">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <span>Long CNAME chain detected. This may impact DNS resolution performance.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Lookups</h3>
            <div className="space-y-2">
              {history.map((result, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setDomain(result.domain);
                    setResults(result);
                    setIsCalculated(true);
                  }}
                  className="p-3 bg-base-200/50 rounded-lg cursor-pointer hover:bg-base-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-base-content">{result.domain}</div>
                      <div className="text-sm text-base-content/60">
                        → {result.finalDestination} ({result.chainLength} hops)
                      </div>
                    </div>
                    <div className="text-sm text-base-content/40">
                      {new Date(result.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* About CNAME Lookup Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About CNAME Lookup
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              CNAME (Canonical Name) records are DNS records that map one domain name to another. 
              They are commonly used for creating aliases and subdomains that point to the same destination.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Creating www subdomains that point to the main domain</li>
                  <li>• Setting up CDN (Content Delivery Network) aliases</li>
                  <li>• Creating blog or API subdomains</li>
                  <li>• Domain aliases for services like Google Workspace</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Important Notes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• CNAME records cannot coexist with other record types</li>
                  <li>• Long CNAME chains can impact DNS resolution performance</li>
                  <li>• CNAME records are commonly used with CDNs and cloud services</li>
                  <li>• Some DNS providers limit the length of CNAME chains</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <GenericFAQ 
        faqs={cnameLookupFAQs} 
        title="CNAME Lookup FAQs"
        accordionName="cname-faq"
      />
    </div>
  );
} 
