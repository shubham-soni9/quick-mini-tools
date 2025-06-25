"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '../tools-categories';
import axios from 'axios';
import GenericFAQ from '../faqs/GenericFAQ';

interface IPInfo {
  ip: string;
  country: string;
  countryCode: string;
  region: string;
  regionName: string;
  city: string;
  zip: string;
  lat: number;
  lon: number;
  timezone: string;
  isp: string;
  org: string;
  as: string;
  query: string;
}

interface LocalIPInfo {
  localIP: string;
  publicIP: string;
  userAgent: string;
  language: string;
  platform: string;
  cookiesEnabled: boolean;
  doNotTrack: string | null;
  timezone: string;
  screenResolution: string;
  colorDepth: number;
}

export default function WhatIsMyIP() {
  const [ipInfo, setIpInfo] = useState<IPInfo | null>(null);
  const [localInfo, setLocalInfo] = useState<LocalIPInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'public' | 'local' | 'all'>(null);

  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-IN');
  };

  const getPublicIPInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get('http://ip-api.com/json');
      const data = response.data;
      
      setIpInfo({
        ip: data.query,
        country: data.country,
        countryCode: data.countryCode,
        region: data.region,
        regionName: data.regionName,
        city: data.city,
        zip: data.zip,
        lat: data.lat,
        lon: data.lon,
        timezone: data.timezone,
        isp: data.isp,
        org: data.org,
        as: data.as,
        query: data.query
      });
    } catch (err) {
      setError('Failed to fetch IP information');
    } finally {
      setLoading(false);
    }
  };

  const getLocalInfo = () => {
    const localInfo: LocalIPInfo = {
      localIP: 'Detecting...',
      publicIP: ipInfo?.ip || 'Unknown',
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      cookiesEnabled: navigator.cookieEnabled,
      doNotTrack: navigator.doNotTrack,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screenResolution: `${screen.width}x${screen.height}`,
      colorDepth: screen.colorDepth
    };

    const RTCPeerConnection = window.RTCPeerConnection || 
      (window as any).webkitRTCPeerConnection || 
      (window as any).mozRTCPeerConnection;

    if (RTCPeerConnection) {
      const pc = new RTCPeerConnection({
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
      });

      pc.createDataChannel('');
      pc.createOffer().then(offer => pc.setLocalDescription(offer));

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          const candidate = event.candidate.candidate;
          const match = candidate.match(/([0-9]{1,3}(\.[0-9]{1,3}){3})/);
          if (match) {
            localInfo.localIP = match[1];
            setLocalInfo({ ...localInfo });
          }
        }
      };

      setTimeout(() => {
        if (localInfo.localIP === 'Detecting...') {
          localInfo.localIP = 'Unable to detect';
          setLocalInfo(localInfo);
        }
        pc.close();
      }, 3000);
    } else {
      localInfo.localIP = 'WebRTC not supported';
      setLocalInfo(localInfo);
    }
  };

  useEffect(() => {
    getPublicIPInfo();
  }, []);

  useEffect(() => {
    if (ipInfo) {
      getLocalInfo();
    }
  }, [ipInfo]);

  const copyToClipboard = (content: string, type: 'public' | 'local' | 'all') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const tool = getToolById('what-is-my-ip-address-checker');

  if (loading) {
    return (
      <div className="space-y-3 mx-auto">
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body text-center">
            <div className="loading loading-spinner loading-lg"></div>
            <p className="mt-4">Detecting your IP address...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3 mx-auto">
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body text-center">
            <div className="text-error text-4xl mb-4">⚠️</div>
            <h3 className="text-lg font-semibold mb-2">Error</h3>
            <p className="text-base-content/70 mb-4">{error}</p>
            <button 
              onClick={getPublicIPInfo}
              className="btn btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Public IP Information */}
        <div className="card bg-base-100 shadow-xs flex-1">
          <div className="card-body">
            <div className="flex justify-between items-start gap-4 mb-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Public IP Information
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Public IP: ${ipInfo?.ip}\nCountry: ${ipInfo?.country}\nCity: ${ipInfo?.city}\nISP: ${ipInfo?.isp}`,
                  'public'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "public" ? "Copied!" : "Copy"}
              </button>
            </div>
            
            {ipInfo && (
              <div className="space-y-4">
                {/* IP Address Display */}
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-mono font-bold text-primary">
                    {ipInfo.ip}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Your Public IP Address
                  </div>
                </div>

                {/* Location Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-base-content">Location</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Country:</span>
                        <span className="font-mono">{ipInfo.country}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Region:</span>
                        <span className="font-mono">{ipInfo.regionName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>City:</span>
                        <span className="font-mono">{ipInfo.city}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ZIP Code:</span>
                        <span className="font-mono">{ipInfo.zip}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-base-content">Network</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>ISP:</span>
                        <span className="font-mono">{ipInfo.isp}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Organization:</span>
                        <span className="font-mono">{ipInfo.org}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>AS Number:</span>
                        <span className="font-mono">{ipInfo.as}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timezone:</span>
                        <span className="font-mono">{ipInfo.timezone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Coordinates */}
                {ipInfo.lat && ipInfo.lon && (
                  <div className="space-y-2">
                    <h3 className="font-semibold text-base-content">Coordinates</h3>
                    <div className="flex justify-between text-sm">
                      <span>Latitude:</span>
                      <span className="font-mono">{ipInfo.lat}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Longitude:</span>
                      <span className="font-mono">{ipInfo.lon}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Local Information */}
        <div className="card bg-base-100 shadow-xs flex-1">
          <div className="card-body">
            <div className="flex justify-between items-start gap-4 mb-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Browser Information
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Local IP: ${localInfo?.localIP}\nUser Agent: ${localInfo?.userAgent}\nPlatform: ${localInfo?.platform}\nLanguage: ${localInfo?.language}`,
                  'local'
                )}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "local" ? "Copied!" : "Copy"}
              </button>
            </div>
            
            {localInfo && (
              <div className="space-y-4">
                {/* Local IP Display */}
                <div className="text-center p-4 bg-secondary/10 rounded-lg">
                  <div className="text-xl font-mono font-bold text-secondary">
                    {localInfo.localIP}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Local IP Address
                  </div>
                </div>

                {/* Browser Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-base-content">Browser Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Platform:</span>
                      <span className="font-mono">{localInfo.platform}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Language:</span>
                      <span className="font-mono">{localInfo.language}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Timezone:</span>
                      <span className="font-mono">{localInfo.timezone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cookies:</span>
                      <span className="font-mono">{localInfo.cookiesEnabled ? 'Enabled' : 'Disabled'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Do Not Track:</span>
                      <span className="font-mono">{localInfo.doNotTrack || 'Not Set'}</span>
                    </div>
                  </div>
                </div>

                {/* Display Information */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-base-content">Display</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Resolution:</span>
                      <span className="font-mono">{localInfo.screenResolution}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Color Depth:</span>
                      <span className="font-mono">{localInfo.colorDepth} bit</span>
                    </div>
                  </div>
                </div>

                {/* User Agent (Truncated) */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-base-content">User Agent</h3>
                  <div className="text-xs font-mono bg-base-200 p-2 rounded break-all">
                    {localInfo.userAgent.length > 100 
                      ? localInfo.userAgent.substring(0, 100) + '...'
                      : localInfo.userAgent
                    }
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Copy All Information */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <div className="flex justify-between items-center">
            <h3 className="card-title text-base">Export Information</h3>
            <button
              onClick={() => copyToClipboard(
                `IP Address Information\n\nPublic IP: ${ipInfo?.ip}\nCountry: ${ipInfo?.country}\nRegion: ${ipInfo?.regionName}\nCity: ${ipInfo?.city}\nISP: ${ipInfo?.isp}\n\nLocal IP: ${localInfo?.localIP}\nPlatform: ${localInfo?.platform}\nLanguage: ${localInfo?.language}\nTimezone: ${localInfo?.timezone}`,
                'all'
              )}
              className="btn btn-primary btn-sm"
            >
              {copied === "all" ? "Copied!" : "Copy All Info"}
            </button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About IP Address Detection</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This tool detects your public IP address and provides detailed information about your location and network. The public IP is your address on the internet, while the local IP is your address on your local network.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Public IP:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Assigned by your ISP</li>
                  <li>• Visible to websites you visit</li>
                  <li>• Can reveal general location</li>
                  <li>• May change periodically</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Local IP:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Assigned by your router</li>
                  <li>• Only visible on local network</li>
                  <li>• Usually starts with 192.168.x.x</li>
                  <li>• Used for local communication</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <GenericFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 
