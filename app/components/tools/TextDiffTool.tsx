"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../constants';

interface DiffResult {
  type: 'added' | 'removed' | 'unchanged';
  value: string;
  lineNumber?: number;
}

export default function TextDiffTool() {
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [diffResult, setDiffResult] = useState<DiffResult[]>([]);
  const [diffMode, setDiffMode] = useState<'character' | 'word' | 'line'>('line');
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [copied, setCopied] = useState<null | 'text1' | 'text2' | 'diff'>(null);
  const [stats, setStats] = useState({ added: 0, removed: 0, unchanged: 0 });

  // Sample presets
  const presets = {
    code: {
      text1: `function calculateSum(a, b) {
  return a + b;
}

function multiply(x, y) {
  return x * y;
}`,
      text2: `function calculateSum(a, b) {
  return a + b;
}

function multiply(x, y) {
  return x * y;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}`
    },
    text: {
      text1: `The quick brown fox jumps over the lazy dog.
This is a sample text for comparison.
We will see how the diff tool works.`,
      text2: `The quick brown fox jumps over the lazy dog.
This is a sample text for comparison.
We will see how the diff tool works with changes.
This is a new line added.`
    },
    json: {
      text1: `{
  "name": "John Doe",
  "age": 30,
  "city": "New York",
  "skills": ["JavaScript", "Python"]
}`,
      text2: `{
  "name": "John Doe",
  "age": 31,
  "city": "New York",
  "skills": ["JavaScript", "Python", "React"],
  "email": "john@example.com"
}`
    }
  } as const;

  // Simple diff algorithm for character/word/line level comparison
  const computeDiff = (str1: string, str2: string, mode: 'character' | 'word' | 'line'): DiffResult[] => {
    let arr1: string[];
    let arr2: string[];

    switch (mode) {
      case 'character':
        arr1 = str1.split('');
        arr2 = str2.split('');
        break;
      case 'word':
        arr1 = str1.split(/\s+/).filter(word => word.length > 0);
        arr2 = str2.split(/\s+/).filter(word => word.length > 0);
        break;
      case 'line':
        arr1 = str1.split('\n');
        arr2 = str2.split('\n');
        break;
    }

    const result: DiffResult[] = [];
    const maxLen = Math.max(arr1.length, arr2.length);

    for (let i = 0; i < maxLen; i++) {
      const item1 = arr1[i] || '';
      const item2 = arr2[i] || '';

      if (item1 === item2) {
        result.push({ type: 'unchanged', value: item1, lineNumber: i + 1 });
      } else {
        if (item1) {
          result.push({ type: 'removed', value: item1, lineNumber: i + 1 });
        }
        if (item2) {
          result.push({ type: 'added', value: item2, lineNumber: i + 1 });
        }
      }
    }

    return result;
  };

  // Process the diff
  const processDiff = () => {
    if (!text1.trim() && !text2.trim()) {
      setDiffResult([]);
      setStats({ added: 0, removed: 0, unchanged: 0 });
      return;
    }

    let processedText1 = text1;
    let processedText2 = text2;

    if (ignoreWhitespace) {
      processedText1 = text1.replace(/\s+/g, ' ').trim();
      processedText2 = text2.replace(/\s+/g, ' ').trim();
    }

    if (ignoreCase) {
      processedText1 = processedText1.toLowerCase();
      processedText2 = processedText2.toLowerCase();
    }

    const diff = computeDiff(processedText1, processedText2, diffMode);
    setDiffResult(diff);

    // Calculate stats
    const added = diff.filter(item => item.type === 'added').length;
    const removed = diff.filter(item => item.type === 'removed').length;
    const unchanged = diff.filter(item => item.type === 'unchanged').length;
    setStats({ added, removed, unchanged });
  };

  // Auto-process diff when inputs change
  useEffect(() => {
    processDiff();
  }, [text1, text2, diffMode, ignoreWhitespace, ignoreCase]);

  // Clear all fields
  const clearAll = () => {
    setText1('');
    setText2('');
    setDiffResult([]);
    setStats({ added: 0, removed: 0, unchanged: 0 });
  };

  // Copy to clipboard
  const copyToClipboard = (text: string, type: 'text1' | 'text2' | 'diff') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Load a preset
  const loadPreset = (presetKey: keyof typeof presets) => {
    const preset = presets[presetKey];
    setText1(preset.text1);
    setText2(preset.text2);
  };

  // Download the diff result
  const downloadDiff = () => {
    const diffText = diffResult.map(item => {
      const prefix = item.type === 'added' ? '+' : item.type === 'removed' ? '-' : ' ';
      return `${prefix} ${item.value}`;
    }).join('\n');
    
    const blob = new Blob([diffText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'text-diff-result.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Swap texts
  const swapTexts = () => {
    setText1(text2);
    setText2(text1);
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Text Diff Tool Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Text Comparison
                </h2>
                <p className="text-sm text-base-content/70 mt-1">Compare two texts and see the differences</p>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0">
                <button
                  onClick={() => copyToClipboard(text1, 'text1')}
                  disabled={!text1.trim()}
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

            {/* Presets */}
            <div className="flex flex-wrap gap-2">
              <div className="form-control w-full sm:w-auto">
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      loadPreset(e.target.value as keyof typeof presets);
                    }
                  }}
                  className="select select-bordered select-sm w-full sm:w-auto"
                  defaultValue=""
                >
                  <option value="" disabled>Load Sample</option>
                  <option value="code">Code Example</option>
                  <option value="text">Text Example</option>
                  <option value="json">JSON Example</option>
                </select>
              </div>
            </div>

            {/* Text Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Text 1 */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Original Text</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <textarea
                  value={text1}
                  onChange={(e) => setText1(e.target.value)}
                  placeholder="Enter the original text here..."
                  className="textarea textarea-bordered w-full h-40 font-mono text-sm bg-base-200/50 focus:bg-base-100 transition-colors duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                  style={{ 
                    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace'
                  }}
                />
              </div>

              {/* Text 2 */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Modified Text</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <textarea
                  value={text2}
                  onChange={(e) => setText2(e.target.value)}
                  placeholder="Enter the modified text here..."
                  className="textarea textarea-bordered w-full h-40 font-mono text-sm bg-base-200/50 focus:bg-base-100 transition-colors duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                  style={{ 
                    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace'
                  }}
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={swapTexts}
                className="btn btn-ghost btn-sm gap-2 text-primary hover:text-primary-focus"
                title="Swap the two text inputs"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Swap Texts
              </button>
            </div>
          </div>
        </div>

        {/* Output Section - Right Side */}
        <div className="space-y-3">
          {/* Settings Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Diff Settings</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text">Diff Mode</span>
                  </label>
                  <select
                    value={diffMode}
                    onChange={(e) => setDiffMode(e.target.value as 'character' | 'word' | 'line')}
                    className="select select-bordered select-sm w-full"
                  >
                    <option value="line">Line by Line</option>
                    <option value="word">Word by Word</option>
                    <option value="character">Character by Character</option>
                  </select>
                </div>
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text">Show Line Numbers</span>
                    <input
                      type="checkbox"
                      checked={showLineNumbers}
                      onChange={(e) => setShowLineNumbers(e.target.checked)}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                </div>
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text">Ignore Whitespace</span>
                    <input
                      type="checkbox"
                      checked={ignoreWhitespace}
                      onChange={(e) => setIgnoreWhitespace(e.target.checked)}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                </div>
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text">Ignore Case</span>
                    <input
                      type="checkbox"
                      checked={ignoreCase}
                      onChange={(e) => setIgnoreCase(e.target.checked)}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Diff Statistics</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="stat bg-success/10 rounded-lg">
                  <div className="stat-title text-success">Added</div>
                  <div className="stat-value text-success text-2xl">{stats.added}</div>
                </div>
                <div className="stat bg-error/10 rounded-lg">
                  <div className="stat-title text-error">Removed</div>
                  <div className="stat-value text-error text-2xl">{stats.removed}</div>
                </div>
                <div className="stat bg-info/10 rounded-lg">
                  <div className="stat-title text-info">Unchanged</div>
                  <div className="stat-value text-info text-2xl">{stats.unchanged}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Diff Result Card */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center">
                <h3 className="card-title text-base">Diff Result</h3>
                {diffResult.length > 0 && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => copyToClipboard(diffResult.map(item => `${item.type === 'added' ? '+' : item.type === 'removed' ? '-' : ' '} ${item.value}`).join('\n'), 'diff')}
                      className="btn btn-ghost btn-sm"
                    >
                      {copied === 'diff' ? (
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
                      onClick={downloadDiff}
                      disabled={!diffResult.length}
                      className="btn btn-ghost btn-sm"
                      title="Download diff result"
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
                    {diffResult.length > 0 ? (
                      diffResult.map((item, index) => (
                        <div
                          key={index}
                          className={`${
                            item.type === 'added' ? 'bg-green-900/50 text-green-300' :
                            item.type === 'removed' ? 'bg-red-900/50 text-red-300' :
                            'text-gray-300'
                          } ${item.type === 'added' ? 'border-l-2 border-green-500' : 
                              item.type === 'removed' ? 'border-l-2 border-red-500' : ''} 
                            px-2 py-1 my-1 rounded`}
                        >
                          {showLineNumbers && item.lineNumber && (
                            <span className="text-gray-500 mr-2 text-xs">
                              {item.lineNumber.toString().padStart(3, ' ')}:
                            </span>
                          )}
                          <span className="mr-2">
                            {item.type === 'added' ? '+' : item.type === 'removed' ? '-' : ' '}
                          </span>
                          {item.value}
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-500">Diff result will appear here...</div>
                    )}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Text Diff Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Text Diff Checker
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A text diff checker compares two pieces of text and highlights the differences between them. 
              This tool is useful for code reviews, document comparisons, and tracking changes in text files.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Line Mode</kbd>
                <span>Compare text line by line</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Word Mode</kbd>
                <span>Compare word by word</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Character Mode</kbd>
                <span>Compare character by character</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">Ignore Options</kbd>
                <span>Ignore case and whitespace</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('text-diff-checker-online-tool')?.faqs || []} />
    </div>
  );
} 