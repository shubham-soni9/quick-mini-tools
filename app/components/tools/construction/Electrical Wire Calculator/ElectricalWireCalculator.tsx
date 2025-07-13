"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Label
} from 'recharts';

export default function ElectricalWireCalculator() {
  const [voltage, setVoltage] = useState<number>(120); // Volts
  const [current, setCurrent] = useState<number>(0); // Amperes
  const [distance, setDistance] = useState<number>(0); // feet (one way)
  const [wireGauge, setWireGauge] = useState<string>('14'); // AWG
  const [material, setMaterial] = useState<string>('copper'); // copper or aluminum
  const [numPhases, setNumPhases] = useState<number>(1); // 1 for single-phase, 3 for three-phase

  const [results, setResults] = useState({
    voltageDrop: 0,
    voltageDropPercentage: 0,
    recommendedWireGauge: '',
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // Resistivity constants (Ohms per circular mil-foot)
  const K_COPPER = 12.9; // For copper
  const K_ALUMINUM = 21.2; // For aluminum

  // Wire gauge circular mil area (approximate values for common AWG)
  const wireData: { [key: string]: { circularMils: number; ampacity: number } } = {
    '14': { circularMils: 4107, ampacity: 15 },
    '12': { circularMils: 6530, ampacity: 20 },
    '10': { circularMils: 10380, ampacity: 30 },
    '8': { circularMils: 16510, ampacity: 40 },
    '6': { circularMils: 26240, ampacity: 55 },
    '4': { circularMils: 41740, ampacity: 70 },
    '2': { circularMils: 66360, ampacity: 95 },
    '1': { circularMils: 83690, ampacity: 110 },
    '0': { circularMils: 105600, ampacity: 125 },
    '00': { circularMils: 133100, ampacity: 145 },
    '000': { circularMils: 167800, ampacity: 165 },
    '0000': { circularMils: 211600, ampacity: 195 },
  };

  const calculateWire = () => {
    if (voltage <= 0 || current < 0 || distance <= 0 || !wireData[wireGauge]) {
      setError('Please enter valid positive numbers for Voltage and Distance, non-negative for Current, and select a valid Wire Gauge.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const K = material === 'copper' ? K_COPPER : K_ALUMINUM;
    const circularMils = wireData[wireGauge].circularMils;
    const ampacity = wireData[wireGauge].ampacity;

    if (current > ampacity) {
      setError(`Warning: Current (${current}A) exceeds ampacity of ${wireGauge} AWG wire (${ampacity}A). Consider a larger wire gauge.`);
    }

    let voltageDrop = 0;
    if (numPhases === 1) {
      voltageDrop = (2 * K * current * distance) / circularMils;
    } else if (numPhases === 3) {
      voltageDrop = (Math.sqrt(3) * K * current * distance) / circularMils;
    }

    const voltageDropPercentage = (voltageDrop / voltage) * 100;

    // Recommend a wire gauge based on current and voltage drop (simplified logic)
    let recommendedGauge = wireGauge;
    if (voltageDropPercentage > 3) { // NEC recommends max 3% voltage drop for feeders/branch circuits
      const targetCircularMils = (numPhases === 1 ? 2 : Math.sqrt(3)) * K * current * distance / (voltage * 0.03); // For 3% drop
      let found = false;
      for (const gauge in wireData) {
        if (wireData[gauge].circularMils >= targetCircularMils && wireData[gauge].ampacity >= current) {
          recommendedGauge = gauge;
          found = true;
          break;
        }
      }
      if (!found) {
        recommendedGauge = 'Larger than 0000 AWG';
      }
    } else if (current > ampacity) {
        // If current exceeds ampacity, find the smallest wire that can handle the current
        let found = false;
        for (const gauge in wireData) {
            if (wireData[gauge].ampacity >= current) {
                recommendedGauge = gauge;
                found = true;
                break;
            }
        }
        if (!found) {
            recommendedGauge = 'Larger than 0000 AWG';
        }
    }

    setResults({
      voltageDrop: parseFloat(voltageDrop.toFixed(2)),
      voltageDropPercentage: parseFloat(voltageDropPercentage.toFixed(2)),
      recommendedWireGauge: recommendedGauge,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Voltage Drop (V)', value: results.voltageDrop },
      { name: 'Voltage Drop (%)', value: results.voltageDropPercentage },
    ];
  }, [isCalculated, results.voltageDrop, results.voltageDropPercentage]);

  const clearAll = () => {
    setVoltage(120);
    setCurrent(0);
    setDistance(0);
    setWireGauge('14');
    setMaterial('copper');
    setNumPhases(1);
    setResults({
      voltageDrop: 0,
      voltageDropPercentage: 0,
      recommendedWireGauge: '',
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Electrical Wire Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Voltage (Volts)</span></label>
              <input type="number" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 120 or 240" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current (Amperes)</span></label>
              <input type="number" value={current} onChange={(e) => setCurrent(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance (feet, one way)</span></label>
              <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
              <label className="label">
                <span className="label-text-alt">Length of the wire run from source to load</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wire Gauge (AWG)</span></label>
              <select className="select select-bordered w-full" value={wireGauge} onChange={(e) => setWireGauge(e.target.value)}>
                {Object.keys(wireData).map((gauge) => (
                  <option key={gauge} value={gauge}>{gauge} AWG</option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wire Material</span></label>
              <select className="select select-bordered w-full" value={material} onChange={(e) => setMaterial(e.target.value)}>
                <option value="copper">Copper</option>
                <option value="aluminum">Aluminum</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Phases</span></label>
              <select className="select select-bordered w-full" value={numPhases} onChange={(e) => setNumPhases(Number(e.target.value))}>
                <option value={1}>Single-Phase</option>
                <option value={3}>Three-Phase</option>
              </select>
            </div>

            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator helps determine voltage drop and recommends appropriate wire gauge for electrical circuits based on voltage, current, distance, wire material, and number of phases. Essential for safe and efficient electrical installations.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWire} className="btn btn-primary w-full btn-lg">
                 Calculate Wire Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter electrical parameters to calculate wire requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Voltage Drop:</span>
                    <span className="font-bold text-primary">{results.voltageDrop} V</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Voltage Drop Percentage:</span>
                    <span className="font-bold text-accent">{results.voltageDropPercentage}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recommended Wire Gauge:</span>
                    <span className="font-bold text-info">{results.recommendedWireGauge} AWG</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('%') ? '%' : 'V'}`} />
                      <Legend />
                      <Bar dataKey="value" name="Value" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : 'hsl(var(--su))'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}