"use client";

import { useState, useEffect } from 'react';

interface Cookie {
  name: string;
  value: string;
  domain: string;
  path: string;
  expires: string | null;
  maxAge: number | null;
  secure: boolean;
  httpOnly: boolean;
  sameSite: string;
  size: number;
  priority: string;
  timestamp: string;
}

interface CookieStats {
  total: number;
  secure: number;
  httpOnly: number;
  session: number;
  persistent: number;
  thirdParty: number;
  firstParty: number;
  totalSize: number;
}

interface CookieAnalysis {
  hasSecureCookies: boolean;
  hasHttpOnlyCookies: boolean;
  hasSessionCookies: boolean;
  hasPersistentCookies: boolean;
  hasThirdPartyCookies: boolean;
  securityScore: number;
  recommendations: string[];
}

interface FilterOptions {
  secure: boolean;
  httpOnly: boolean;
  session: boolean;
  thirdParty: boolean;
}

export default function CookieInspector() {
  const [cookies, setCookies] = useState<Cookie[]>([]);
  const [filteredCookies, setFilteredCookies] = useState<Cookie[]>([]);
  const [stats, setStats] = useState<CookieStats | null>(null);
  const [analysis, setAnalysis] = useState<CookieAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'json' | 'table'>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCookie, setSelectedCookie] = useState<Cookie | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    secure: false,
    httpOnly: false,
    session: false,
    thirdParty: false
  });

  const getAllCookies = (): Cookie[] => {
    try {
      const cookieString = document.cookie;
      if (!cookieString) return [];

      const cookieArray: Cookie[] = [];
      const cookies = cookieString.split(';');

      cookies.forEach(cookie => {
        const [nameValue, ...attributes] = cookie.trim().split(';');
        const [name, value] = nameValue.split('=');
        
        if (name && value) {
          const cookieObj: Cookie = {
            name: name.trim(),
            value: value.trim(),
            domain: window.location.hostname,
            path: '/',
            expires: null,
            maxAge: null,
            secure: false,
            httpOnly: false,
            sameSite: 'Lax',
            size: name.length + value.length,
            priority: 'Medium',
            timestamp: new Date().toISOString()
          };

          attributes.forEach(attr => {
            const [attrName, attrValue] = attr.trim().split('=');
            const lowerAttrName = attrName.toLowerCase();
            
            switch (lowerAttrName) {
              case 'domain':
                cookieObj.domain = attrValue || window.location.hostname;
                break;
              case 'path':
                cookieObj.path = attrValue || '/';
                break;
              case 'expires':
                cookieObj.expires = attrValue;
                break;
              case 'max-age':
                cookieObj.maxAge = parseInt(attrValue);
                break;
              case 'secure':
                cookieObj.secure = true;
                break;
              case 'httponly':
                cookieObj.httpOnly = true;
                break;
              case 'samesite':
                cookieObj.sameSite = attrValue || 'Lax';
                break;
              case 'priority':
                cookieObj.priority = attrValue || 'Medium';
                break;
            }
          });

          cookieArray.push(cookieObj);
        }
      });

      return cookieArray;
    } catch (err) {
      console.error('Error reading cookies:', err);
      return [];
    }
  };

  const analyzeCookies = (cookieList: Cookie[]): CookieAnalysis => {
    const hasSecureCookies = cookieList.some(c => c.secure);
    const hasHttpOnlyCookies = cookieList.some(c => c.httpOnly);
    const hasSessionCookies = cookieList.some(c => !c.expires && !c.maxAge);
    const hasPersistentCookies = cookieList.some(c => c.expires || c.maxAge);
    const hasThirdPartyCookies = cookieList.some(c => !c.domain.includes(window.location.hostname));

    let securityScore = 100;
    const recommendations: string[] = [];

    if (!hasSecureCookies) {
      securityScore -= 20;
      recommendations.push('Consider using Secure flag for sensitive cookies');
    }

    if (!hasHttpOnlyCookies) {
      securityScore -= 15;
      recommendations.push('Use HttpOnly flag to prevent XSS attacks');
    }

    if (hasThirdPartyCookies) {
      securityScore -= 10;
      recommendations.push('Review third-party cookies for privacy compliance');
    }

    if (cookieList.some(c => c.sameSite === 'None' && !c.secure)) {
      securityScore -= 15;
      recommendations.push('SameSite=None requires Secure flag');
    }

    if (cookieList.length > 20) {
      securityScore -= 5;
      recommendations.push('Consider reducing the number of cookies');
    }

    return {
      hasSecureCookies,
      hasHttpOnlyCookies,
      hasSessionCookies,
      hasPersistentCookies,
      hasThirdPartyCookies,
      securityScore: Math.max(0, securityScore),
      recommendations
    };
  };

  const calculateStats = (cookieList: Cookie[]): CookieStats => {
    return {
      total: cookieList.length,
      secure: cookieList.filter(c => c.secure).length,
      httpOnly: cookieList.filter(c => c.httpOnly).length,
      session: cookieList.filter(c => !c.expires && !c.maxAge).length,
      persistent: cookieList.filter(c => c.expires || c.maxAge).length,
      thirdParty: cookieList.filter(c => !c.domain.includes(window.location.hostname)).length,
      firstParty: cookieList.filter(c => c.domain.includes(window.location.hostname)).length,
      totalSize: cookieList.reduce((sum, c) => sum + c.size, 0)
    };
  };

  const refreshCookies = () => {
    setLoading(true);
    setError(null);

    try {
      const cookieList = getAllCookies();
      setCookies(cookieList);
      setFilteredCookies(cookieList);
      setStats(calculateStats(cookieList));
      setAnalysis(analyzeCookies(cookieList));
    } catch (err) {
      setError('Failed to read cookies. Please check your browser settings.');
    } finally {
      setLoading(false);
    }
  };

  const filterCookies = () => {
    let filtered = cookies;

    if (searchTerm) {
      filtered = filtered.filter(cookie => 
        cookie.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cookie.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cookie.domain.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterOptions.secure) {
      filtered = filtered.filter(cookie => cookie.secure);
    }

    if (filterOptions.httpOnly) {
      filtered = filtered.filter(cookie => cookie.httpOnly);
    }

    if (filterOptions.session) {
      filtered = filtered.filter(cookie => !cookie.expires && !cookie.maxAge);
    }

    if (filterOptions.thirdParty) {
      filtered = filtered.filter(cookie => !cookie.domain.includes(window.location.hostname));
    }

    setFilteredCookies(filtered);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, key: keyof FilterOptions) => {
    setFilterOptions(prev => ({
      ...prev,
      [key]: e.target.checked
    }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  useEffect(() => {
    refreshCookies();
  }, []);

  useEffect(() => {
    filterCookies();
  }, [cookies, searchTerm, filterOptions]);

  const copyToClipboard = async (text: string, type: 'summary' | 'json' | 'table') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const deleteCookie = (cookie: Cookie) => {
    try {
      document.cookie = `${cookie.name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${cookie.path}; domain=${cookie.domain}`;
      refreshCookies();
    } catch (err) {
      setError('Failed to delete cookie');
    }
  };

  const editCookie = (cookie: Cookie) => {
    setSelectedCookie(cookie);
  };

  const getSecurityStatusColor = (isSecure: boolean): string => {
    return isSecure ? 'text-green-600' : 'text-red-600';
  };

  const getSecurityStatusIcon = (isSecure: boolean): string => {
    return isSecure ? '✅' : '⚠️';
  };

  const getExpiryStatus = (cookie: Cookie): string => {
    if (cookie.expires) {
      const expiryDate = new Date(cookie.expires);
      const now = new Date();
      if (expiryDate > now) {
        return `Expires: ${expiryDate.toLocaleString()}`;
      } else {
        return 'Expired';
      }
    } else if (cookie.maxAge) {
      return `Max-Age: ${cookie.maxAge}s`;
    } else {
      return 'Session Cookie';
    }
  };

  const generateSummary = (): string => {
    if (!stats || !analysis) return '';
    
    return `Cookie Inspector Summary
Total Cookies: ${stats.total}
Secure Cookies: ${stats.secure}/${stats.total}
HttpOnly Cookies: ${stats.httpOnly}/${stats.total}
Session Cookies: ${stats.session}
Persistent Cookies: ${stats.persistent}
Third-Party Cookies: ${stats.thirdParty}
Total Size: ${stats.totalSize} bytes
Security Score: ${analysis.securityScore}/100

Recommendations:
${analysis.recommendations.map(rec => `- ${rec}`).join('\n')}

Domain: ${window.location.hostname}
Timestamp: ${new Date().toLocaleString()}`;
  };

  const generateJSON = (): string => {
    if (!cookies.length) return '';
    return JSON.stringify(cookies, null, 2);
  };

  const generateTable = (): string => {
    if (!cookies.length) return '';
    
    const headers = ['Name', 'Value', 'Domain', 'Path', 'Expires', 'Secure', 'HttpOnly', 'SameSite', 'Size'];
    const rows = cookies.map(cookie => [
      cookie.name,
      cookie.value,
      cookie.domain,
      cookie.path,
      getExpiryStatus(cookie),
      cookie.secure ? 'Yes' : 'No',
      cookie.httpOnly ? 'Yes' : 'No',
      cookie.sameSite,
      `${cookie.size} bytes`
    ]);

    return [headers, ...rows]
      .map(row => row.join('\t'))
      .join('\n');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      refreshCookies();
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Cookie Inspector Tool
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          View, analyze, and manage browser cookies for the current domain.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Cookie Details ({cookies.length} cookies)
        </h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Domain</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Path</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Size</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {cookies.map((cookie, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {cookie.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    <div className="max-w-xs truncate" title={cookie.value}>
                      {cookie.value}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {cookie.domain}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {cookie.path}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {cookie.size} bytes
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {cookies.length === 0 && !loading && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="text-6xl mb-4">🍪</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No Cookies Found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            No cookies are currently set for this domain. This could be due to browser settings, 
            privacy extensions, or the site not using cookies.
          </p>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          About Cookie Inspector
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Cookie Inspector allows you to view, analyze, and manage browser cookies for the current domain. 
            This tool helps developers and security professionals understand how cookies are being used 
            and identify potential security or privacy issues.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">How It Works:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Reads all cookies accessible to the current domain</li>
            <li>Analyzes cookie attributes and security settings</li>
            <li>Provides recommendations for security improvements</li>
            <li>Allows export of cookie data in various formats</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Cookie Attributes:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li><strong>Secure:</strong> Cookie only sent over HTTPS connections</li>
            <li><strong>HttpOnly:</strong> Prevents JavaScript access to the cookie</li>
            <li><strong>SameSite:</strong> Controls cross-site cookie behavior</li>
            <li><strong>Expires/Max-Age:</strong> Determines cookie lifetime</li>
            <li><strong>Domain:</strong> Specifies which domains can access the cookie</li>
            <li><strong>Path:</strong> Restricts cookie to specific URL paths</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Security Best Practices:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>Use Secure flag for sensitive cookies</li>
            <li>Enable HttpOnly for session cookies</li>
            <li>Set appropriate SameSite values</li>
            <li>Limit cookie lifetime to necessary duration</li>
            <li>Minimize the number of cookies used</li>
            <li>Regularly review and clean up unused cookies</li>
          </ul>
        </div>
      </div>
      <input
        type="text"
        placeholder="Search cookies..."
        className="input input-bordered w-full"
        value={searchTerm}
        onChange={handleSearchChange}
        onKeyPress={handleKeyPress}
      />
      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text">Secure Only</span>
          <input 
            type="checkbox" 
            className="toggle toggle-primary" 
            checked={filterOptions.secure}
            onChange={(e) => handleInputChange(e, 'secure')}
          />
        </label>
      </div>
    </div>
  );
} 
