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

// --- Type Definitions ---
type WeightUnit = 'kg' | 'lb';

// Surface gravity relative to Earth (g = 1)
const SURFACE_GRAVITY = {
  'Mercury': 0.38,
  'Venus': 0.91,
  'Earth': 1.00,
  'Moon': 0.166,
  'Mars': 0.38,
  'Jupiter': 2.34,
  'Saturn': 0.93,
  'Uranus': 0.92,
  'Neptune': 1.12,
  'Pluto': 0.067,
};

type CelestialBody = keyof typeof SURFACE_GRAVITY;

// --- Main Component ---
export default function WeightOnOtherPlanetsCalculator() {
  // --- State Management ---
  // Inputs
  const [earthWeight, setEarthWeight] = useState<number>(70);
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('kg');

  // Outputs
  const [results, setResults] = useState<Record<CelestialBody, number> | null>(null);

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateWeights = () => {
    // Validate inputs
    if (earthWeight <= 0) {
      setIsCalculated(false);
      return;
    }

    const newResults: Record<CelestialBody, number> = {} as Record<CelestialBody, number>;
    for (const body in SURFACE_GRAVITY) {
      const key = body as CelestialBody;
      newResults[key] = earthWeight * SURFACE_GRAVITY[key];
    }
    
    setResults(newResults);
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !results) return [];
    
    return Object.keys(SURFACE_GRAVITY).map(body => ({
      name: body,
      weight: parseFloat(results[body as CelestialBody].toFixed(2)),
    }));

  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setEarthWeight(70);
    setWeightUnit('kg');
    setResults(null);
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Your Weight on Earth</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Enter Your Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={earthWeight} onChange={(e) => setEarthWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as WeightUnit)} className="select select-bordered">
                  <option value="kg">Kilograms (kg)</option>
                  <option value="lb">Pounds (lb)</option>
                </select>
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
                        <p>This calculator determines your weight on other bodies in the solar system. While your mass remains constant everywhere, your weight changes based on the local force of gravity. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Mass vs. Weight:</strong> Mass is the amount of "stuff" in an object. Weight is the force exerted on that mass by gravity (Weight = Mass × Gravity). [1, 3]</li>
                            <li><strong>Surface Gravity:</strong> Each planet has a different mass and radius, resulting in a unique gravitational pull at its surface. [2, 4] A massive planet like Jupiter has very high gravity, while a small body like Pluto has very low gravity.</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Weight<sub>Planet</sub> = Weight<sub>Earth</sub> × g<sub>Factor</sub></p>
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
              <button onClick={calculateWeights} className="btn btn-primary w-full btn-lg">
                 Calculate My Weight
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter your weight and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Your Weight Elsewhere...</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mt-2 text-sm">
                    {Object.entries(results).map(([body, weight]) => (
                        <div key={body} className={`flex justify-between items-center p-2 rounded-md ${body === 'Earth' ? 'bg-primary/10' : ''}`}>
                            <span className={`font-medium ${body === 'Earth' ? 'text-primary' : ''}`}>{body}:</span>
                            <span className="font-mono text-right">{weight.toFixed(2)} {weightUnit}</span>
                        </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Visual Weight Comparison</h3>
                <div className="h-80 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart 
                            data={chartData} 
                            margin={{ top: 5, right: 20, left: 10, bottom: 50 }}
                         >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" interval={0} angle={-45} textAnchor="end"/>
                            <YAxis 
                                label={{ value: `Weight (${weightUnit})`, angle: -90, position: 'insideLeft' }}
                                domain={[0, 'dataMax + 10']}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toFixed(2)} ${weightUnit}`]}/>
                            <Bar dataKey="weight" name="Weight" fill="#8884d8">
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.name === 'Earth' ? '#82ca9d' : '#8884d8'} />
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