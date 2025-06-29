"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Conversion {
  fromSize: string;
  fromSystem: string;
  toSystem: string;
  toSize: string;
  timestamp: Date;
}

const ClothingSizeConverter: React.FC = () => {
  const [fromSize, setFromSize] = useState<string>('');
  const [fromSystem, setFromSystem] = useState<string>('US');
  const [toSystem, setToSystem] = useState<string>('EU');
  const [category, setCategory] = useState<string>('mens');
  const [toSize, setToSize] = useState<string>('');
  const [history, setHistory] = useState<Conversion[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const systems = [
    { value: 'US', name: 'US (United States)' },
    { value: 'EU', name: 'EU (European)' },
    { value: 'UK', name: 'UK (United Kingdom)' },
    { value: 'JP', name: 'JP (Japan)' },
    { value: 'AU', name: 'AU (Australia)' }
  ];

  const categories = [
    { value: 'mens', name: "Men's Clothing" },
    { value: 'womens', name: "Women's Clothing" },
    { value: 'kids', name: "Kids' Clothing" }
  ];

  // Size conversion mappings (simplified)
  const sizeMappings = {
    mens: {
      US: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
      EU: ['42', '44', '46', '48', '50', '52', '54'],
      UK: ['32', '34', '36', '38', '40', '42', '44'],
      JP: ['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'],
      AU: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL']
    },
    womens: {
      US: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
      EU: ['34', '36', '38', '40', '42', '44', '46'],
      UK: ['6', '8', '10', '12', '14', '16', '18'],
      JP: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
      AU: ['6', '8', '10', '12', '14', '16', '18']
    },
    kids: {
      US: ['2T', '3T', '4T', '5', '6', '7', '8'],
      EU: ['92', '98', '104', '110', '116', '122', '128'],
      UK: ['2', '3', '4', '5', '6', '7', '8'],
      JP: ['90', '100', '110', '120', '130', '140', '150'],
      AU: ['2', '3', '4', '5', '6', '7', '8']
    }
  };

  const convertSize = (size: string, from: string, to: string, cat: string): string => {
    if (from === to) return size;
    
    const mapping = sizeMappings[cat as keyof typeof sizeMappings];
    if (!mapping) return size;
    
    const fromSizes = mapping[from as keyof typeof mapping];
    const toSizes = mapping[to as keyof typeof mapping];
    
    if (!fromSizes || !toSizes) return size;
    
    const index = fromSizes.indexOf(size);
    if (index === -1) return size;
    
    return toSizes[index] || size;
  };

  const addToHistory = (fromSize: string, fromSystem: string, toSystem: string, toSize: string) => {
    const newConv = { fromSize, fromSystem, toSystem, toSize, timestamp: new Date() };
    const newHistory = [newConv, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('clothingSizeHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('clothingSizeHistory');
  };

  const quickExamples = [
    { size: 'M', from: 'US', to: 'EU', cat: 'mens', description: 'US M to EU (Men)' },
    { size: 'L', from: 'US', to: 'UK', cat: 'womens', description: 'US L to UK (Women)' },
    { size: 'S', from: 'EU', to: 'US', cat: 'mens', description: 'EU S to US (Men)' },
    { size: '10', from: 'UK', to: 'US', cat: 'kids', description: 'UK 10 to US (Kids)' }
  ];

  const chartData = Array.from({ length: 7 }, (_, i) => {
    const usSize = sizeMappings.mens.US[i];
    const euSize = sizeMappings.mens.EU[i];
    const ukSize = sizeMappings.mens.UK[i];
    const jpSize = sizeMappings.mens.JP[i];
    return { usSize, euSize, ukSize, jpSize, index: i };
  });

  useEffect(() => {
    const saved = localStorage.getItem('clothingSizeHistory');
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
    if (fromSize && fromSystem && toSystem && category) {
      const converted = convertSize(fromSize, fromSystem, toSystem, category);
      setToSize(converted);
      addToHistory(fromSize, fromSystem, toSystem, converted);
    }
  }, [fromSize, fromSystem, toSystem, category]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Clothing Size Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between different international clothing size systems
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Category</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">From Size</span>
                </label>
                <select
                  value={fromSize}
                  onChange={(e) => setFromSize(e.target.value)}
                  className="select select-bordered w-full"
                >
                  <option value="">Select size</option>
                  {sizeMappings[category as keyof typeof sizeMappings]?.[fromSystem as keyof typeof sizeMappings.mens]?.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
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
                  {toSize ? `${toSize} ${toSystem}` : 'Select size to convert'}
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
                      setCategory(example.cat);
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
              <h3 className="card-title text-base">Men's Size Comparison</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="usSize" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="euSize" fill="#3b82f6" name="EU" />
                    <Bar dataKey="ukSize" fill="#10b981" name="UK" />
                    <Bar dataKey="jpSize" fill="#f59e0b" name="JP" />
                  </BarChart>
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
                              {item.fromSize} {item.fromSystem} → {item.toSize} {item.toSystem}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setFromSize(item.fromSize);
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
          <h3 className="card-title text-base">About Clothing Size Converter</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Convert between different international clothing size systems for shopping and fashion.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Size Systems:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>US:</strong> United States sizing (XS-3XL)</li>
                  <li>• <strong>EU:</strong> European sizing (34-54)</li>
                  <li>• <strong>UK:</strong> United Kingdom sizing (6-18)</li>
                  <li>• <strong>JP:</strong> Japanese sizing (S-4XL)</li>
                  <li>• <strong>AU:</strong> Australian sizing</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Categories:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Men's:</strong> Shirts, pants, jackets</li>
                  <li>• <strong>Women's:</strong> Dresses, tops, bottoms</li>
                  <li>• <strong>Kids':</strong> Children's clothing</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• International online shopping</li>
                <li>• Fashion and apparel sizing</li>
                <li>• Travel clothing planning</li>
                <li>• Import/export clothing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClothingSizeConverter; 