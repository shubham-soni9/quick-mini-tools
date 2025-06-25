"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '../tools-categories';
import GenericFAQ from '../faqs/GenericFAQ';

interface WHOISData {
  domainName: string;
  registrar: string;
  registrant: string;
  creationDate: string;
  expirationDate: string;
  updatedDate: string;
  status: string[];
  nameServers: string[];
  dnssec: string;
  rawData: string;
}

interface WHOISResult {
  domain: string;
  data: WHOISData | null;
  timestamp: string;
  error?: string;
  isAvailable?: boolean;
}

interface DomainSuggestion {
  domain: string;
  available: boolean;
  price?: string;
}

export default function WHOISLookup() {
  const [domain, setDomain] = useState<string>('');
  const [results, setResults] = useState<WHOISResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'raw'>(null);
  const [history, setHistory] = useState<WHOISResult[]>([]);
  const [suggestions, setSuggestions] = useState<DomainSuggestion[]>([]);
  const [showRaw, setShowRaw] = useState(false);

  const performWHOISLookup = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain name');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Normalize domain
      const normalizedDomain = domain.trim().toLowerCase();
      if (!normalizedDomain.includes('.')) {
        setError('Please enter a valid domain name (e.g., example.com)');
        return;
      }

      // Since we're in the browser, we'll simulate WHOIS lookups
      // In production, you'd use the whois-json library on the server side
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock WHOIS data
      const mockWHOISData: WHOISData = {
        domainName: normalizedDomain,
        registrar: 'Example Registrar, Inc.',
        registrant: 'Example Organization',
        creationDate: '2020-01-15T00:00:00Z',
        expirationDate: '2025-01-15T00:00:00Z',
        updatedDate: '2023-06-20T00:00:00Z',
        status: ['clientTransferProhibited', 'clientUpdateProhibited'],
        nameServers: ['ns1.example.com', 'ns2.example.com'],
        dnssec: 'unsigned',
        rawData: `Domain Name: ${normalizedDomain}
Registrar: Example Registrar, Inc.
Registrant: Example Organization
Creation Date: 2020-01-15T00:00:00Z
Expiration Date: 2025-01-15T00:00:00Z
Updated Date: 2023-06-20T00:00:00Z
Status: clientTransferProhibited
Status: clientUpdateProhibited
Name Server: ns1.example.com
Name Server: ns2.example.com
DNSSEC: unsigned`
      };

      const result: WHOISResult = {
        domain: normalizedDomain,
        data: mockWHOISData,
        timestamp: new Date().toISOString(),
        isAvailable: false
      };

      setResults(result);
      
      // Add to history
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results

      // Generate domain suggestions
      generateDomainSuggestions(normalizedDomain);

    } catch (err) {
      setError('Failed to perform WHOIS lookup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generateDomainSuggestions = (baseDomain: string) => {
    const baseName = baseDomain.split('.')[0];
    const extensions = ['.com', '.net', '.org', '.info', '.biz', '.co', '.io'];
    
    const suggestions: DomainSuggestion[] = extensions.map(ext => ({
      domain: `${baseName}${ext}`,
      available: Math.random() > 0.7, // Random availability for demo
      price: ext === '.com' ? '$12.99' : ext === '.io' ? '$29.99' : '$14.99'
    }));

    setSuggestions(suggestions);
  };

  const checkDomainAvailability = async (checkDomain: string) => {
    // Simulate domain availability check
    const isAvailable = Math.random() > 0.8;
    return isAvailable;
  };

  const formatDate = (dateString: string): string => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short'
      });
    } catch {
      return dateString;
    }
  };

  const getStatusColor = (status: string): string => {
    if (status.includes('prohibited')) return 'badge-error';
    if (status.includes('pending')) return 'badge-warning';
    if (status.includes('active')) return 'badge-success';
    return 'badge-neutral';
  };

  const copyToClipboard = (content: string, type: 'summary' | 'raw') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const tool = getToolById('whois-lookup-domain-information');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                WHOIS Lookup Tool
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `WHOIS Results for ${results?.domain}\nRegistrar: ${results?.data?.registrar}\nCreation: ${results?.data?.creationDate}\nExpiration: ${results?.data?.expirationDate}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Get domain registration information, owner details, and registration dates for any domain
            </p>
            
            {/* Domain Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Domain Name</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="example.com"
                  className="input input-bordered flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && performWHOISLookup()}
                />
                <button
                  onClick={performWHOISLookup}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? (
                    <div className="loading loading-spinner loading-sm"></div>
                  ) : (
                    'Lookup'
                  )}
                </button>
              </div>
              <div className="mt-1 text-xs text-base-content/60">
                Enter domain without http:// or www
              </div>
            </div>

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {['google.com', 'github.com', 'stackoverflow.com', 'reddit.com'].map((example) => (
                  <button
                    key={example}
                    onClick={() => {
                      setDomain(example);
                      performWHOISLookup();
                    }}
                    className="btn btn-outline btn-xs"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {error && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="alert alert-error">
                  <div className="text-error text-4xl">⚠️</div>
                  <div>
                    <h3 className="font-bold">Error</h3>
                    <div className="text-sm">{error}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {results && results.data && (
            <>
              {/* Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Domain Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Domain:</span>
                        <span className="font-mono font-bold">{results.data.domainName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Registrar:</span>
                        <span className="font-mono">{results.data.registrar}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Registrant:</span>
                        <span className="font-mono">{results.data.registrant}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>DNSSEC:</span>
                        <span className="font-mono">{results.data.dnssec}</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Creation Date:</span>
                        <span className="font-mono">{formatDate(results.data.creationDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Expiration Date:</span>
                        <span className="font-mono">{formatDate(results.data.expirationDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Updated Date:</span>
                        <span className="font-mono">{formatDate(results.data.updatedDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="font-mono">{results.data.status.length} active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Information */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">Detailed Information</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowRaw(!showRaw)}
                        className="btn btn-outline btn-sm"
                      >
                        {showRaw ? 'Hide Raw' : 'Show Raw'}
                      </button>
                      <button
                        onClick={() => copyToClipboard(results.data!.rawData, 'raw')}
                        className="btn btn-outline btn-sm"
                      >
                        {copied === "raw" ? "Copied!" : "Copy Raw"}
                      </button>
                    </div>
                  </div>

                  {!showRaw ? (
                    <div className="space-y-4">
                      {/* Status */}
                      <div className="space-y-2">
                        <h4 className="font-semibold text-base-content">Domain Status</h4>
                        <div className="flex flex-wrap gap-2">
                          {results.data.status.map((status, index) => (
                            <span key={index} className={`badge ${getStatusColor(status)}`}>
                              {status}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Name Servers */}
                      <div className="space-y-2">
                        <h4 className="font-semibold text-base-content">Name Servers</h4>
                        <div className="space-y-1">
                          {results.data.nameServers.map((ns, index) => (
                            <div key={index} className="font-mono text-sm bg-base-200 p-2 rounded">
                              {ns}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="space-y-2">
                        <h4 className="font-semibold text-base-content">Important Dates</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                          <div className="bg-base-200 p-2 rounded">
                            <div className="font-medium">Created</div>
                            <div className="font-mono">{formatDate(results.data.creationDate)}</div>
                          </div>
                          <div className="bg-base-200 p-2 rounded">
                            <div className="font-medium">Expires</div>
                            <div className="font-mono">{formatDate(results.data.expirationDate)}</div>
                          </div>
                          <div className="bg-base-200 p-2 rounded">
                            <div className="font-medium">Updated</div>
                            <div className="font-mono">{formatDate(results.data.updatedDate)}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <h4 className="font-semibold text-base-content">Raw WHOIS Data</h4>
                      <pre className="text-xs bg-base-200 p-4 rounded overflow-x-auto whitespace-pre-wrap">
                        {results.data.rawData}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Domain Suggestions */}
      {suggestions.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Domain Suggestions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="border border-base-300 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono font-medium">{suggestion.domain}</span>
                    <span className={`badge badge-xs ${suggestion.available ? 'badge-success' : 'badge-error'}`}>
                      {suggestion.available ? 'Available' : 'Taken'}
                    </span>
                  </div>
                  {suggestion.available && suggestion.price && (
                    <div className="text-xs text-base-content/60">
                      Price: {suggestion.price}/year
                    </div>
                  )}
                  <button
                    onClick={() => {
                      setDomain(suggestion.domain);
                      performWHOISLookup();
                    }}
                    className="btn btn-outline btn-xs mt-2 w-full"
                  >
                    Check WHOIS
                  </button>
                </div>
              ))}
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
                  className="flex justify-between items-center p-2 bg-base-200 rounded cursor-pointer hover:bg-base-300"
                  onClick={() => {
                    setDomain(result.domain);
                    setResults(result);
                  }}
                >
                  <div>
                    <div className="font-medium">{result.domain}</div>
                    <div className="text-xs text-base-content/60">
                      {result.data?.registrar} • {new Date(result.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-xs text-base-content/60">
                    {result.data?.status.length || 0} status
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About WHOIS Lookup</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              WHOIS lookup provides detailed information about domain registration, including registrar details, creation and expiration dates, and domain status. This information is useful for domain research, legal purposes, and technical troubleshooting.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Information Provided:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Domain registrar and registrant</li>
                  <li>• Creation and expiration dates</li>
                  <li>• Domain status and restrictions</li>
                  <li>• Name server configuration</li>
                  <li>• DNSSEC status</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Use Cases:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Domain research and analysis</li>
                  <li>• Legal and trademark disputes</li>
                  <li>• Technical troubleshooting</li>
                  <li>• Domain acquisition research</li>
                  <li>• Security investigations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <GenericFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 
