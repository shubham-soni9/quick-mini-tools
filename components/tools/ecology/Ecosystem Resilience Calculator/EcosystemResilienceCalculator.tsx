"use client";

import { useState, useMemo } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

export default function EcosystemResilienceCalculator() {
  // --- State Management ---
  const [scores, setScores] = useState({
    biodiversity: 5,
    connectivity: 5,
    redundancy: 5,
    recovery: 5,
  });
  const [resilienceIndex, setResilienceIndex] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{subject: string, value: number, fullMark: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [timeSeriesData, setTimeSeriesData] = useState<Array<{time: number, resilience: number, biodiversity: number, connectivity: number, redundancy: number, recovery: number}>>([]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setScores(prev => ({ ...prev, [name]: Number(value) }));
  };

  // --- Calculation Logic ---
  const calculateResilience = async () => {
    const { biodiversity, connectivity, redundancy, recovery } = scores;
    
    // Validate inputs
    if (biodiversity < 1 || connectivity < 1 || redundancy < 1 || recovery < 1) {
      setError('All scores must be at least 1.');
      setIsCalculated(false);
      setChartData([]);
      setTimeSeriesData([]);
      return;
    }
    setError('');
    
    // Weighted average to calculate the index
    const weightedIndex = 
      (biodiversity * 0.4) + 
      (connectivity * 0.3) + 
      (redundancy * 0.2) + 
      (recovery * 0.1);
      
    setResilienceIndex(parseFloat(weightedIndex.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const radarData = [
        { subject: 'Biodiversity', value: biodiversity, fullMark: 10 },
        { subject: 'Connectivity', value: connectivity, fullMark: 10 },
        { subject: 'Redundancy', value: redundancy, fullMark: 10 },
        { subject: 'Recovery Rate', value: recovery, fullMark: 10 },
      ];
      setChartData(radarData);

      // Generate time series data for resilience projection
      const timeData = [];
      for (let t = 0; t <= 20; t++) {
        const timeResilience = Math.min(10, weightedIndex + (t * 0.1));
        const timeBiodiversity = Math.min(10, biodiversity + (t * 0.05));
        const timeConnectivity = Math.min(10, connectivity + (t * 0.03));
        const timeRedundancy = Math.min(10, redundancy + (t * 0.02));
        const timeRecovery = Math.min(10, recovery + (t * 0.01));
        
        timeData.push({
          time: t,
          resilience: parseFloat(timeResilience.toFixed(2)),
          biodiversity: parseFloat(timeBiodiversity.toFixed(2)),
          connectivity: parseFloat(timeConnectivity.toFixed(2)),
          redundancy: parseFloat(timeRedundancy.toFixed(2)),
          recovery: parseFloat(timeRecovery.toFixed(2))
        });
      }
      setTimeSeriesData(timeData);
      setIsChartLoading(false);
    }, 0);
  };

  const getResilienceLevel = () => {
    if (resilienceIndex >= 8) return { text: "Very High Resilience", color: "text-success" };
    if (resilienceIndex >= 6) return { text: "High Resilience", color: "text-primary" };
    if (resilienceIndex >= 4) return { text: "Moderate Resilience", color: "text-warning" };
    return { text: "Low Resilience", color: "text-error" };
  };

  const getResilienceRecommendations = () => {
    const recommendations = [];
    if (scores.biodiversity < 6) recommendations.push("Increase species diversity");
    if (scores.connectivity < 6) recommendations.push("Improve habitat connectivity");
    if (scores.redundancy < 6) recommendations.push("Enhance functional redundancy");
    if (scores.recovery < 6) recommendations.push("Strengthen recovery mechanisms");
    return recommendations.length > 0 ? recommendations : ["Ecosystem shows good resilience"];
  };

  const clearAll = () => {
    setScores({ biodiversity: 5, connectivity: 5, redundancy: 5, recovery: 5 });
    setResilienceIndex(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setTimeSeriesData([]);
    setIsChartLoading(false);
  };

  const recommendations = getResilienceRecommendations();

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Resilience Indicators</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Biodiversity Score ({scores.biodiversity})</span></label>
              <input type="range" min="1" max="10" name="biodiversity" value={scores.biodiversity} onChange={handleSliderChange} className="range range-primary" />
              <div className="w-full flex justify-between text-xs px-2"><span>Low</span><span>High</span></div>
              <label className="label">
                <span className="label-text-alt text-base-content/60">Species richness and diversity (40% weight)</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Habitat Connectivity ({scores.connectivity})</span></label>
              <input type="range" min="1" max="10" name="connectivity" value={scores.connectivity} onChange={handleSliderChange} className="range range-accent" />
               <div className="w-full flex justify-between text-xs px-2"><span>Fragmented</span><span>Connected</span></div>
               <label className="label">
                <span className="label-text-alt text-base-content/60">Landscape connectivity and corridors (30% weight)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Functional Redundancy ({scores.redundancy})</span></label>
              <input type="range" min="1" max="10" name="redundancy" value={scores.redundancy} onChange={handleSliderChange} className="range range-secondary" />
               <div className="w-full flex justify-between text-xs px-2"><span>Low</span><span>High</span></div>
               <label className="label">
                <span className="label-text-alt text-base-content/60">Functional overlap and backup systems (20% weight)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Disturbance Recovery Rate ({scores.recovery})</span></label>
              <input type="range" min="1" max="10" name="recovery" value={scores.recovery} onChange={handleSliderChange} className="range range-warning" />
               <div className="w-full flex justify-between text-xs px-2"><span>Slow</span><span>Fast</span></div>
               <label className="label">
                <span className="label-text-alt text-base-content/60">Recovery speed after disturbances (10% weight)</span>
              </label>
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
                    About this model
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This tool provides a simplified index of ecosystem resilience based on four key indicators. Resilience is the capacity of an ecosystem to absorb disturbances and reorganize while retaining its essential function and structure.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Resilience Index = (Biodiversity × 0.4) + (Connectivity × 0.3) + (Redundancy × 0.2) + (Recovery × 0.1)</p>
                        <p className="text-xs text-base-content/60">Weighted average of four resilience indicators, each scored 1-10.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateResilience} className="btn btn-primary w-full btn-lg">
                 Calculate Resilience Index
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Adjust sliders to calculate resilience index</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Ecosystem Resilience Assessment</h3>
                  <div className="text-center text-4xl font-bold text-primary py-4">
                    {resilienceIndex} / 10
                  </div>
                  <div className="text-center text-lg mb-4">
                    <span className="text-base-content/70">Overall Assessment:</span>
                    <span className={`font-bold ml-2 ${getResilienceLevel().color}`}>{getResilienceLevel().text}</span>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-base-content/80">Recommendations:</h4>
                    <ul className="list-disc list-inside text-sm space-y-1">
                      {recommendations.map((rec, index) => (
                        <li key={index} className="text-base-content/70">{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base mb-4">Resilience Profile</h3>
                  <div className="h-80">
                    {isChartLoading ? (
                      <div className="flex items-center justify-center h-full">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                        <span className="ml-2 text-base-content/70">Generating chart...</span>
                      </div>
                    ) : chartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="subject" />
                          <PolarRadiusAxis angle={30} domain={[0, 10]} />
                          <Radar name="Ecosystem Score" dataKey="value" stroke="hsl(var(--p))" fill="hsl(var(--p))" fillOpacity={0.6} />
                          <Tooltip />
                          <Legend />
                        </RadarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full text-base-content/60">
                        Click "Calculate Resilience Index" to generate chart
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base mb-4">Resilience Projection Over Time</h3>
                  <div className="h-72">
                    {isChartLoading ? (
                      <div className="flex items-center justify-center h-full">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                        <span className="ml-2 text-base-content/70">Generating projection...</span>
                      </div>
                    ) : timeSeriesData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={timeSeriesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis 
                            dataKey="time" 
                            label={{ value: "Time (Years)", position: "insideBottom", offset: 0 }} 
                          />
                          <YAxis 
                            label={{ value: "Resilience Score", angle: -90, position: "insideLeft" }} 
                            domain={[0, 10]}
                          />
                          <Tooltip 
                            formatter={(value, name) => [
                              typeof value === 'number' ? value.toFixed(2) : value,
                              name === 'resilience' ? 'Overall Resilience' : 
                              name === 'biodiversity' ? 'Biodiversity' :
                              name === 'connectivity' ? 'Connectivity' :
                              name === 'redundancy' ? 'Redundancy' : 'Recovery'
                            ]}
                            labelFormatter={(label) => `Year ${label}`}
                          />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey="resilience" 
                            stroke="#10b981" 
                            activeDot={{ r: 8 }}
                            strokeWidth={3}
                            name="Overall Resilience"
                          />
                          <Line 
                            type="monotone" 
                            dataKey="biodiversity" 
                            stroke="#3b82f6" 
                            activeDot={{ r: 6 }}
                            strokeWidth={2}
                            name="Biodiversity"
                          />
                          <Line 
                            type="monotone" 
                            dataKey="connectivity" 
                            stroke="#f59e0b" 
                            activeDot={{ r: 6 }}
                            strokeWidth={2}
                            name="Connectivity"
                          />
                          <Line 
                            type="monotone" 
                            dataKey="redundancy" 
                            stroke="#8b5cf6" 
                            activeDot={{ r: 6 }}
                            strokeWidth={2}
                            name="Redundancy"
                          />
                          <Line 
                            type="monotone" 
                            dataKey="recovery" 
                            stroke="#ef4444" 
                            activeDot={{ r: 6 }}
                            strokeWidth={2}
                            name="Recovery"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full text-base-content/60">
                        Click "Calculate Resilience Index" to generate projection
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
