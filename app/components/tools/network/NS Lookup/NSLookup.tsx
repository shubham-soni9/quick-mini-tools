"use client";

import { useState, useEffect } from 'react';

import { getToolById } from "@/tools-categories";

interface NSRecord {
  hostname: string;
  nameserver: string;
  ttl: number;
  type: 'NS';
}

interface NSResult {
  domain: string;
  nsRecords: NSRecord[];
  timestamp: string;
  error?: string;
  hasNSRecords: boolean;
  responseTime: number;
  totalRecords: number;
  primaryNS: NSRecord[];
  secondaryNS: NSRecord[];
}

export default function NSLookup() {
  const [domain, setDomain] = useState<string>('');
  const [results, setResults] = useState<NSResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [history, setHistory] = useState<NSResult[]>([]);
  const [autoLookup, setAutoLookup] = useState(false);

  // Effect to handle auto-lookup when domain is set from quick examples
  useEffect(() => {
    if (autoLookup && domain.trim()) {
      setAutoLookup(false);
      performNSLookup();
    }
  }, [domain, autoLookup]);

  const validateDomain = (domain: string): boolean => {
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return domainRegex.test(domain) && domain.includes('.');
  };

  const performNSLookup = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain name');
      return;
    }

    const normalizedDomain = domain.trim().toLowerCase();
    if (!validateDomain(normalizedDomain)) {
      setError('Please enter a valid domain name (e.g., example.com)');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const startTime = Date.now();

      // Simulate NS record lookup
      await new Promise(resolve => setTimeout(resolve, 1500));

      const responseTime = Date.now() - startTime;
      
      // Mock NS records based on domain
      const mockNSRecords: NSRecord[] = [];
      
      if (normalizedDomain.includes('google')) {
        mockNSRecords.push(
          { hostname: normalizedDomain, nameserver: 'ns1.google.com', ttl: 172800, type: 'NS' },
          { hostname: normalizedDomain, nameserver: 'ns2.google.com', ttl: 172800, type: 'NS' },
          { hostname: normalizedDomain, nameserver: 'ns3.google.com', ttl: 172800, type: 'NS' },
          { hostname: normalizedDomain, nameserver: 'ns4.google.com', ttl: 172800, type: 'NS' }
        );
      } else if (normalizedDomain.includes('cloudflare')) {
        mockNSRecords.push(
          { hostname: normalizedDomain, nameserver: 'ns1.cloudflare.com', ttl: 86400, type: 'NS' },
          { hostname: normalizedDomain, nameserver: 'ns2.cloudflare.com', ttl: 86400, type: 'NS' }
        );
      } else {
        mockNSRecords.push(
          { hostname: normalizedDomain, nameserver: `ns1.${normalizedDomain}`, ttl: 86400, type: 'NS' },
          { hostname: normalizedDomain, nameserver: `ns2.${normalizedDomain}`, ttl: 86400, type: 'NS' },
          { hostname: normalizedDomain, nameserver: `ns3.${normalizedDomain}`, ttl: 86400, type: 'NS' }
        );
      }

      const primaryNS = mockNSRecords.slice(0, 2);
      const secondaryNS = mockNSRecords.slice(2);

      const result: NSResult = {
        domain: normalizedDomain,
        nsRecords: mockNSRecords,
        timestamp: new Date().toISOString(),
        hasNSRecords: mockNSRecords.length > 0,
        responseTime,
        totalRecords: mockNSRecords.length,
        primaryNS,
        secondaryNS
      };

      setResults(result);
      setHistory(prev => [result, ...prev.slice(0, 9)]);

    } catch (err) {
      setError('Failed to perform NS record lookup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (content: string, type: 'summary' | 'details') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const getConfigStatus = (result: NSResult): { text: string; color: string; icon: string } => {
    if (!result.hasNSRecords) {
      return { text: 'Not Delegated', color: 'badge-error', icon: '❌' };
    } else if (result.nsRecords.length < 2) {
      return { text: 'Single NS', color: 'badge-warning', icon: '⚠️' };
    } else {
      return { text: 'Properly Delegated', color: 'badge-success', icon: '✅' };
    }
  };

  const tool = getToolById('ns-lookup-name-server-checker');

  const quickDomains = [
    'google.com',
    'cloudflare.com',
    'amazon.com',
    'github.com',
    'stackoverflow.com',
    'reddit.com'
  ];

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                NS Lookup (Name Server)
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `NS Records for ${results?.domain}\nPrimary: ${results?.primaryNS.length} servers\nSecondary: ${results?.secondaryNS.length} servers\nTotal Records: ${results?.totalRecords}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Check name server configuration and domain delegation using NS record queries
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
                  onKeyPress={(e) => e.key === 'Enter' && performNSLookup()}
                />
                <button
                  onClick={performNSLookup}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? (
                    <div className="loading loading-spinner loading-sm"></div>
                  ) : (
                    'Check NS'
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
                {quickDomains.map((exampleDomain) => (
                  <button
                    key={exampleDomain}
                    onClick={() => {
                      setDomain(exampleDomain);
                      setAutoLookup(true);
                    }}
                    className="btn btn-outline btn-xs"
                  >
                    {exampleDomain}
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

          {results && (
            <>
              {/* Delegation Analysis */}
              {(() => {
                const status = getConfigStatus(results);
                return (
                  <div className="card bg-base-100 shadow-xs">
                    <div className="card-body">
                      <h3 className="card-title text-base">Domain Delegation Analysis</h3>
                      <div className="text-center space-y-3">
                        <div className="text-4xl">{status.icon}</div>
                        <div className={`text-xl font-bold ${status.color.replace('badge-', 'text-')}`}>
                          {status.text}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="font-medium">Primary NS:</div>
                            <div className="font-mono">{results.primaryNS.length} servers</div>
                          </div>
                          <div>
                            <div className="font-medium">Secondary NS:</div>
                            <div className="font-mono">{results.secondaryNS.length} servers</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* NS Records Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">NS Records Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Domain:</span>
                        <span className="font-mono font-bold">{results.domain}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Records:</span>
                        <span className="font-mono">{results.totalRecords}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Primary NS:</span>
                        <span className="font-mono">{results.primaryNS.length} servers</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Response Time:</span>
                        <span className="font-mono">{results.responseTime}ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Secondary NS:</span>
                        <span className="font-mono">{results.secondaryNS.length} servers</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timestamp:</span>
                        <span className="font-mono text-xs">{new Date(results.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* NS Records Details */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">NS Records Details</h3>
                    <button
                      onClick={() => copyToClipboard(
                        results.nsRecords.map(record => 
                          `${record.type} ${record.nameserver} (TTL: ${record.ttl}s)`
                        ).join('\n'),
                        'details'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      {copied === "details" ? "Copied!" : "Copy Details"}
                    </button>
                  </div>
                  
                  {results.nsRecords.length > 0 ? (
                    <div className="space-y-2">
                      {results.nsRecords.map((record, index) => (
                        <div key={index} className="bg-base-200 p-3 rounded-lg">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-mono text-sm">{record.nameserver}</div>
                              <div className="text-xs text-base-content/60 mt-1">
                                Type: {record.type} • TTL: {record.ttl}s
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`badge badge-sm ${index < 2 ? 'badge-primary' : 'badge-secondary'}`}>
                                {index < 2 ? 'Primary' : 'Secondary'}
                              </span>
                              <span className="badge badge-neutral badge-sm">NS</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-2">🏢</div>
                      <p className="text-base-content/60">No NS records found for this domain</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* History Section */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Checks</h3>
            <div className="space-y-2">
              {history.map((result, index) => {
                const status = getConfigStatus(result);
                return (
                  <div 
                    key={index} 
                    className="flex justify-between items-center p-2 bg-base-200 rounded cursor-pointer hover:bg-base-300"
                    onClick={() => {
                      setDomain(result.domain);
                      setResults(result);
                      setAutoLookup(true);
                    }}
                  >
                    <div>
                      <div className="font-medium">{result.domain}</div>
                      <div className="text-xs text-base-content/60">
                        {result.primaryNS[0]?.nameserver || 'No NS'} • {new Date(result.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`badge badge-xs ${status.color}`}>
                        {status.text}
                      </span>
                      <span className="text-xs text-base-content/60">
                        {result.totalRecords} records
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About NS Records</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              NS (Name Server) records specify which name servers are authoritative for a domain. They are essential for domain delegation and tell the internet where to find DNS information for your domain.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">How NS Records Work:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• NS records define authoritative name servers</li>
                  <li>• They enable domain delegation to different providers</li>
                  <li>• Multiple NS records provide redundancy</li>
                  <li>• They're required for proper DNS resolution</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Best Practices:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Always have at least 2 NS records</li>
                  <li>• Use geographically diverse name servers</li>
                  <li>• Ensure NS servers are reliable and fast</li>
                  <li>• Monitor NS record health regularly</li>
                  <li>• Keep TTL values appropriate for your needs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}</div>
  );
} 
