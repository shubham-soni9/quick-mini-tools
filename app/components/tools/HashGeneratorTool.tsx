"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../constants';
import CryptoJS from 'crypto-js';

interface HashResult {
  algorithm: string;
  hash: string;
  length: number;
}

interface HashOptions {
  uppercase: boolean;
  includeSpaces: boolean;
  salt: string;
}

export default function HashGeneratorTool() {
  const [input, setInput] = useState('');
  const [inputType, setInputType] = useState<'text' | 'file'>('text');
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<string[]>(['md5', 'sha256']);
  const [hashResults, setHashResults] = useState<HashResult[]>([]);
  const [hashOptions, setHashOptions] = useState<HashOptions>({
    uppercase: false,
    includeSpaces: false,
    salt: ''
  });
  const [copied, setCopied] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);

  // Available hash algorithms
  const algorithms = [
    { id: 'md5', name: 'MD5', description: '128-bit hash (deprecated for security)' },
    { id: 'sha1', name: 'SHA-1', description: '160-bit hash (deprecated for security)' },
    { id: 'sha256', name: 'SHA-256', description: '256-bit hash (recommended)' },
    { id: 'sha512', name: 'SHA-512', description: '512-bit hash (high security)' },
    { id: 'sha384', name: 'SHA-384', description: '384-bit hash (high security)' },
    { id: 'sha224', name: 'SHA-224', description: '224-bit hash' }
  ];

  // Sample texts for testing
  const sampleTexts = {
    'hello': 'Hello, World!',
    'password': 'MySecurePassword123',
    'lorem': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'json': '{"name": "John Doe", "age": 30, "city": "New York"}',
    'empty': '',
    'special': 'Special chars: !@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  // Generate hash using Web Crypto API
  const generateHash = async (text: string, algorithm: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    
    let hashAlgorithm: string;
    switch (algorithm) {
      case 'md5':
        // Use crypto-js for MD5
        return CryptoJS.MD5(text).toString();
      case 'sha1':
        hashAlgorithm = 'SHA-1';
        break;
      case 'sha224':
        hashAlgorithm = 'SHA-224';
        break;
      case 'sha256':
        hashAlgorithm = 'SHA-256';
        break;
      case 'sha384':
        hashAlgorithm = 'SHA-384';
        break;
      case 'sha512':
        hashAlgorithm = 'SHA-512';
        break;
      default:
        throw new Error(`Unsupported algorithm: ${algorithm}`);
    }

    const hashBuffer = await crypto.subtle.digest(hashAlgorithm, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  // Generate hash using crypto-js (fallback for all algorithms)
  const generateHashWithCryptoJS = (text: string, algorithm: string): string => {
    switch (algorithm) {
      case 'md5':
        return CryptoJS.MD5(text).toString();
      case 'sha1':
        return CryptoJS.SHA1(text).toString();
      case 'sha224':
        return CryptoJS.SHA224(text).toString();
      case 'sha256':
        return CryptoJS.SHA256(text).toString();
      case 'sha384':
        return CryptoJS.SHA384(text).toString();
      case 'sha512':
        return CryptoJS.SHA512(text).toString();
      default:
        throw new Error(`Unsupported algorithm: ${algorithm}`);
    }
  };

  // Process input and generate hashes
  const processInput = async () => {
    setIsProcessing(true);
    
    try {
      if (!input.trim() && inputType === 'text') {
        setHashResults([]);
        return;
      }

      const results: HashResult[] = [];
      
      for (const algorithm of selectedAlgorithms) {
        try {
          let hash: string;
          
          // Try Web Crypto API first, fallback to crypto-js
          try {
            hash = await generateHash(input, algorithm);
          } catch (error) {
            // Fallback to crypto-js
            hash = generateHashWithCryptoJS(input, algorithm);
          }

          // Apply options
          if (hashOptions.uppercase) {
            hash = hash.toUpperCase();
          }

          results.push({
            algorithm: algorithm.toUpperCase(),
            hash,
            length: hash.length
          });
        } catch (error) {
          console.error(`Error generating ${algorithm} hash:`, error);
          results.push({
            algorithm: algorithm.toUpperCase(),
            hash: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
            length: 0
          });
        }
      }
      
      setHashResults(results);
    } catch (error) {
      console.error('Error processing input:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  // Auto-process when input or options change
  useEffect(() => {
    if (selectedAlgorithms.length > 0) {
      processInput();
    }
  }, [input, selectedAlgorithms, hashOptions]);

  // Handle file input
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileInfo({ name: file.name, size: file.size });
    
    try {
      const text = await file.text();
      setInput(text);
    } catch (error) {
      console.error('Error reading file:', error);
      setInput('');
    }
  };

  // Copy hash to clipboard
  const copyToClipboard = (hash: string, algorithm: string) => {
    navigator.clipboard.writeText(hash);
    setCopied(`${algorithm}-${hash.substring(0, 8)}`);
    setTimeout(() => setCopied(null), 1000);
  };

  // Copy all hashes
  const copyAllHashes = () => {
    const allHashes = hashResults.map(result => `${result.algorithm}: ${result.hash}`).join('\n');
    navigator.clipboard.writeText(allHashes);
    setCopied('all');
    setTimeout(() => setCopied(null), 1000);
  };

  // Download hashes
  const downloadHashes = () => {
    const content = hashResults.map(result => `${result.algorithm}: ${result.hash}`).join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hashes-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Load sample text
  const loadSampleText = (textKey: keyof typeof sampleTexts) => {
    setInput(sampleTexts[textKey]);
    setInputType('text');
    setFileInfo(null);
  };

  // Clear all
  const clearAll = () => {
    setInput('');
    setHashResults([]);
    setFileInfo(null);
    setInputType('text');
  };

  // Toggle algorithm selection
  const toggleAlgorithm = (algorithm: string) => {
    setSelectedAlgorithms(prev => 
      prev.includes(algorithm) 
        ? prev.filter(a => a !== algorithm)
        : [...prev, algorithm]
    );
  };

  // Select all algorithms
  const selectAllAlgorithms = () => {
    setSelectedAlgorithms(algorithms.map(a => a.id));
  };

  // Deselect all algorithms
  const deselectAllAlgorithms = () => {
    setSelectedAlgorithms([]);
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Hash Generator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Hash Generator
                </h2>
                <p className="text-sm text-base-content/70 mt-1">
                  Generate cryptographic hashes for data integrity and security
                </p>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0">
                <button
                  onClick={copyAllHashes}
                  disabled={hashResults.length === 0}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="hidden sm:inline">Copy All</span>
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
            </div>

            {/* Sample Texts */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sample Texts</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.entries(sampleTexts).map(([name, text]) => (
                  <button
                    key={name}
                    onClick={() => loadSampleText(name as keyof typeof sampleTexts)}
                    className="btn btn-ghost btn-xs text-primary hover:text-primary-focus"
                  >
                    {name.charAt(0).toUpperCase() + name.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Type Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Type</span>
              </label>
              <div className="flex gap-2">
                <label className="label cursor-pointer">
                  <input
                    type="radio"
                    name="inputType"
                    checked={inputType === 'text'}
                    onChange={() => setInputType('text')}
                    className="radio radio-sm"
                  />
                  <span className="label-text ml-2">Text</span>
                </label>
                <label className="label cursor-pointer">
                  <input
                    type="radio"
                    name="inputType"
                    checked={inputType === 'file'}
                    onChange={() => setInputType('file')}
                    className="radio radio-sm"
                  />
                  <span className="label-text ml-2">File</span>
                </label>
              </div>
            </div>

            {/* File Input */}
            {inputType === 'file' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Upload File</span>
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="file-input file-input-bordered w-full"
                  accept=".txt,.json,.xml,.html,.css,.js,.py,.java,.cpp,.c,.md"
                />
                {fileInfo && (
                  <div className="text-sm text-base-content/60 mt-1">
                    {fileInfo.name} ({Math.round(fileInfo.size / 1024)} KB)
                  </div>
                )}
              </div>
            )}

            {/* Text Input */}
            {inputType === 'text' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Input Text</span>
                  <span className="label-text-alt text-base-content/60">
                    {input.length} characters
                  </span>
                </label>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter text to hash..."
                  className="textarea textarea-bordered w-full h-32 font-mono text-sm bg-base-200/50 focus:bg-base-100 transition-colors duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                  style={{ 
                    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace'
                  }}
                />
              </div>
            )}

            {/* Hash Options */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Hash Options</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="label cursor-pointer">
                  <span className="label-text text-sm">Uppercase</span>
                  <input
                    type="checkbox"
                    checked={hashOptions.uppercase}
                    onChange={(e) => setHashOptions({ ...hashOptions, uppercase: e.target.checked })}
                    className="checkbox checkbox-sm"
                  />
                </label>
                <label className="label cursor-pointer">
                  <span className="label-text text-sm">Include Spaces</span>
                  <input
                    type="checkbox"
                    checked={hashOptions.includeSpaces}
                    onChange={(e) => setHashOptions({ ...hashOptions, includeSpaces: e.target.checked })}
                    className="checkbox checkbox-sm"
                  />
                </label>
              </div>
              <div className="form-control mt-2">
                <label className="label">
                  <span className="label-text text-sm">Salt (optional)</span>
                </label>
                <input
                  type="text"
                  value={hashOptions.salt}
                  onChange={(e) => setHashOptions({ ...hashOptions, salt: e.target.value })}
                  placeholder="Add salt to input..."
                  className="input input-bordered input-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Output Section - Right Side */}
        <div className="space-y-3">
          {/* Algorithm Selection */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-3">
                <h3 className="card-title text-base">Hash Algorithms</h3>
                <div className="flex gap-1">
                  <button
                    onClick={selectAllAlgorithms}
                    className="btn btn-ghost btn-xs"
                  >
                    All
                  </button>
                  <button
                    onClick={deselectAllAlgorithms}
                    className="btn btn-ghost btn-xs"
                  >
                    None
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {algorithms.map((algorithm) => (
                  <label key={algorithm.id} className="label cursor-pointer">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedAlgorithms.includes(algorithm.id)}
                        onChange={() => toggleAlgorithm(algorithm.id)}
                        className="checkbox checkbox-sm"
                      />
                      <div>
                        <span className="label-text font-medium">{algorithm.name}</span>
                        <div className="text-xs text-base-content/60">{algorithm.description}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Hash Results */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-3">
                <h3 className="card-title text-base">Generated Hashes</h3>
                {hashResults.length > 0 && (
                  <button
                    onClick={downloadHashes}
                    className="btn btn-ghost btn-sm"
                    title="Download all hashes"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </button>
                )}
              </div>
              
              {isProcessing && (
                <div className="flex items-center justify-center py-8">
                  <span className="loading loading-spinner loading-md"></span>
                  <span className="ml-2">Generating hashes...</span>
                </div>
              )}

              {!isProcessing && hashResults.length === 0 && (
                <div className="text-center py-8 text-base-content/60">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <p>Select algorithms and enter text to generate hashes</p>
                </div>
              )}

              {!isProcessing && hashResults.length > 0 && (
                <div className="space-y-3">
                  {hashResults.map((result, index) => (
                    <div key={index} className="bg-base-200/50 rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <span className="badge badge-primary badge-sm">{result.algorithm}</span>
                          <span className="text-xs text-base-content/60">{result.length} chars</span>
                        </div>
                        <button
                          onClick={() => copyToClipboard(result.hash, result.algorithm)}
                          className="btn btn-ghost btn-xs"
                        >
                          {copied === `${result.algorithm}-${result.hash.substring(0, 8)}` ? (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Copied!
                            </>
                          ) : (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <div className="bg-black text-white p-2 rounded font-mono text-xs break-all">
                        {result.hash}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Hash Statistics */}
          {hashResults.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Statistics</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-base-content/70">Input Length:</span>
                    <span className="ml-2 font-mono">{input.length} chars</span>
                  </div>
                  <div>
                    <span className="text-base-content/70">Algorithms:</span>
                    <span className="ml-2">{selectedAlgorithms.length}</span>
                  </div>
                  <div>
                    <span className="text-base-content/70">Processing Time:</span>
                    <span className="ml-2">~{isProcessing ? '...' : 'instant'}</span>
                  </div>
                  <div>
                    <span className="text-base-content/70">Total Hashes:</span>
                    <span className="ml-2">{hashResults.length}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* About Hash Functions Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Hash Functions
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Hash functions convert data of any size into a fixed-size string of characters. They are used for data integrity verification, password storage, digital signatures, and more.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Security Levels:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>MD5/SHA-1:</strong> Deprecated, not secure</li>
                  <li>• <strong>SHA-256:</strong> Recommended for most uses</li>
                  <li>• <strong>SHA-512:</strong> High security applications</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• File integrity verification</li>
                  <li>• Password hashing (with salt)</li>
                  <li>• Digital signatures</li>
                  <li>• Blockchain transactions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('hash-generator-md5-sha1-sha256-online')?.faqs || []} />
    </div>
  );
}
