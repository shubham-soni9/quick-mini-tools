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
  Label
} from 'recharts';

export default function VentilationCalculator() {
  const [roomLength, setRoomLength] = useState<number>(0); // feet
  const [roomWidth, setRoomWidth] = useState<number>(0); // feet
  const [roomHeight, setRoomHeight] = useState<number>(0); // feet
  const [airChangesPerHour, setAirChangesPerHour] = useState<number>(0); // ACH
  const [numOccupants, setNumOccupants] = useState<number>(0); // number of people
  const [activityLevel, setActivityLevel] = useState<string>('light'); // light, moderate, heavy

  const [results, setResults] = useState({
    roomVolume: 0,
    requiredCFM_ACH: 0,
    requiredCFM_Occupants: 0,
    totalRequiredCFM: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateVentilation = () => {
    if (roomLength <= 0 || roomWidth <= 0 || roomHeight <= 0 || airChangesPerHour < 0 || numOccupants < 0) {
      setError('Please enter valid positive numbers for Room Dimensions, and non-negative for Air Changes per Hour and Number of Occupants.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const roomVolume = roomLength * roomWidth * roomHeight;

    // Ventilation based on Air Changes per Hour (ACH)
    const requiredCFM_ACH = (roomVolume * airChangesPerHour) / 60; // Convert hours to minutes

    // Ventilation based on Occupants (ASHRAE guidelines - simplified)
    let cfmPerOccupant = 0;
    if (activityLevel === 'light') {
      cfmPerOccupant = 15; // CFM per person for light activity (e.g., office, residential)
    } else if (activityLevel === 'moderate') {
      cfmPerOccupant = 20; // CFM per person for moderate activity
    } else if (activityLevel === 'heavy') {
      cfmPerOccupant = 25; // CFM per person for heavy activity
    }
    const requiredCFM_Occupants = numOccupants * cfmPerOccupant;

    // Total required CFM is the greater of the two methods (simplified)
    const totalRequiredCFM = Math.max(requiredCFM_ACH, requiredCFM_Occupants);

    setResults({
      roomVolume: parseFloat(roomVolume.toFixed(2)),
      requiredCFM_ACH: parseFloat(requiredCFM_ACH.toFixed(2)),
      requiredCFM_Occupants: parseFloat(requiredCFM_Occupants.toFixed(2)),
      totalRequiredCFM: parseFloat(totalRequiredCFM.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Required CFM (ACH)', value: results.requiredCFM_ACH },
      { name: 'Required CFM (Occupants)', value: results.requiredCFM_Occupants },
      { name: 'Total Required CFM', value: results.totalRequiredCFM },
    ];
  }, [isCalculated, results.requiredCFM_ACH, results.requiredCFM_Occupants, results.totalRequiredCFM]);

  const clearAll = () => {
    setRoomLength(0);
    setRoomWidth(0);
    setRoomHeight(0);
    setAirChangesPerHour(0);
    setNumOccupants(0);
    setActivityLevel('light');
    setResults({
      roomVolume: 0,
      requiredCFM_ACH: 0,
      requiredCFM_Occupants: 0,
      totalRequiredCFM: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Ventilation Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Length (feet)</span></label>
              <input type="number" value={roomLength} onChange={(e) => setRoomLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Width (feet)</span></label>
              <input type="number" value={roomWidth} onChange={(e) => setRoomWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Height (feet)</span></label>
              <input type="number" value={roomHeight} onChange={(e) => setRoomHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Air Changes per Hour (ACH)</span></label>
              <input type="number" value={airChangesPerHour} onChange={(e) => setAirChangesPerHour(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.35 (residential), 6 (bathroom)" step="0.01" />
              <label className="label">
                <span className="label-text-alt">Recommended air changes per hour for the space type</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Occupants</span></label>
              <input type="number" value={numOccupants} onChange={(e) => setNumOccupants(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
              <label className="label">
                <span className="label-text-alt">Number of people regularly occupying the space</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Occupant Activity Level</span></label>
              <select className="select select-bordered w-full" value={activityLevel} onChange={(e) => setActivityLevel(e.target.value)}>
                <option value="light">Light (Office, Residential)</option>
                <option value="moderate">Moderate (Classroom, Retail)</option>
                <option value="heavy">Heavy (Gym, Industrial)</option>
              </select>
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
                        <p>This calculator provides a simplified estimation of ventilation requirements (CFM) based on room dimensions, desired air changes per hour, and number of occupants. It is useful for preliminary HVAC design and ensuring adequate indoor air quality.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateVentilation} className="btn btn-primary w-full btn-lg">
                 Calculate Ventilation
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room details to calculate ventilation requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Room Volume:</span>
                    <span className="font-bold text-primary">{results.roomVolume} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Required CFM (based on ACH):</span>
                    <span className="font-bold text-accent">{results.requiredCFM_ACH} CFM</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Required CFM (based on Occupants):</span>
                    <span className="font-bold text-info">{results.requiredCFM_Occupants} CFM</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Required CFM:</span>
                    <span className="font-bold text-success">{results.totalRequiredCFM} CFM</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="CFM" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} CFM`} />
                      <Legend />
                      <Bar dataKey="value" name="CFM" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : 'hsl(var(--sf))'} />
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