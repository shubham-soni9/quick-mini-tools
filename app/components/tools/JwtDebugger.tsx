"use client";

import { useState, useEffect } from 'react';
import { Base64 } from 'js-base64';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../constants';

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

  return (
    <div className="space-y-4 mx-auto pb-4 max-w-6xl">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          JWT Token
        </label>
        <textarea
          value={jwtInput}
          onChange={(e) => setJwtInput(e.target.value)}
          placeholder="Paste your JWT token here (e.g., eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c)"
          className="w-full h-24 p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-mono text-sm"
        />
        {error && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {expiryInfo && (
          <p className={`mt-2 text-sm ${isValid ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {expiryInfo}
          </p>
        )}
      </div>

      {/* Output Sections */}
      <div className="flex flex-row gap-4">
        {/* Header */}
        <div className="min-w-0 flex-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Header
            </label>
            {header && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyToClipboard(header, 'header')}
                  className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                >
                  {copied === 'header' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            )}
          </div>
          <pre className="w-full h-30 p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-auto text-xs break-words">
            {header || 'Header will appear here...'}
          </pre>
        </div>

        {/* Payload */}
        <div className="min-w-0 flex-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Payload
            </label>
            {payload && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyToClipboard(payload, 'payload')}
                  className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                >
                  {copied === 'payload' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            )}
          </div>
          <pre className="w-full h-30 p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-auto text-xs break-words">
            {payload || 'Payload will appear here...'}
          </pre>
        </div>
      </div>

      {/* Signature - full width below */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 mt-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Signature
          </label>
          {signature && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => copyToClipboard(signature, 'signature')}
                className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'signature' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          )}
        </div>
        <pre className="w-full h-24 p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-auto text-xs break-all">
          {signature || 'Signature will appear here...'}
        </pre>
      </div>

      {/* Controls - moved below signature */}
      <div className="flex gap-2 justify-end mt-2">
        <button
          onClick={decodeJwt}
          disabled={!jwtInput.trim()}
          className="text-sm px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
        >
          Decode JWT
        </button>
        <button
          onClick={clearAll}
          className="text-sm px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Common JWT Claims Explanation */}
      {payload && (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-medium text-gray-900 dark:text-gray-200 mb-2">
            Common JWT Claims
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700 dark:text-gray-300">
            <div><span className="font-mono">iss</span> - Issuer (who created the token)</div>
            <div><span className="font-mono">sub</span> - Subject (who the token represents)</div>
            <div><span className="font-mono">aud</span> - Audience (who the token is intended for)</div>
            <div><span className="font-mono">exp</span> - Expiration time (Unix timestamp)</div>
            <div><span className="font-mono">nbf</span> - Not Before time (token is invalid before this)</div>
            <div><span className="font-mono">iat</span> - Issued At time (when token was created)</div>
            <div><span className="font-mono">jti</span> - JWT ID (unique identifier for the token)</div>
          </div>
        </div>
      )}

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('jwt-debugger')?.faqs || []} />
    </div>
  );
}