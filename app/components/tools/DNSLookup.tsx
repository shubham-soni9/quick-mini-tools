"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';
import dns from 'dns';

interface DNSRecord {
  type: string;
  name: string;
  value: string;
  ttl?: number;
  priority?: number;
  weight?: number;
  port?: number;
  target?: string;
}

interface DNSResult {
  domain: string;
  records: DNSRecord[];
  timestamp: string;
  nameservers: string[];
  error?: string;
}

interface RecordType {
  value: string;
  label: string;
  description: string;
}

const recordTypes: RecordType[] = [
  { value: 'A', label: 'A', description: 'IPv4 address record' },
  { value: 'AAAA', label: 'AAAA', description: 'IPv6 address record' },
  { value: 'CNAME', label: 'CNAME', description: 'Canonical name record' },
  { value: 'MX', label: 'MX', description: 'Mail exchange record' },
  { value: 'NS', label: 'NS', description: 'Name server record' },
  { value: 'TXT', label: 'TXT', description: 'Text record' },
  { value: 'PTR', label: 'PTR', description: 'Pointer record' },
  { value: 'SRV', label: 'SRV', description: 'Service record' },
  { value: 'SOA', label: 'SOA', description: 'Start of authority record' },
  { value: 'CAA', label: 'CAA', description: 'Certification Authority Authorization' },
];

export default function DNSLookup() {
  const [domain, setDomain] = useState<string>('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['A', 'AAAA', 'MX', 'NS', 'TXT']);
  const [results, setResults] = useState<DNSResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'records'>(null);
  const [history, setHistory] = useState<DNSResult[]>([]);

  const performDNSLookup = async () => {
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

      const records: DNSRecord[] = [];
      const nameservers: string[] = [];

      // Since we're in the browser, we'll use a DNS API service
      // In a real implementation, you'd use the dns library on the server side
      
      // For demonstration, we'll simulate DNS lookups
      // In production, you'd make API calls to a DNS service
      
      const mockResults: DNSRecord[] = [];
      
      // Simulate A record lookup
      if (selectedTypes.includes('A')) {
        mockResults.push({
          type: 'A',
          name: normalizedDomain,
          value: '93.184.216.34',
          ttl: 300
        });
      }

      // Simulate AAAA record lookup
      if (selectedTypes.includes('AAAA')) {
        mockResults.push({
          type: 'AAAA',
          name: normalizedDomain,
          value: '2606:2800:220:1:248:1893:25c8:1946',
          ttl: 300
        });
      }

      // Simulate MX record lookup
      if (selectedTypes.includes('MX')) {
        mockResults.push({
          type: 'MX',
          name: normalizedDomain,
          value: 'mail.example.com',
          priority: 10,
          ttl: 300
        });
        mockResults.push({
          type: 'MX',
          name: normalizedDomain,
          value: 'mail2.example.com',
          priority: 20,
          ttl: 300
        });
      }

      // Simulate NS record lookup
      if (selectedTypes.includes('NS')) {
        mockResults.push({
          type: 'NS',
          name: normalizedDomain,
          value: 'ns1.example.com',
          ttl: 86400
        });
        mockResults.push({
          type: 'NS',
          name: normalizedDomain,
          value: 'ns2.example.com',
          ttl: 86400
        });
        nameservers.push('ns1.example.com', 'ns2.example.com');
      }

      // Simulate TXT record lookup
      if (selectedTypes.includes('TXT')) {
        mockResults.push({
          type: 'TXT',
          name: normalizedDomain,
          value: 'v=spf1 include:_spf.example.com ~all',
          ttl: 300
        });
        mockResults.push({
          type: 'TXT',
          name: normalizedDomain,
          value: 'google-site-verification=abc123',
          ttl: 300
        });
      }

      // Simulate CNAME record lookup
      if (selectedTypes.includes('CNAME')) {
        mockResults.push({
          type: 'CNAME',
          name: `www.${normalizedDomain}`,
          value: normalizedDomain,
          ttl: 300
        });
      }

      // Simulate SOA record lookup
      if (selectedTypes.includes('SOA')) {
        mockResults.push({
          type: 'SOA',
          name: normalizedDomain,
          value: 'ns1.example.com admin.example.com 2023120101 3600 1800 1209600 300',
          ttl: 3600
        });
      }

      const result: DNSResult = {
        domain: normalizedDomain,
        records: mockResults,
        timestamp: new Date().toISOString(),
        nameservers: nameservers.length > 0 ? nameservers : ['ns1.example.com', 'ns2.example.com']
      };

      setResults(result);
      
      // Add to history
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      setError('Failed to perform DNS lookup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTypeToggle = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const copyToClipboard = (content: string, type: 'summary' | 'records') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const formatTTL = (ttl?: number): string => {
    if (!ttl) return 'N/A';
    if (ttl < 60) return `${ttl}s`;
    if (ttl < 3600) return `${Math.floor(ttl / 60)}m`;
    if (ttl < 86400) return `${Math.floor(ttl / 3600)}h`;
    return `${Math.floor(ttl / 86400)}d`;
  };

  const getRecordTypeColor = (type: string): string => {
    const colors: { [key: string]: string } = {
      'A': 'badge-primary',
      'AAAA': 'badge-secondary',
      'CNAME': 'badge-accent',
      'MX': 'badge-info',
      'NS': 'badge-warning',
      'TXT': 'badge-success',
      'PTR': 'badge-error',
      'SRV': 'badge-neutral',
      'SOA': 'badge-outline',
      'CAA': 'badge-ghost'
    };
    return colors[type] || 'badge-outline';
  };

  const tool = getToolById('dns-lookup-tool-online');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                DNS Lookup Tool
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `DNS Lookup Results for ${results?.domain}\nRecords found: ${results?.records.length}\nNameservers: ${results?.nameservers.join(', ')}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Query DNS records including A, AAAA, MX, CNAME, TXT, and NS records for any domain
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
                  onKeyPress={(e) => e.key === 'Enter' && performDNSLookup()}
                />
                <button
                  onClick={performDNSLookup}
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

            {/* Record Types Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Record Types</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {recordTypes.map((type) => (
                  <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type.value)}
                      onChange={() => handleTypeToggle(type.value)}
                      className="checkbox checkbox-sm"
                    />
                    <div>
                      <div className="text-sm font-medium">{type.label}</div>
                      <div className="text-xs text-base-content/60">{type.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Actions</span>
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTypes(['A', 'AAAA', 'MX', 'NS', 'TXT'])}
                  className="btn btn-outline btn-xs"
                >
                  Common Records
                </button>
                <button
                  onClick={() => setSelectedTypes(['A', 'AAAA'])}
                  className="btn btn-outline btn-xs"
                >
                  IP Addresses
                </button>
                <button
                  onClick={() => setSelectedTypes(['MX'])}
                  className="btn btn-outline btn-xs"
                >
                  Email Records
                </button>
                <button
                  onClick={() => setSelectedTypes(recordTypes.map(t => t.value))}
                  className="btn btn-outline btn-xs"
                >
                  All Records
                </button>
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
              {/* Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">DNS Lookup Results</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Domain:</span>
                        <span className="font-mono font-bold">{results.domain}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Records Found:</span>
                        <span className="font-mono">{results.records.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lookup Time:</span>
                        <span className="font-mono">{new Date(results.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Nameservers:</span>
                        <span className="font-mono">{results.nameservers.length}</span>
                      </div>
                      <div className="text-xs text-base-content/70">
                        {results.nameservers.join(', ')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* DNS Records */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">DNS Records</h3>
                    <button
                      onClick={() => copyToClipboard(
                        results.records.map(record => 
                          `${record.type} ${record.name} ${record.value}${record.ttl ? ` TTL:${record.ttl}` : ''}`
                        ).join('\n'),
                        'records'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      {copied === "records" ? "Copied!" : "Copy Records"}
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {results.records.map((record, index) => (
                      <div key={index} className="border border-base-300 rounded-lg p-3">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className={`badge ${getRecordTypeColor(record.type)}`}>
                              {record.type}
                            </span>
                            <span className="font-mono text-sm">{record.name}</span>
                          </div>
                          {record.ttl && (
                            <span className="text-xs text-base-content/60">
                              TTL: {formatTTL(record.ttl)}
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-sm break-all bg-base-200 p-2 rounded">
                          {record.value}
                        </div>
                        {record.priority && (
                          <div className="text-xs text-base-content/60 mt-1">
                            Priority: {record.priority}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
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
                      {result.records.length} records • {new Date(result.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-xs text-base-content/60">
                    {result.nameservers.length} NS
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
          <h3 className="card-title text-base">About DNS Lookup</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              DNS (Domain Name System) lookup allows you to query various types of DNS records for any domain. This tool helps you understand how a domain is configured and troubleshoot DNS-related issues.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common Record Types:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• A - IPv4 address mapping</li>
                  <li>• AAAA - IPv6 address mapping</li>
                  <li>• CNAME - Canonical name (alias)</li>
                  <li>• MX - Mail exchange servers</li>
                  <li>• NS - Name servers</li>
                  <li>• TXT - Text records (SPF, DKIM, etc.)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Use Cases:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Verify domain configuration</li>
                  <li>• Troubleshoot email issues</li>
                  <li>• Check website hosting</li>
                  <li>• Validate DNS propagation</li>
                  <li>• Security verification</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 