"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '@/app/components/tools-categories';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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

interface UrlAnalysis {
  originalLength: number;
  encodedLength: number;
  compressionRatio: number;
  specialCharacters: number;
  encodedCharacters: number;
  encodingEfficiency: number;
}

interface EncodingStats {
  character: string;
  frequency: number;
  encodedValue: string;
}

export default function UrlEncoder() {
  const [inputText, setInputText] = useState('');
  const [encodedText, setEncodedText] = useState('');
  const [decodedText, setDecodedText] = useState('');
  const [operation, setOperation] = useState<'encode' | 'decode'>('encode');
  const [copied, setCopied] = useState<null | 'encoded' | 'decoded'>(null);
  const [activeChart, setActiveChart] = useState<'analysis' | 'characters' | 'efficiency' | 'comparison'>('analysis');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [encodingType, setEncodingType] = useState<'url' | 'uri' | 'component'>('url');
  const [isProcessed, setIsProcessed] = useState(false);
  const [urlAnalysis, setUrlAnalysis] = useState<UrlAnalysis>({
    originalLength: 0,
    encodedLength: 0,
    compressionRatio: 0,
    specialCharacters: 0,
    encodedCharacters: 0,
    encodingEfficiency: 0
  });
  const [encodingStats, setEncodingStats] = useState<EncodingStats[]>([]);

  // URL Encode function
  const encodeUrl = (text: string, type: 'url' | 'uri' | 'component'): string => {
    if (!text) return '';
    
    switch (type) {
      case 'url':
        return encodeURI(text);
      case 'uri':
        return encodeURIComponent(text);
      case 'component':
        return encodeURIComponent(text).replace(/[!'()*]/g, (c) => {
          return '%' + c.charCodeAt(0).toString(16).toUpperCase();
        });
      default:
        return encodeURI(text);
    }
  };

  // URL Decode function
  const decodeUrl = (text: string): string => {
    if (!text) return '';
    
    try {
      return decodeURIComponent(text);
    } catch (error) {
      try {
        return decodeURI(text);
      } catch (error) {
        return 'Error: Invalid encoded URL';
      }
    }
  };

  // Analyze URL encoding
  const analyzeUrl = (original: string, encoded: string): UrlAnalysis => {
    const originalLength = original.length;
    const encodedLength = encoded.length;
    const compressionRatio = originalLength > 0 ? ((encodedLength - originalLength) / originalLength) * 100 : 0;
    
    // Count special characters
    const specialChars = original.match(/[^a-zA-Z0-9\s]/g) || [];
    const specialCharacters = specialChars.length;
    
    // Count encoded characters
    const encodedChars = encoded.match(/%[0-9A-Fa-f]{2}/g) || [];
    const encodedCharacters = encodedChars.length;
    
    // Calculate encoding efficiency
    const efficiency = originalLength > 0 ? (encodedCharacters / originalLength) * 100 : 0;
    
    return {
      originalLength,
      encodedLength,
      compressionRatio,
      specialCharacters,
      encodedCharacters,
      encodingEfficiency: efficiency
    };
  };

  // Generate encoding statistics
  const generateEncodingStats = (original: string, encoded: string): EncodingStats[] => {
    const charMap = new Map<string, number>();
    const encodedMap = new Map<string, string>();
    
    // Count character frequencies
    for (let i = 0; i < original.length; i++) {
      const char = original[i];
      const encodedChar = encoded.substring(i * 3, (i * 3) + 3);
      
      if (char.match(/[^a-zA-Z0-9\s]/)) {
        charMap.set(char, (charMap.get(char) || 0) + 1);
        encodedMap.set(char, encodedChar);
      }
    }
    
    return Array.from(charMap.entries()).map(([char, freq]) => ({
      character: char,
      frequency: freq,
      encodedValue: encodedMap.get(char) || ''
    })).sort((a, b) => b.frequency - a.frequency);
  };

  // Process URL encoding/decoding
  const processUrl = () => {
    if (!inputText.trim()) {
      setIsProcessed(false);
      return;
    }

    if (operation === 'encode') {
      const encoded = encodeUrl(inputText, encodingType);
      setEncodedText(encoded);
      setDecodedText('');
      
      const analysis = analyzeUrl(inputText, encoded);
      setUrlAnalysis(analysis);
      
      const stats = generateEncodingStats(inputText, encoded);
      setEncodingStats(stats);
    } else {
      const decoded = decodeUrl(inputText);
      setDecodedText(decoded);
      setEncodedText('');
      
      // For decoding, we'll analyze the reverse
      const analysis = analyzeUrl(decoded, inputText);
      setUrlAnalysis(analysis);
      
      const stats = generateEncodingStats(decoded, inputText);
      setEncodingStats(stats);
    }
    
    setIsProcessed(true);
  };

  // Auto-process when inputs change
  useEffect(() => {
    if (inputText.trim()) {
      processUrl();
    } else {
      setIsProcessed(false);
    }
  }, [inputText, operation, encodingType]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'encoded' | 'decoded') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setInputText('');
    setEncodedText('');
    setDecodedText('');
    setIsProcessed(false);
    setUrlAnalysis({
      originalLength: 0,
      encodedLength: 0,
      compressionRatio: 0,
      specialCharacters: 0,
      encodedCharacters: 0,
      encodingEfficiency: 0
    });
    setEncodingStats([]);
  };

  // Prepare data for charts
  const analysisData = [
    { name: 'Original', value: urlAnalysis.originalLength },
    { name: 'Encoded', value: urlAnalysis.encodedLength }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  // Character frequency data
  const characterData = encodingStats.slice(0, 10).map(stat => ({
    character: stat.character,
    frequency: stat.frequency,
    encoded: stat.encodedValue
  }));

  // Efficiency data
  const efficiencyData = [
    { metric: 'Special Chars', value: urlAnalysis.specialCharacters },
    { metric: 'Encoded Chars', value: urlAnalysis.encodedCharacters },
    { metric: 'Efficiency %', value: Math.round(urlAnalysis.encodingEfficiency) }
  ];

  // Comparison data
  const comparisonData = [
    { type: 'Original Length', value: urlAnalysis.originalLength },
    { type: 'Encoded Length', value: urlAnalysis.encodedLength },
    { type: 'Compression %', value: Math.abs(Math.round(urlAnalysis.compressionRatio)) }
  ];

  // Custom tooltip for character chart
  const CharacterTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Character: {label}</p>
          <p className="text-sm">
            Frequency: <span className="font-medium">{payload[0].value}</span>
          </p>
          <p className="text-sm">
            Encoded: <span className="font-medium">{payload[0].payload.encoded}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Encoder Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Operation Selector */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Operation</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setOperation('encode')}
                  className={`btn flex-1 ${operation === 'encode' ? 'btn-primary' : 'btn-outline'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                  Encode
                </button>
                <button
                  onClick={() => setOperation('decode')}
                  className={`btn flex-1 ${operation === 'decode' ? 'btn-primary' : 'btn-outline'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  Decode
                </button>
              </div>
            </div>

            {/* Input Text */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {operation === 'encode' ? 'Text to Encode' : 'URL to Decode'}
                </span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={operation === 'encode' ? 'Enter text to encode...' : 'Enter URL to decode...'}
                className="textarea textarea-bordered w-full h-32"
                rows={6}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  {operation === 'encode' 
                    ? 'Enter the text you want to URL encode'
                    : 'Enter the encoded URL you want to decode'
                  }
                </span>
              </div>
            </div>

            {/* Encoding Type - Only show for encoding */}
            {operation === 'encode' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content mr-2">Encoding Type</span>
                </label>
                <select
                  value={encodingType}
                  onChange={(e) => setEncodingType(e.target.value as 'url' | 'uri' | 'component')}
                  className="select select-bordered"
                >
                  <option value="url">URL Encode (encodeURI)</option>
                  <option value="uri">URI Component (encodeURIComponent)</option>
                  <option value="component">RFC 3986 (RFC3986)</option>
                </select>
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Choose the encoding method based on your needs
                  </span>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  operation === 'encode' ? encodedText : decodedText,
                  operation === 'encode' ? 'encoded' : 'decoded'
                )}
                disabled={!isProcessed}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy {operation === 'encode' ? 'Encoded' : 'Decoded'}</span>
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
                <div>
                  <h5 className="font-medium mb-2">Encoding Types Explained</h5>
                  <div className="space-y-2 text-sm text-base-content/70">
                    <div>
                      <strong>URL Encode:</strong> Encodes characters that are not allowed in URLs
                    </div>
                    <div>
                      <strong>URI Component:</strong> Encodes all characters except: A-Z a-z 0-9 - _ . ~
                    </div>
                    <div>
                      <strong>RFC 3986:</strong> Follows RFC 3986 standard for URI encoding
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Results Display */}
          <div className="card bg-base-100">
            <div className="card-body">
              <h3 className="card-title text-base">Results</h3>
              {!isProcessed ? (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter text and select operation to see results
                </p>
              ) : (
                <div className="space-y-3">
                  {operation === 'encode' && encodedText && (
                    <div>
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Encoded URL</span>
                      </label>
                      <div className="bg-base-200 p-3 rounded-lg">
                        <code className="text-sm break-all">{encodedText}</code>
                      </div>
                    </div>
                  )}
                  
                  {operation === 'decode' && decodedText && (
                    <div>
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Decoded Text</span>
                      </label>
                      <div className="bg-base-200 p-3 rounded-lg">
                        <code className="text-sm break-all">{decodedText}</code>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Analysis Summary - Only show when processed */}
          {isProcessed && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Analysis Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Original Length:</span>
                    <span className="font-semibold">{urlAnalysis.originalLength} characters</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Encoded Length:</span>
                    <span className="font-semibold">{urlAnalysis.encodedLength} characters</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Special Characters:</span>
                    <span className="font-semibold text-warning">{urlAnalysis.specialCharacters}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Encoded Characters:</span>
                    <span className="font-semibold text-info">{urlAnalysis.encodedCharacters}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Encoding Efficiency:</span>
                    <span className="font-semibold text-success">{Math.round(urlAnalysis.encodingEfficiency)}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Size Change:</span>
                    <span className={`font-semibold ${urlAnalysis.compressionRatio > 0 ? 'text-error' : 'text-success'}`}>
                      {urlAnalysis.compressionRatio > 0 ? '+' : ''}{Math.round(urlAnalysis.compressionRatio)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when processed */}
          {isProcessed && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('analysis')}
                      className={`btn btn-xs ${activeChart === 'analysis' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Analysis
                    </button>
                    <button
                      onClick={() => setActiveChart('characters')}
                      className={`btn btn-xs ${activeChart === 'characters' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Characters
                    </button>
                    <button
                      onClick={() => setActiveChart('efficiency')}
                      className={`btn btn-xs ${activeChart === 'efficiency' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Efficiency
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'analysis' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={analysisData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {analysisData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'characters' && characterData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={characterData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="character" />
                        <YAxis />
                        <Tooltip content={<CharacterTooltip />} />
                        <Bar dataKey="frequency" fill="#0088FE" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'efficiency' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={efficiencyData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="metric" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#FF8042" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="type" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#00C49F" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Character Statistics - Only show when processed */}
      {isProcessed && encodingStats.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Character Encoding Statistics</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Character</th>
                    <th>Frequency</th>
                    <th>Encoded Value</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {encodingStats.slice(0, 20).map((stat, index) => (
                    <tr key={index}>
                      <td className="font-mono text-lg">{stat.character}</td>
                      <td className="font-mono">{stat.frequency}</td>
                      <td className="font-mono text-sm">{stat.encodedValue}</td>
                      <td className="font-mono">
                        {((stat.frequency / urlAnalysis.specialCharacters) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                  {encodingStats.length > 20 && (
                    <tr>
                      <td colSpan={4} className="text-center text-base-content/60">
                        ... and {encodingStats.length - 20} more characters
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Copy Status */}
      {copied && (
        <div className="toast toast-end">
          <div className="alert alert-success">
            <span>Copied {copied} text to clipboard!</span>
          </div>
        </div>
      )}
    </div>
  );
}
