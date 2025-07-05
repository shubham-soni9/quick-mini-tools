"use client";

import { useState, useEffect } from 'react';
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

interface TextStats {
  totalCharacters: number;
  totalWords: number;
  totalLines: number;
  totalSentences: number;
  uppercaseCount: number;
  lowercaseCount: number;
  digitCount: number;
  specialCharCount: number;
  spaceCount: number;
}

interface ConversionHistory {
  id: string;
  originalText: string;
  convertedText: string;
  conversionType: string;
  timestamp: Date;
}

export default function TextCaseConverter() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [conversionType, setConversionType] = useState('uppercase');
  const [textStats, setTextStats] = useState<TextStats>({
    totalCharacters: 0,
    totalWords: 0,
    totalLines: 0,
    totalSentences: 0,
    uppercaseCount: 0,
    lowercaseCount: 0,
    digitCount: 0,
    specialCharCount: 0,
    spaceCount: 0
  });
  const [conversionHistory, setConversionHistory] = useState<ConversionHistory[]>([]);
  const [copied, setCopied] = useState<null | 'input' | 'output'>(null);
  const [activeChart, setActiveChart] = useState<'character' | 'word' | 'case'>('character');
  const [showHistory, setShowHistory] = useState(false);
  const [showStats, setShowStats] = useState(false);

  // Calculate text statistics
  const calculateStats = (text: string): TextStats => {
    const lines = text.split('\n').filter(line => line.trim() !== '');
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    const sentences = text.trim() === '' ? 0 : text.split(/[.!?]+/).filter(sentence => sentence.trim() !== '').length;
    
    let uppercase = 0, lowercase = 0, digits = 0, special = 0, spaces = 0;
    
    for (const char of text) {
      if (char >= 'A' && char <= 'Z') uppercase++;
      else if (char >= 'a' && char <= 'z') lowercase++;
      else if (char >= '0' && char <= '9') digits++;
      else if (char === ' ') spaces++;
      else special++;
    }
    
    return {
      totalCharacters: text.length,
      totalWords: words,
      totalLines: lines.length,
      totalSentences: sentences,
      uppercaseCount: uppercase,
      lowercaseCount: lowercase,
      digitCount: digits,
      specialCharCount: special,
      spaceCount: spaces
    };
  };

  // Convert text based on selected type
  const convertText = (text: string, type: string): string => {
    switch (type) {
      case 'uppercase':
        return text.toUpperCase();
      case 'lowercase':
        return text.toLowerCase();
      case 'titlecase':
        return text.replace(/\w\S*/g, (txt) => 
          txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
      case 'sentencecase':
        return text.replace(/(^\w|\.\s+\w)/g, letter => letter.toUpperCase());
      case 'alternating':
        return text.split('').map((char, index) => 
          index % 2 === 0 ? char.toUpperCase() : char.toLowerCase()
        ).join('');
      case 'inverse':
        return text.split('').map(char => {
          if (char >= 'A' && char <= 'Z') return char.toLowerCase();
          if (char >= 'a' && char <= 'z') return char.toUpperCase();
          return char;
        }).join('');
      case 'camelcase':
        return text.replace(/\s+(.)/g, (_, chr) => chr.toUpperCase())
                   .replace(/^(.)/, chr => chr.toLowerCase());
      case 'pascalcase':
        return text.replace(/\s+(.)/g, (_, chr) => chr.toUpperCase())
                   .replace(/^(.)/, chr => chr.toUpperCase());
      case 'snakecase':
        return text.toLowerCase().replace(/\s+/g, '_');
      case 'kebabcase':
        return text.toLowerCase().replace(/\s+/g, '-');
      case 'dotcase':
        return text.toLowerCase().replace(/\s+/g, '.');
      case 'remove_spaces':
        return text.replace(/\s+/g, '');
      case 'remove_numbers':
        return text.replace(/\d+/g, '');
      case 'remove_special':
        return text.replace(/[^a-zA-Z0-9\s]/g, '');
      case 'remove_duplicates':
        return [...new Set(text.split(''))].join('');
      case 'reverse':
        return text.split('').reverse().join('');
      case 'reverse_words':
        return text.split(' ').reverse().join(' ');
      case 'remove_extra_spaces':
        return text.replace(/\s+/g, ' ').trim();
      case 'add_line_numbers':
        return text.split('\n').map((line, index) => `${index + 1}: ${line}`).join('\n');
      case 'remove_line_numbers':
        return text.replace(/^\d+:\s*/gm, '');
      case 'count_words':
        return `Word count: ${text.trim() === '' ? 0 : text.trim().split(/\s+/).length}`;
      case 'count_characters':
        return `Character count: ${text.length}`;
      default:
        return text;
    }
  };

  // Handle text conversion
  const handleConvert = () => {
    const converted = convertText(inputText, conversionType);
    setOutputText(converted);
    
    // Add to history
    const historyItem: ConversionHistory = {
      id: Date.now().toString(),
      originalText: inputText,
      convertedText: converted,
      conversionType: conversionType,
      timestamp: new Date()
    };
    
    setConversionHistory(prev => [historyItem, ...prev.slice(0, 9)]); // Keep last 10
  };

  // Auto-convert when input or type changes
  useEffect(() => {
    if (inputText) {
      handleConvert();
    }
  }, [inputText, conversionType]);

  // Update stats when input changes
  useEffect(() => {
    setTextStats(calculateStats(inputText));
  }, [inputText]);

  // Copy to clipboard
  const copyToClipboard = (text: string, type: 'input' | 'output') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setInputText('');
    setOutputText('');
    setConversionHistory([]);
  };

  // Prepare data for charts
  const characterData = [
    { name: 'Uppercase', value: textStats.uppercaseCount, color: '#0088FE' },
    { name: 'Lowercase', value: textStats.lowercaseCount, color: '#00C49F' },
    { name: 'Digits', value: textStats.digitCount, color: '#FFBB28' },
    { name: 'Special', value: textStats.specialCharCount, color: '#FF8042' },
    { name: 'Spaces', value: textStats.spaceCount, color: '#8884D8' }
  ].filter(item => item.value > 0);

  const wordData = [
    { name: 'Words', value: textStats.totalWords, color: '#0088FE' },
    { name: 'Lines', value: textStats.totalLines, color: '#00C49F' },
    { name: 'Sentences', value: textStats.totalSentences, color: '#FFBB28' }
  ].filter(item => item.value > 0);

  const caseData = [
    { name: 'Uppercase', value: textStats.uppercaseCount, color: '#0088FE' },
    { name: 'Lowercase', value: textStats.lowercaseCount, color: '#00C49F' }
  ].filter(item => item.value > 0);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  // Conversion types
  const conversionTypes = [
    { value: 'uppercase', label: 'UPPERCASE', description: 'Convert all text to uppercase' },
    { value: 'lowercase', label: 'lowercase', description: 'Convert all text to lowercase' },
    { value: 'titlecase', label: 'Title Case', description: 'Capitalize first letter of each word' },
    { value: 'sentencecase', label: 'Sentence case', description: 'Capitalize first letter of each sentence' },
    { value: 'alternating', label: 'aLtErNaTiNg', description: 'Alternate between upper and lowercase' },
    { value: 'inverse', label: 'InVeRsE', description: 'Invert the case of each letter' },
    { value: 'camelcase', label: 'camelCase', description: 'Convert to camelCase format' },
    { value: 'pascalcase', label: 'PascalCase', description: 'Convert to PascalCase format' },
    { value: 'snakecase', label: 'snake_case', description: 'Convert to snake_case format' },
    { value: 'kebabcase', label: 'kebab-case', description: 'Convert to kebab-case format' },
    { value: 'dotcase', label: 'dot.case', description: 'Convert to dot.case format' },
    { value: 'remove_spaces', label: 'Remove Spaces', description: 'Remove all spaces from text' },
    { value: 'remove_numbers', label: 'Remove Numbers', description: 'Remove all numbers from text' },
    { value: 'remove_special', label: 'Remove Special Chars', description: 'Remove special characters' },
    { value: 'remove_duplicates', label: 'Remove Duplicates', description: 'Remove duplicate characters' },
    { value: 'reverse', label: 'Reverse Text', description: 'Reverse the entire text' },
    { value: 'reverse_words', label: 'Reverse Words', description: 'Reverse word order' },
    { value: 'remove_extra_spaces', label: 'Remove Extra Spaces', description: 'Remove extra spaces' },
    { value: 'add_line_numbers', label: 'Add Line Numbers', description: 'Add line numbers to text' },
    { value: 'remove_line_numbers', label: 'Remove Line Numbers', description: 'Remove line numbers' },
    { value: 'count_words', label: 'Count Words', description: 'Show word count' },
    { value: 'count_characters', label: 'Count Characters', description: 'Show character count' }
  ];

  return (
    <div className="space-y-3">
      {/* Main Converter Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Conversion Type Selector */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Conversion Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={conversionType}
                onChange={(e) => setConversionType(e.target.value)}
                className="select select-bordered w-full"
              >
                {conversionTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label} - {type.description}
                  </option>
                ))}
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose how you want to transform your text
                </span>
              </div>
            </div>

            {/* Input Text Area */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Text</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter or paste your text here..."
                className="textarea textarea-bordered w-full h-32 resize-none"
                rows={6}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Type or paste the text you want to convert
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(inputText, 'input')}
                disabled={!inputText}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Input</span>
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

            {/* Quick Stats */}
            {inputText && (
              <div className="stats stats-horizontal shadow">
                <div className="stat">
                  <div className="stat-title">Characters</div>
                  <div className="stat-value text-primary">{textStats.totalCharacters}</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Words</div>
                  <div className="stat-value text-secondary">{textStats.totalWords}</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Lines</div>
                  <div className="stat-value text-accent">{textStats.totalLines}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Output Section - Right Side */}
        <div className="space-y-3">
          {/* Convert Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={handleConvert}
                className="btn btn-primary w-full btn-lg"
                disabled={!inputText}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Convert Text
              </button>
              {!inputText && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter text and select conversion type to see results
                </p>
              )}
            </div>
          </div>

          {/* Output Text */}
          {outputText && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="card-title text-base">Converted Text</h3>
                  <button
                    onClick={() => copyToClipboard(outputText, 'output')}
                    className="btn btn-outline btn-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </button>
                </div>
                <div className="bg-base-200 p-4 rounded-lg">
                  <pre className="whitespace-pre-wrap break-words text-sm">{outputText}</pre>
                </div>
                {copied === 'output' && (
                  <div className="alert alert-success mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Text copied to clipboard!</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Charts Section */}
          {inputText && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Text Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('character')}
                      className={`btn btn-xs ${activeChart === 'character' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Characters
                    </button>
                    <button
                      onClick={() => setActiveChart('word')}
                      className={`btn btn-xs ${activeChart === 'word' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Words
                    </button>
                    <button
                      onClick={() => setActiveChart('case')}
                      className={`btn btn-xs ${activeChart === 'case' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Case
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'character' && characterData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={characterData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {characterData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'word' && wordData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={wordData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'case' && caseData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={caseData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#00C49F" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {((activeChart === 'character' && characterData.length === 0) ||
                    (activeChart === 'word' && wordData.length === 0) ||
                    (activeChart === 'case' && caseData.length === 0)) && (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      No data to display for this chart
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Conversion History */}
          {conversionHistory.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="card-title text-base">Recent Conversions</h3>
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-ghost btn-sm"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                </div>
                
                {showHistory && (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {conversionHistory.map((item) => (
                      <div key={item.id} className="bg-base-200 p-3 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <span className="badge badge-primary">{item.conversionType}</span>
                          <span className="text-xs text-base-content/60">
                            {item.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <div className="text-sm">
                          <div className="mb-1">
                            <strong>Original:</strong> {item.originalText.substring(0, 50)}
                            {item.originalText.length > 50 && '...'}
                          </div>
                          <div>
                            <strong>Converted:</strong> {item.convertedText.substring(0, 50)}
                            {item.convertedText.length > 50 && '...'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detailed Statistics */}
      {inputText && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-3">
              <h3 className="card-title text-base">Detailed Statistics</h3>
              <button
                onClick={() => setShowStats(!showStats)}
                className="btn btn-ghost btn-sm"
              >
                {showStats ? 'Hide' : 'Show'} Details
              </button>
            </div>
            
            {showStats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Total Characters</div>
                  <div className="stat-value text-primary">{textStats.totalCharacters}</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Total Words</div>
                  <div className="stat-value text-secondary">{textStats.totalWords}</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Total Lines</div>
                  <div className="stat-value text-accent">{textStats.totalLines}</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Total Sentences</div>
                  <div className="stat-value text-info">{textStats.totalSentences}</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Uppercase Letters</div>
                  <div className="stat-value text-success">{textStats.uppercaseCount}</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Lowercase Letters</div>
                  <div className="stat-value text-warning">{textStats.lowercaseCount}</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Digits</div>
                  <div className="stat-value text-error">{textStats.digitCount}</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Special Characters</div>
                  <div className="stat-value text-neutral">{textStats.specialCharCount}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
