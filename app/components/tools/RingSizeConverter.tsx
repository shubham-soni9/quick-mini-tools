"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Conversion {
  fromSize: number;
  fromSystem: string;
  toSystem: string;
  toSize: number;
  timestamp: Date;
}

const RingSizeConverter: React.FC = () => {
  const [fromSize, setFromSize] = useState<string>('');
  const [fromSystem, setFromSystem] = useState<string>('US');
  const [toSystem, setToSystem] = useState<string>('EU');
  const [toSize, setToSize] = useState<string>('');
  const [history, setHistory] = useState<Conversion[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const systems = [
    { value: 'US', name: 'US (United States)' },
    { value: 'EU', name: 'EU (European)' },
    { value: 'UK', name: 'UK (United Kingdom)' },
    { value: 'JP', name: 'JP (Japan)' },
    { value: 'MM', name: 'MM (Millimeters)' }
  ];

  // Conversion formulas (approximate)
  const convertRingSize = (size: number, from: string, to: string): number => {
    if (from === to) return size;
    
    // Convert to US first, then to target
    let usSize = size;
    
    // Convert from source to US
    switch (from) {
      case 'EU':
        usSize = size - 0.5;
        break;
      case 'UK':
        usSize = size + 0.5;
        break;
      case 'JP':
        usSize = (size - 1) * 0.5;
        break;
      case 'MM':
        usSize = (size - 15.7) / 0.8;
        break;
      default: // US
        usSize = size;
    }
    
    // Convert from US to target
    switch (to) {
      case 'EU':
        return usSize + 0.5;
      case 'UK':
        return usSize - 0.5;
      case 'JP':
        return usSize * 2 + 1;
      case 'MM':
        return usSize * 0.8 + 15.7;
      default: // US
        return usSize;
    }
  };

  const addToHistory = (fromSize: number, fromSystem: string, toSystem: string, toSize: number) => {
    const newConv = { fromSize, fromSystem, toSystem, toSize, timestamp: new Date() };
    const newHistory = [newConv, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('ringSizeHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('ringSizeHistory');
  };

  const quickExamples = [
    { size: '7', from: 'US', to: 'EU', description: 'US 7 to EU' },
    { size: '17', from: 'EU', to: 'US', description: 'EU 17 to US' },
    { size: '6.5', from: 'UK', to: 'US', description: 'UK 6.5 to US' },
    { size: '18', from: 'MM', to: 'US', description: '18mm to US' }
  ];

  const chartData = Array.from({ length: 20 }, (_, i) => {
    const usSize = i + 3;
    const euSize = convertRingSize(usSize, 'US', 'EU');
    const ukSize = convertRingSize(usSize, 'US', 'UK');
    const jpSize = convertRingSize(usSize, 'US', 'JP');
    const mmSize = convertRingSize(usSize, 'US', 'MM');
    return { usSize, euSize, ukSize, jpSize, mmSize };
  });

  useEffect(() => {
    const saved = localStorage.getItem('ringSizeHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  useEffect(() => {
    if (fromSize && fromSystem && toSystem) {
      const size = parseFloat(fromSize);
      if (!isNaN(size)) {
        const converted = convertRingSize(size, fromSystem, toSystem);
        setToSize(converted.toFixed(1));
        addToHistory(size, fromSystem, toSystem, converted);
      }
    }
  }, [fromSize, fromSystem, toSystem]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Ring Size Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between different international ring size systems
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">From Size</span>
                </label>
                <input
                  type="number"
                  value={fromSize}
                  onChange={(e) => setFromSize(e.target.value)}
                  placeholder="Enter size"
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">From System</span>
                </label>
                <select
                  value={fromSystem}
                  onChange={(e) => setFromSystem(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {systems.map(system => (
                    <option key={system.value} value={system.value}>
                      {system.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">To System</span>
                </label>
                <select
                  value={toSystem}
                  onChange={(e) => setToSystem(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {systems.map(system => (
                    <option key={system.value} value={system.value}>
                      {system.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="divider"></div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Converted Size</span>
              </label>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="text-2xl font-mono text-base-content">
                  {toSize ? `${toSize} ${toSystem}` : 'Enter a size to convert'}
                </div>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Quick Examples</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setFromSize(example.size);
                      setFromSystem(example.from);
                      setToSystem(example.to);
                    }}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Ring Size Comparison</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="usSize" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="usSize" stroke="#3b82f6" name="US" />
                    <Line type="monotone" dataKey="euSize" stroke="#10b981" name="EU" />
                    <Line type="monotone" dataKey="ukSize" stroke="#f59e0b" name="UK" />
                    <Line type="monotone" dataKey="jpSize" stroke="#8b5cf6" name="JP" />
                    <Line type="monotone" dataKey="mmSize" stroke="#ef4444" name="MM" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Conversion History</h3>
                <div className="space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-xs btn-outline"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                  {history.length > 0 && (
                    <button onClick={clearHistory} className="btn btn-xs btn-error">
                      Clear
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">No conversion history yet.</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-mono">
                              {item.fromSize} {item.fromSystem} → {item.toSize.toFixed(1)} {item.toSystem}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setFromSize(item.fromSize.toString());
                              setFromSystem(item.fromSystem);
                              setToSystem(item.toSystem);
                            }}
                            className="ml-2 btn btn-xs btn-ghost"
                          >
                            Use
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Ring Size Converter</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Convert between different international ring sizing systems for jewelry purchases.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Size Systems:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>US:</strong> United States sizing (most common)</li>
                  <li>• <strong>EU:</strong> European sizing (continental Europe)</li>
                  <li>• <strong>UK:</strong> United Kingdom sizing</li>
                  <li>• <strong>JP:</strong> Japanese sizing</li>
                  <li>• <strong>MM:</strong> Direct millimeter measurement</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Size Ranges:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>US:</strong> 3-13 (women), 7-16 (men)</li>
                  <li>• <strong>EU:</strong> 44-67 (women), 50-73 (men)</li>
                  <li>• <strong>UK:</strong> H-Z+ (women), L-Z+ (men)</li>
                  <li>• <strong>JP:</strong> 1-30</li>
                  <li>• <strong>MM:</strong> 14-26mm diameter</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Engagement ring sizing</li>
                <li>• International jewelry shopping</li>
                <li>• Wedding band selection</li>
                <li>• Jewelry import/export</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RingSizeConverter; 