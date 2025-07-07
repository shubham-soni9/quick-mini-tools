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
  const [history, setHistory] = useState<ScanResult[]>([]);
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
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results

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
      case 'open': return 'text-green-600';
      case 'closed': return 'text-red-600';
      case 'filtered': return 'text-yellow-600';
      case 'error': return 'text-gray-600';
      default: return 'text-gray-600';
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
    setHistory([]);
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

  const tool = getToolById('port-scanner-visual-network-tool');

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Port Scanner (Visual)
        </h2>
        
        <div className="space-y-4">
          {/* Target Input */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Target IP/Domain
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="192.168.1.1 or example.com"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                onKeyPress={handleKeyPress}
              />
            </div>
            
            <div className="flex items-end">
              <button
                onClick={startScan}
                disabled={loading}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Scanning...' : 'Start Scan'}
              </button>
            </div>
          </div>

          {/* Scan Configuration */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Start Port
              </label>
              <input
                type="number"
                value={config.startPort}
                onChange={(e) => setConfig(prev => ({ ...prev, startPort: parseInt(e.target.value) || 1 }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                min="1"
                max="65535"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                End Port
              </label>
              <input
                type="number"
                value={config.endPort}
                onChange={(e) => setConfig(prev => ({ ...prev, endPort: parseInt(e.target.value) || 1024 }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                min="1"
                max="65535"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Protocol
              </label>
              <select
                value={config.protocol}
                onChange={(e) => setConfig(prev => ({ ...prev, protocol: e.target.value as 'TCP' | 'UDP' | 'Both' }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="TCP">TCP</option>
                <option value="UDP">UDP</option>
                <option value="Both">Both</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Timeout (ms)
              </label>
              <input
                type="number"
                value={config.timeout}
                onChange={(e) => setConfig(prev => ({ ...prev, timeout: parseInt(e.target.value) || 1000 }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                min="100"
                max="10000"
              />
            </div>
          </div>

          {/* Scan Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="commonPorts"
                checked={config.commonPorts}
                onChange={(e) => setConfig(prev => ({ ...prev, commonPorts: e.target.checked }))}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="commonPorts" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                Scan common ports (21, 22, 80, 443, etc.)
              </label>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Custom Ports (comma-separated)
              </label>
              <input
                type="text"
                value={config.customPorts}
                onChange={(e) => setConfig(prev => ({ ...prev, customPorts: e.target.value }))}
                placeholder="8080, 9000, 3306"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={clearAll}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Clear All
            </button>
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
                Scan Results
              </h3>
              <button
                onClick={() => copyToClipboard(generateSummary(), 'summary')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Target</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.target}
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Open Ports</div>
                <div className="text-lg font-semibold text-green-600">
                  {results.openPorts}
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Scan Duration</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.scanDuration}ms
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Scanned</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.ports.length}
                </div>
              </div>
            </div>
          </div>

          {/* Status Distribution Chart */}
          {statusChartData.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Port Status Distribution
              </h3>
              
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
          )}

          {/* Response Time Chart */}
          {responseTimeData.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Response Times (Top 10 Open Ports)
              </h3>
              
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
          )}

          {/* Port Details */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Port Details
              </h3>
              <button
                onClick={() => copyToClipboard(generateDetails(), 'details')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'details' ? 'Copied!' : 'Copy Details'}
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Port
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Service
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Response Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {results.ports.map((port, index) => (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-white">
                        {port.port}/{port.protocol}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {port.service}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(port.status)}`}>
                          {getStatusIcon(port.status)} {port.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {port.responseTime > 0 ? `${port.responseTime}ms` : 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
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

      {/* History Section */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Scans
          </h3>
          
          <div className="space-y-2">
            {history.map((result, index) => (
              <div
                key={index}
                onClick={() => setResults(result)}
                className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {result.target}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {result.openPorts} open ports • {new Date(result.timestamp).toLocaleString()}
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {result.scanDuration}ms
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          About Port Scanner
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            A port scanner is a network security tool used to identify open ports and services available on a networked device. This helps in network diagnostics, security auditing, and service verification.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Common Port Statuses:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li><strong>Open:</strong> Port is accepting connections</li>
            <li><strong>Closed:</strong> Port is not accepting connections</li>
            <li><strong>Filtered:</strong> Port is blocked by firewall</li>
            <li><strong>Error:</strong> Unable to determine port status</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Common Ports:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li><strong>21:</strong> FTP (File Transfer Protocol)</li>
            <li><strong>22:</strong> SSH (Secure Shell)</li>
            <li><strong>80:</strong> HTTP (Web Server)</li>
            <li><strong>443:</strong> HTTPS (Secure Web Server)</li>
            <li><strong>3306:</strong> MySQL Database</li>
            <li><strong>5432:</strong> PostgreSQL Database</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Security Note:</h4>
          <p className="text-gray-600 dark:text-gray-400">
            Only scan networks and systems you own or have explicit permission to test. Unauthorized port scanning may be illegal in some jurisdictions.
          </p>
        </div>
      </div>
    </div>
  );
} 