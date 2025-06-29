"use client";

import { useState } from 'react';

export default function JsonToCsvTool() {
  const [jsonInput, setJsonInput] = useState('');
  const [csvOutput, setCsvOutput] = useState('');
  const [error, setError] = useState('');

  const convertJsonToCsv = () => {
    try {
      setError('');
      const data = JSON.parse(jsonInput);
      
      if (Array.isArray(data) && data.length > 0) {
        // Get headers from the first object
        const headers = Object.keys(data[0]);
        
        // Create CSV content
        const csvHeaders = headers.join(',');
        const csvRows = data.map(row => 
          headers.map(header => {
            const value = row[header] || '';
            // Escape quotes and wrap in quotes if contains comma or quote
            return typeof value === 'string' && (value.includes(',') || value.includes('"'))
              ? `"${value.replace(/"/g, '""')}"`
              : value;
          }).join(',')
        );
        
        const csv = [csvHeaders, ...csvRows].join('\n');
        setCsvOutput(csv);
      } else {
        setError('Please provide a valid array of objects');
      }
    } catch (err) {
      setError('Invalid JSON format');
    }
  };

  const clearAll = () => {
    setJsonInput('');
    setCsvOutput('');
    setError('');
  };

  const downloadCsv = () => {
    if (csvOutput) {
      const blob = new Blob([csvOutput], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'converted.csv';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tool Description */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
          How to use JSON to CSV Converter
        </h3>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• Paste your JSON array of objects in the input field</li>
          <li>• Click "Convert to CSV" to transform your data</li>
          <li>• Download the result or copy the CSV output</li>
        </ul>
      </div>

      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          JSON Input
        </label>
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder='[{"name": "John", "age": 30}, {"name": "Jane", "age": 25}]'
          className="w-full h-40 p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-mono text-sm"
        />
        {error && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={convertJsonToCsv}
          disabled={!jsonInput.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          Convert to CSV
        </button>
        <button
          onClick={clearAll}
          className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
        >
          Clear All
        </button>
        {csvOutput && (
          <button
            onClick={downloadCsv}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Download CSV
          </button>
        )}
      </div>

      {/* Output Section */}
      {csvOutput && (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              CSV Output
            </label>
            <button
              onClick={() => navigator.clipboard.writeText(csvOutput)}
              className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
            >
              Copy to Clipboard
            </button>
          </div>
          <textarea
            value={csvOutput}
            readOnly
            className="w-full h-40 p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono text-sm"
          />
        </div>
      )}
    </div>
  );
} 
