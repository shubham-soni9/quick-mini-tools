"use client";

import { useState, useEffect } from 'react';
import {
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
} from 'recharts';

interface JsonStats {
  totalKeys: number;
  totalValues: number;
  nestedObjects: number;
  arrays: number;
  stringValues: number;
  numberValues: number;
  booleanValues: number;
  nullValues: number;
  maxDepth: number;
  averageDepth: number;
  sizeInBytes: number;
  formattedSize: number;
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

type JsonPrimitive = string | number | boolean | null;
type JsonObject = { [key: string]: JsonValue };
type JsonArray = JsonValue[];
type JsonValue = JsonPrimitive | JsonObject | JsonArray;

export default function JsonFormatter() {
  const [inputJson, setInputJson] = useState<string>('{"name": "John Doe", "age": 30, "city": "New York", "active": true}');
  const [formattedJson, setFormattedJson] = useState<string>('');
  const [indentSize, setIndentSize] = useState<number>(2);
  const [isMinified, setIsMinified] = useState<boolean>(false);
  const [jsonStats, setJsonStats] = useState<JsonStats | null>(null);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [copied, setCopied] = useState<null | 'input' | 'output' | 'stats'>(null);
  const [activeChart, setActiveChart] = useState<'types' | 'depth' | 'size' | 'structure'>('types');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [syntaxHighlighting, setSyntaxHighlighting] = useState<boolean>(true);
  const [autoFormat, setAutoFormat] = useState<boolean>(true);

  // Analyze JSON structure and generate statistics
  const analyzeJson = (jsonString: string): JsonStats | null => {
    try {
      const parsed = JSON.parse(jsonString);
      const stats: JsonStats = {
        totalKeys: 0,
        totalValues: 0,
        nestedObjects: 0,
        arrays: 0,
        stringValues: 0,
        numberValues: 0,
        booleanValues: 0,
        nullValues: 0,
        maxDepth: 0,
        averageDepth: 0,
        sizeInBytes: new Blob([jsonString]).size,
        formattedSize: 0
      };

      const analyzeNode = (node: JsonValue, depth: number = 0, path: string = ''): void => {
        stats.maxDepth = Math.max(stats.maxDepth, depth);
        
        if (Array.isArray(node)) {
          stats.arrays++;
          stats.totalValues++;
          node.forEach((item: JsonValue, index: number) => {
            analyzeNode(item, depth + 1, `${path}[${index}]`);
          });
        } else if (node && typeof node === 'object' && !Array.isArray(node)) {
          stats.nestedObjects++;
          stats.totalValues++;
          Object.keys(node).forEach(key => {
            stats.totalKeys++;
            analyzeNode(node[key], depth + 1, path ? `${path}.${key}` : key);
          });
        } else {
          stats.totalValues++;
          if (typeof node === 'string') stats.stringValues++;
          else if (typeof node === 'number') stats.numberValues++;
          else if (typeof node === 'boolean') stats.booleanValues++;
          else if (node === null) stats.nullValues++;
        }
      };

      analyzeNode(parsed);
      stats.averageDepth = stats.maxDepth > 0 ? (stats.totalValues / stats.maxDepth) : 0;
      stats.formattedSize = new Blob([JSON.stringify(parsed, null, indentSize)]).size;

      return stats;
    } catch {
      return null;
    }
  };

  // Validate JSON
  const validateJson = (jsonString: string): ValidationResult => {
    const result: ValidationResult = {
      isValid: false,
      errors: [],
      warnings: []
    };

    try {
      const parsed = JSON.parse(jsonString);
      result.isValid = true;

      // Check for common issues
      if (jsonString.length > 1000000) {
        result.warnings.push('Large JSON file detected (>1MB). Consider splitting for better performance.');
      }

      if (typeof parsed === 'object' && parsed !== null) {
        const keys = Object.keys(parsed);
        if (keys.length === 0) {
          result.warnings.push('Empty object detected.');
        }
        
        // Check for duplicate keys (JSON doesn't allow this, but worth mentioning)
        const uniqueKeys = new Set(keys);
        if (uniqueKeys.size !== keys.length) {
          result.warnings.push('Duplicate keys detected in object.');
        }
      }

      // Check for potential performance issues
      const depth = getMaxDepth(parsed);
      if (depth > 10) {
        result.warnings.push('Deep nesting detected (>10 levels). Consider flattening for better performance.');
      }

    } catch {
      result.errors.push('Invalid JSON');
    }

    return result;
  };

  // Get maximum depth of JSON structure
  const getMaxDepth = (obj: JsonValue, depth: number = 0): number => {
    if (obj === null || typeof obj !== 'object') return depth;
    
    let maxDepth = depth;
    if (Array.isArray(obj)) {
      obj.forEach((item: JsonValue) => {
        maxDepth = Math.max(maxDepth, getMaxDepth(item, depth + 1));
      });
    } else {
      Object.values(obj).forEach((value: JsonValue) => {
        maxDepth = Math.max(maxDepth, getMaxDepth(value, depth + 1));
      });
    }
    
    return maxDepth;
  };

  // Format JSON and run full analysis
  const formatJson = () => {
    if (!inputJson.trim()) {
      setFormattedJson('');
      setJsonStats(null);
      setValidationResult(null);
      return;
    }

    const validation = validateJson(inputJson);
    setValidationResult(validation);

    if (!validation.isValid) {
      setFormattedJson('');
      setJsonStats(null);
      return;
    }

    try {
      const parsed = JSON.parse(inputJson);
      const formatted = isMinified 
        ? JSON.stringify(parsed)
        : JSON.stringify(parsed, null, indentSize);
      
      setFormattedJson(formatted);
      
      // Always run analysis when format button is clicked
      const stats = analyzeJson(inputJson);
      setJsonStats(stats);
    } catch {
      setFormattedJson('');
      setJsonStats(null);
    }
  };

  // Auto-format when input changes (only formatting, not analysis)
  useEffect(() => {
    if (autoFormat && inputJson.trim()) {
      // Only format the JSON, don't run analysis
      try {
        const parsed = JSON.parse(inputJson);
        const formatted = isMinified 
          ? JSON.stringify(parsed)
          : JSON.stringify(parsed, null, indentSize);
        setFormattedJson(formatted);
        
        // Clear analysis data until user clicks format
        setJsonStats(null);
        setValidationResult(null);
      } catch {
        setFormattedJson('');
        setJsonStats(null);
        setValidationResult(null);
      }
    }
  }, [inputJson, indentSize, isMinified, autoFormat]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'input' | 'output' | 'stats') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setInputJson('');
    setFormattedJson('');
    setJsonStats(null);
    setValidationResult(null);
  };

  // Load sample JSON
  const loadSample = () => {
    const sample = `{
  "name": "John Doe",
  "age": 30,
  "email": "john.doe@example.com",
  "isActive": true,
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "phoneNumbers": [
    {
      "type": "home",
      "number": "212-555-1234"
    },
    {
      "type": "work",
      "number": "212-555-5678"
    }
  ],
  "skills": ["JavaScript", "TypeScript", "React", "Node.js"],
  "metadata": {
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-20T14:45:00Z",
    "version": "1.0.0"
  }
}`;
    setInputJson(sample);
  };

  // Prepare data for charts
  const typesData = jsonStats ? [
    { name: 'Strings', value: jsonStats.stringValues, color: '#0088FE' },
    { name: 'Numbers', value: jsonStats.numberValues, color: '#00C49F' },
    { name: 'Booleans', value: jsonStats.booleanValues, color: '#FFBB28' },
    { name: 'Nulls', value: jsonStats.nullValues, color: '#FF8042' },
    { name: 'Objects', value: jsonStats.nestedObjects, color: '#8884D8' },
    { name: 'Arrays', value: jsonStats.arrays, color: '#82CA9D' }
  ].filter(item => item.value > 0) : [];

  const depthData = jsonStats ? [
    { level: 'Level 1', count: Math.max(0, jsonStats.totalValues - jsonStats.maxDepth) },
    { level: 'Level 2', count: Math.min(jsonStats.maxDepth, 1) },
    { level: 'Level 3', count: Math.min(jsonStats.maxDepth, 1) },
    { level: 'Level 4+', count: Math.max(0, jsonStats.maxDepth - 3) }
  ].filter(item => item.count > 0) : [];

  const sizeData = jsonStats ? [
    { type: 'Original', size: jsonStats.sizeInBytes },
    { type: 'Formatted', size: jsonStats.formattedSize },
    { type: 'Minified', size: new Blob([JSON.stringify(JSON.parse(inputJson))]).size }
  ] : [];

  const structureData = jsonStats ? [
    { name: 'Keys', value: jsonStats.totalKeys },
    { name: 'Values', value: jsonStats.totalValues },
    { name: 'Objects', value: jsonStats.nestedObjects },
    { name: 'Arrays', value: jsonStats.arrays }
  ] : [];

  // Custom tooltip for charts
  type CustomTooltipProps = {
    active?: boolean;
    payload?: Array<{ name: string; value: string | number; color: string }>;
    label?: string;
  };

  const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          {payload.map((entry, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleIndentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setIndentSize(Number(e.target.value));
  };

  const handleFormatChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setIsMinified(e.target.value === 'minified');
  };

  return (
    <div className="space-y-3">
      {/* Main Formatter Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* JSON Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">JSON Input</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <textarea
                value={inputJson}
                onChange={(e) => setInputJson(e.target.value)}
                placeholder="Paste your JSON here..."
                className="textarea textarea-bordered w-full h-64 font-mono text-sm"
                spellCheck="false"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter or paste your JSON data to format and validate
                </span>
              </div>
            </div>

            {/* Formatting Options */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Formatting Options</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">
                    <span className="label-text-alt">Indent Size</span>
                  </label>
                  <select
                    value={indentSize}
                    onChange={handleIndentChange}
                    className="select select-bordered w-full"
                    disabled={isMinified}
                  >
                    <option value={2}>2 spaces</option>
                    <option value={4}>4 spaces</option>
                    <option value={8}>8 spaces</option>
                    <option value={1}>1 space</option>
                  </select>
                </div>
                <div>
                  <label className="label">
                    <span className="label-text-alt">Output Type</span>
                  </label>
                  <select
                    value={isMinified ? 'minified' : 'formatted'}
                    onChange={handleFormatChange}
                    className="select select-bordered w-full"
                  >
                    <option value="formatted">Formatted</option>
                    <option value="minified">Minified</option>
                  </select>
                </div>
              </div>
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
                  <label className="label cursor-pointer">
                    <span className="label-text">Auto-format on input</span>
                    <input
                      type="checkbox"
                      checked={autoFormat}
                      onChange={(e) => setAutoFormat(e.target.checked)}
                      className="toggle toggle-primary"
                    />
                  </label>
                </div>
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text">Syntax highlighting</span>
                    <input
                      type="checkbox"
                      checked={syntaxHighlighting}
                      onChange={(e) => setSyntaxHighlighting(e.target.checked)}
                      className="toggle toggle-primary"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={loadSample}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Load Sample</span>
              </button>
              <button
                onClick={() => copyToClipboard(inputJson, 'input')}
                disabled={!inputJson.trim()}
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Format Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={formatJson}
                className="btn btn-primary w-full btn-lg"
                disabled={!inputJson.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Format JSON
              </button>
              {!formattedJson && inputJson.trim() && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Click Format to process your JSON
                </p>
              )}
            </div>
          </div>

          {/* Validation Results */}
          {validationResult && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Validation Results</h3>
                <div className="space-y-3">
                  <div className={`alert ${validationResult.isValid ? 'alert-success' : 'alert-error'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                      {validationResult.isValid ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      )}
                    </svg>
                    <span>
                      {validationResult.isValid ? 'Valid JSON' : 'Invalid JSON'}
                    </span>
                  </div>
                  
                  {validationResult.errors.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-error">Errors:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-error">
                        {validationResult.errors.map((error, index) => (
                          <li key={index}>{error}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {validationResult.warnings.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-warning">Warnings:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-warning">
                        {validationResult.warnings.map((warning, index) => (
                          <li key={index}>{warning}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* JSON Statistics */}
          {jsonStats && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">JSON Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('types')}
                      className={`btn btn-xs ${activeChart === 'types' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Types
                    </button>
                    <button
                      onClick={() => setActiveChart('depth')}
                      className={`btn btn-xs ${activeChart === 'depth' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Depth
                    </button>
                    <button
                      onClick={() => setActiveChart('size')}
                      className={`btn btn-xs ${activeChart === 'size' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Size
                    </button>
                    <button
                      onClick={() => setActiveChart('structure')}
                      className={`btn btn-xs ${activeChart === 'structure' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Structure
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'types' && typesData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={typesData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {typesData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'depth' && depthData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={depthData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="level" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="count" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'size' && sizeData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={sizeData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="type" />
                        <YAxis tickFormatter={(value) => `${(value / 1024).toFixed(1)}KB`} />
                        <Tooltip 
                          formatter={(value) => [`${(Number(value) / 1024).toFixed(2)} KB`, 'Size']}
                          content={<CustomTooltip />}
                        />
                        <Bar dataKey="size" fill="#00C49F" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'structure' && structureData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={structureData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="value" fill="#FF8042" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
                
                {/* Statistics Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{jsonStats.totalKeys}</div>
                    <div className="text-xs text-base-content/60">Total Keys</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{jsonStats.totalValues}</div>
                    <div className="text-xs text-base-content/60">Total Values</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{jsonStats.maxDepth}</div>
                    <div className="text-xs text-base-content/60">Max Depth</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-info">{(jsonStats.sizeInBytes / 1024).toFixed(1)}KB</div>
                    <div className="text-xs text-base-content/60">Size</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          {formattedJson && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(formattedJson, 'output')}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Formatted
                    </button>
                    {jsonStats && (
                      <button
                        onClick={() => copyToClipboard(
                          `JSON Statistics:\nTotal Keys: ${jsonStats.totalKeys}\nTotal Values: ${jsonStats.totalValues}\nMax Depth: ${jsonStats.maxDepth}\nSize: ${(jsonStats.sizeInBytes / 1024).toFixed(2)}KB\nString Values: ${jsonStats.stringValues}\nNumber Values: ${jsonStats.numberValues}\nBoolean Values: ${jsonStats.booleanValues}\nNull Values: ${jsonStats.nullValues}\nObjects: ${jsonStats.nestedObjects}\nArrays: ${jsonStats.arrays}`,
                          'stats'
                        )}
                        className="btn btn-outline btn-sm"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        Copy Stats
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Formatted Output */}
      {formattedJson && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Formatted Output</h3>
              <div className="flex gap-2">
                <span className="badge badge-outline">
                  {isMinified ? 'Minified' : `${indentSize}-space indent`}
                </span>
                <span className="badge badge-outline">
                  {(formattedJson.length / 1024).toFixed(1)}KB
                </span>
              </div>
            </div>
            <div className="relative">
              <textarea
                value={formattedJson}
                readOnly
                className="textarea textarea-bordered w-full h-96 font-mono text-sm bg-base-200"
                spellCheck="false"
              />
              <div className="absolute top-2 right-2">
                <button
                  onClick={() => copyToClipboard(formattedJson, 'output')}
                  className={`btn btn-sm ${copied === 'output' ? 'btn-success' : 'btn-primary'}`}
                >
                  {copied === 'output' ? (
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
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
