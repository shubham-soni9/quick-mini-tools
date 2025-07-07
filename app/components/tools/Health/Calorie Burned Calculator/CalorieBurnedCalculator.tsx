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
              <h3 className="card-title text-base">Activity Comparison (4 Hours)</h3>
              <p className="text-sm text-base-content/60 mb-4">
                Calories burned for different activities over 4 hours at your current weight ({weight} kg)
              </p>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={activityComparisonData}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 100,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="activity" 
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      interval={0}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis 
                      tickFormatter={(v) => `${v} kcal`}
                      label={{ value: 'Calories Burned', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`${value.toLocaleString()} kcal`, 'Calories']}
                      labelFormatter={(label) => `${label} (4 hours)`}
                    />
                    <Bar 
                      dataKey="calories" 
                      fill="#0088FE"
                      radius={[4, 4, 0, 0]}
                    >
                      {activityComparisonData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={index < 5 ? '#FF6B6B' : index < 10 ? '#4ECDC4' : '#45B7D1'} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-sm text-base-content/60">
                <div className="flex flex-wrap gap-4 justify-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-400 rounded"></div>
                    <span>High Intensity (Top 5)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-teal-400 rounded"></div>
                    <span>Moderate Intensity (6-10)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-400 rounded"></div>
                    <span>Low Intensity (11+)</span>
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
