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

export default function WaterStressCalculator() {
  // --- State Management ---
  // Inputs
  const [totalWaterWithdrawal, setTotalWaterWithdrawal] = useState<number>(1000); // cubic meters per year
  const [availableRenewableWater, setAvailableRenewableWater] = useState<number>(2000); // cubic meters per year
  const [population, setPopulation] = useState<number>(100000); // number of people

  // Outputs
  const [results, setResults] = useState({
    waterStressIndex: 0,
    perCapitaAvailability: 0,
    stressLevel: 'Low',
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'stress' | 'availability'>('stress');
  const [showAbout, setShowAbout] = useState(true);
  const [stressIndexData, setStressIndexData] = useState<Array<{name: string, value: number}>>([]);
  const [availabilityData, setAvailabilityData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateWaterStress = async () => {
    // Validate inputs
    if (totalWaterWithdrawal <= 0 || availableRenewableWater <= 0 || population <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setStressIndexData([]);
      setAvailabilityData([]);
      setIsChartLoading(false);
      return;
    }
    if (totalWaterWithdrawal > availableRenewableWater) {
        setError('Total Water Withdrawal cannot exceed Available Renewable Water.');
        setIsCalculated(false);
        setStressIndexData([]);
        setAvailabilityData([]);
        setIsChartLoading(false);
        return;
    }
    setError('');

    // Water Stress Index (Withdrawal to Availability Ratio)
    const waterStressIndex = (totalWaterWithdrawal / availableRenewableWater) * 100; // as a percentage

    // Per Capita Water Availability (cubic meters per person per year)
    const perCapitaAvailability = availableRenewableWater / population;

    let stressLevel = 'Low';
    if (waterStressIndex >= 60) {
      stressLevel = 'Extreme';
    } else if (waterStressIndex >= 40) {
      stressLevel = 'High';
    } else if (waterStressIndex >= 20) {
      stressLevel = 'Moderate';
    }

    setResults({
      waterStressIndex: parseFloat(waterStressIndex.toFixed(2)),
      perCapitaAvailability: parseFloat(perCapitaAvailability.toFixed(2)),
      stressLevel: stressLevel,
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setStressIndexData([]);
    setAvailabilityData([]);

    setTimeout(() => {
      setStressIndexData([
        { name: 'Water Stress Index', value: parseFloat(waterStressIndex.toFixed(2)) }
      ]);
      setAvailabilityData([
        { name: 'Per Capita Availability', value: parseFloat(perCapitaAvailability.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setTotalWaterWithdrawal(1000);
    setAvailableRenewableWater(2000);
    setPopulation(100000);
    setResults({ waterStressIndex: 0, perCapitaAvailability: 0, stressLevel: 'Low' });
    setIsCalculated(false);
    setError('');
    setStressIndexData([]);
    setAvailabilityData([]);
    setIsChartLoading(false);
  };

  const getStressLevelColor = (level: string) => {
    switch (level) {
      case 'Extreme': return 'text-error';
      case 'High': return 'text-warning';
      case 'Moderate': return 'text-info';
      case 'Low': return 'text-success';
      default: return 'text-base-content';
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Water Resource Parameters</h2>
            
            {/* Total Water Withdrawal */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Water Withdrawal (m³/year)</span></label>
              <input type="number" value={totalWaterWithdrawal} onChange={(e) => setTotalWaterWithdrawal(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" step="1" />
              <label className="label">
                <span className="label-text-alt">Total annual water withdrawn for all uses (agriculture, industry, domestic).</span>
              </label>
            </div>
            
            {/* Available Renewable Water */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Available Renewable Water (m³/year)</span></label>
              <input type="number" value={availableRenewableWater} onChange={(e) => setAvailableRenewableWater(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2000" step="1" />
               <label className="label">
                <span className="label-text-alt">Total annual renewable freshwater resources (e.g., rainfall, river inflow).</span>
              </label>
            </div>

            {/* Population */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Population</span></label>
              <input type="number" value={population} onChange={(e) => setPopulation(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100000" step="1" />
               <label className="label">
                <span className="label-text-alt">Number of people in the region or area of study.</span>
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
                        <p>The Water Stress Calculator helps assess the level of water stress in a region by comparing total water withdrawal to available renewable water resources. It also calculates per capita water availability.</p>
                        <p>Water stress occurs when the demand for water exceeds the available amount during a certain period or when poor quality restricts its use. It is a critical environmental and socio-economic issue.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Water Stress Index (%) = (Total Water Withdrawal / Available Renewable Water) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Per Capita Water Availability (m³/person/year) = Available Renewable Water / Population</p>
                        <p className="text-sm text-warning mt-2">Note: This calculator provides a simplified index. Real-world water stress assessment involves complex hydrological modeling, socio-economic factors, and environmental considerations.</p>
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
              <button onClick={calculateWaterStress} className="btn btn-primary w-full btn-lg">
                 Calculate Water Stress
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to calculate water stress and availability.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Water Stress Assessment</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Water Stress Index:</span>
                    <span className="font-bold text-primary">{results.waterStressIndex}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Per Capita Water Availability:</span>
                    <span className="font-bold text-accent">{results.perCapitaAvailability} m³/person/year</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Stress Level:</span>
                    <span className={`font-bold ${getStressLevelColor(results.stressLevel)}`}>{results.stressLevel}</span>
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
                    <a className={`tab ${activeChart === 'stress' ? 'tab-active' : ''}`} onClick={() => setActiveChart('stress')}>Stress Index</a> 
                    <a className={`tab ${activeChart === 'availability' ? 'tab-active' : ''}`} onClick={() => setActiveChart('availability')}>Per Capita Availability</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'stress' && stressIndexData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stressIndexData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis domain={[0, 100]}>
                               <Label value="Stress Index (%)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Water Stress Index" fill="#10b981" />
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'availability' && availabilityData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={availabilityData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="Per Capita Availability" barSize={40} fill="hsl(var(--su))" />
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