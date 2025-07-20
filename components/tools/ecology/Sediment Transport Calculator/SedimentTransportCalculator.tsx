"use client";

import { useState } from 'react';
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

export default function SedimentTransportCalculator() {
  // --- State Management ---
  // Inputs
  const [flowVelocity, setFlowVelocity] = useState<number>(0.5); // m/s
  const [particleDiameter, setParticleDiameter] = useState<number>(0.0005); // m (0.5 mm)
  const [waterDepth, setWaterDepth] = useState<number>(1); // m
  const [channelSlope, setChannelSlope] = useState<number>(0.0001); // m/m

  // Constants
  const gravity = 9.81; // m/s²
  const waterDensity = 1000; // kg/m³
  const sedimentDensity = 2650; // kg/m³ (typical for sand)

  // Outputs
  const [results, setResults] = useState({
    actualShearStress: 0,
    criticalShearStress: 0,
    transportRate: 0,
    transportOccurs: false,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'shear' | 'transport'>('shear');
  const [showAbout, setShowAbout] = useState(true);
  const [shearStressData, setShearStressData] = useState<Array<{name: string, value: number}>>([]);
  const [transportRateData, setTransportRateData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic (Simplified for Demonstration) ---
  const calculateSedimentTransport = async () => {
    // Validate inputs
    if (flowVelocity <= 0 || particleDiameter <= 0 || waterDepth <= 0 || channelSlope <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setShearStressData([]);
      setTransportRateData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // 1. Calculate Actual Shear Stress (τ₀) - based on flow conditions
    // Simplified: τ₀ = ρ * g * R * S (where R is hydraulic radius, approximated by waterDepth for wide channels)
    const actualShearStress = waterDensity * gravity * waterDepth * channelSlope;

    // 2. Calculate Critical Shear Stress (τ_c) - Shields Parameter (simplified)
    // Shields Parameter (θ_c) is typically around 0.03 to 0.06 for initiation of motion
    // τ_c = θ_c * (ρ_s - ρ) * g * d
    const shieldsParameter = 0.04; // A common value for initiation of motion
    const criticalShearStress = shieldsParameter * (sedimentDensity - waterDensity) * gravity * particleDiameter;

    // Determine if transport occurs
    const transportOccurs = actualShearStress > criticalShearStress;

    // 3. Calculate Transport Rate (simplified - very basic proportionality)
    // This is a highly simplified representation. Real transport formulas are complex.
    let transportRate = 0;
    if (transportOccurs) {
      // If actual shear stress is significantly higher than critical, transport rate increases.
      // This is a conceptual model, not a precise formula.
      const excessShearStress = actualShearStress - criticalShearStress;
      transportRate = excessShearStress * flowVelocity * 100; // Arbitrary scaling for demonstration
    }

    setResults({
      actualShearStress: parseFloat(actualShearStress.toFixed(4)),
      criticalShearStress: parseFloat(criticalShearStress.toFixed(4)),
      transportRate: parseFloat(transportRate.toFixed(2)),
      transportOccurs: transportOccurs,
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setShearStressData([]);
    setTransportRateData([]);

    setTimeout(() => {
      setShearStressData([
        { name: 'Actual Shear Stress', value: parseFloat(actualShearStress.toFixed(4)) },
        { name: 'Critical Shear Stress', value: parseFloat(criticalShearStress.toFixed(4)) }
      ]);
      setTransportRateData([
        { name: 'Sediment Transport Rate', value: parseFloat(transportRate.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setFlowVelocity(0.5);
    setParticleDiameter(0.0005);
    setWaterDepth(1);
    setChannelSlope(0.0001);
    setResults({ actualShearStress: 0, criticalShearStress: 0, transportRate: 0, transportOccurs: false });
    setIsCalculated(false);
    setError('');
    setShearStressData([]);
    setTransportRateData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Flow and Sediment Parameters</h2>
            
            {/* Flow Velocity */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Flow Velocity (m/s)</span></label>
              <input type="number" value={flowVelocity} onChange={(e) => setFlowVelocity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5" step="0.01" />
              <label className="label">
                <span className="label-text-alt">Average velocity of water in the channel.</span>
              </label>
            </div>
            
            {/* Median Particle Diameter (d50) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Median Particle Diameter (d50, m)</span></label>
              <input type="number" value={particleDiameter} onChange={(e) => setParticleDiameter(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.0005 (0.5 mm)" step="0.00001" />
               <label className="label">
                <span className="label-text-alt">Average diameter of sediment particles (e.g., 0.0005m for 0.5mm sand).</span>
              </label>
            </div>

            {/* Water Depth */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Water Depth (m)</span></label>
              <input type="number" value={waterDepth} onChange={(e) => setWaterDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" step="0.1" />
               <label className="label">
                <span className="label-text-alt">Depth of water in the channel.</span>
              </label>
            </div>

            {/* Channel Slope */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Channel Slope (m/m)</span></label>
              <input type="number" value={channelSlope} onChange={(e) => setChannelSlope(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.0001" step="0.00001" />
               <label className="label">
                <span className="label-text-alt">The slope of the channel bed (e.g., 0.0001 for 1m drop per 10000m).</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator provides a simplified estimation of sediment transport in open channels. Sediment transport is a complex process influenced by various factors, including flow characteristics, sediment properties, and channel geometry.</p>
                        <p>The calculation involves determining the actual shear stress exerted by the water on the channel bed and comparing it to the critical shear stress required to initiate sediment motion. If the actual shear stress exceeds the critical shear stress, sediment transport is likely to occur.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Actual Shear Stress (τ₀) ≈ ρ_w * g * D * S</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Critical Shear Stress (τ_c) ≈ θ_c * (ρ_s - ρ_w) * g * d</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Where:</p>
                        <ul className="list-disc list-inside text-xs bg-base-200 p-2 rounded-md">
                            <li>τ₀ = Actual Shear Stress (Pa)</li>
                            <li>τ_c = Critical Shear Stress (Pa)</li>
                            <li>ρ_w = Water Density (approx. 1000 kg/m³)</li>
                            <li>ρ_s = Sediment Density (approx. 2650 kg/m³ for sand)</li>
                            <li>g = Acceleration due to gravity (9.81 m/s²)</li>
                            <li>D = Water Depth (m)</li>
                            <li>S = Channel Slope (m/m)</li>
                            <li>θ_c = Shields Parameter (dimensionless, typically 0.03 - 0.06 for initiation of motion)</li>
                            <li>d = Median Particle Diameter (m)</li>
                        </ul>
                        <p className="text-sm text-warning mt-2">Note: The transport rate calculation in this tool is a highly simplified conceptual model and should not be used for precise engineering design. Real-world sediment transport models are significantly more complex.</p>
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
              <button onClick={calculateSedimentTransport} className="btn btn-primary w-full btn-lg">
                 Calculate Sediment Transport
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate sediment transport.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Sediment Transport Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Actual Shear Stress (τ₀):</span>
                    <span className="font-bold text-primary">{results.actualShearStress} Pa</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Critical Shear Stress (τ_c):</span>
                    <span className="font-bold text-accent">{results.criticalShearStress} Pa</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Transport Occurs:</span>
                    <span className={`font-bold ${results.transportOccurs ? 'text-success' : 'text-error'}`}>{results.transportOccurs ? 'Yes' : 'No'}</span>
                  </div>
                  {results.transportOccurs && (
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Estimated Transport Rate:</span>
                      <span className="font-bold text-info">{results.transportRate} (Conceptual Unit)</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'shear' ? 'tab-active' : ''}`} onClick={() => setActiveChart('shear')}>Shear Stress Comparison</a> 
                    <a className={`tab ${activeChart === 'transport' ? 'tab-active' : ''}`} onClick={() => setActiveChart('transport')}>Transport Rate</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'shear' && shearStressData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={shearStressData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Shear Stress (Pa)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Shear Stress" >
                               <Cell fill="hsl(var(--p))" />
                               <Cell fill="hsl(var(--ac))" />
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'transport' && transportRateData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={transportRateData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="Sediment Transport Rate" barSize={40} fill="hsl(var(--in))" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}