"use client";

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface WHOISData {
  domainName: string;
  registrar: string;
  registrant: string;
  creationDate: string;
  expirationDate: string;
  updatedDate: string;
  nameServers: string[];
  status: string[];
  dnssec: string;
  adminContact?: string;
  techContact?: string;
  billingContact?: string;
}

interface WHOISHistory {
  date: string;
  action: string;
  details: string;
}

export default function WHOISLookup() {
  const [domain, setDomain] = useState('');
  const [whoisData, setWhoisData] = useState<WHOISData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'details' | 'history' | 'analytics'>('details');
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Mock WHOIS data for demonstration
  const mockWHOISData: WHOISData = {
    domainName: 'example.com',
    registrar: 'Example Registrar, Inc.',
    registrant: 'Example Organization',
    creationDate: '2020-01-15T00:00:00Z',
    expirationDate: '2025-01-15T00:00:00Z',
    updatedDate: '2024-06-20T10:30:00Z',
    nameServers: ['ns1.example.com', 'ns2.example.com', 'ns3.example.com'],
    status: ['clientTransferProhibited', 'clientUpdateProhibited'],
    dnssec: 'signed',
    adminContact: 'admin@example.com',
    techContact: 'tech@example.com',
    billingContact: 'billing@example.com'
  };

  // Mock history data
  const mockHistory: WHOISHistory[] = [
    { date: '2024-06-20', action: 'Domain Updated', details: 'Name servers changed' },
    { date: '2024-03-15', action: 'Domain Renewed', details: 'Extended for 1 year' },
    { date: '2023-12-10', action: 'Contact Updated', details: 'Admin contact changed' },
    { date: '2023-08-22', action: 'Domain Updated', details: 'Status modified' },
    { date: '2023-05-18', action: 'Domain Renewed', details: 'Extended for 1 year' }
  ];

  // Calculate domain age
  const calculateDomainAge = (creationDate: string): number => {
    const created = new Date(creationDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Calculate days until expiration
  const calculateDaysUntilExpiration = (expirationDate: string): number => {
    const expires = new Date(expirationDate);
    const now = new Date();
    const diffTime = expires.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Perform WHOIS lookup
  const performLookup = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain name');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, use mock data
      setWhoisData(mockWHOISData);
      
      // Add to search history
      if (!searchHistory.includes(domain.toLowerCase())) {
        setSearchHistory(prev => [domain.toLowerCase(), ...prev.slice(0, 9)]);
      }
    } catch (err) {
      setError('Failed to retrieve WHOIS information. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'details') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setDomain('');
    setWhoisData(null);
    setError(null);
  };

  // Prepare data for charts
  const domainAgeData = whoisData ? [
    { name: 'Domain Age', value: calculateDomainAge(whoisData.creationDate) },
    { name: 'Days Until Expiration', value: calculateDaysUntilExpiration(whoisData.expirationDate) }
  ] : [];

  const statusData = whoisData ? whoisData.status.map(status => ({
    name: status,
    value: 1
  })) : [];

  const historyData = mockHistory.map(item => ({
    date: item.date,
    action: item.action,
    count: 1
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  // Custom tooltip for domain age chart
  const DomainAgeTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            {payload[0].name}: <span className="font-medium">{payload[0].value} days</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Domain Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Domain Name</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="input-group">
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="Enter domain (e.g., example.com)"
                  className="input input-bordered w-full"
                  onKeyPress={(e) => e.key === 'Enter' && performLookup()}
                />
                <button
                  onClick={performLookup}
                  disabled={isLoading || !domain.trim()}
                  className="btn btn-primary"
                >
                  {isLoading ? (
                    <span className="loading loading-spinner loading-sm"></span>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  )}
                </button>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter a domain name to lookup WHOIS information
                </span>
              </div>
            </div>

            {/* Search History */}
            {searchHistory.length > 0 && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Recent Searches</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((recentDomain, index) => (
                    <button
                      key={index}
                      onClick={() => setDomain(recentDomain)}
                      className="btn btn-outline btn-xs"
                    >
                      {recentDomain}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Domain: ${whoisData?.domainName}\nRegistrar: ${whoisData?.registrar}\nCreation Date: ${whoisData?.creationDate}\nExpiration Date: ${whoisData?.expirationDate}`,
                  'summary'
                )}
                disabled={!whoisData}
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
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">WHOIS Server</span>
                  </label>
                  <select className="select select-bordered w-full">
                    <option value="auto">Auto-detect</option>
                    <option value="whois.verisign-grs.com">Verisign (com/net)</option>
                    <option value="whois.pir.org">PIR (org)</option>
                    <option value="whois.afilias.net">Afilias (info)</option>
                  </select>
                </div>
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text font-medium text-base-content">Include Raw Data</span>
                    <input type="checkbox" className="checkbox checkbox-primary" />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Error Display */}
          {error && (
            <div className="alert alert-error">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* WHOIS Summary - Only show when data is available */}
          {whoisData && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">WHOIS Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Domain:</span>
                    <span className="font-bold text-lg text-primary">{whoisData.domainName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Registrar:</span>
                    <span className="font-semibold">{whoisData.registrar}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Domain Age:</span>
                    <span className="font-semibold text-info">{calculateDomainAge(whoisData.creationDate)} days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Expires In:</span>
                    <span className="font-semibold text-warning">{calculateDaysUntilExpiration(whoisData.expirationDate)} days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">DNSSEC:</span>
                    <span className={`badge ${whoisData.dnssec === 'signed' ? 'badge-success' : 'badge-warning'}`}>
                      {whoisData.dnssec}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when data is available */}
          {whoisData && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Domain Analytics</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveTab('details')}
                      className={`btn btn-xs ${activeTab === 'details' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Details
                    </button>
                    <button
                      onClick={() => setActiveTab('history')}
                      className={`btn btn-xs ${activeTab === 'history' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      History
                    </button>
                    <button
                      onClick={() => setActiveTab('analytics')}
                      className={`btn btn-xs ${activeTab === 'analytics' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Analytics
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeTab === 'details' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={domainAgeData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<DomainAgeTooltip />} />
                        <Bar dataKey="value" fill="#0088FE" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeTab === 'history' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={historyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="count" stroke="#8884d8" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeTab === 'analytics' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name }) => name}
                        >
                          {statusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detailed WHOIS Information */}
      {whoisData && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Detailed WHOIS Information</h3>
              <button
                onClick={() => copyToClipboard(
                  `Domain: ${whoisData.domainName}\nRegistrar: ${whoisData.registrar}\nRegistrant: ${whoisData.registrant}\nCreation Date: ${whoisData.creationDate}\nExpiration Date: ${whoisData.expirationDate}\nUpdated Date: ${whoisData.updatedDate}\nName Servers: ${whoisData.nameServers.join(', ')}\nStatus: ${whoisData.status.join(', ')}\nDNSSEC: ${whoisData.dnssec}`,
                  'details'
                )}
                className="btn btn-outline btn-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Details
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-base-content">Basic Information</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Domain Name:</span>
                    <span className="font-mono">{whoisData.domainName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Registrar:</span>
                    <span className="font-mono">{whoisData.registrar}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Registrant:</span>
                    <span className="font-mono">{whoisData.registrant}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">DNSSEC:</span>
                    <span className={`badge ${whoisData.dnssec === 'signed' ? 'badge-success' : 'badge-warning'}`}>
                      {whoisData.dnssec}
                    </span>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="space-y-4">
                <h4 className="font-semibold text-base-content">Important Dates</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Creation Date:</span>
                    <span className="font-mono">{new Date(whoisData.creationDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Expiration Date:</span>
                    <span className="font-mono">{new Date(whoisData.expirationDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Last Updated:</span>
                    <span className="font-mono">{new Date(whoisData.updatedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Name Servers */}
              <div className="space-y-4">
                <h4 className="font-semibold text-base-content">Name Servers</h4>
                <div className="space-y-1">
                  {whoisData.nameServers.map((ns, index) => (
                    <div key={index} className="font-mono text-sm bg-base-200 p-2 rounded">
                      {ns}
                    </div>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div className="space-y-4">
                <h4 className="font-semibold text-base-content">Domain Status</h4>
                <div className="space-y-1">
                  {whoisData.status.map((status, index) => (
                    <div key={index} className="badge badge-outline badge-sm">
                      {status}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Information */}
            {(whoisData.adminContact || whoisData.techContact || whoisData.billingContact) && (
              <div className="mt-6 space-y-4">
                <h4 className="font-semibold text-base-content">Contact Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {whoisData.adminContact && (
                    <div>
                      <h5 className="font-medium text-sm text-base-content/70">Administrative Contact</h5>
                      <p className="font-mono text-sm">{whoisData.adminContact}</p>
                    </div>
                  )}
                  {whoisData.techContact && (
                    <div>
                      <h5 className="font-medium text-sm text-base-content/70">Technical Contact</h5>
                      <p className="font-mono text-sm">{whoisData.techContact}</p>
                    </div>
                  )}
                  {whoisData.billingContact && (
                    <div>
                      <h5 className="font-medium text-sm text-base-content/70">Billing Contact</h5>
                      <p className="font-mono text-sm">{whoisData.billingContact}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
} 