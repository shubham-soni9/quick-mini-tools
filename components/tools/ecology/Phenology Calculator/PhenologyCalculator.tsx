"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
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

export default function PhenologyCalculator() {
  const [baselineEventDay, setBaselineEventDay] = useState<number>(100); // Day of year
  const [temperatureChange, setTemperatureChange] = useState<number>(1); // °C
  const [sensitivityToTemp, setSensitivityToTemp] = useState<number>(5); // days/°C
  const [newEventDay, setNewEventDay] = useState<number>(0);
  const [shiftInDays, setShiftInDays] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{tempChange: number, eventDay: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculatePhenology = async () => {
    if (baselineEventDay <= 0 || temperatureChange === 0 || sensitivityToTemp < 0) {
      setError('Baseline event day must be positive. Temperature change cannot be zero. Sensitivity must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // New Event Day = Baseline Event Day - (Temperature Change * Sensitivity to Temp)
    const calculatedNewEventDay = baselineEventDay - (temperatureChange * sensitivityToTemp);
    setNewEventDay(parseFloat(calculatedNewEventDay.toFixed(0)));

    // Shift in Days = Baseline Event Day - New Event Day
    const calculatedShiftInDays = baselineEventDay - calculatedNewEventDay;
    setShiftInDays(parseFloat(calculatedShiftInDays.toFixed(0)));

    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = -2; i <= 2; i += 0.5) {
        const simulatedNewDay = baselineEventDay - (i * sensitivityToTemp);
        data.push({ tempChange: i, eventDay: parseFloat(simulatedNewDay.toFixed(0)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setBaselineEventDay(100);
    setTemperatureChange(1);
    setSensitivityToTemp(5);
    setNewEventDay(0);
    setShiftInDays(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Phenology Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Baseline Event Day (Day of Year)</span></label>
              <input type="number" value={baselineEventDay} onChange={(e) => setBaselineEventDay(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100 (April 10th)" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Temperature Change (°C)</span></label>
              <input type="number" value={temperatureChange} onChange={(e) => setTemperatureChange(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1 (for 1°C warming)" step="0.1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Sensitivity to Temperature (days/°C)</span></label>
              <input type="number" value={sensitivityToTemp} onChange={(e) => setSensitivityToTemp(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5 (event shifts 5 days earlier per °C)" />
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
                        <p>The Phenology Calculator estimates the shift in the timing of biological events (e.g., flowering, migration) due to changes in temperature, based on a baseline event day and the species' sensitivity to temperature.</p>
                        <p>Phenology is the study of cyclic and seasonal natural phenomena, especially in relation to climate and plant and animal life. Climate change is causing significant phenological shifts globally.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">New Event Day = Baseline Event Day - (Temperature Change * Sensitivity to Temperature)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Shift in Days = Baseline Event Day - New Event Day</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePhenology} className="btn btn-primary w-full btn-lg">
                 Calculate Phenological Shift
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate phenological changes</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Phenological Shift</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">New Event Day:</span>
                    <span className="font-bold text-primary">{newEventDay} (Day of Year)</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Shift in Days:</span>
                    <span className="font-bold text-accent">{shiftInDays} days</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Event Day vs. Temperature Change</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tempChange" label={{ value: "Temperature Change (°C)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Event Day (Day of Year)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="eventDay" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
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