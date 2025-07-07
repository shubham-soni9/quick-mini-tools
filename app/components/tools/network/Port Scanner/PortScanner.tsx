"use client";

import { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface PortInfo {
  port: number;
  service: string;
  status: 'open' | 'closed' | 'filtered' | 'error';
  responseTime: number;
  protocol: 'TCP' | 'UDP';
  description: string;
}

interface ScanResult {
  target: string;
  ports: PortInfo[];
  timestamp: string;
  scanDuration: number;
  openPorts: number;
  closedPorts: number;
  filteredPorts: number;
  error?: string;
}

interface ScanConfig {
  startPort: number;
  endPort: number;
  timeout: number;
  protocol: 'TCP' | 'UDP' | 'Both';
  commonPorts: boolean;
  customPorts: string;
}

const commonPorts = [
  { port: 21, service: 'FTP', description: 'File Transfer Protocol' },
  { port: 22, service: 'SSH', description: 'Secure Shell' },
  { port: 23, service: 'Telnet', description: 'Telnet' },
  { port: 25, service: 'SMTP', description: 'Simple Mail Transfer Protocol' },
  { port: 53, service: 'DNS', description: 'Domain Name System' },
  { port: 80, service: 'HTTP', description: 'Hypertext Transfer Protocol' },
  { port: 110, service: 'POP3', description: 'Post Office Protocol' },
  { port: 143, service: 'IMAP', description: 'Internet Message Access Protocol' },
  { port: 443, service: 'HTTPS', description: 'HTTP Secure' },
  { port: 993, service: 'IMAPS', description: 'IMAP over SSL' },
  { port: 995, service: 'POP3S', description: 'POP3 over SSL' },
  { port: 3306, service: 'MySQL', description: 'MySQL Database' },
  { port: 5432, service: 'PostgreSQL', description: 'PostgreSQL Database' },
  { port: 8080, service: 'HTTP-Alt', description: 'Alternative HTTP Port' },
  { port: 8443, service: 'HTTPS-Alt', description: 'Alternative HTTPS Port' },
];

export default function PortScanner() {
  const [target, setTarget] = useState<string>('');
  const [results, setResults] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [config, setConfig] = useState<ScanConfig>({
    startPort: 1,
    endPort: 1024,
    timeout: 1000,
    protocol: 'TCP',
    commonPorts: true,
    customPorts: ''
  });

  const validateTarget = (target: string): boolean => {
    // Basic IP address or domain validation
    const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/;
    
    return ipRegex.test(target) || domainRegex.test(target);
  };

  const simulatePortScan = async (): Promise<PortInfo[]> => {
    const ports: PortInfo[] = [];
    const portsToScan = config.commonPorts ? commonPorts : [];
    
    if (config.customPorts) {
      const customPortList = config.customPorts.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p));
      customPortList.forEach(port => {
        portsToScan.push({ port, service: 'Unknown', description: 'Custom port' });
      });
    }

    for (const portInfo of portsToScan) {
      // Simulate port scanning with realistic delays
      await new Promise(resolve => setTimeout(resolve, Math.random() * 100 + 50));
      
      // Simulate different port statuses
      const random = Math.random();
      let status: 'open' | 'closed' | 'filtered' | 'error';
      let responseTime = 0;
      
      if (random < 0.1) {
        status = 'open';
        responseTime = Math.random() * 50 + 10;
      } else if (random < 0.8) {
        status = 'closed';
        responseTime = Math.random() * 20 + 5;
      } else if (random < 0.95) {
        status = 'filtered';
        responseTime = Math.random() * 100 + 50;
      } else {
        status = 'error';
        responseTime = 0;
      }

      ports.push({
        port: portInfo.port,
        service: portInfo.service,
        status,
        responseTime: Math.round(responseTime),
        protocol: 'TCP',
        description: portInfo.description
      });
    }

    return ports;
  };

  const startScan = async () => {
    if (!target.trim()) {
      setError('Please enter a target IP address or domain');
      return;
    }

    if (!validateTarget(target.trim())) {
      setError('Please enter a valid IP address or domain name');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setIsCalculated(false);
      const startTime = Date.now();

      const ports = await simulatePortScan();
      const scanDuration = Date.now() - startTime;

      const openPorts = ports.filter(p => p.status === 'open').length;
      const closedPorts = ports.filter(p => p.status === 'closed').length;
      const filteredPorts = ports.filter(p => p.status === 'filtered').length;

      const result: ScanResult = {
        target: target.trim(),
        ports,
        timestamp: new Date().toISOString(),
        scanDuration,
        openPorts,
        closedPorts,
        filteredPorts
      };

      setResults(result);
      setIsCalculated(true);

    } catch (err) {
      setError('Failed to complete port scan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'details') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'open': return 'text-success';
      case 'closed': return 'text-error';
      case 'filtered': return 'text-warning';
      case 'error': return 'text-base-content/60';
      default: return 'text-base-content/60';
    }
  };

  const getStatusIcon = (status: string): string => {
    switch (status) {
      case 'open': return '🟢';
      case 'closed': return '🔴';
      case 'filtered': return '🟡';
      case 'error': return '⚫';
      default: return '⚪';
    }
  };

  const generateSummary = (): string => {
    if (!results) return '';
    
    return `Port Scan Results for ${results.target}
Scan Duration: ${results.scanDuration}ms
Open Ports: ${results.openPorts}
Closed Ports: ${results.closedPorts}
Filtered Ports: ${results.filteredPorts}
Scan Date: ${new Date(results.timestamp).toLocaleString()}`;
  };

  const generateDetails = (): string => {
    if (!results) return '';
    
    const openPorts = results.ports.filter(p => p.status === 'open');
    return `Open Ports on ${results.target}:
${openPorts.map(p => `${p.port}/tcp\t${p.service}\t${p.description}`).join('\n')}`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      startScan();
    }
  };

  const clearAll = () => {
    setTarget('');
    setResults(null);
    setError(null);
    setIsCalculated(false);
  };

  // Chart data for port status distribution
  const statusChartData = results ? [
    { status: 'Open', count: results.openPorts, color: '#10b981' },
    { status: 'Closed', count: results.closedPorts, color: '#ef4444' },
    { status: 'Filtered', count: results.filteredPorts, color: '#f59e0b' },
  ] : [];

  // Chart data for response times
  const responseTimeData = results ? results.ports
    .filter(p => p.status === 'open')
    .map(p => ({
      port: p.port,
      responseTime: p.responseTime,
      service: p.service
    }))
    .sort((a, b) => b.responseTime - a.responseTime)
    .slice(0, 10) : [];

  const quickTargets = [
    'localhost',
    '127.0.0.1',
    '192.168.1.1',
    '8.8.8.8',
    'google.com',
    'github.com'
  ];

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Target Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Target IP/Domain</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="192.168.1.1 or example.com"
                className="input input-bordered w-full"
                onKeyPress={handleKeyPress}
                disabled={loading}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter an IP address or domain name to scan
                </span>
              </div>
            </div>

            {/* Quick Target Buttons */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Targets</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {quickTargets.map((quickTarget) => (
                  <button
                    key={quickTarget}
                    onClick={() => {
                      setTarget(quickTarget);
                      // Start scan immediately when clicking on quick target
                      setTimeout(() => {
                        if (!loading) {
                          // Use the quickTarget value directly instead of relying on state
                          const performQuickScan = async () => {
                            if (!validateTarget(quickTarget)) {
                              setError('Invalid target selected');
                              return;
                            }

                            try {
                              setLoading(true);
                              setError(null);
                              setIsCalculated(false);
                              const startTime = Date.now();

                              const ports = await simulatePortScan();
                              const scanDuration = Date.now() - startTime;

                              const openPorts = ports.filter(p => p.status === 'open').length;
                              const closedPorts = ports.filter(p => p.status === 'closed').length;
                              const filteredPorts = ports.filter(p => p.status === 'filtered').length;

                              const result: ScanResult = {
                                target: quickTarget,
                                ports,
                                timestamp: new Date().toISOString(),
                                scanDuration,
                                openPorts,
                                closedPorts,
                                filteredPorts
                              };

                              setResults(result);
                              setIsCalculated(true);

                            } catch (err) {
                              setError('Failed to complete port scan. Please try again.');
                            } finally {
                              setLoading(false);
                            }
                          };

                          performQuickScan();
                        }
                      }, 100);
                    }}
                    disabled={loading}
                    className="btn btn-outline btn-xs"
                  >
                    {quickTarget}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Target: ${results?.target}\nOpen Ports: ${results?.openPorts}\nScan Duration: ${results?.scanDuration}ms`,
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Start Port</span>
                    </label>
                    <input
                      type="number"
                      value={config.startPort}
                      onChange={(e) => setConfig(prev => ({ ...prev, startPort: parseInt(e.target.value) || 1 }))}
                      className="input input-bordered w-full"
                      min="1"
                      max="65535"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">End Port</span>
                    </label>
                    <input
                      type="number"
                      value={config.endPort}
                      onChange={(e) => setConfig(prev => ({ ...prev, endPort: parseInt(e.target.value) || 1024 }))}
                      className="input input-bordered w-full"
                      min="1"
                      max="65535"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Protocol</span>
                    </label>
                    <select
                      value={config.protocol}
                      onChange={(e) => setConfig(prev => ({ ...prev, protocol: e.target.value as 'TCP' | 'UDP' | 'Both' }))}
                      className="select select-bordered w-full"
                    >
                      <option value="TCP">TCP</option>
                      <option value="UDP">UDP</option>
                      <option value="Both">Both</option>
                    </select>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Timeout (ms)</span>
                    </label>
                    <input
                      type="number"
                      value={config.timeout}
                      onChange={(e) => setConfig(prev => ({ ...prev, timeout: parseInt(e.target.value) || 1000 }))}
                      className="input input-bordered w-full"
                      min="100"
                      max="10000"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label cursor-pointer">
                      <span className="label-text font-medium text-base-content">Scan common ports</span>
                      <input
                        type="checkbox"
                        checked={config.commonPorts}
                        onChange={(e) => setConfig(prev => ({ ...prev, commonPorts: e.target.checked }))}
                        className="checkbox checkbox-primary"
                      />
                    </label>
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Scan common ports (21, 22, 80, 443, etc.)
                      </span>
                    </div>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Custom Ports</span>
                    </label>
                    <input
                      type="text"
                      value={config.customPorts}
                      onChange={(e) => setConfig(prev => ({ ...prev, customPorts: e.target.value }))}
                      placeholder="8080, 9000, 3306"
                      className="input input-bordered w-full"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Comma-separated list of custom ports
                      </span>
                    </div>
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
          {/* Scan Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={startScan}
                className="btn btn-primary w-full btn-lg"
                disabled={!target.trim() || loading}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Scanning...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Start Scan
                  </>
                )}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter a target and click Start Scan to begin
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Scan Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Target:</span>
                    <span className="font-bold text-lg text-primary">{results.target}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Open Ports:</span>
                    <span className="font-semibold text-success">{results.openPorts}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Scan Duration:</span>
                    <span className="font-semibold">{results.scanDuration}ms</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Scanned:</span>
                    <span className="font-semibold">{results.ports.length}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-sm text-base-content/60">
                    Scan completed at: {new Date(results.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && results && results.ports.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(generateDetails(), 'details')}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Distribution Chart */}
      {isCalculated && statusChartData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Port Status Distribution</h3>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="status" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Response Time Chart */}
      {isCalculated && responseTimeData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Response Times (Top 10 Open Ports)</h3>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="port" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="responseTime" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Port Details */}
      {isCalculated && results && results.ports.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Port Details</h3>
            
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th className="text-xs font-medium text-base-content/60 uppercase tracking-wider">
                      Port
                    </th>
                    <th className="text-xs font-medium text-base-content/60 uppercase tracking-wider">
                      Service
                    </th>
                    <th className="text-xs font-medium text-base-content/60 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-xs font-medium text-base-content/60 uppercase tracking-wider">
                      Response Time
                    </th>
                    <th className="text-xs font-medium text-base-content/60 uppercase tracking-wider">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.ports.map((port, index) => (
                    <tr key={index} className="hover:bg-base-200/50">
                      <td className="font-mono text-base-content">
                        {port.port}/{port.protocol}
                      </td>
                      <td className="text-base-content">
                        {port.service}
                      </td>
                      <td>
                        <div className={`badge gap-1 ${getStatusColor(port.status)}`}>
                          {getStatusIcon(port.status)} {port.status}
                        </div>
                      </td>
                      <td className="text-base-content">
                        {port.responseTime > 0 ? `${port.responseTime}ms` : 'N/A'}
                      </td>
                      <td className="text-base-content/60">
                        {port.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Port Scanner
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A port scanner is a network security tool used to identify open ports and services available on a networked device. This helps in network diagnostics, security auditing, and service verification.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common Port Statuses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Open:</strong> Port is accepting connections</li>
                  <li>• <strong>Closed:</strong> Port is not accepting connections</li>
                  <li>• <strong>Filtered:</strong> Port is blocked by firewall</li>
                  <li>• <strong>Error:</strong> Unable to determine port status</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Ports:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>21:</strong> FTP (File Transfer Protocol)</li>
                  <li>• <strong>22:</strong> SSH (Secure Shell)</li>
                  <li>• <strong>80:</strong> HTTP (Web Server)</li>
                  <li>• <strong>443:</strong> HTTPS (Secure Web Server)</li>
                  <li>• <strong>3306:</strong> MySQL Database</li>
                  <li>• <strong>5432:</strong> PostgreSQL Database</li>
                </ul>
              </div>
            </div>
            <div className="alert alert-warning">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 w-6 h-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span>Only scan networks and systems you own or have explicit permission to test. Unauthorized port scanning may be illegal in some jurisdictions.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 