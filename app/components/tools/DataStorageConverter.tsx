'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, HardDrive } from 'lucide-react';

interface DataUnit {
  name: string;
  symbol: string;
  toBytes: number; // Conversion factor to Bytes
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const dataUnits: DataUnit[] = [
  { name: 'Bytes', symbol: 'B', toBytes: 1 },
  { name: 'Kilobytes', symbol: 'KB', toBytes: 1024 },
  { name: 'Megabytes', symbol: 'MB', toBytes: 1048576 },
  { name: 'Gigabytes', symbol: 'GB', toBytes: 1073741824 },
  { name: 'Terabytes', symbol: 'TB', toBytes: 1099511627776 },
  { name: 'Petabytes', symbol: 'PB', toBytes: 1125899906842624 },
  { name: 'Exabytes', symbol: 'EB', toBytes: 1152921504606846976 },
  { name: 'Zettabytes', symbol: 'ZB', toBytes: 1180591620717411303424 },
  { name: 'Yottabytes', symbol: 'YB', toBytes: 1208925819614629174706176 },
  { name: 'Bits', symbol: 'b', toBytes: 0.125 },
  { name: 'Kilobits', symbol: 'Kb', toBytes: 128 },
  { name: 'Megabits', symbol: 'Mb', toBytes: 131072 },
  { name: 'Gigabits', symbol: 'Gb', toBytes: 134217728 },
  { name: 'Terabits', symbol: 'Tb', toBytes: 137438953472 },
];

export default function DataStorageConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('MB');
  const [toUnit, setToUnit] = useState('GB');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const dataComparisons = [
    { source: 'Text File', B: 1024, KB: 1, MB: 0.001 },
    { source: 'Photo', B: 2097152, KB: 2048, MB: 2 },
    { source: 'Video', B: 1073741824, KB: 1048576, MB: 1024 },
    { source: 'HD Movie', B: 5368709120, KB: 5242880, MB: 5120 },
    { source: 'Game', B: 21474836480, KB: 20971520, MB: 20480 },
  ];

  const dataTrends = [
    { MB: 1, GB: 0.001, TB: 0.000001 },
    { MB: 1000, GB: 1, TB: 0.001 },
    { MB: 1000000, GB: 1000, TB: 1 },
    { MB: 1000000000, GB: 1000000, TB: 1000 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('dataStorageConverterHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = (fromValue: number, fromUnit: string, toUnit: string, result: number) => {
    const newEntry: ConversionHistory = {
      id: Date.now().toString(),
      fromValue,
      fromUnit,
      toUnit,
      result,
      timestamp: new Date(),
    };
    const updatedHistory = [newEntry, ...history.slice(0, 9)];
    setHistory(updatedHistory);
    localStorage.setItem('dataStorageConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertData = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = dataUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = dataUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Bytes first, then to target unit
    const bytesValue = value * fromUnitData.toBytes;
    const convertedValue = bytesValue / toUnitData.toBytes;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('dataStorageConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'MB', toUnit: 'GB', result: '0.001 GB' },
    { value: '1024', fromUnit: 'MB', toUnit: 'GB', result: '1 GB' },
    { value: '1', fromUnit: 'GB', toUnit: 'MB', result: '1,024 MB' },
    { value: '1', fromUnit: 'TB', toUnit: 'GB', result: '1,024 GB' },
    { value: '8', fromUnit: 'b', toUnit: 'B', result: '1 B' },
    { value: '1', fromUnit: 'PB', toUnit: 'TB', result: '1,024 TB' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertData();
  };

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            Data Storage Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert data storage measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Data Size
              </label>
              <input
                id="from-value"
                type="text"
                placeholder="e.g., 1"
                value={fromValue}
                onChange={(e) => setFromValue(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="from-unit" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                From Unit
              </label>
              <select
                id="from-unit"
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                {dataUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="to-unit" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                To Unit
              </label>
              <select
                id="to-unit"
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                {dataUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertData}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Data Size
          </button>
          
          {result !== null && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg mt-4">
              <div className="text-sm text-green-600 dark:text-green-400 mb-1">Result:</div>
              <div className="text-2xl font-mono text-green-800 dark:text-green-200">
                {result.toFixed(4)} {toUnit}
              </div>
              <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                {fromValue} {fromUnit} = {result.toFixed(4)} {toUnit}
              </div>
              <div className="text-xs text-green-500 dark:text-green-300 mt-2">
                ({formatBytes(result * (dataUnits.find(u => u.symbol === toUnit)?.toBytes || 1))})
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Quick Examples
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickExamples.map((example, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                onClick={() => handleQuickExample(example)}
              >
                <div className="text-sm text-gray-500 mb-1">
                  {example.value} {example.fromUnit} → {example.toUnit}
                </div>
                <div className="font-mono text-lg font-semibold">{example.result}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">File Size Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common file sizes in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [formatBytes(value as number), 'Size']} />
                <Bar dataKey="B" fill="#3b82f6" name="Bytes" />
                <Bar dataKey="KB" fill="#10b981" name="KB" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Storage Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How storage units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dataTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="MB" />
                <YAxis />
                <Tooltip formatter={(value) => [formatBytes(value as number), 'Size']} />
                <Line type="monotone" dataKey="GB" stroke="#10b981" strokeWidth={2} name="GB" />
                <Line type="monotone" dataKey="TB" stroke="#f59e0b" strokeWidth={2} name="TB" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Conversion History */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <History className="h-5 w-5" />
                Recent Conversions
              </h3>
              <button
                onClick={clearHistory}
                className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Clear History
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-2">
              {history.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded-md">
                      {entry.fromUnit} → {entry.toUnit}
                    </span>
                    <div>
                      <div className="font-mono">{entry.fromValue} {entry.fromUnit}</div>
                      <div className="text-sm text-gray-500">
                        {entry.timestamp.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-semibold">
                    {entry.result.toFixed(4)} {entry.toUnit}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Unit Information */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Info className="h-5 w-5" />
            Data Storage Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>B (Bytes):</strong> Basic unit, 8 bits</div>
                <div><strong>KB (Kilobytes):</strong> 1,024 bytes, used for small files</div>
                <div><strong>MB (Megabytes):</strong> 1,024 KB, used for photos and documents</div>
                <div><strong>GB (Gigabytes):</strong> 1,024 MB, used for videos and applications</div>
                <div><strong>TB (Terabytes):</strong> 1,024 GB, used for large storage devices</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 KB = 1,024 B</div>
                <div>• 1 MB = 1,024 KB</div>
                <div>• 1 GB = 1,024 MB</div>
                <div>• 1 TB = 1,024 GB</div>
                <div>• 1 b = 0.125 B</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use B for very small files and data</li>
              <li>• KB is common for text files and small images</li>
              <li>• MB is standard for photos, documents, and small videos</li>
              <li>• GB is used for large files, videos, and applications</li>
              <li>• TB is used for storage devices and large datasets</li>
              <li>• The tool uses binary prefixes (1024) for accurate conversions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 