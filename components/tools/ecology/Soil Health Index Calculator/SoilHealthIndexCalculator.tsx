"use client";

import { useState } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function SoilHealthIndexCalculator() {
  // --- State Management ---
  const [inputs, setInputs] = useState({
    organicMatter: 3, // %
    ph: 6.5,
    infiltration: 5, // cm/hr
    earthworms: 8, // per sq ft
  });
  const [soilHealthIndex, setSoilHealthIndex] =useState(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState('');
  const [chartData, setChartData] = useState<Array<{subject: string, value: number, fullMark: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: Number(value) }));
  };

  // --- Calculation Logic ---
  const calculateSoilHealth = async () => {
    const { organicMatter, ph, infiltration, earthworms } = inputs;

    if (organicMatter < 0 || ph < 0 || infiltration < 0 || earthworms < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      setIsChartLoading(false);
      return;
    }
     if (ph > 14) {
      setError('pH value cannot exceed 14.');
      setIsCalculated(false);
      setChartData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Score each indicator on a scale of 0-10
    const omScore = Math.max(0, Math.min((organicMatter / 5) * 10, 10));
    const phScore = Math.max(0, 10 - Math.abs(ph - 6.8) * 2.5);
    const infiltrationScore = Math.max(0, Math.min((infiltration / 10) * 10, 10));
    const earthwormScore = Math.max(0, Math.min((earthworms / 10) * 10, 10));

    // Weighted average to calculate the index
    const index = 
      (omScore * 0.4) + 
      (phScore * 0.2) + 
      (infiltrationScore * 0.2) + 
      (earthwormScore * 0.2);
      
    setSoilHealthIndex(parseFloat(index.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);
    setChartData([]);

    setTimeout(() => {
      setChartData([
        { subject: 'Organic Matter', value: parseFloat(omScore.toFixed(2)), fullMark: 10 },
        { subject: 'pH Level', value: parseFloat(phScore.toFixed(2)), fullMark: 10 },
        { subject: 'Infiltration', value: parseFloat(infiltrationScore.toFixed(2)), fullMark: 10 },
        { subject: 'Earthworms', value: parseFloat(earthwormScore.toFixed(2)), fullMark: 10 },
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  const getHealthLevel = () => {
    if (soilHealthIndex >= 8) return { text: "Excellent", color: "text-success" };
    if (soilHealthIndex >= 6) return { text: "Good", color: "text-primary" };
    if (soilHealthIndex >= 4) return { text: "Moderate", color: "text-warning" };
    return { text: "Poor", color: "text-error" };
  };

  const clearAll = () => {
    setInputs({ organicMatter: 3, ph: 6.5, infiltration: 5, earthworms: 8 });
    setSoilHealthIndex(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Soil Health Indicators</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Organic Matter (%)</span></label>
              <input type="number" name="organicMatter" value={inputs.organicMatter} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil pH</span></label>
              <input type="number" name="ph" value={inputs.ph} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Water Infiltration Rate (cm/hr)</span></label>
              <input type="number" name="infiltration" value={inputs.infiltration} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Earthworm Count (per ft²)</span></label>
              <input type="number" name="earthworms" value={inputs.earthworms} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Reset
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this model
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This tool estimates a Soil Health Index based on four key indicators: organic matter, pH, water infiltration, and earthworm count. Healthy soil is the foundation of a productive and resilient ecosystem.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSoilHealth} className="btn btn-primary w-full btn-lg">
                 Calculate Soil Health Index
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Soil Health Assessment</h3>
                  <div className="text-center text-4xl font-bold text-primary py-4">
                    {soilHealthIndex} / 10
                  </div>
                  <div className="text-center text-lg">
                    <span className="text-base-content/70">Overall Health:</span>
                    <span className={`font-bold ml-2 ${getHealthLevel().color}`}>{getHealthLevel().text}</span>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base mb-4">Soil Health Profile</h3>
                  <div className="h-80">
                    {isChartLoading ? (
                      <div className="flex items-center justify-center h-full">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : chartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="subject" />
                          <PolarRadiusAxis angle={30} domain={[0, 10]} />
                          <Radar name="Indicator Score" dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                          <Tooltip />
                        </RadarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full text-base-content/60">
                        Click calculate to generate chart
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
