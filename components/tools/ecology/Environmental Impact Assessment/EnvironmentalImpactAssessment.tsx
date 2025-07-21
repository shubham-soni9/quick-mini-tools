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
  Label,
  LineChart,
  Line
} from 'recharts';

export default function EnvironmentalImpactAssessment() {
  const [projectScale, setProjectScale] = useState<number>(5); // 1-10
  const [pollutionPotential, setPollutionPotential] = useState<number>(5); // 1-10
  const [habitatDisruption, setHabitatDisruption] = useState<number>(5); // 1-10
  const [resourceConsumption, setResourceConsumption] = useState<number>(5); // 1-10
  const [environmentalImpactScore, setEnvironmentalImpactScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{name: string, value: number, fill: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [timeSeriesData, setTimeSeriesData] = useState<Array<{time: number, impact: number, mitigation: number}>>([]);

  const calculateImpact = async () => {
    if (projectScale < 1 || projectScale > 10 || pollutionPotential < 1 || pollutionPotential > 10 || habitatDisruption < 1 || habitatDisruption > 10 || resourceConsumption < 1 || resourceConsumption > 10) {
      setError('All input values must be between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      setTimeSeriesData([]);
      return;
    }
    setError('');

    // Simplified Environmental Impact Score: (Project Scale * 0.25) + (Pollution Potential * 0.3) + (Habitat Disruption * 0.3) + (Resource Consumption * 0.15)
    const score = (projectScale * 0.25) + (pollutionPotential * 0.3) + (habitatDisruption * 0.3) + (resourceConsumption * 0.15);
    setEnvironmentalImpactScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [
        { name: 'Project Scale', value: projectScale * 0.25, fill: '#3B82F6' }, // Blue
        { name: 'Pollution Potential', value: pollutionPotential * 0.3, fill: '#EF4444' }, // Red
        { name: 'Habitat Disruption', value: habitatDisruption * 0.3, fill: '#10B981' }, // Green
        { name: 'Resource Consumption', value: resourceConsumption * 0.15, fill: '#F59E0B' }, // Amber
      ];
      setChartData(data);

      // Generate time series data for impact projection
      const timeData = [];
      for (let t = 0; t <= 20; t++) {
        const impact = Math.min(10, score + (t * 0.1));
        const mitigation = Math.max(0, score - (t * 0.05));
        
        timeData.push({
          time: t,
          impact: parseFloat(impact.toFixed(2)),
          mitigation: parseFloat(mitigation.toFixed(2))
        });
      }
      setTimeSeriesData(timeData);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setProjectScale(5);
    setPollutionPotential(5);
    setHabitatDisruption(5);
    setResourceConsumption(5);
    setEnvironmentalImpactScore(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setTimeSeriesData([]);
    setIsChartLoading(false);
  };

  const getImpactLevel = () => {
    if (environmentalImpactScore >= 8) return { text: "Very High Impact", color: "text-error" };
    if (environmentalImpactScore >= 6) return { text: "High Impact", color: "text-error" };
    if (environmentalImpactScore >= 4) return { text: "Moderate Impact", color: "text-warning" };
    if (environmentalImpactScore >= 2) return { text: "Low Impact", color: "text-info" };
    return { text: "Very Low Impact", color: "text-success" };
  };

  const getMitigationRecommendations = () => {
    const recommendations = [];
    if (projectScale > 7) recommendations.push("Consider project scaling or phasing");
    if (pollutionPotential > 7) recommendations.push("Implement pollution control measures");
    if (habitatDisruption > 7) recommendations.push("Design habitat-friendly alternatives");
    if (resourceConsumption > 7) recommendations.push("Optimize resource efficiency");
    return recommendations.length > 0 ? recommendations : ["Project shows good environmental design"];
  };

  const impactLevel = getImpactLevel();
  const recommendations = getMitigationRecommendations();

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Environmental Impact Inputs (1-10 Scale)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Project Scale (1=Small, 10=Large)</span></label>
              <input type="number" value={projectScale} onChange={(e) => setProjectScale(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Size and scope of the project (25% weight)</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pollution Potential (1=Low, 10=High)</span></label>
              <input type="number" value={pollutionPotential} onChange={(e) => setPollutionPotential(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Potential for air, water, or soil pollution (30% weight)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Habitat Disruption (1=Low, 10=High)</span></label>
              <input type="number" value={habitatDisruption} onChange={(e) => setHabitatDisruption(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Impact on local ecosystems and wildlife (30% weight)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Resource Consumption (1=Low, 10=High)</span></label>
              <input type="number" value={resourceConsumption} onChange={(e) => setResourceConsumption(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Energy, water, and material consumption (15% weight)</span>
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
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Environmental Impact Assessment (EIA) Calculator provides a simplified score to assess the potential environmental impacts of projects or activities based on their scale, pollution potential, habitat disruption, and resource consumption.</p>
                        <p>EIA is a process of evaluating the likely environmental impacts of a proposed project or development, taking into account inter-related socio-economic, cultural and human-health impacts, both beneficial and adverse.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Environmental Impact Score = (Project Scale × 0.25) + (Pollution Potential × 0.3) + (Habitat Disruption × 0.3) + (Resource Consumption × 0.15)</p>
                        <p className="text-xs text-base-content/60">Weighted average of four impact indicators, each scored 1-10.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateImpact} className="btn btn-primary w-full btn-lg">
                 Calculate Environmental Impact
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate environmental impact</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Estimated Environmental Impact Score</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Environmental Impact Score:</span>
                      <span className="font-bold text-primary">{environmentalImpactScore} / 10</span>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Impact Level:</span>
                      <span className={`font-bold ${impactLevel.color}`}>{impactLevel.text}</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-medium text-base-content/80">Mitigation Recommendations:</h4>
                      <ul className="list-disc list-inside text-sm space-y-1">
                        {recommendations.map((rec, index) => (
                          <li key={index} className="text-base-content/70">{rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Impact Breakdown by Category</h3>
                  <div className="h-72 mt-4">
                    {isChartLoading ? (
                      <div className="flex items-center justify-center h-full">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                        <span className="ml-2 text-base-content/70">Generating chart...</span>
                      </div>
                    ) : chartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" label={{ value: "Impact Score Contribution", position: "insideBottom", offset: 0 }} />
                          <YAxis type="category" dataKey="name" width={100} />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="value">
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full text-base-content/60">
                        Click "Calculate Environmental Impact" to generate chart
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Impact Projection Over Time</h3>
                  <div className="h-72 mt-4">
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
                            label={{ value: "Impact Score", angle: -90, position: "insideLeft" }} 
                            domain={[0, 10]}
                          />
                          <Tooltip 
                            formatter={(value, name) => [
                              typeof value === 'number' ? value.toFixed(2) : value,
                              name === 'impact' ? 'Cumulative Impact' : 'Mitigated Impact'
                            ]}
                            labelFormatter={(label) => `Year ${label}`}
                          />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey="impact" 
                            stroke="#EF4444" 
                            activeDot={{ r: 8 }}
                            strokeWidth={3}
                            name="Cumulative Impact"
                          />
                          <Line 
                            type="monotone" 
                            dataKey="mitigation" 
                            stroke="#10B981" 
                            activeDot={{ r: 6 }}
                            strokeWidth={2}
                            name="Mitigated Impact"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full text-base-content/60">
                        Click "Calculate Environmental Impact" to generate projection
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