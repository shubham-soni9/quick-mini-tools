"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../constants';

interface EncodingOptions {
  encodeSpaces: boolean;
  encodeUnicode: boolean;
  encodeSpecialChars: boolean;
  preserveReserved: boolean;
}

export default function UrlEncoderTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [operation, setOperation] = useState<'encode' | 'decode'>('encode');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState<null | 'input' | 'output'>(null);
  const [encodingOptions, setEncodingOptions] = useState<EncodingOptions>({
    encodeSpaces: true,
    encodeUnicode: true,
    encodeSpecialChars: true,
    preserveReserved: true
  });

  // Sample URLs for testing
  const sampleUrls = {
    'simple': 'https://example.com/path with spaces?param=value&other=test',
    'unicode': 'https://example.com/路径/文件.html?name=José&city=北京',
    'special': 'https://example.com/path?param=value with & and = signs',
    'complex': 'https://api.example.com/v1/users?name=John Doe&email=john@example.com&query=test&data={"key":"value"}',
    'file': 'file:///C:/Users/User/Documents/My File.txt',
    'email': 'mailto:user@example.com?subject=Hello World&body=This is a test message'
  } as const;

  // Reserved characters that should be preserved in URLs
  const reservedChars = ['!', '*', "'", '(', ')', ';', ':', '@', '&', '=', '+', '$', ',', '/', '?', '#', '[', ']'];

  // Custom URL encoding function
  const customEncodeURIComponent = (str: string, options: EncodingOptions): string => {
    let result = str;

    // Handle spaces
    if (options.encodeSpaces) {
      result = result.replace(/ /g, '%20');
    }

    // Handle Unicode characters
    if (options.encodeUnicode) {
      result = result.replace(/[^\x00-\x7F]/g, (char) => {
        return encodeURIComponent(char);
      });
    }

    // Handle special characters
    if (options.encodeSpecialChars) {
      const specialChars = /[<>"{}|\\^`]/g;
      result = result.replace(specialChars, (char) => {
        return encodeURIComponent(char);
      });
    }

    // Preserve reserved characters if option is enabled
    if (options.preserveReserved) {
      reservedChars.forEach(char => {
        const encoded = encodeURIComponent(char);
        result = result.replace(new RegExp('\\' + char, 'g'), char);
      });
    }

    return result;
  };

  // Custom URL decoding function
  const customDecodeURIComponent = (str: string): string => {
    try {
      return decodeURIComponent(str);
    } catch (error) {
      // If decodeURIComponent fails, try a more lenient approach
      try {
        return decodeURI(str);
      } catch (secondError) {
        throw new Error('Invalid URL encoding');
      }
    }
  };

  // Process the input
  const processInput = () => {
    setError('');
    
    if (!input.trim()) {
      setOutput('');
      return;
    }

    try {
      if (operation === 'encode') {
        const encoded = customEncodeURIComponent(input, encodingOptions);
        setOutput(encoded);
      } else {
        const decoded = customDecodeURIComponent(input);
        setOutput(decoded);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setError(`Error: ${errorMsg}`);
      setOutput('');
    }
  };

  // Auto-process when input or options change
  useEffect(() => {
    processInput();
  }, [input, operation, encodingOptions]);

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
    a.download = `url-${operation}d.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Load a sample URL
  const loadSampleUrl = (urlKey: keyof typeof sampleUrls) => {
    setInput(sampleUrls[urlKey]);
  };

  // Toggle operation
  const toggleOperation = () => {
    setOperation(operation === 'encode' ? 'decode' : 'encode');
    // Clear output when switching modes
    setOutput('');
    setError('');
  };

  // Swap input and output
  const swapInputOutput = () => {
    if (output) {
      setInput(output);
      setOutput('');
    }
  };

  // Analyze URL components
  const analyzeUrl = (url: string) => {
    try {
      const urlObj = new URL(url);
      return {
        protocol: urlObj.protocol,
        hostname: urlObj.hostname,
        port: urlObj.port,
        pathname: urlObj.pathname,
        search: urlObj.search,
        hash: urlObj.hash,
        isValid: true
      };
    } catch {
      return { isValid: false };
    }
  };

  const urlAnalysis = input ? analyzeUrl(input) : null;

  return (
    <div className="space-y-3 mx-auto">
      {/* Main URL Encoder/Decoder Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  URL {operation === 'encode' ? 'Encoder' : 'Decoder'}
                </h2>
                <p className="text-sm text-base-content/70 mt-1">
                  {operation === 'encode' 
                    ? 'Convert URLs to URL-safe format' 
                    : 'Decode URL-encoded strings back to original format'}
                </p>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0">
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
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span className="hidden sm:inline">Clear</span>
                </button>
              </div>
            </div>

            {/* Sample URLs */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sample URLs</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.entries(sampleUrls).map(([name, url]) => (
                  <button
                    key={name}
                    onClick={() => loadSampleUrl(name as keyof typeof sampleUrls)}
                    className="btn btn-ghost btn-xs text-primary hover:text-primary-focus"
                  >
                    {name.charAt(0).toUpperCase() + name.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Encoding Options (only show for encode mode) */}
            {operation === 'encode' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Encoding Options</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="label cursor-pointer">
                    <span className="label-text text-sm">Encode Spaces</span>
                    <input
                      type="checkbox"
                      checked={encodingOptions.encodeSpaces}
                      onChange={(e) => setEncodingOptions({ ...encodingOptions, encodeSpaces: e.target.checked })}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                  <label className="label cursor-pointer">
                    <span className="label-text text-sm">Encode Unicode</span>
                    <input
                      type="checkbox"
                      checked={encodingOptions.encodeUnicode}
                      onChange={(e) => setEncodingOptions({ ...encodingOptions, encodeUnicode: e.target.checked })}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                  <label className="label cursor-pointer">
                    <span className="label-text text-sm">Encode Special Chars</span>
                    <input
                      type="checkbox"
                      checked={encodingOptions.encodeSpecialChars}
                      onChange={(e) => setEncodingOptions({ ...encodingOptions, encodeSpecialChars: e.target.checked })}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                  <label className="label cursor-pointer">
                    <span className="label-text text-sm">Preserve Reserved</span>
                    <input
                      type="checkbox"
                      checked={encodingOptions.preserveReserved}
                      onChange={(e) => setEncodingOptions({ ...encodingOptions, preserveReserved: e.target.checked })}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Input Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {operation === 'encode' ? 'Original URL' : 'Encoded URL'}
                </span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={operation === 'encode' 
                  ? 'Enter URL to encode...' 
                  : 'Enter encoded URL to decode...'}
                className="textarea textarea-bordered w-full h-32 font-mono text-sm bg-base-200/50 focus:bg-base-100 transition-colors duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                style={{ 
                  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace'
                }}
              />
              <div className="mt-2 text-sm text-base-content/50 leading-relaxed">
                <span className="block sm:inline">
                  {operation === 'encode' 
                    ? 'Enter your URL above to convert it to URL-safe format'
                    : 'Enter your encoded URL above to decode it back to the original format'}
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
                  {operation === 'encode' ? 'Encoded URL' : 'Decoded URL'}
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
                  <code className="break-all">{output || `${operation === 'encode' ? 'Encoded URL' : 'Decoded URL'} will appear here...`}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* URL Analysis Card */}
          {urlAnalysis && urlAnalysis.isValid && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">URL Analysis</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Protocol:</span>
                    <span className="font-mono">{urlAnalysis.protocol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Hostname:</span>
                    <span className="font-mono">{urlAnalysis.hostname}</span>
                  </div>
                  {urlAnalysis.port && (
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Port:</span>
                      <span className="font-mono">{urlAnalysis.port}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Path:</span>
                    <span className="font-mono">{urlAnalysis.pathname}</span>
                  </div>
                  {urlAnalysis.search && (
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Query:</span>
                      <span className="font-mono">{urlAnalysis.search}</span>
                    </div>
                  )}
                  {urlAnalysis.hash && (
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Hash:</span>
                      <span className="font-mono">{urlAnalysis.hash}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Controls Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex flex-wrap items-center justify-center gap-4">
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
                {output && (
                  <button
                    onClick={swapInputOutput}
                    className="btn btn-outline gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                    title="Swap input and output"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                    Swap
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About URL Encoding Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About URL Encoding
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              URL encoding (also called percent-encoding) converts characters that are not allowed in URLs into a format that can be transmitted over the internet. 
              This is essential for web development, API calls, and data transmission.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Spaces</kbd>
                <span>Converted to %20</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Special Chars</kbd>
                <span>&, =, ?, # encoded</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Unicode</kbd>
                <span>Non-ASCII characters</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Reserved</kbd>
                <span>URL structure characters</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('url-encoder-decoder-online-tool')?.faqs || []} />
    </div>
  );
} 