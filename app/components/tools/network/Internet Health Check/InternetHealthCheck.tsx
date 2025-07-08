// InternetHealthCheck.tsx

"use client";

import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

// ----- INTERFACES -----

interface CheckResult {
  id: number;
  ping: number;
  jitter: number;
  downloadSpeed: number; // in Mbps
  uploadSpeed: number; // in Mbps
  serverInfo: string;
  timestamp: Date;
  pingSamples: number[]; // For the latency chart
}

interface UserConnection {
  ipAddress: string;
  isp: string;
}

type CheckStatus = 'idle' | 'checking' | 'completed' | 'error';


// ----- COMPONENT -----

export default function InternetHealthCheck() {
  const [status, setStatus] = useState<CheckStatus>('idle');
  const [currentResult, setCurrentResult] = useState<CheckResult | null>(null);
  const [historicalData, setHistoricalData] = useState<CheckResult[]>([]);
  const [progressMessage, setProgressMessage] = useState('Ready to start the check.');
  const [activeChart, setActiveChart] = useState<'speed' | 'latency' | 'history'>('speed');
  const [copied, setCopied] = useState(false);
  const [userConnection, setUserConnection] = useState<UserConnection | null>(null);

  // Simulate fetching user connection details on component mount
  useEffect(() => {
    // In a real app, you might fetch this from an API. Here we simulate it.
    setUserConnection({
      ipAddress: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      isp: 'Simulated ISP, Inc.'
    });
  }, []);

  // ----- SIMULATION LOGIC -----

  const handleStartCheck = () => {
    setStatus('checking');
    setCurrentResult(null);

    const steps = [
      { delay: 1000, message: 'Finding optimal server...' },
      { delay: 1500, message: 'Testing latency & jitter...' },
      { delay: 3500, message: 'Testing download speed...' },
      { delay: 3000, message: 'Testing upload speed...' },
      { delay: 500, message: 'Finalizing results...' },
    ];

    let currentStep = 0;
    const runStep = () => {
      if (currentStep < steps.length) {
        setProgressMessage(steps[currentStep].message);
        setTimeout(runStep, steps[currentStep].delay);
        currentStep++;
      } else {
        const ping = Math.floor(Math.random() * (150 - 5 + 1)) + 5;
        const jitter = Math.floor(Math.random() * (30 - 1 + 1)) + 1;
        const pingSamples = Array.from({ length: 10 }, () => Math.max(1, Math.round(ping + (Math.random() - 0.5) * jitter * 2)));
        const downloadSpeed = parseFloat((Math.random() * (500 - 10) + 10).toFixed(2));
        const uploadSpeed = parseFloat((Math.random() * (100 - 5) + 5).toFixed(2));

        const newResult: CheckResult = {
          id: Date.now(),
          ping, jitter, downloadSpeed, uploadSpeed,
          serverInfo: 'Simulated Server (Mumbai, IN)',
          timestamp: new Date(),
          pingSamples,
        };

        setCurrentResult(newResult);
        setHistoricalData(prev => [newResult, ...prev].slice(0, 10));
        setStatus('completed');
        setProgressMessage('Check complete!');
      }
    };
    runStep();
  };

  // ----- HELPER FUNCTIONS -----

  const resetCheck = () => {
    setStatus('idle');
    setCurrentResult(null);
    setProgressMessage('Ready to start the check.');
  };

  const copyToClipboard = () => {
    if (!currentResult) return;
    const summaryText = `Internet Health Check Results:\n- Download: ${currentResult.downloadSpeed} Mbps\n- Upload: ${currentResult.uploadSpeed} Mbps\n- Latency: ${currentResult.ping} ms\n- Jitter: ${currentResult.jitter} ms\n- Server: ${currentResult.serverInfo}`;
    navigator.clipboard.writeText(summaryText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  
  const getSpeedColor = (speed: number) => speed > 100 ? 'text-success' : speed > 25 ? 'text-info' : speed > 5 ? 'text-warning' : 'text-error';
  const getLatencyColor = (ping: number) => ping < 30 ? 'text-success' : ping < 100 ? 'text-info' : ping < 250 ? 'text-warning' : 'text-error';
  
  // ----- CHART DATA & TOOLTIPS -----

  const speedData = currentResult ? [{ name: 'Download', speed: currentResult.downloadSpeed }, { name: 'Upload', speed: currentResult.uploadSpeed }] : [];
  const latencyData = currentResult ? currentResult.pingSamples.map((p, i) => ({ sample: i + 1, ping: p })) : [];
  const historyChartData = historicalData.map(r => ({ name: new Date(r.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), Download: r.downloadSpeed, Upload: r.uploadSpeed })).reverse();
  
  const CustomTooltip = ({ active, payload, label, unit = '' }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-200 p-3 shadow-md rounded-md border border-base-300">
          <p className="font-semibold text-base-content">{label}</p>
          {payload.map((item: any) => ( <p key={item.name} style={{ color: item.color }} className="text-sm">{item.name}: <span className="font-medium">{item.value.toFixed(2)} {unit}</span></p>))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full space-y-4">
      {/* Main layout container: stacks on mobile, side-by-side on desktop */}
      <div className="flex flex-col lg:flex-row gap-4">
        
        {/* ----- CONTROLS & INFO SECTION (LEFT) ----- */}
        <div className="w-full lg:w-1/3">
          <div className="card bg-base-100 h-full shadow-sm">
            <div className="card-body flex flex-col justify-between">
              <div>
                <h2 className="card-title text-xl md:text-2xl">Internet Health Check</h2>
                <p className="text-base-content/70 mt-1">Test your internet's performance and stability.</p>
              </div>

              {/* User Connection Info */}
              <div className="space-y-2 py-4">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-base-content/80">Your ISP</span>
                  <span className="font-mono text-base-content/60">{userConnection?.isp || 'Loading...'}</span>
                </div>
                 <div className="flex justify-between text-sm">
                  <span className="font-medium text-base-content/80">Your IP</span>
                  <span className="font-mono text-base-content/60">{userConnection?.ipAddress || 'Loading...'}</span>
                </div>
              </div>

              {/* Main Action Button */}
              <div className="flex flex-col items-center gap-4 my-4">
                <button
                  onClick={handleStartCheck}
                  className="btn btn-primary btn-lg rounded-full w-48 h-48 text-3xl font-bold shadow-lg hover:shadow-primary/30 transition-all duration-300"
                  disabled={status === 'checking'}
                >
                  {status === 'checking' ? <span className="loading loading-dots loading-lg"></span> : 'Start'}
                </button>
                <div className="text-center h-10">
                  <p className="text-base-content/80 font-medium">{progressMessage}</p>
                  {status === 'checking' && <progress className="progress progress-primary w-56 mt-2"></progress>}
                </div>
              </div>
              
              <div className="card-actions justify-end">
                <button onClick={resetCheck} className="btn btn-ghost btn-sm">Reset</button>
              </div>
            </div>
          </div>
        </div>

        {/* ----- RESULTS & CHARTS SECTION (RIGHT) ----- */}
        <div className="w-full lg:w-2/3 space-y-4">
          {status === 'idle' && (
             <div className="card bg-base-100 shadow-sm h-full">
                <div className="card-body items-center justify-center text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    <h3 className="card-title mt-4">Awaiting Test</h3>
                    <p className="text-base-content/60 max-w-sm">Your internet health results including speeds, latency, and visual charts will appear here once you start the check.</p>
                </div>
            </div>
          )}

          {currentResult && status === 'completed' && (
            <>
              {/* Summary Card */}
              <div className="card bg-base-100 shadow-sm">
                <div className="card-body">
                  <h3 className="card-title text-base">Test Summary</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center py-4">
                    {/* Responsive result boxes */}
                    <div className="p-2">
                        <div className="text-sm text-base-content/70">Download</div>
                        <div className={`text-3xl md:text-4xl font-bold ${getSpeedColor(currentResult.downloadSpeed)}`}>{currentResult.downloadSpeed.toFixed(1)}</div>
                        <div className="text-sm font-medium">Mbps</div>
                    </div>
                     <div className="p-2">
                        <div className="text-sm text-base-content/70">Upload</div>
                        <div className={`text-3xl md:text-4xl font-bold ${getSpeedColor(currentResult.uploadSpeed)}`}>{currentResult.uploadSpeed.toFixed(1)}</div>
                        <div className="text-sm font-medium">Mbps</div>
                    </div>
                     <div className="p-2">
                        <div className="text-sm text-base-content/70">Latency</div>
                        <div className={`text-3xl md:text-4xl font-bold ${getLatencyColor(currentResult.ping)}`}>{currentResult.ping}</div>
                        <div className="text-sm font-medium">ms</div>
                    </div>
                     <div className="p-2">
                        <div className="text-sm text-base-content/70">Jitter</div>
                        <div className={`text-3xl md:text-4xl font-bold ${getLatencyColor(currentResult.jitter)}`}>{currentResult.jitter}</div>
                        <div className="text-sm font-medium">ms</div>
                    </div>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center text-xs text-base-content/60 px-2 pt-2">
                      <span>Server: <strong>{currentResult.serverInfo}</strong></span>
                      <button onClick={copyToClipboard} className="btn btn-ghost btn-sm gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        {copied ? 'Copied!' : 'Copy Results'}
                      </button>
                  </div>
                </div>
              </div>

              {/* Charts Card */}
              <div className="card bg-base-100 shadow-sm">
                <div className="card-body">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                    <h3 className="card-title text-base">Visual Analysis</h3>
                    <div className="tabs tabs-boxed">
                      <a onClick={() => setActiveChart('speed')} className={`tab tab-sm sm:tab-md ${activeChart === 'speed' ? 'tab-active' : ''}`}>Speed</a>
                      <a onClick={() => setActiveChart('latency')} className={`tab tab-sm sm:tab-md ${activeChart === 'latency' ? 'tab-active' : ''}`}>Latency</a>
                      <a onClick={() => setActiveChart('history')} className={`tab tab-sm sm:tab-md ${activeChart === 'history' ? 'tab-active' : ''}`}>History</a>
                    </div>
                  </div>
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'speed' ? (
                          <BarChart data={speedData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis type="number" unit=" Mbps" />
                              <YAxis type="category" dataKey="name" width={70} />
                              <Tooltip content={<CustomTooltip unit="Mbps" />} cursor={{fill: 'rgba(128,128,128,0.1)'}}/>
                              <Bar dataKey="speed" unit="Mbps" barSize={35}>
                                  {speedData.map((entry, index) => <Cell key={`cell-${index}`} fill={index === 0 ? '#1f77b4' : '#ff7f0e'} />)}
                              </Bar>
                          </BarChart>
                      ) : activeChart === 'latency' ? (
                          <LineChart data={latencyData} margin={{ top: 5, right: 30, left: 0, bottom: 20 }}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="sample" label={{ value: 'Ping Sample', position: 'insideBottom', offset: -10 }} />
                              <YAxis unit="ms" />
                              <Tooltip labelFormatter={(label) => `Sample ${label}`} formatter={(value: number) => [`${value} ms`, 'Latency']} />
                              <Line type="monotone" dataKey="ping" name="Latency" stroke="#8884d8" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                          </LineChart>
                      ) : (
                          <BarChart data={historyChartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="name" />
                              <YAxis unit=" Mbps" allowDecimals={false} />
                              <Tooltip content={<CustomTooltip unit="Mbps" />} />
                              <Legend />
                              <Bar dataKey="Download" fill="#1f77b4" unit="Mbps" />
                              <Bar dataKey="Upload" fill="#ff7f0e" unit="Mbps" />
                          </BarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}