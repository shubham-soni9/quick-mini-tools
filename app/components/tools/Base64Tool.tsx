"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../constants';

export default function Base64Tool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [operation, setOperation] = useState('encode');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [preset, setPreset] = useState('text');
  const [copied, setCopied] = useState<null | 'input' | 'output'>(null);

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
    if (e.target.value) {
      detectOperation(e.target.value);
    }
  };

  // Auto-detect if input is likely Base64
  const detectOperation = (text: string) => {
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
        // For encoding, handle UTF-8 characters properly
        const encoded = btoa(unescape(encodeURIComponent(input)));
        setOutput(encoded);
      } else {
        // For decoding, handle potential URI malformed errors
        try {
          const decoded = atob(input);
          // Try to decode as UTF-8, but fallback gracefully
          try {
            const utf8Decoded = decodeURIComponent(escape(decoded));
            setOutput(utf8Decoded);
          } catch (uriError) {
            // If URI decoding fails, just use the raw decoded string
            setOutput(decoded);
          }
        } catch (base64Error) {
          throw new Error('Invalid Base64 string. Please check your input.');
        }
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
  const copyToClipboard = (text: string, type: 'input' | 'output') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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
    // Clear output when switching modes
    setOutput('');
    setError('');
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Base64 Tool Section */}
      <div className="flex flex-col md:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Header with title and buttons on same row */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  Base64 {operation === 'encode' ? 'Encoder' : 'Decoder'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0 flex-shrink-0">
                <button
                  onClick={loadPreset}
                  className="btn btn-ghost btn-sm gap-1 sm:gap-2 text-primary hover:text-primary-focus hidden md:flex"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="hidden lg:inline">Preset</span>
                </button>
                <button
                  onClick={() => copyToClipboard(input, 'input')}
                  disabled={!input.trim()}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="hidden sm:inline">Copy</span>
                </button>
                <button
                  onClick={clearAll}
                  className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  <span className="hidden sm:inline">Clear</span>
                </button>
              </div>
            </div>
            
            {/* Description below title and buttons */}
            <p className="text-sm text-base-content/70">
              {operation === 'encode' ? 'Convert text to Base64 encoding' : 'Decode Base64 text back to original format'}
            </p>

            {/* Presets and Auto-detect */}
            <div className="flex flex-wrap gap-2">
              <div className="form-control w-full sm:w-auto">
                <select
                  value={preset}
                  onChange={(e) => setPreset(e.target.value)}
                  className="select select-bordered select-sm w-full sm:w-auto"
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
                className="btn btn-ghost btn-sm gap-2 text-primary hover:text-primary-focus md:hidden"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Load Preset
              </button>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {operation === 'encode' ? 'Original Text' : 'Base64 Encoded Text'}
                </span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <textarea
                value={input}
                onChange={handleInputChange}
                placeholder={operation === 'encode' 
                  ? 'Enter text to encode to Base64...' 
                  : 'Enter Base64 text to decode...'}
                className="textarea mt-1 textarea-bordered w-full h-30 font-mono text-sm bg-base-200/50 focus:bg-base-100 transition-colors duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                style={{ 
                  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace'
                }}
              />
              <div className="mt-2 text-sm text-base-content/50 leading-relaxed">
                <span className="block sm:inline">
                  {operation === 'encode' 
                    ? 'Enter your text above to convert it to Base64 encoding'
                    : 'Enter your Base64 encoded text above to decode it back to the original format'}
                </span>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-error/10 border border-error/20 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-error shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-sm font-medium text-error">Processing Error</div>
                  <div className="text-xs text-error/80">{error}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Output Section - Right Side */}
        <div className="space-y-3">
          {/* Output Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center">
                <h3 className="card-title text-base">
                  {operation === 'encode' ? 'Base64 Encoded Text' : 'Decoded Text'}
                </h3>
                {output && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => copyToClipboard(output, 'output')}
                      className="btn btn-ghost btn-sm"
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
                    <button
                      onClick={downloadOutput}
                      disabled={!output}
                      className="btn btn-ghost btn-sm"
                      title="Download output"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
              <div className="bg-black text-white p-4 rounded-lg font-mono">
                <pre className="text-xs">
                  <code className="break-all">{output || `${operation === 'encode' ? 'Base64 encoded text' : 'Decoded text'} will appear here...`}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Controls Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={processInput}
                  disabled={!input.trim() || isProcessing}
                  className="btn btn-primary gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  {isProcessing ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Processing...
                    </>
                  ) : operation === 'encode' ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                      </svg>
                      Encode to Base64
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                      Decode from Base64
                    </>
                  )}
                </button>

                <button
                  onClick={toggleOperation}
                  className="btn btn-outline gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                  title="Switch between encode/decode"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                  Switch Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Base64 Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Base64 Encoding
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format.
              It's commonly used when there is a need to encode binary data that needs to be stored and transferred over media designed to deal with text.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Common Uses</kbd>
                <span>Email attachments, data URLs, API responses</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Character Set</kbd>
                <span>A-Z, a-z, 0-9, +, /, = (padding)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Size Increase</kbd>
                <span>~33% larger than original binary data</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">URL Safe</kbd>
                <span>Uses - and _ instead of + and /</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('base64')?.faqs || []} />
    </div>
  );
}