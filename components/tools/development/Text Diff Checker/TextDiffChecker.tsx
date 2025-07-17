"use client";

import { useState, useEffect, useCallback } from 'react';

interface DiffResult {
  lineDifferences: Array<{
    lineNumber: number;
    originalText: string;
    newText: string;
    type: 'added' | 'removed' | 'modified' | 'unchanged';
    originalChars: Array<{ char: string; type: 'unchanged' | 'removed' }>;
    newChars: Array<{ char: string; type: 'unchanged' | 'added' }>;
  }>;
}

export default function TextDiffChecker() {
  const [originalText, setOriginalText] = useState('');
  const [newText, setNewText] = useState('');
  const [diffResult, setDiffResult] = useState<DiffResult | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);

  // Character-by-character comparison function
  const compareCharacters = useCallback((str1: string, str2: string) => {
    const chars1: Array<{ char: string; type: 'unchanged' | 'removed' }> = [];
    const chars2: Array<{ char: string; type: 'unchanged' | 'added' }> = [];
    
    const maxLength = Math.max(str1.length, str2.length);
    
    for (let i = 0; i < maxLength; i++) {
      const char1 = str1[i] || '';
      const char2 = str2[i] || '';
      
      if (char1 === char2) {
        chars1.push({ char: char1, type: 'unchanged' });
        chars2.push({ char: char2, type: 'unchanged' });
      } else {
        chars1.push({ char: char1, type: 'removed' });
        chars2.push({ char: char2, type: 'added' });
      }
    }
    
    return { originalChars: chars1, newChars: chars2 };
  }, []);

  // Calculate text differences
  const calculateDiff = useCallback(() => {
    if (!originalText.trim() || !newText.trim()) {
      setIsCalculated(false);
      return;
    }

    const lines1 = originalText.split('\n');
    const lines2 = newText.split('\n');

    const lineDifferences: Array<{ 
      lineNumber: number; 
      originalText: string; 
      newText: string; 
      type: 'added' | 'removed' | 'modified' | 'unchanged';
      originalChars: Array<{ char: string; type: 'unchanged' | 'removed' }>;
      newChars: Array<{ char: string; type: 'unchanged' | 'added' }>;
    }> = [];

    // Simple line-by-line comparison
    const maxLines = Math.max(lines1.length, lines2.length);
    
    for (let i = 0; i < maxLines; i++) {
      const line1 = lines1[i] || '';
      const line2 = lines2[i] || '';

      if (line1 === line2) {
        const charComparison = compareCharacters(line1, line2);
        lineDifferences.push({ 
          lineNumber: i + 1, 
          originalText: line1, 
          newText: line2, 
          type: 'unchanged',
          ...charComparison
        });
      } else if (line1 === '') {
        const charComparison = compareCharacters('', line2);
        lineDifferences.push({ 
          lineNumber: i + 1, 
          originalText: '', 
          newText: line2, 
          type: 'added',
          ...charComparison
        });
      } else if (line2 === '') {
        const charComparison = compareCharacters(line1, '');
        lineDifferences.push({ 
          lineNumber: i + 1, 
          originalText: line1, 
          newText: '', 
          type: 'removed',
          ...charComparison
        });
      } else {
        // Modified line
        const charComparison = compareCharacters(line1, line2);
        lineDifferences.push({ 
          lineNumber: i + 1, 
          originalText: line1, 
          newText: line2, 
          type: 'modified',
          ...charComparison
        });
      }
    }

    const result: DiffResult = {
      lineDifferences
    };

    setDiffResult(result);
    setIsCalculated(true);
  }, [originalText, newText, compareCharacters]);

  // Auto-calculate when inputs change
  useEffect(() => {
    if (originalText.trim() && newText.trim()) {
      calculateDiff();
    } else {
      setIsCalculated(false);
    }
  }, [originalText, newText, calculateDiff]);

  // Clear all
  const clearAll = useCallback(() => {
    setOriginalText('');
    setNewText('');
    setDiffResult(null);
    setIsCalculated(false);
  }, []);

  // Render character with highlighting
  const renderCharacters = (chars: Array<{ char: string; type: 'unchanged' | 'removed' | 'added' }>, isOriginal: boolean) => {
    return chars.map((charObj, charIndex) => (
      <span
        key={charIndex}
        className={`${
          charObj.type === 'unchanged' ? '' :
          isOriginal && charObj.type === 'removed' ? 'bg-error text-error-content' :
          !isOriginal && charObj.type === 'added' ? 'bg-success text-success-content' :
          ''
        }`}
      >
        {charObj.char || ' '}
      </span>
    ));
  };

  return (
    <div>
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-0">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body">
            {/* Text Inputs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Original Text */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Original Text</span>
                  <button onClick={clearAll} className="btn btn-ghost btn-xs">Clear</button>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <textarea
                  value={originalText}
                  onChange={(e) => setOriginalText(e.target.value)}
                  placeholder="Enter the original text here..."
                  className="textarea textarea-bordered w-full h-64 font-mono text-sm"
                  rows={10}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    The text you want to compare against
                  </span>
                </div>
              </div>

              {/* New Text */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">New Text</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <textarea
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="Enter the new text here..."
                  className="textarea textarea-bordered w-full h-64 font-mono text-sm"
                  rows={10}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    The text you want to compare with the original
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison - Right Side */}
        {isCalculated && diffResult && (
          <div className="card bg-base-100 shadow-xs -mt-2">
            <div className="card-body">
              <h3 className="card-title text-base">Side-by-Side Comparison</h3>
              <div className="overflow-x-auto">
                <div className="min-w-full">
                  {/* Header */}
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div className="font-semibold text-error">Original Text</div>
                    <div className="font-semibold text-success">New Text</div>
                  </div>
                  
                  {/* Line-by-line comparison */}
                  <div className="font-mono text-sm space-y-1 max-h-96 overflow-y-auto">
                    {diffResult.lineDifferences.map((diff, index) => (
                      <div key={index} className="grid grid-cols-2 gap-4">
                        {/* Original Text Line */}
                        <div className="p-2 rounded bg-base-200/50">
                          <span className="text-xs text-base-content/60 mr-2">
                            {diff.lineNumber}
                          </span>
                          {renderCharacters(diff.originalChars, true)}
                        </div>
                        
                        {/* New Text Line */}
                        <div className="p-2 rounded bg-base-200/50">
                          <span className="text-xs text-base-content/60 mr-2">
                            {diff.lineNumber}
                          </span>
                          {renderCharacters(diff.newChars, false)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
