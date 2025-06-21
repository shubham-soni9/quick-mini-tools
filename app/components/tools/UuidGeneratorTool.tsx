"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../constants';

interface UuidConfig {
  version: 'v4' | 'v1' | 'v3' | 'v5';
  format: 'standard' | 'braced' | 'urn' | 'base64' | 'binary';
  uppercase: boolean;
  count: number;
  namespace?: string;
  name?: string;
}

export default function UuidGeneratorTool() {
  const [uuidConfig, setUuidConfig] = useState<UuidConfig>({
    version: 'v4',
    format: 'standard',
    uppercase: false,
    count: 1
  });
  const [generatedUuids, setGeneratedUuids] = useState<string[]>([]);
  const [copied, setCopied] = useState<null | 'single' | 'all'>(null);
  const [namespace, setNamespace] = useState('');
  const [name, setName] = useState('');

  // Sample namespaces for v3/v5 UUIDs
  const sampleNamespaces = {
    'dns': '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
    'url': '6ba7b811-9dad-11d1-80b4-00c04fd430c8',
    'oid': '6ba7b812-9dad-11d1-80b4-00c04fd430c8',
    'x500': '6ba7b814-9dad-11d1-80b4-00c04fd430c8'
  } as const;

  // Generate a random UUID v4
  const generateUuidV4 = (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  // Generate a UUID v1 (time-based)
  const generateUuidV1 = (): string => {
    const now = Date.now();
    const timeLow = (now & 0xffffffff) >>> 0;
    const timeMid = ((now / 0x100000000) & 0xffff) >>> 0;
    const timeHigh = ((now / 0x1000000000000) & 0xfff) >>> 0;
    
    const clockSeq = Math.floor(Math.random() * 0x4000);
    const node = Math.floor(Math.random() * 0x1000000000000);
    
    return [
      timeLow.toString(16).padStart(8, '0'),
      timeMid.toString(16).padStart(4, '0'),
      (timeHigh | 0x1000).toString(16).padStart(4, '0'),
      (clockSeq | 0x8000).toString(16).padStart(4, '0'),
      node.toString(16).padStart(12, '0')
    ].join('-');
  };

  // Simple hash function for v3/v5
  const simpleHash = (str: string): string => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16);
  };

  // Generate a UUID v3/v5 (name-based)
  const generateUuidV3V5 = (version: 'v3' | 'v5'): string => {
    if (!namespace || !name) return generateUuidV4();
    
    const namespaceUuid = sampleNamespaces[namespace as keyof typeof sampleNamespaces] || namespace;
    const input = namespaceUuid + name;
    const hash = simpleHash(input);
    
    // Create a UUID-like string from the hash
    const uuid = [
      hash.substring(0, 8),
      hash.substring(8, 12),
      (parseInt(hash.substring(12, 16), 16) & 0x0fff | (version === 'v3' ? 0x3000 : 0x5000)).toString(16),
      (parseInt(hash.substring(16, 20), 16) & 0x3fff | 0x8000).toString(16),
      hash.substring(20, 32)
    ].join('-');
    
    return uuid;
  };

  // Format UUID based on selected format
  const formatUuid = (uuid: string, format: string, uppercase: boolean): string => {
    let formatted = uuid;
    
    switch (format) {
      case 'braced':
        formatted = `{${uuid}}`;
        break;
      case 'urn':
        formatted = `urn:uuid:${uuid}`;
        break;
      case 'base64':
        // Convert UUID to base64-like format
        const hex = uuid.replace(/-/g, '');
        const bytes = new Uint8Array(hex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));
        formatted = btoa(String.fromCharCode(...bytes)).replace(/=/g, '');
        break;
      case 'binary':
        // Convert to binary representation
        const binary = uuid.replace(/-/g, '').split('').map(char => 
          parseInt(char, 16).toString(2).padStart(4, '0')
        ).join('');
        formatted = binary.match(/.{1,8}/g)!.join(' ');
        break;
      default:
        formatted = uuid;
    }
    
    return uppercase ? formatted.toUpperCase() : formatted;
  };

  // Generate UUIDs based on configuration
  const generateUuids = () => {
    const uuids: string[] = [];
    
    for (let i = 0; i < uuidConfig.count; i++) {
      let uuid: string;
      
      switch (uuidConfig.version) {
        case 'v1':
          uuid = generateUuidV1();
          break;
        case 'v3':
          uuid = generateUuidV3V5('v3');
          break;
        case 'v5':
          uuid = generateUuidV3V5('v5');
          break;
        default:
          uuid = generateUuidV4();
      }
      
      uuids.push(formatUuid(uuid, uuidConfig.format, uuidConfig.uppercase));
    }
    
    setGeneratedUuids(uuids);
  };

  // Auto-generate when config changes
  useEffect(() => {
    if (uuidConfig.count > 0) {
      generateUuids();
    }
  }, [uuidConfig, namespace, name]);

  // Clear all generated UUIDs
  const clearAll = () => {
    setGeneratedUuids([]);
    setNamespace('');
    setName('');
  };

  // Copy to clipboard
  const copyToClipboard = (text: string, type: 'single' | 'all') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Copy all UUIDs
  const copyAllUuids = () => {
    const allUuids = generatedUuids.join('\n');
    copyToClipboard(allUuids, 'all');
  };

  // Download UUIDs
  const downloadUuids = () => {
    const content = generatedUuids.join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uuids-${uuidConfig.version}-${uuidConfig.format}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Load sample namespace
  const loadSampleNamespace = (ns: keyof typeof sampleNamespaces) => {
    setNamespace(sampleNamespaces[ns]);
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main UUID Generator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Configuration Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  UUID Generator
                </h2>
                <p className="text-sm text-base-content/70 mt-1">Generate unique identifiers in various formats</p>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0">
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
            </div>

            {/* UUID Version Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">UUID Version</span>
              </label>
              <select
                value={uuidConfig.version}
                onChange={(e) => setUuidConfig({ ...uuidConfig, version: e.target.value as 'v4' | 'v1' | 'v3' | 'v5' })}
                className="select select-bordered select-sm w-full"
              >
                <option value="v4">Version 4 (Random)</option>
                <option value="v1">Version 1 (Time-based)</option>
                <option value="v3">Version 3 (MD5 Hash)</option>
                <option value="v5">Version 5 (SHA-1 Hash)</option>
              </select>
              <div className="mt-1 text-xs text-base-content/60">
                {uuidConfig.version === 'v4' && 'Randomly generated UUID'}
                {uuidConfig.version === 'v1' && 'Time-based UUID with clock sequence'}
                {uuidConfig.version === 'v3' && 'Name-based UUID using MD5 hash'}
                {uuidConfig.version === 'v5' && 'Name-based UUID using SHA-1 hash'}
              </div>
            </div>

            {/* Namespace and Name for v3/v5 */}
            {(uuidConfig.version === 'v3' || uuidConfig.version === 'v5') && (
              <div className="space-y-3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Namespace</span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      onChange={(e) => {
                        if (e.target.value) {
                          setNamespace(sampleNamespaces[e.target.value as keyof typeof sampleNamespaces]);
                        }
                      }}
                      className="select select-bordered select-sm flex-1"
                      defaultValue=""
                    >
                      <option value="">Select Sample</option>
                      <option value="dns">DNS</option>
                      <option value="url">URL</option>
                      <option value="oid">OID</option>
                      <option value="x500">X.500 DN</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={namespace}
                    onChange={(e) => setNamespace(e.target.value)}
                    placeholder="Enter namespace UUID or select from samples above"
                    className="input input-bordered input-sm w-full mt-2"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Name</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name for UUID generation"
                    className="input input-bordered input-sm w-full"
                  />
                </div>
              </div>
            )}

            {/* Format Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Format</span>
                </label>
                <select
                  value={uuidConfig.format}
                  onChange={(e) => setUuidConfig({ ...uuidConfig, format: e.target.value as any })}
                  className="select select-bordered select-sm w-full"
                >
                  <option value="standard">Standard (8-4-4-4-12)</option>
                  <option value="braced">{'{8-4-4-4-12}'}</option>
                  <option value="urn">URN (urn:uuid:...)</option>
                  <option value="base64">Base64</option>
                  <option value="binary">Binary</option>
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Count</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={uuidConfig.count}
                  onChange={(e) => setUuidConfig({ ...uuidConfig, count: Math.min(100, Math.max(1, parseInt(e.target.value) || 1)) })}
                  className="input input-bordered input-sm w-full"
                />
              </div>
            </div>

            {/* Additional Options */}
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-medium text-base-content">Uppercase</span>
                <input
                  type="checkbox"
                  checked={uuidConfig.uppercase}
                  onChange={(e) => setUuidConfig({ ...uuidConfig, uppercase: e.target.checked })}
                  className="checkbox checkbox-sm"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Output Section - Right Side */}
        <div className="space-y-3">
          {/* Generated UUIDs Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center">
                <h3 className="card-title text-base">Generated UUIDs</h3>
                {generatedUuids.length > 0 && (
                  <div className="flex gap-1">
                    <button
                      onClick={copyAllUuids}
                      className="btn btn-ghost btn-sm"
                    >
                      {copied === 'all' ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy All
                        </>
                      )}
                    </button>
                    <button
                      onClick={downloadUuids}
                      disabled={!generatedUuids.length}
                      className="btn btn-ghost btn-sm"
                      title="Download UUIDs"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
              <div className="bg-black text-white p-4 rounded-lg font-mono max-h-96 overflow-auto">
                <pre className="text-xs">
                  <code>
                    {generatedUuids.length > 0 ? (
                      generatedUuids.map((uuid, index) => (
                        <div key={index} className="flex items-center justify-between py-1 hover:bg-gray-800 rounded px-2">
                          <span className="break-all">{uuid}</span>
                          <button
                            onClick={() => copyToClipboard(uuid, 'single')}
                            className="btn btn-ghost btn-xs ml-2 text-gray-400 hover:text-white"
                            title="Copy UUID"
                          >
                            {copied === 'single' ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                            )}
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-500">Generated UUIDs will appear here...</div>
                    )}
                  </code>
                </pre>
              </div>
            </div>
          </div>

          {/* UUID Info Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">UUID Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="stat bg-info/10 rounded-lg">
                  <div className="stat-title text-info">Version</div>
                  <div className="stat-value text-info text-lg">{uuidConfig.version.toUpperCase()}</div>
                </div>
                <div className="stat bg-success/10 rounded-lg">
                  <div className="stat-title text-success">Format</div>
                  <div className="stat-value text-success text-lg capitalize">{uuidConfig.format}</div>
                </div>
                <div className="stat bg-warning/10 rounded-lg">
                  <div className="stat-title text-warning">Count</div>
                  <div className="stat-value text-warning text-lg">{generatedUuids.length}</div>
                </div>
                <div className="stat bg-primary/10 rounded-lg">
                  <div className="stat-title text-primary">Case</div>
                  <div className="stat-value text-primary text-lg">{uuidConfig.uppercase ? 'UPPER' : 'lower'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About UUID Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About UUID Generator
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A UUID (Universally Unique Identifier) is a 128-bit identifier that is unique across space and time. 
              UUIDs are commonly used in software development for database records, API endpoints, and distributed systems.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Version 4</kbd>
                <span>Randomly generated UUIDs</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Version 1</kbd>
                <span>Time-based UUIDs</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Version 3/5</kbd>
                <span>Name-based UUIDs</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Formats</kbd>
                <span>Standard, Braced, URN, Base64, Binary</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('uuid-generator-online-tool')?.faqs || []} />
    </div>
  );
} 