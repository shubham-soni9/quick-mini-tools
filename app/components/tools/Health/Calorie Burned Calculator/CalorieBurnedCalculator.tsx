"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import AmountInWords from "@/app/components/AmountInWords";

interface ActivityEntry {
  activity: string;
  duration: number; // in minutes
  met: number;
}

interface UserInput {
  weight: number; // in kg
  entries: ActivityEntry[];
}

interface CalorieResult {
  totalCalories: number;
  breakdown: { activity: string; calories: number; duration: number }[];
  chartData: { name: string; calories: number }[];
}

const MET_VALUES: Record<string, number> = {
  "Walking (3 mph)": 3.5,
  "Running (6 mph)": 9.8,
  "Cycling (leisure)": 4.0,
  "Swimming (moderate)": 6.0,
  "Yoga": 2.5,
  "Jump Rope": 12.3,
  "Dancing": 5.0,
  "Weightlifting": 6.0,
  "Aerobics": 7.3,
  "Hiking": 6.0,
};

const activityOptions = Object.keys(MET_VALUES);

function calculateCalories(weight: number, entries: ActivityEntry[]): CalorieResult {
  let totalCalories = 0;
  const breakdown: { activity: string; calories: number; duration: number }[] = [];
  const chartData: { name: string; calories: number }[] = [];
  let cumulative = 0;

  entries.forEach((entry, idx) => {
    const calories = ((entry.met * 3.5 * weight) / 200) * entry.duration;
    totalCalories += calories;
    breakdown.push({ activity: entry.activity, calories, duration: entry.duration });
    cumulative += calories;
    chartData.push({ name: `${entry.activity} (${entry.duration}m)`, calories: cumulative });
  });

  return { totalCalories, breakdown, chartData };
}

export default function CalorieBurnedCalculator() {
  const [weight, setWeight] = useState<number>(70);
  const [entries, setEntries] = useState<ActivityEntry[]>([
    { activity: "Walking (3 mph)", duration: 30, met: MET_VALUES["Walking (3 mph)"] },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalorieResult | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);

  const handleEntryChange = (idx: number, field: keyof ActivityEntry, value: string | number) => {
    setEntries((prev) =>
      prev.map((entry, i) =>
        i === idx
          ? {
              ...entry,
              [field]:
                field === "met"
                  ? Number(value)
                  : field === "duration"
                  ? Math.max(0, Number(value))
                  : value,
            }
          : entry
      )
    );
  };

  const addEntry = () => {
    setEntries((prev) => [
      ...prev,
      { activity: activityOptions[0], duration: 30, met: MET_VALUES[activityOptions[0]] },
    ]);
  };

  const removeEntry = (idx: number) => {
    setEntries((prev) => prev.filter((_, i) => i !== idx));
  };

  const validate = (): boolean => {
    if (weight <= 0 || weight > 500) {
      setError("Please enter a valid weight (1-500 kg).");
      return false;
    }
    for (const entry of entries) {
      if (!entry.activity || entry.duration <= 0) {
        setError("Please enter valid activity and duration for all entries.");
        return false;
      }
    }
    setError(null);
    return true;
  };

  const handleCalculate = () => {
    if (!validate()) return;
    const res = calculateCalories(weight, entries);
    setResult(res);
    setIsCalculated(true);
  };

  const clearAll = () => {
    setWeight(70);
    setEntries([{ activity: activityOptions[0], duration: 30, met: MET_VALUES[activityOptions[0]] }]);
    setResult(null);
    setIsCalculated(false);
    setError(null);
  };

  // Prepare comprehensive activity comparison chart data (4 hours)
  const activityComparisonData = [
    { activity: 'Sitting', calories: Math.round(((1.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Standing', calories: Math.round(((1.3 * 3.5 * weight) / 200) * 240) },
    { activity: 'Walking (2 mph)', calories: Math.round(((2.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Walking (3 mph)', calories: Math.round(((3.5 * 3.5 * weight) / 200) * 240) },
    { activity: 'Walking (4 mph)', calories: Math.round(((5.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Cycling (leisure)', calories: Math.round(((4.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Cycling (moderate)', calories: Math.round(((8.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Swimming (moderate)', calories: Math.round(((6.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Running (5 mph)', calories: Math.round(((8.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Running (6 mph)', calories: Math.round(((9.8 * 3.5 * weight) / 200) * 240) },
    { activity: 'Running (8 mph)', calories: Math.round(((11.8 * 3.5 * weight) / 200) * 240) },
    { activity: 'Jump Rope', calories: Math.round(((12.3 * 3.5 * weight) / 200) * 240) },
    { activity: 'Dancing', calories: Math.round(((5.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Weightlifting', calories: Math.round(((6.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Aerobics', calories: Math.round(((7.3 * 3.5 * weight) / 200) * 240) },
    { activity: 'Hiking', calories: Math.round(((6.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Tennis', calories: Math.round(((7.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Basketball', calories: Math.round(((8.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'Soccer', calories: Math.round(((9.0 * 3.5 * weight) / 200) * 240) },
    { activity: 'CrossFit', calories: Math.round(((12.0 * 3.5 * weight) / 200) * 240) }
  ].sort((a, b) => b.calories - a.calories); // Sort by calories burned (highest first)

  return (
    <div className="space-y-3">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Your Weight (kg)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                placeholder="Enter your weight"
                className="input input-bordered w-full"
                min="1"
                max="500"
                step="0.1"
              />
              <AmountInWords amount={weight} currency="kg" />
              <div className="mt-2 text-sm text-base-content/50">
                <span>Enter your body weight in kilograms for accurate calculation.</span>
              </div>
            </div>
            <div className="divider">Activities</div>
            {entries.map((entry, idx) => (
              <div key={idx} className="flex gap-2 items-end mb-2">
                <div className="flex-1">
                  <label className="label">
                    <span className="label-text">Activity</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={entry.activity}
                    onChange={(e) =>
                      handleEntryChange(idx, "activity", e.target.value)
                    }
                  >
                    {activityOptions.map((act) => (
                      <option key={act} value={act}>
                        {act}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-32">
                  <label className="label">
                    <span className="label-text">Duration (min)</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={entry.duration}
                    min={1}
                    max={600}
                    onChange={(e) =>
                      handleEntryChange(idx, "duration", Number(e.target.value))
                    }
                  />
                </div>
                <div className="w-24">
                  <label className="label">
                    <span className="label-text">MET</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={MET_VALUES[entry.activity]}
                    readOnly
                  />
                </div>
                {entries.length > 1 && (
                  <button
                    className="btn btn-error btn-xs ml-2"
                    onClick={() => removeEntry(idx)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button className="btn btn-outline btn-sm" onClick={addEntry}>
              + Add Activity
            </button>
            <div className="flex justify-end gap-2 mt-2">
              <button onClick={clearAll} className="btn btn-outline btn-sm">
                Clear
              </button>
            </div>
            {error && (
              <div className="alert alert-error shadow-sm text-sm mt-2">{error}</div>
            )}
          </div>
        </div>
        {/* Results Section */}
        <div className="space-y-3">
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={handleCalculate}
                className="btn btn-primary w-full btn-lg"
                disabled={weight <= 0 || entries.some((e) => e.duration <= 0)}
              >
                Calculate Calories Burned
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your details and click Calculate to see results
                </p>
              )}
            </div>
          </div>
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calories Burned Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Calories Burned:</span>
                    <span className="font-bold text-lg text-primary">{result.totalCalories.toLocaleString()} kcal</span>
                  </div>
                  <AmountInWords amount={result.totalCalories} currency="kcal" />
                  <div className="divider"></div>
                  <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                      <thead>
                        <tr>
                          <th>Activity</th>
                          <th>Duration (min)</th>
                          <th>Calories</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.breakdown.map((row, i) => (
                          <tr key={i}>
                            <td>{row.activity}</td>
                            <td>{row.duration}</td>
                            <td>{row.calories.toLocaleString()} kcal</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* Activity Comparison Chart - Always visible */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="card-title text-base">🔥 Activity Comparison (4 Hours)</h3>
                  <p className="text-sm text-base-content/60">
                    Calories burned for different activities over 4 hours at your current weight ({weight} kg)
                  </p>
                </div>
                <div className="badge badge-primary badge-lg">
                  {activityComparisonData[0]?.calories.toLocaleString()} kcal max
                </div>
              </div>
              
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={activityComparisonData}
                    margin={{
                      top: 30,
                      right: 40,
                      left: 30,
                      bottom: 120,
                    }}
                  >
                    <defs>
                      <linearGradient id="highIntensity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF6B6B" stopOpacity={0.8}/>
                        <stop offset="100%" stopColor="#FF4757" stopOpacity={1}/>
                      </linearGradient>
                      <linearGradient id="moderateIntensity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4ECDC4" stopOpacity={0.8}/>
                        <stop offset="100%" stopColor="#26D0CE" stopOpacity={1}/>
                      </linearGradient>
                      <linearGradient id="lowIntensity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#45B7D1" stopOpacity={0.8}/>
                        <stop offset="100%" stopColor="#2E86AB" stopOpacity={1}/>
                      </linearGradient>
                    </defs>
                    
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke="#f0f0f0" 
                      opacity={0.3}
                    />
                    
                    <XAxis 
                      dataKey="activity" 
                      angle={-45}
                      textAnchor="end"
                      height={120}
                      interval={0}
                      tick={{ 
                        fontSize: 11, 
                        fill: '#666',
                        fontWeight: 500
                      }}
                      axisLine={{ stroke: '#ddd' }}
                      tickLine={{ stroke: '#ddd' }}
                    />
                    
                    <YAxis 
                      tickFormatter={(v) => `${(v/1000).toFixed(1)}k`}
                      label={{ 
                        value: 'Calories Burned (kcal)', 
                        angle: -90, 
                        position: 'insideLeft',
                        style: { textAnchor: 'middle', fontSize: 12, fontWeight: 600 }
                      }}
                      tick={{ fontSize: 11, fill: '#666' }}
                      axisLine={{ stroke: '#ddd' }}
                      tickLine={{ stroke: '#ddd' }}
                    />
                    
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                      }}
                      formatter={(value: number) => [
                        <span style={{ color: '#2E86AB', fontWeight: 'bold' }}>
                          {value.toLocaleString()} kcal
                        </span>, 
                        'Calories'
                      ]}
                      labelFormatter={(label) => (
                        <span style={{ fontWeight: 'bold', color: '#333' }}>
                          {label} (4 hours)
                        </span>
                      )}
                    />
                    
                    <Bar 
                      dataKey="calories" 
                      radius={[6, 6, 0, 0]}
                      barSize={28}
                    >
                      {activityComparisonData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={index < 5 ? 'url(#highIntensity)' : index < 10 ? 'url(#moderateIntensity)' : 'url(#lowIntensity)'}
                          stroke={index < 5 ? '#FF4757' : index < 10 ? '#26D0CE' : '#2E86AB'}
                          strokeWidth={1}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-base-200 to-base-100 rounded-lg">
                <h4 className="font-semibold text-base mb-3 text-center">Intensity Levels</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-red-400 to-red-600 shadow-sm"></div>
                    <div>
                      <div className="font-medium text-red-800">High Intensity</div>
                      <div className="text-xs text-red-600">Top 5 activities</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-teal-50 rounded-lg border border-teal-200">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 shadow-sm"></div>
                    <div>
                      <div className="font-medium text-teal-800">Moderate Intensity</div>
                      <div className="text-xs text-teal-600">Activities 6-10</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-sm"></div>
                    <div>
                      <div className="font-medium text-blue-800">Low Intensity</div>
                      <div className="text-xs text-blue-600">Activities 11+</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <div className="stats stats-horizontal shadow-sm">
                  <div className="stat">
                    <div className="stat-title text-xs">Highest Burn</div>
                    <div className="stat-value text-lg text-red-600">
                      {activityComparisonData[0]?.activity}
                    </div>
                    <div className="stat-desc text-xs">
                      {activityComparisonData[0]?.calories.toLocaleString()} kcal
                    </div>
                  </div>
                  <div className="stat">
                    <div className="stat-title text-xs">Lowest Burn</div>
                    <div className="stat-value text-lg text-blue-600">
                      {activityComparisonData[activityComparisonData.length - 1]?.activity}
                    </div>
                    <div className="stat-desc text-xs">
                      {activityComparisonData[activityComparisonData.length - 1]?.calories.toLocaleString()} kcal
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Your Activities Chart - Only show when calculated */}
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Your Activities Summary</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={result.chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis tickFormatter={(v) => `${v} kcal`} />
                      <Tooltip formatter={(v: number) => `${v.toLocaleString()} kcal`} />
                      <Legend />
                      <Line type="monotone" dataKey="calories" stroke="#0088FE" strokeWidth={2} />
                    </LineChart>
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
