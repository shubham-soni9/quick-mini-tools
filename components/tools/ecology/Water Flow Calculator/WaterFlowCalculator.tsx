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

export default function WaterFlowCalculator() {
  // --- State Management ---
  // Inputs
  const [channelWidth, setChannelWidth] = useState<number>(2); // meters
  const [flowDepth, setFlowDepth] = useState<number>(0.5); // meters
  const [channelSlope, setChannelSlope] = useState<number>(0.001); // m/m
  const [manningN, setManningN] = useState<number>(0.03); // dimensionless

  // Outputs
  const [results, setResults] = useState({
    flowRate: 0,
    crossSectionalArea: 0,
    wettedPerimeter: 0,
    hydraulicRadius: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'flow' | 'geometry'>('flow');
  const [showAbout, setShowAbout] = useState(true);
  const [flowRateData, setFlowRateData] = useState<Array<{name: string, value: number}>>([]);
  const [geometryData, setGeometryData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic (Manning's Equation for Rectangular Channel) ---
  const calculateWaterFlow = async () => {
    // Validate inputs
    if (channelWidth <= 0 || flowDepth <= 0 || channelSlope <= 0 || manningN <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setFlowRateData([]);
      setGeometryData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Calculate Cross-sectional Area (A)
    const A = channelWidth * flowDepth;

    // Calculate Wetted Perimeter (P) for a rectangular channel
    const P = channelWidth + 2 * flowDepth;

    // Calculate Hydraulic Radius (R)
    const R = A / P;

    // Calculate Flow Rate (Q) using Manning's Equation (SI units)
    // Q = (1/n) * A * R^(2/3) * S^(1/2)
    const Q = (1 / manningN) * A * Math.pow(R, 2/3) * Math.pow(channelSlope, 0.5);

    setResults({
      flowRate: parseFloat(Q.toFixed(2)),
      crossSectionalArea: parseFloat(A.toFixed(2)),
      wettedPerimeter: parseFloat(P.toFixed(2)),
      hydraulicRadius: parseFloat(R.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setFlowRateData([]);
    setGeometryData([]);

    setTimeout(() => {
      setFlowRateData([
        { name: 'Flow Rate', value: parseFloat(Q.toFixed(2)) }
      ]);
      setGeometryData([
        { name: 'Area', value: parseFloat(A.toFixed(2)) },
        { name: 'Perimeter', value: parseFloat(P.toFixed(2)) },
        { name: 'Hydraulic Radius', value: parseFloat(R.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setChannelWidth(2);
    setFlowDepth(0.5);
    setChannelSlope(0.001);
    setManningN(0.03);
    setResults({ flowRate: 0, crossSectionalArea: 0, wettedPerimeter: 0, hydraulicRadius: 0 });
    setIsCalculated(false);
    setError('');
    setFlowRateData([]);
    setGeometryData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Channel Parameters</h2>
            
            {/* Channel Width */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Channel Width (m)</span></label>
              <input type="number" value={channelWidth} onChange={(e) => setChannelWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" step="0.1" />
              <label className="label">
                <span className="label-text-alt">The width of the channel at the water surface.</span>
              </label>
            </div>
            
            {/* Flow Depth */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Flow Depth (m)</span></label>
              <input type="number" value={flowDepth} onChange={(e) => setFlowDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5" step="0.01" />
               <label className="label">
                <span className="label-text-alt">The depth of water flowing in the channel.</span>
              </label>
            </div>

            {/* Channel Slope */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Channel Slope (m/m)</span></label>
              <input type="number" value={channelSlope} onChange={(e) => setChannelSlope(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.001" step="0.0001" />
               <label className="label">
                <span className="label-text-alt">The slope of the channel bed (e.g., 0.001 for 1m drop per 1000m).</span>
              </label>
            </div>

            {/* Manning's Roughness Coefficient (n) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Manning's Roughness Coefficient (n)</span></label>
              <input type="number" value={manningN} onChange={(e) => setManningN(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.03" step="0.001" />
               <label className="label">
                <span className="label-text-alt">A coefficient representing the roughness of the channel surface.</span>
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
                        <p>The Water Flow Calculator uses Manning's Equation to estimate the flow rate (discharge) in open channels. This equation is widely used in hydrology and hydraulic engineering to design and analyze natural and artificial channels.</p>
                        <p>Manning's Equation considers the channel's geometry (cross-sectional area, wetted perimeter), its slope, and the roughness of its surface (Manning's roughness coefficient 'n').</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Q = (1/n) * A * R^(2/3) * S^(1/2)</p>
                        <ul className="list-disc list-inside text-xs bg-base-200 p-2 rounded-md">
                            <li>Q = Flow rate (m³/s)</li>
                            <li>n = Manning's roughness coefficient</li>
                            <li>A = Cross-sectional area of flow (m²)</li>
                            <li>R = Hydraulic radius (m) = A / P</li>
                            <li>S = Channel bed slope (m/m)</li>
                            <li>P = Wetted Perimeter (m)</li>
                        </ul>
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
              <button onClick={calculateWaterFlow} className="btn btn-primary w-full btn-lg">
                 Calculate Water Flow
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to calculate water flow rate.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Water Flow Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Flow Rate (Q):</span>
                    <span className="font-bold text-primary">{results.flowRate} m³/s</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Cross-sectional Area (A):</span>
                    <span className="font-bold text-accent">{results.crossSectionalArea} m²</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Wetted Perimeter (P):</span>
                    <span className="font-bold text-secondary">{results.wettedPerimeter} m</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Hydraulic Radius (R):</span>
                    <span className="font-bold text-info">{results.hydraulicRadius} m</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'flow' ? 'tab-active' : ''}`} onClick={() => setActiveChart('flow')}>Flow Rate</a> 
                    <a className={`tab ${activeChart === 'geometry' ? 'tab-active' : ''}`} onClick={() => setActiveChart('geometry')}>Channel Geometry</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'flow' && flowRateData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={flowRateData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Flow Rate (m³/s)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Flow Rate" fill="#10b981" />
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'geometry' && geometryData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={geometryData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis>
                            <Label value="Value (m or m²)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                        </YAxis>
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" name="Channel Geometry" >
                            <Cell fill="hsl(var(--su))" />
                            <Cell fill="hsl(var(--wa))" />
                            <Cell fill="hsl(var(--in))" />
                        </Bar>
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