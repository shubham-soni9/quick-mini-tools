"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const AirConditioningCalculator = () => {
  // --- State Management ---
  const [roomWidth, setRoomWidth] = useState<number>(10);
  const [roomLength, setRoomLength] = useState<number>(12);
  const [ceilingHeight, setCeilingHeight] = useState<number>(8);
  const [insulation, setInsulation] = useState('good');
  const [sunExposure, setSunExposure] = useState('normal');
  
  // Outputs
  const [btuNeeded, setBtuNeeded] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateBTU = () => {
    // Validate inputs
    if (roomWidth <= 0 || roomLength <= 0 || ceilingHeight <= 0) {
      setError('All dimensions must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const area = roomWidth * roomLength;
    let btu = area * 25; 

    // Adjust for ceiling height
    if (ceilingHeight > 8) {
      btu *= 1.1;
    }

    // Adjust for insulation
    if (insulation === 'poor') {
      btu *= 1.3;
    } else if (insulation === 'average') {
      btu *= 1.15;
    }

    // Adjust for sun exposure
    if (sunExposure === 'sunny') {
      btu *= 1.1;
    } else if (sunExposure === 'shady') {
      btu *= 0.9;
    }

    setBtuNeeded(btu.toFixed(0));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !btuNeeded) return [];
    return [
      { name: 'Required BTUs', btu: Number(btuNeeded) }
    ];
  }, [isCalculated, btuNeeded]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRoomWidth(10);
    setRoomLength(12);
    setCeilingHeight(8);
    setInsulation('good');
    setSunExposure('normal');
    setBtuNeeded(null);
    setIsCalculated(false);
    setError('');
  };

  const getCoolingLevel = () => {
    const btu = Number(btuNeeded);
    if (btu >= 12000) return { text: "Large Room/Zone", color: "text-error" };
    if (btu >= 8000) return { text: "Medium Room", color: "text-warning" };
    if (btu >= 5000) return { text: "Small Room", color: "text-info" };
    return { text: "Very Small Room", color: "text-success" };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Room Dimensions</h2>
            
            {/* Room Width */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Room Width (feet)</span>
              </label>
              <input 
                type="number" 
                value={roomWidth} 
                onChange={(e) => setRoomWidth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
              />
            </div>

            {/* Room Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Room Length (feet)</span>
              </label>
              <input 
                type="number" 
                value={roomLength} 
                onChange={(e) => setRoomLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 12" 
              />
            </div>

            {/* Ceiling Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Ceiling Height (feet)</span>
              </label>
              <input 
                type="number" 
                value={ceilingHeight} 
                onChange={(e) => setCeilingHeight(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 8" 
              />
            </div>

            {/* Insulation Quality */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Insulation Quality</span>
              </label>
              <select 
                value={insulation} 
                onChange={(e) => setInsulation(e.target.value)} 
                className="select select-bordered w-full"
              >
                <option value="good">Good</option>
                <option value="average">Average</option>
                <option value="poor">Poor</option>
              </select>
            </div>

            {/* Sun Exposure */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Sun Exposure</span>
              </label>
              <select 
                value={sunExposure} 
                onChange={(e) => setSunExposure(e.target.value)} 
                className="select select-bordered w-full"
              >
                <option value="normal">Normal</option>
                <option value="sunny">Sunny</option>
                <option value="shady">Shady</option>
              </select>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>

            {/* About Section */}
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This calculator estimates the cooling capacity (BTU/hr) needed for air conditioning based on room dimensions and environmental factors.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Base Calculation:</strong> 25 BTU per square foot of floor area</li>
                    <li><strong>Ceiling Height:</strong> +10% for heights over 8 feet</li>
                    <li><strong>Insulation:</strong> Poor (+30%), Average (+15%), Good (no adjustment)</li>
                    <li><strong>Sun Exposure:</strong> Sunny (+10%), Normal (no adjustment), Shady (-10%)</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">BTU = Area × 25 × Height Factor × Insulation Factor × Sun Factor</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateBTU} className="btn btn-primary w-full btn-lg">
                Calculate BTU Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room dimensions to calculate cooling requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cooling Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Required BTU/hr:</span>
                    <span className="font-bold text-primary">{btuNeeded} BTU/hr</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Room Area:</span>
                    <span className="font-bold text-accent">{roomWidth * roomLength} sq ft</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Cooling Level:</span>
                    <span className={`font-bold ${getCoolingLevel().color}`}>{getCoolingLevel().text}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cooling Capacity Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => `${value.toLocaleString()} BTU/hr`} />
                      <Legend />
                      <Bar dataKey="btu" name="BTU/hr">
                        <Cell fill="hsl(var(--p))" />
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
};

export default AirConditioningCalculator;