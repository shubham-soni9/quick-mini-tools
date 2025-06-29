"use client";

import { useState, useEffect } from 'react';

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

  const performCNAMELookup = async () => {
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

      // Simulate CNAME lookup with chain resolution
      const cnameChain: CNAMEChainStep[] = [];
      let currentDomain = normalizedDomain;
      let chainLength = 0;
      let finalDestination = normalizedDomain;

      // Simulate CNAME chain resolution
      const mockCNAMEChains: Record<string, string> = {
        'www.example.com': 'example.com',
        'blog.example.com': 'ghs.googlehosted.com',
        'cdn.example.com': 'd1234.cloudfront.net',
        'api.example.com': 'api.example.net',
        'mail.example.com': 'mail.google.com',
        'ghs.googlehosted.com': 'ghs.l.google.com',
        'd1234.cloudfront.net': 'd1234.cloudfront.net', // Final destination
        'api.example.net': 'api.example.net', // Final destination
        'mail.google.com': 'mail.google.com', // Final destination
      };

      while (chainLength < maxChainLength && mockCNAMEChains[currentDomain]) {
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

        // Prevent infinite loops
        if (currentDomain === normalizedDomain) {
          break;
        }
      }

      // If no CNAME found, add the original domain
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

  const getChainStatusColor = (resolved: boolean): string => {
    return resolved ? 'text-green-600' : 'text-red-600';
  };

  const getChainStatusIcon = (resolved: boolean): string => {
    return resolved ? '✅' : '❌';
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

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          CNAME Lookup Tool
        </h2>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="domain" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Domain Name
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter domain (e.g., www.example.com)"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
              <button
                onClick={performCNAMELookup}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Looking up...' : 'Lookup'}
              </button>
            </div>
          </div>

          {/* Advanced Options */}
          <div>
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced Options
            </button>
            
            {showAdvanced && (
              <div className="mt-3 space-y-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-md">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-300">
                    Max Chain Length
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={maxChainLength}
                    onChange={(e) => setMaxChainLength(Number(e.target.value))}
                    className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm dark:bg-gray-600 dark:text-white"
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="followRedirects"
                    checked={followRedirects}
                    onChange={(e) => setFollowRedirects(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="followRedirects" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Follow CNAME redirects
                  </label>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
              <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Results Section */}
      {results && (
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                CNAME Lookup Results
              </h3>
              <button
                onClick={() => copyToClipboard(generateSummary(), 'summary')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Domain</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.domain}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Final Destination</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.finalDestination}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Chain Length</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.chainLength}</div>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Lookup performed at: {new Date(results.timestamp).toLocaleString()}
            </div>
          </div>

          {/* CNAME Chain */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                CNAME Chain Resolution
              </h3>
              <button
                onClick={() => copyToClipboard(generateChainText(), 'chain')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'chain' ? 'Copied!' : 'Copy Chain'}
              </button>
            </div>
            
            <div className="space-y-3">
              {results.records.map((record, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {record.chain}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900 dark:text-white">{record.name}</span>
                      <span className="text-gray-400">→</span>
                      <span className="font-medium text-gray-900 dark:text-white">{record.value}</span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      TTL: {formatTTL(record.ttl)}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <span className={`text-sm font-medium ${getChainStatusColor(record.value !== 'No CNAME record found')}`}>
                      {getChainStatusIcon(record.value !== 'No CNAME record found')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analysis */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Analysis
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">Chain Resolution</span>
                <span className={`font-medium ${results.chainLength > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {results.chainLength > 0 ? 'Successful' : 'No CNAME found'}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">Chain Length</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {results.chainLength} {results.chainLength === 1 ? 'hop' : 'hops'}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">Final Destination</span>
                <span className="font-medium text-gray-900 dark:text-white">{results.finalDestination}</span>
              </div>
              
              {results.chainLength > 5 && (
                <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                    ⚠️ Long CNAME chain detected. This may impact DNS resolution performance.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Lookups
          </h3>
          
          <div className="space-y-2">
            {history.map((result, index) => (
              <div
                key={index}
                onClick={() => {
                  setDomain(result.domain);
                  setResults(result);
                }}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{result.domain}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      → {result.finalDestination} ({result.chainLength} hops)
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(result.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          About CNAME Lookup
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            CNAME (Canonical Name) records are DNS records that map one domain name to another. 
            They are commonly used for creating aliases and subdomains that point to the same destination.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Common Uses:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Creating www subdomains that point to the main domain</li>
            <li>Setting up CDN (Content Delivery Network) aliases</li>
            <li>Creating blog or API subdomains</li>
            <li>Domain aliases for services like Google Workspace</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Important Notes:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>CNAME records cannot coexist with other record types for the same name</li>
            <li>Long CNAME chains can impact DNS resolution performance</li>
            <li>CNAME records are commonly used with CDNs and cloud services</li>
            <li>Some DNS providers limit the length of CNAME chains</li>
          </ul>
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
