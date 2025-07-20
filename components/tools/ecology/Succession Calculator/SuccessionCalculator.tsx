"use client";

import { useState, useEffect } from 'react';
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
  ResponsiveContainer
} from 'recharts';

export default function SuccessionCalculator() {
  const [initialBiomass, setInitialBiomass] = useState<number | string>('');
  const [targetBiomass, setTargetBiomass] = useState<number | string>('');
  const [annualIncreaseRate, setAnnualIncreaseRate] = useState<number | string>('');
  const [yearsToClimax, setYearsToClimax] = useState<number | null>(null);

  const calculateSuccessionTime = () => {
    const initial = Number(initialBiomass);
    const target = Number(targetBiomass);
    const rate = Number(annualIncreaseRate);

    if (isNaN(initial) || isNaN(target) || isNaN(rate) || rate <= 0 || target <= initial) {
      setYearsToClimax(null);
      return;
    }

    setYearsToClimax((target - initial) / rate);
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Succession Calculator</h3>
          <p className="text-base-content/70">Analyze ecological succession patterns and rates</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Initial Biomass (e.g., tons/hectare)</span>
            </label>
            <input
              type="number"
              placeholder="Enter initial biomass"
              className="input input-bordered"
              value={initialBiomass}
              onChange={(e) => setInitialBiomass(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Target Biomass (e.g., climax community biomass)</span>
            </label>
            <input
              type="number"
              placeholder="Enter target biomass"
              className="input input-bordered"
              value={targetBiomass}
              onChange={(e) => setTargetBiomass(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Annual Biomass Increase Rate (e.g., tons/hectare/year)</span>
            </label>
            <input
              type="number"
              placeholder="Enter annual increase rate"
              className="input input-bordered"
              value={annualIncreaseRate}
              onChange={(e) => setAnnualIncreaseRate(e.target.value)}
            />
          </div>
          <button onClick={calculateSuccessionTime} className="btn btn-primary mt-4">
            Calculate
          </button>
          {yearsToClimax !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">Years to Reach Target Biomass: {yearsToClimax.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}