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
  Cell
} from 'recharts';

// Main Component for the EIRP Calculator
export default function EirpCalculator() {
  // --- State Management ---
  // Inputs
  const [power, setPower] = useState<number>(20); // Transmitter Power
  const [powerUnit, setPowerUnit] = useState<'dBm' | 'W' | 'mW'>('dBm');
  const [cableLoss, setCableLoss] = useState<number>(3); // in dB
  const [antennaGain, setAntennaGain] = useState<number>(6); // in dBi

  // Outputs
  const [results, setResults] = useState({
    eirpDb: 0,
    eirpWatts: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Helper function to convert any power unit to dBm ---
  const convertToDbm = (pValue: number, pUnit: typeof powerUnit): number => {
      switch(pUnit) {
          case 'dBm': return pValue;
          case 'W': return 10 * Math.log10(pValue * 1000);
          case 'mW': return 10 * Math.log10(pValue);
          default: return 0;
      }
  }

  // --- Calculation Logic ---
  const calculateEirp = () => {
    // 1. Convert transmitter power to dBm for calculation
    const powerInDbm = convertToDbm(power, powerUnit);

    // Validate inputs
    if (isNaN(powerInDbm) || cableLoss < 0 || isNaN(antennaGain)) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate EIRP in dBm
    // EIRP (dBm) = Power (dBm) - Cable Loss (dB) + Antenna Gain (dBi)
    const eirpInDb = powerInDbm - cableLoss + antennaGain;
    
    // 3. Convert EIRP from dBm back to Watts for display
    // P(W) = 10^((P(dBm) - 30) / 10)
    const eirpInWatts = Math.pow(10, (eirpInDb - 30) / 10);

    setResults({
      eirpDb: eirpInDb,
      eirpWatts: eirpInWatts,
    });
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    // Data in dBm for comparison
    const data = [
      { name: 'Your System', value: parseFloat(results.eirpDb.toFixed(2)) },
      { name: 'Bluetooth Device', value: 4 }, // ~2.5 mW
      { name: 'Home Wi-Fi Router', value: 30 }, // ~1 W (Max legal limit in some areas)
      { name: 'Cell Tower (per band)', value: 60 }, // ~1000 W
      { name: 'GEO Satellite', value: 80 }, // ~100 kW
    ];

    return data.sort((a,b) => a.value - b.value);

  }, [isCalculated, results.eirpDb]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setPower(20);
    setPowerUnit('dBm');
    setCableLoss(3);
    setAntennaGain(6);
    setResults({ eirpDb: 0, eirpWatts: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">System Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Transmitter Power (P<sub>TX</sub>)</span></label>
              <div className="flex gap-2">
                <input type="number" value={power} onChange={(e) => setPower(Number(e.target.value))} className="input input-bordered flex-1" placeholder="e.g., 20"/>
                <select value={powerUnit} onChange={(e) => setPowerUnit(e.target.value as typeof powerUnit)} className="select select-bordered">
                  <option value="dBm">dBm</option>
                  <option value="W">Watts</option>
                  <option value="mW">Milliwatts</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cable & Connector Loss (L<sub>c</sub>)</span></label>
              <div className="join w-full">
                <input type="number" value={cableLoss} onChange={(e) => setCableLoss(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 3"/>
                <span className="join-item btn btn-ghost mr-2">dB</span>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Antenna Gain (G<sub>a</sub>)</span></label>
              <div className="join w-full">
                <input type="number" value={antennaGain} onChange={(e) => setAntennaGain(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 6"/>
                <span className="join-item btn btn-ghost mr-2">dBi</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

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
                        <p>Effective Isotropic Radiated Power (EIRP) is the total power that a theoretical isotropic antenna would have to radiate to achieve the same signal strength as the actual antenna in a specific direction. [1, 2] It is the standard measure of output power for communication systems. [1, 3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>System Components:</strong> EIRP accounts for the power from the transmitter, subtracts losses in the transmission line (e.g., cables and connectors), and adds the gain from the antenna. [4, 5]</li>
                            <li><strong>Antenna Gain (dBi):</strong> Measures how well the antenna concentrates power in a single direction compared to an isotropic antenna (which radiates equally in all directions). [6]</li>
                            <li><strong>Regulatory Limit:</strong> Many wireless services, like Wi-Fi, have legal limits on the maximum allowed EIRP to prevent interference. [7]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">EIRP = P<sub>TX</sub> - L<sub>c</sub> + G<sub>a</sub></p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEirp} className="btn btn-primary w-full btn-lg">
                 Calculate EIRP
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">EIRP (dBm):</span>
                    <span className="font-bold text-primary">{results.eirpDb.toFixed(2)} dBm</span>
                  </div>
                   <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">EIRP (Watts):</span>
                    <span className="font-semibold">{results.eirpWatts.toPrecision(4)} W</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">EIRP Comparison</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart 
                            data={chartData} 
                            margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                         >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                dataKey="name"
                                interval={0}
                                angle={-15}
                                textAnchor="end"
                                height={60}
                             />
                            <YAxis 
                                label={{ value: 'Power (dBm)', angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} dBm`]}/>
                            <Legend verticalAlign="top"/>
                            <Bar dataKey="value" name="EIRP (dBm)">
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.name === 'Your System' ? '#8884d8' : '#82ca9d'} />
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