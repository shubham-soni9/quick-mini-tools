"use client";

import { useState, useEffect, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Define the units and their conversion factors relative to Watts
const UNITS = {
  'W': { name: 'Watts', toWatts: 1, fromWatts: 1 },
  'kW': { name: 'Kilowatts', toWatts: 1000, fromWatts: 0.001 },
  'MW': { name: 'Megawatts', toWatts: 1e6, fromWatts: 1e-6 },
  'hp(m)': { name: 'Horsepower (mech)', toWatts: 745.7, fromWatts: 1 / 745.7 },
  'hp(e)': { name: 'Horsepower (elec)', toWatts: 746, fromWatts: 1 / 746 },
  'hp(M)': { name: 'Horsepower (metric)', toWatts: 735.49875, fromWatts: 1 / 735.49875 },
  'dBm': { name: 'dBm', toWatts: (p: number) => Math.pow(10, (p - 30) / 10), fromWatts: (p: number) => 10 * Math.log10(p) + 30 },
  'J/s': { name: 'Joules/second', toWatts: 1, fromWatts: 1 },
  'BTU/hr': { name: 'BTU/hour', toWatts: 0.293071, fromWatts: 1 / 0.293071 }
};

type Unit = keyof typeof UNITS;

interface ChartDataEntry {
  name: string;
  value: number;
}

// Main Component for the Watt Converter
export default function WattConverter() {
  // --- State Management ---
  // Inputs
  const [inputValue, setInputValue] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<Unit>('kW');

  // Outputs - An object to hold all converted values
  const [results, setResults] = useState<Record<Unit, number>>({
    'W': 0, 'kW': 0, 'MW': 0, 'hp(m)': 0, 'hp(e)': 0, 'hp(M)': 0, 'dBm': 0, 'J/s': 0, 'BTU/hr': 0
  });
  
  // UI State
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  useEffect(() => {
    const convert = () => {
      if (isNaN(inputValue)) {
        return;
      }

      // 1. Convert the input value to the base unit (Watts)
      const unitDef = UNITS[fromUnit];
      const valueInWatts = typeof unitDef.toWatts === 'function' ? unitDef.toWatts(inputValue) : inputValue * unitDef.toWatts;
      
      if (valueInWatts < 0) {
        // Reset results if input is invalid for some conversions like dBm
        setResults(prev => Object.keys(prev).reduce((acc, key) => ({...acc, [key]: 0}), {} as Record<Unit, number>));
        return;
      }

      // 2. Convert from Watts to all other units
      const newResults: Record<Unit, number> = {} as Record<Unit, number>;
      for (const unitKey in UNITS) {
        const key = unitKey as Unit;
        const targetUnitDef = UNITS[key];
        if (valueInWatts <= 0 && key === 'dBm') {
             newResults[key] = -Infinity;
        } else {
             newResults[key] = typeof targetUnitDef.fromWatts === 'function' ? targetUnitDef.fromWatts(valueInWatts) : valueInWatts * targetUnitDef.fromWatts;
        }
      }
      setResults(newResults);
    };

    convert();
  // Effect runs whenever the input value or unit changes
  }, [inputValue, fromUnit]);

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    return [
      { name: 'Watts', value: results['W'] },
      { name: 'Kilowatts', value: results['kW'] },
      { name: 'Horsepower (mech)', value: results['hp(m)'] },
    ].filter(d => isFinite(d.value)); // Filter out infinite values for chart
  }, [results]);

  // --- UI Helper Functions ---
  const formatResult = (value: number) => {
    if (!isFinite(value)) return 'N/A';
    if (Math.abs(value) < 1e-6 && value !== 0) return value.toExponential(3);
    if (Math.abs(value) > 1e6) return value.toExponential(3);
    return value.toLocaleString(undefined, { maximumFractionDigits: 5 });
  };
  
  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Value</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Convert From</span></label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  value={inputValue} 
                  onChange={(e) => setInputValue(parseFloat(e.target.value))} 
                  className="input input-bordered flex-1"
                />
                <select 
                  value={fromUnit} 
                  onChange={(e) => setFromUnit(e.target.value as Unit)} 
                  className="select select-bordered"
                >
                  {Object.keys(UNITS).map(unitKey => (
                    <option key={unitKey} value={unitKey}>{UNITS[unitKey as Unit].name} ({unitKey})</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="divider"></div>

            {/* About Section */}
            <div className="form-control">
              <div className="mb-2 mt-[-0.5rem]">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start pl-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
              </div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This tool converts between different units of power. Power is the rate at which energy is transferred or converted per unit of time. The standard SI unit for power is the Watt (W). [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Watt (W):</strong> Defined as one Joule per second (J/s), it represents the rate of energy conversion. [3]</li>
                            <li><strong>Horsepower (hp):</strong> A historical unit commonly used for vehicle and engine output. [4, 5] Note the slight differences between mechanical, electrical, and metric horsepower. [4]</li>
                            <li><strong>dBm:</strong> A logarithmic unit used in communication engineering, representing power relative to one milliwatt (mW). [6, 7]</li>
                        </ul>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Conversion Results</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mt-2 text-sm">
                {Object.keys(results).map(unitKey => {
                  const key = unitKey as Unit;
                  const isInputUnit = key === fromUnit;
                  return (
                    <div key={key} className={`flex justify-between items-center p-2 rounded-md ${isInputUnit ? 'bg-primary/10' : ''}`}>
                      <span className={`font-medium ${isInputUnit ? 'text-primary' : ''}`}>{UNITS[key].name} ({key}):</span>
                      <span className={`font-mono text-right ${isInputUnit ? 'font-bold' : ''}`}>{formatResult(results[key])}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
           <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Visual Comparison</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis 
                               tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                               label={{ value: 'Value', angle: -90, position: 'insideLeft' }}
                           />
                           <Tooltip formatter={(value: number) => [value.toLocaleString()]}/>
                           <Bar dataKey="value" name="Converted Value">
                               {chartData.map((entry: ChartDataEntry, index: number) => (
                                   <Cell key={`cell-${index}`} fill={index === 0 ? '#8884d8' : (index === 1 ? '#82ca9d' : '#ffc658')} />
                               ))}
                           </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}