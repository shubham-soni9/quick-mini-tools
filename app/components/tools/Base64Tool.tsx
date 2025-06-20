"use client";

import { useState, useEffect } from 'react';
import { CopyIcon, DownloadIcon, SwitchIcon, MagicWandIcon } from '@radix-ui/react-icons';

export default function Base64Tool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [operation, setOperation] = useState('encode');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [preset, setPreset] = useState('text');
  const [autoDetect, setAutoDetect] = useState(true);

  // Sample presets
  const presets = {
    text: 'Hello world!',
    json: '{"name":"John","age":30,"city":"New York"}',
    url: 'https://example.com/path?query=value',
    html: '<div class="container"><h1>Title</h1><p>Content</p></div>',
    svg: '<svg width="100" height="100"><circle cx="50" cy="50" r="40" fill="red"/></svg>'
  } as const;
  type PresetKey = keyof typeof presets;

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    if (autoDetect && e.target.value) {
      detectOperation(e.target.value);
    }
  };

  // Auto-detect if input is likely Base64
  const detectOperation = (text : string) => {
    const isLikelyBase64 = /^[A-Za-z0-9+/=]+$/.test(text.trim()) && 
      (text.trim().length % 4 === 0 || !text.includes(' '));
    setOperation(isLikelyBase64 ? 'decode' : 'encode');
  };

  // Process the input
  const processInput = () => {
    setIsProcessing(true);
    setError('');
    
    try {
      if (operation === 'encode') {
        const encoded = btoa(unescape(encodeURIComponent(input)));
        setOutput(encoded);
      } else {
        const decoded = decodeURIComponent(escape(atob(input)));
        setOutput(decoded);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setError(`Error: ${errorMsg}`);
      setOutput('');
    } finally {
      setIsProcessing(false);
    }
  };

  // Clear all fields
  const clearAll = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Download the output
  const downloadOutput = () => {
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `base64-${operation}d.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Load a preset
  const loadPreset = () => {
    setInput(presets[preset as PresetKey]);
  };

  // Toggle operation
  const toggleOperation = () => {
    setOperation(operation === 'encode' ? 'decode' : 'encode');
    if (input) {
      // Swap input and output when toggling
      setInput(output);
      setOutput(input);
    }
  };

  // Effect to process input when operation changes (if there's input)
  useEffect(() => {
    if (input) {
      processInput();
    }
  }, [operation]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Base64 Encoder/Decoder</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Convert text to Base64 or decode Base64 back to text
        </p>
      </div>

      {/* Tool Description */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/30">
        <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
          How to use this tool
        </h3>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• <strong>Encode:</strong> Paste your text and it will be converted to Base64</li>
          <li>• <strong>Decode:</strong> Paste Base64 text and it will be converted back to original</li>
          <li>• Use presets to quickly test different content types</li>
          <li>• Toggle auto-detect to automatically determine encode/decode mode</li>
        </ul>
      </div>

      {/* Presets Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Sample Presets
            </label>
            <select
              value={preset}
              onChange={(e) => setPreset(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
            >
              <option value="text">Plain Text</option>
              <option value="json">JSON</option>
              <option value="url">URL</option>
              <option value="html">HTML</option>
              <option value="svg">SVG</option>
            </select>
          </div>
          <button
            onClick={loadPreset}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors flex items-center gap-2"
          >
            <MagicWandIcon />
            Load Preset
          </button>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoDetect"
              checked={autoDetect}
              onChange={(e) => setAutoDetect(e.target.checked)}
              className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-600"
            />
            <label htmlFor="autoDetect" className="text-sm text-gray-700 dark:text-gray-300">
              Auto-detect mode
            </label>
          </div>
        </div>
      </div>

      {/* Input/Output Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex justify-between items-center">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {operation === 'encode' ? 'Original Text' : 'Base64 Encoded Text'}
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => copyToClipboard(input)}
                disabled={!input}
                className="p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="Copy input"
              >
                <CopyIcon />
              </button>
              <button
                onClick={clearAll}
                className="p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="Clear all"
              >
                ×
              </button>
            </div>
          </div>
          <textarea
            value={input}
            onChange={handleInputChange}
            placeholder={operation === 'encode' 
              ? 'Enter text to encode to Base64...' 
              : 'Enter Base64 text to decode...'}
            className="w-full h-64 p-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-mono text-sm focus:outline-none resize-none"
          />
        </div>

        {/* Output Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex justify-between items-center">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {operation === 'encode' ? 'Base64 Encoded Text' : 'Decoded Text'}
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => copyToClipboard(output)}
                disabled={!output}
                className="p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="Copy output"
              >
                <CopyIcon />
              </button>
              <button
                onClick={downloadOutput}
                disabled={!output}
                className="p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="Download output"
              >
                <DownloadIcon />
              </button>
            </div>
          </div>
          <textarea
            value={output}
            readOnly
            placeholder={operation === 'encode' 
              ? 'Base64 encoded text will appear here...' 
              : 'Decoded text will appear here...'}
            className="w-full h-64 p-4 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-mono text-sm focus:outline-none resize-none"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={processInput}
          disabled={!input.trim() || isProcessing}
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2 shadow-md hover:shadow-lg"
        >
          {isProcessing ? (
            'Processing...'
          ) : operation === 'encode' ? (
            'Encode to Base64'
          ) : (
            'Decode from Base64'
          )}
        </button>

        <button
          onClick={toggleOperation}
          className="px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors flex items-center gap-2 shadow-md hover:shadow-lg"
          title="Switch between encode/decode"
        >
          <SwitchIcon />
          Switch Mode
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-900/30">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Additional Information */}
      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-white mb-2">About Base64</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format.
          It's commonly used when there is a need to encode binary data that needs to be stored and transferred over media designed to deal with text.
        </p>
      </div>
    </div>
  );
}