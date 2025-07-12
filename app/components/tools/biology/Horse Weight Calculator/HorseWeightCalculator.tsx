"use client";

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface HorseWeightDetails {
  heartGirth: number;
  bodyLength: number;
  weightInPounds: number;
  weightInKilograms: number;
}

export default function HorseWeightCalculator() {
  const [horseWeightDetails, setHorseWeightDetails] = useState<HorseWeightDetails>({
    heartGirth: 0,
    bodyLength: 0,
    weightInPounds: 0,
    weightInKilograms: 0,
  });
  const [isCalculated, setIsCalculated] = useState(false);

  const calculateWeight = () => {
    const { heartGirth, bodyLength } = horseWeightDetails;
    if (heartGirth > 0 && bodyLength > 0) {
      const weightInPounds = (heartGirth * heartGirth * bodyLength) / 330;
      const weightInKilograms = weightInPounds * 0.453592;
      setHorseWeightDetails({ ...horseWeightDetails, weightInPounds, weightInKilograms });
      setIsCalculated(true);
    }
  };

  const clearAll = () => {
    setHorseWeightDetails({
      heartGirth: 0,
      bodyLength: 0,
      weightInPounds: 0,
      weightInKilograms: 0,
    });
    setIsCalculated(false);
  };

  const data = [
    { name: 'Weight', lbs: horseWeightDetails.weightInPounds, kg: horseWeightDetails.weightInKilograms },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Heart Girth (inches)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={horseWeightDetails.heartGirth}
                    onChange={(e) => setHorseWeightDetails({ ...horseWeightDetails, heartGirth: Number(e.target.value) })}
                    placeholder="Enter heart girth"
                    className="input input-bordered w-full"
                    min="0"
                  />
                </div>
              </div>
              <div className="w-full">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Body Length (inches)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={horseWeightDetails.bodyLength}
                    onChange={(e) => setHorseWeightDetails({ ...horseWeightDetails, bodyLength: Number(e.target.value) })}
                    placeholder="Enter body length"
                    className="input input-bordered w-full"
                    min="0"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateWeight}
                className="btn btn-primary w-full btn-lg"
                disabled={horseWeightDetails.heartGirth <= 0 || horseWeightDetails.bodyLength <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Weight
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter horse details and click Calculate to see results
                </p>
              )}
            </div>
          </div>
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Weight Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight (Pounds):</span>
                    <span className="font-bold text-lg text-primary">{horseWeightDetails.weightInPounds.toFixed(2)} lbs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight (Kilograms):</span>
                    <span className="font-semibold">{horseWeightDetails.weightInKilograms.toFixed(2)} kg</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Visual Analysis</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="lbs" fill="#8884d8" name="Weight (lbs)" />
                  <Bar dataKey="kg" fill="#82ca9d" name="Weight (kg)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}