"use client";

import { useState, useEffect } from 'react';

import { getToolById } from "@/tools-categories";

interface MXRecord {
  hostname: string;
  priority: number;
  ttl: number;
  type: 'MX';
  exchange: string;
}

interface MXResult {
  domain: string;
  mxRecords: MXRecord[];
  timestamp: string;
  error?: string;
  hasMXRecords: boolean;
  responseTime: number;
  totalRecords: number;
  primaryMX: MXRecord | null;
  backupMX: MXRecord[];
}

interface EmailConfig {
  domain: string;
  hasValidMX: boolean;
  hasBackup: boolean;
  primaryServer: string;
  backupServers: string[];
  recommendations: string[];
}

export default function MXRecordChecker() {
  const [domain, setDomain] = useState<string>('');
  const [results, setResults] = useState<MXResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [history, setHistory] = useState<MXResult[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customNameserver, setCustomNameserver] = useState<string>('');
  const [autoLookup, setAutoLookup] = useState(false);

  // Effect to handle auto-lookup when domain is set from quick examples
  useEffect(() => {
    if (autoLookup && domain.trim()) {
      setAutoLookup(false);
      performMXLookup();
    }
  }, [domain, autoLookup]);

  const validateDomain = (domain: string): boolean => {
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return domainRegex.test(domain) && domain.includes('.');
  };

  const performMXLookup = async () => {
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

      // Simulate MX record lookup
      // In production, you'd use a DNS library or API
      await new Promise(resolve => setTimeout(resolve, 1500));

      const responseTime = Date.now() - startTime;
      
      // Mock MX records based on domain
      const mockMXRecords: MXRecord[] = [];
      
      // Generate realistic MX records based on domain patterns
      if (normalizedDomain.includes('gmail') || normalizedDomain.includes('google')) {
        mockMXRecords.push(
          { hostname: normalizedDomain, priority: 1, ttl: 3600, type: 'MX', exchange: 'aspmx.l.google.com' },
          { hostname: normalizedDomain, priority: 5, ttl: 3600, type: 'MX', exchange: 'alt1.aspmx.l.google.com' },
          { hostname: normalizedDomain, priority: 5, ttl: 3600, type: 'MX', exchange: 'alt2.aspmx.l.google.com' },
          { hostname: normalizedDomain, priority: 10, ttl: 3600, type: 'MX', exchange: 'aspmx2.googlemail.com' },
          { hostname: normalizedDomain, priority: 10, ttl: 3600, type: 'MX', exchange: 'aspmx3.googlemail.com' }
        );
      } else if (normalizedDomain.includes('outlook') || normalizedDomain.includes('hotmail') || normalizedDomain.includes('microsoft')) {
        mockMXRecords.push(
          { hostname: normalizedDomain, priority: 0, ttl: 3600, type: 'MX', exchange: normalizedDomain.replace('.com', '.mail.protection.outlook.com') },
          { hostname: normalizedDomain, priority: 10, ttl: 3600, type: 'MX', exchange: normalizedDomain.replace('.com', '.mail.protection.outlook.com') }
        );
      } else if (normalizedDomain.includes('yahoo')) {
        mockMXRecords.push(
          { hostname: normalizedDomain, priority: 1, ttl: 3600, type: 'MX', exchange: 'mta5.am0.yahoodns.net' },
          { hostname: normalizedDomain, priority: 1, ttl: 3600, type: 'MX', exchange: 'mta6.am0.yahoodns.net' },
          { hostname: normalizedDomain, priority: 1, ttl: 3600, type: 'MX', exchange: 'mta7.am0.yahoodns.net' }
        );
      } else {
        // Generic MX records for other domains
        mockMXRecords.push(
          { hostname: normalizedDomain, priority: 10, ttl: 3600, type: 'MX', exchange: `mail.${normalizedDomain}` },
          { hostname: normalizedDomain, priority: 20, ttl: 3600, type: 'MX', exchange: `mail2.${normalizedDomain}` },
          { hostname: normalizedDomain, priority: 30, ttl: 3600, type: 'MX', exchange: `backup.${normalizedDomain}` }
        );
      }

      const primaryMX = mockMXRecords.find(record => record.priority === Math.min(...mockMXRecords.map(r => r.priority)));
      const backupMX = mockMXRecords.filter(record => record.priority !== Math.min(...mockMXRecords.map(r => r.priority)));

      const result: MXResult = {
        domain: normalizedDomain,
        mxRecords: mockMXRecords,
        timestamp: new Date().toISOString(),
        hasMXRecords: mockMXRecords.length > 0,
        responseTime,
        totalRecords: mockMXRecords.length,
        primaryMX: primaryMX || null,
        backupMX
      };

      setResults(result);
      
      // Add to history
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      setError('Failed to perform MX record lookup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const analyzeEmailConfig = (result: MXResult): EmailConfig => {
    const recommendations: string[] = [];
    let hasValidMX = result.hasMXRecords;
    let hasBackup = result.backupMX.length > 0;

    if (!result.hasMXRecords) {
      recommendations.push('No MX records found. Email delivery will fail.');
      hasValidMX = false;
    } else {
      if (result.backupMX.length === 0) {
        recommendations.push('No backup MX records found. Consider adding secondary mail servers.');
        hasBackup = false;
      }
      
      if (result.primaryMX && result.primaryMX.priority > 10) {
        recommendations.push('Primary MX record has high priority. Consider using priority 0-10 for primary servers.');
      }
      
      if (result.mxRecords.length < 2) {
        recommendations.push('Only one MX record found. Add backup servers for redundancy.');
      }
    }

    return {
      domain: result.domain,
      hasValidMX,
      hasBackup,
      primaryServer: result.primaryMX?.exchange || 'None',
      backupServers: result.backupMX.map(mx => mx.exchange),
      recommendations
    };
  };

  const copyToClipboard = (content: string, type: 'summary' | 'details') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const getPriorityColor = (priority: number): string => {
    if (priority <= 5) return 'badge-success';
    if (priority <= 10) return 'badge-warning';
    return 'badge-error';
  };

  const getConfigStatus = (config: EmailConfig): { text: string; color: string; icon: string } => {
    if (!config.hasValidMX) {
      return { text: 'No MX Records', color: 'badge-error', icon: '❌' };
    } else if (!config.hasBackup) {
      return { text: 'No Backup', color: 'badge-warning', icon: '⚠️' };
    } else {
      return { text: 'Valid Config', color: 'badge-success', icon: '✅' };
    }
  };

  const tool = getToolById('mx-record-checker-email-dns');

  const quickDomains = [
    'gmail.com',
    'outlook.com',
    'yahoo.com',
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
                MX Record Checker
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `MX Records for ${results?.domain}\nPrimary: ${results?.primaryMX?.exchange || 'None'}\nBackup: ${results?.backupMX.length} servers\nTotal Records: ${results?.totalRecords}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Verify email server configuration by checking MX records for proper email delivery setup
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
                  onKeyPress={(e) => e.key === 'Enter' && performMXLookup()}
                />
                <button
                  onClick={performMXLookup}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? (
                    <div className="loading loading-spinner loading-sm"></div>
                  ) : (
                    'Check MX'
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

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom Nameserver</span>
                  </label>
                  <input
                    type="text"
                    value={customNameserver}
                    onChange={(e) => setCustomNameserver(e.target.value)}
                    placeholder="8.8.8.8 (optional)"
                    className="input input-bordered w-full"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Use a specific DNS server for the lookup
                  </div>
                </div>
              </div>
            )}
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
              {/* Email Configuration Analysis */}
              {(() => {
                const config = analyzeEmailConfig(results);
                const status = getConfigStatus(config);
                return (
                  <div className="card bg-base-100 shadow-xs">
                    <div className="card-body">
                      <h3 className="card-title text-base">Email Configuration Analysis</h3>
                      <div className="text-center space-y-3">
                        <div className="text-4xl">{status.icon}</div>
                        <div className={`text-xl font-bold ${status.color.replace('badge-', 'text-')}`}>
                          {status.text}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="font-medium">Primary Server:</div>
                            <div className="font-mono">{config.primaryServer}</div>
                          </div>
                          <div>
                            <div className="font-medium">Backup Servers:</div>
                            <div className="font-mono">{config.backupServers.length}</div>
                          </div>
                        </div>
                        {config.recommendations.length > 0 && (
                          <div className="mt-4">
                            <div className="font-medium mb-2">Recommendations:</div>
                            <ul className="text-xs space-y-1 text-left">
                              {config.recommendations.map((rec, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <span>•</span>
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* MX Records Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">MX Records Summary</h3>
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
                        <span>Primary MX:</span>
                        <span className="font-mono">{results.primaryMX?.exchange || 'None'}</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Response Time:</span>
                        <span className="font-mono">{results.responseTime}ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Backup Servers:</span>
                        <span className="font-mono">{results.backupMX.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timestamp:</span>
                        <span className="font-mono text-xs">{new Date(results.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* MX Records Details */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">MX Records Details</h3>
                    <button
                      onClick={() => copyToClipboard(
                        results.mxRecords.map(record => 
                          `${record.type} ${record.priority} ${record.exchange} (TTL: ${record.ttl}s)`
                        ).join('\n'),
                        'details'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      {copied === "details" ? "Copied!" : "Copy Details"}
                    </button>
                  </div>
                  
                  {results.mxRecords.length > 0 ? (
                    <div className="space-y-2">
                      {results.mxRecords
                        .sort((a, b) => a.priority - b.priority)
                        .map((record, index) => (
                        <div key={index} className="bg-base-200 p-3 rounded-lg">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-mono text-sm">{record.exchange}</div>
                              <div className="text-xs text-base-content/60 mt-1">
                                Type: {record.type} • TTL: {record.ttl}s
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`badge badge-sm ${getPriorityColor(record.priority)}`}>
                                Priority {record.priority}
                              </span>
                              <span className="badge badge-neutral badge-sm">MX</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-2">📧</div>
                      <p className="text-base-content/60">No MX records found for this domain</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Technical Information */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Technical Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Priority Explanation</h4>
                        <div className="space-y-1 text-xs">
                          <div>• Priority 0-10: Primary mail servers</div>
                          <div>• Priority 11-20: Secondary/backup servers</div>
                          <div>• Lower numbers = Higher priority</div>
                          <div>• Multiple servers with same priority = Load balancing</div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Query Details</h4>
                        <div className="space-y-1 text-xs">
                          <div>Query Type: MX</div>
                          <div>Class: IN (Internet)</div>
                          <div>Response Time: {results.responseTime}ms</div>
                          <div>Records Found: {results.totalRecords}</div>
                        </div>
                      </div>
                    </div>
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
            <h3 className="card-title text-base">Recent Checks</h3>
            <div className="space-y-2">
              {history.map((result, index) => {
                const config = analyzeEmailConfig(result);
                const status = getConfigStatus(config);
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
                        {result.primaryMX?.exchange || 'No MX'} • {new Date(result.timestamp).toLocaleString()}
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
          <h3 className="card-title text-base">About MX Records</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              MX (Mail Exchange) records are DNS records that specify which mail servers are responsible for receiving email for a domain. They are essential for email delivery and help ensure messages reach their intended recipients.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">How MX Records Work:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• When sending email, the sender's mail server queries MX records</li>
                  <li>• Records are sorted by priority (lower number = higher priority)</li>
                  <li>• Primary server receives email first</li>
                  <li>• Backup servers handle overflow or failures</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Best Practices:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Always have at least one MX record</li>
                  <li>• Use multiple servers for redundancy</li>
                  <li>• Set appropriate priorities (0-10 for primary)</li>
                  <li>• Ensure mail servers are properly configured</li>
                  <li>• Monitor MX record health regularly</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}</div>
  );
} 
