"use client";

import { useState, useEffect } from 'react';
import { Base64 } from 'js-base64';
import { getToolById } from '../constants';
import GenericFAQ from '../faqs/GenericFAQ';

export default function JwtDebuggerTool() {
  const [jwtInput, setJwtInput] = useState('');
  const [header, setHeader] = useState('');
  const [payload, setPayload] = useState('');
  const [signature, setSignature] = useState('');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [expiryInfo, setExpiryInfo] = useState('');
  const [copied, setCopied] = useState<null | 'header' | 'payload' | 'signature'>(null);

  // Try to decode JWT automatically when input changes
  useEffect(() => {
    if (jwtInput.trim()) {
      decodeJwt();
    } else {
      // Clear all states when input is empty
      setError('');
      setIsValid(null);
      setExpiryInfo('');
      setHeader('');
      setPayload('');
      setSignature('');
    }
  }, [jwtInput]);

  const decodeJwt = () => {
    try {
      setError('');
      setIsValid(null);
      setExpiryInfo('');

      const tokenParts = jwtInput.split('.');
      if (tokenParts.length !== 3) {
        throw new Error('Invalid JWT format. Expected 3 parts separated by dots.');
      }

      const [headerBase64, payloadBase64, signatureBase64] = tokenParts;

      // Decode header
      const headerJson = Base64.decode(headerBase64);
      const headerObj = JSON.parse(headerJson);
      setHeader(JSON.stringify(headerObj, null, 2));

      // Decode payload
      const payloadJson = Base64.decode(payloadBase64);
      const payloadObj = JSON.parse(payloadJson);
      setPayload(JSON.stringify(payloadObj, null, 2));

      // Set signature (just display, no verification in this client-side example)
      setSignature(signatureBase64);

      // Check expiry if present
      if (payloadObj.exp) {
        const now = Math.floor(Date.now() / 1000);
        const expiryDate = new Date(payloadObj.exp * 1000);
        
        if (payloadObj.exp < now) {
          setExpiryInfo(`Token expired on ${expiryDate.toLocaleString()}`);
          setIsValid(false);
        } else {
          setExpiryInfo(`Token expires on ${expiryDate.toLocaleString()} (in ${Math.floor((payloadObj.exp - now) / 86400)} days)`);
          setIsValid(true);
        }
      } else {
        setExpiryInfo('Token has no expiration');
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to decode JWT');
      setHeader('');
      setPayload('');
      setSignature('');
      setIsValid(false);
    }
  };

  const clearAll = () => {
    setJwtInput('');
    setHeader('');
    setPayload('');
    setSignature('');
    setError('');
    setIsValid(null);
    setExpiryInfo('');
  };

  const copyToClipboard = (text: string, type: 'header' | 'payload' | 'signature') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const loadSampleToken = () => {
    // Sample JWT token that expires in 1 year from now
    const sampleToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huLmRvZUBleGFtcGxlLmNvbSIsImlhdCI6MTczNTY4MDAwMCwiZXhwIjoxNzY3MjE2MDAwLCJpc3MiOiJodHRwczovL2V4YW1wbGUuY29tIiwiaWF0IjoxNzM1NjgwMDAwfQ.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8";
    setJwtInput(sampleToken);
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main JWT Decoder Section */}
      <div className="flex flex-col md:flex-row gap-2">
      {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Header with title and buttons on same row */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  JWT Token Input
                </h2>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0 flex-shrink-0">
                <button
                  onClick={loadSampleToken}
                  className="btn btn-ghost btn-sm gap-1 sm:gap-2 text-primary hover:text-primary-focus hidden md:flex"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="hidden lg:inline">Sample</span>
                </button>
                <button
                  onClick={() => copyToClipboard(jwtInput, 'header')}
                  disabled={!jwtInput.trim()}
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
            <p className="text-sm text-base-content/70">Paste your JWT token to decode and analyze</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">JWT Token</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <textarea
                value={jwtInput}
                onChange={(e) => setJwtInput(e.target.value)}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
                className="textarea mt-1 textarea-bordered w-full h-30 font-mono text-sm bg-base-200/50 focus:bg-base-100 transition-colors duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                style={{ 
                  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace'
                }}
              />
              <div className="mt-2 text-sm text-base-content/50 leading-relaxed">
                <span className="block sm:inline">Paste your JWT token above to decode the header, payload, and signature</span>
              </div>
            </div>
            
            {/* Error and Expiry Info */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-error/10 border border-error/20 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-error shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-sm font-medium text-error">Invalid JWT Token</div>
                  <div className="text-xs text-error/80">{error}</div>
                </div>
              </div>
            )}
            {expiryInfo && (
              <div className={`flex items-center gap-2 p-3 rounded-lg border ${isValid ? 'bg-success/10 border-success/20' : 'bg-error/10 border-error/20'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`shrink-0 h-5 w-5 ${isValid ? 'stroke-success' : 'stroke-error'}`} fill="none" viewBox="0 0 24 24">
                  {isValid ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  )}
                </svg>
                <div className="flex-1">
                  <div className={`text-sm font-medium ${isValid ? 'text-success' : 'text-error'}`}>
                    {isValid ? 'Token Valid' : 'Token Expired'}
                  </div>
                  <div className={`text-xs ${isValid ? 'text-success/80' : 'text-error/80'}`}>{expiryInfo}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Decoded Parts - Right Side */}
        <div className="space-y-3">
          {/* Header and Payload - Side by Side */}
          <div className="flex gap-2">
            {/* Header */}
            <div className="card bg-base-100 w-1/2 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center">
                  <h3 className="card-title text-base">Header</h3>
                  {header && (
                    <button
                      onClick={() => copyToClipboard(header, 'header')}
                      className="btn btn-ghost btn-sm"
                    >
                      {copied === 'header' ? (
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
                  )}
                </div>
                <div className="bg-black text-white p-4 rounded-lg font-mono">
                  <pre className="text-xs">
                    <code>{header || 'Header will appear here...'}</code>
                  </pre>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 w-1/2 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center">
                  <h3 className="card-title text-base">Payload</h3>
                  {payload && (
                    <button
                      onClick={() => copyToClipboard(payload, 'payload')}
                      className="btn btn-ghost btn-sm"
                    >
                      {copied === 'payload' ? (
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
                  )}
                </div>
                <div className="bg-black text-white p-4 rounded-lg font-mono">
                  <pre className="text-xs">
                    <code>{payload || 'Payload will appear here...'}</code>
                  </pre>
                </div>
              </div>
            </div>
           
          </div>

          {/* Signature - Full Width Below */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center">
                <h3 className="card-title text-base">Signature</h3>
                {signature && (
                  <button
                    onClick={() => copyToClipboard(signature, 'signature')}
                    className="btn btn-ghost btn-sm"
                  >
                    {copied === 'signature' ? (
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
                )}
              </div>
              <div className="bg-black text-white p-4 rounded-lg font-mono">
                <pre className="text-xs">
                  <code className="break-all">{signature || 'Signature will appear here...'}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

    
      <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">
              Common JWT Claims
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">iss</kbd>
                <span>Issuer (who created the token)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">sub</kbd>
                <span>Subject (who the token represents)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">aud</kbd>
                <span>Audience (who the token is intended for)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">exp</kbd>
                <span>Expiration time (Unix timestamp)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">nbf</kbd>
                <span>Not Before time (token is invalid before this)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">iat</kbd>
                <span>Issued At time (when token was created)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">jti</kbd>
                <span>JWT ID (unique identifier for the token)</span>
              </div>
            </div>
          </div>
        </div>

      {/* FAQ Section */}
      <GenericFAQ faqs={getToolById('jwt-debugger')?.faqs || []} />
    </div>
  );
}