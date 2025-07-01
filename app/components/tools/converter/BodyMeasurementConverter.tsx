"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Conversion {
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  toValue: number;
  measurement: string;
  timestamp: Date;
}

const BodyMeasurementConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('cm');
  const [toUnit, setToUnit] = useState<string>('inch');
  const [measurement, setMeasurement] = useState<string>('height');
  const [toValue, setToValue] = useState<string>('');
  const [history, setHistory] = useState<Conversion[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const units = [
    { value: 'cm', name: 'Centimeters (cm)' },
    { value: 'inch', name: 'Inches (inch)' },
    { value: 'ft', name: 'Feet (ft)' },
    { value: 'm', name: 'Meters (m)' },
    { value: 'mm', name: 'Millimeters (mm)' }
  ];

  const measurements = [
    { value: 'height', name: 'Height' },
    { value: 'weight', name: 'Weight' },
    { value: 'chest', name: 'Chest' },
    { value: 'waist', name: 'Waist' },
    { value: 'hips', name: 'Hips' },
    { value: 'shoulders', name: 'Shoulders' },
    { value: 'arms', name: 'Arms' },
    { value: 'legs', name: 'Legs' }
  ];

  // Conversion factors
  const conversionFactors = {
    cm: { inch: 0.393701, ft: 0.0328084, m: 0.01, mm: 10 },
    inch: { cm: 2.54, ft: 0.0833333, m: 0.0254, mm: 25.4 },
    ft: { cm: 30.48, inch: 12, m: 0.3048, mm: 304.8 },
    m: { cm: 100, inch: 39.3701, ft: 3.28084, mm: 1000 },
    mm: { cm: 0.1, inch: 0.0393701, ft: 0.00328084, m: 0.001 }
  };

  const convertMeasurement = (value: number, from: string, to: string): number => {
    if (from === to) return value;
    
    const factors = conversionFactors[from as keyof typeof conversionFactors];
    if (!factors) return value;
    
    const factor = factors[to as keyof typeof factors];
    if (!factor) return value;
    
    return value * factor;
  };

  const addToHistory = (fromValue: number, fromUnit: string, toUnit: string, toValue: number, measurement: string) => {
    const newConv = { fromValue, fromUnit, toUnit, toValue, measurement, timestamp: new Date() };
    const newHistory = [newConv, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('bodyMeasurementHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('bodyMeasurementHistory');
  };

  const quickExamples = [
    { value: '170', from: 'cm', to: 'inch', measurement: 'height', description: '170cm height to inches' },
    { value: '70', from: 'kg', to: 'lbs', measurement: 'weight', description: '70kg weight to pounds' },
    { value: '40', from: 'inch', to: 'cm', measurement: 'chest', description: '40 inch chest to cm' },
    { value: '32', from: 'inch', to: 'cm', measurement: 'waist', description: '32 inch waist to cm' }
  ];

  const chartData = Array.from({ length: 20 }, (_, i) => {
    const cmValue = i * 5 + 50;
    const inchValue = convertMeasurement(cmValue, 'cm', 'inch');
    const ftValue = convertMeasurement(cmValue, 'cm', 'ft');
    const mValue = convertMeasurement(cmValue, 'cm', 'm');
    return { cmValue, inchValue, ftValue, mValue };
  });

  useEffect(() => {
    const saved = localStorage.getItem('bodyMeasurementHistory');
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
    if (fromValue && fromUnit && toUnit) {
      const value = parseFloat(fromValue);
      if (!isNaN(value)) {
        const converted = convertMeasurement(value, fromUnit, toUnit);
        setToValue(converted.toFixed(2));
        addToHistory(value, fromUnit, toUnit, converted, measurement);
      }
    }
  }, [fromValue, fromUnit, toUnit, measurement]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Body Measurement Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between different body measurement units and systems
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Measurement Type</span>
                </label>
                <select
                  value={measurement}
                  onChange={(e) => setMeasurement(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {measurements.map(meas => (
                    <option key={meas.value} value={meas.value}>
                      {meas.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">From Value</span>
                </label>
                <input
                  type="number"
                  value={fromValue}
                  onChange={(e) => setFromValue(e.target.value)}
                  placeholder="Enter value"
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">From Unit</span>
                </label>
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {units.map(unit => (
                    <option key={unit.value} value={unit.value}>
                      {unit.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">To Unit</span>
                </label>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {units.map(unit => (
                    <option key={unit.value} value={unit.value}>
                      {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="divider"></div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Converted Value</span>
              </label>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="text-2xl font-mono text-base-content">
                  {toValue ? `${toValue} ${toUnit}` : 'Enter a value to convert'}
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
                      setFromValue(example.value);
                      setFromUnit(example.from);
                      setToUnit(example.to);
                      setMeasurement(example.measurement);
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
              <h3 className="card-title text-base">Measurement Comparison</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="cmValue" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="cmValue" stroke="#3b82f6" name="CM" />
                    <Line type="monotone" dataKey="inchValue" stroke="#10b981" name="Inches" />
                    <Line type="monotone" dataKey="ftValue" stroke="#f59e0b" name="Feet" />
                    <Line type="monotone" dataKey="mValue" stroke="#8b5cf6" name="Meters" />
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
                              {item.fromValue} {item.fromUnit} → {item.toValue.toFixed(2)} {item.toUnit}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.measurement} • {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setFromValue(item.fromValue.toString());
                              setFromUnit(item.fromUnit);
                              setToUnit(item.toUnit);
                              setMeasurement(item.measurement);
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
          <h3 className="card-title text-base">About Body Measurement Converter</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Convert between different body measurement units for fitness, health, and clothing purposes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Measurement Types:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Height:</strong> Body height measurements</li>
                  <li>• <strong>Weight:</strong> Body weight (kg/lbs)</li>
                  <li>• <strong>Chest:</strong> Chest circumference</li>
                  <li>• <strong>Waist:</strong> Waist circumference</li>
                  <li>• <strong>Hips:</strong> Hip circumference</li>
                  <li>• <strong>Shoulders:</strong> Shoulder width</li>
                  <li>• <strong>Arms:</strong> Arm circumference</li>
                  <li>• <strong>Legs:</strong> Leg measurements</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Units:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>CM:</strong> Centimeters (metric)</li>
                  <li>• <strong>Inch:</strong> Inches (imperial)</li>
                  <li>• <strong>FT:</strong> Feet (imperial)</li>
                  <li>• <strong>M:</strong> Meters (metric)</li>
                  <li>• <strong>MM:</strong> Millimeters (metric)</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Fitness and body tracking</li>
                <li>• Clothing and tailoring</li>
                <li>• Health and medical records</li>
                <li>• International measurement standards</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyMeasurementConverter; 