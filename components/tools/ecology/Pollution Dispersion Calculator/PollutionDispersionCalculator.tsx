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

export default function PollutionDispersionCalculator() {
  const [emissionRate, setEmissionRate] = useState<number | string>('');
  const [distance, setDistance] = useState<number | string>('');
  const [dispersionFactor, setDispersionFactor] = useState<number | string>('');
  const [concentration, setConcentration] = useState<number | null>(null);

  const calculateConcentration = () => {
    const rate = Number(emissionRate);
    const dist = Number(distance);
    const factor = Number(dispersionFactor);

    if (isNaN(rate) || isNaN(dist) || isNaN(factor) || dist <= 0 || factor <= 0) {
      setConcentration(null);
      return;
    }

    // Simplified dispersion model: Concentration = Emission Rate / (Distance * Dispersion Factor)
    // This is a conceptual model and not a scientifically accurate Gaussian plume model.
    setConcentration(rate / (dist * factor));
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Pollution Dispersion Calculator</h3>
          <p className="text-base-content/70">Calculate pollutant dispersion and concentration gradients (simplified model)</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Emission Rate (e.g., kg/hour)</span>
            </label>
            <input
              type="number"
              placeholder="Enter emission rate"
              className="input input-bordered"
              value={emissionRate}
              onChange={(e) => setEmissionRate(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Distance from Source (e.g., meters)</span>
            </label>
            <input
              type="number"
              placeholder="Enter distance"
              className="input input-bordered"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Dispersion Factor (conceptual, e.g., 1-10 for atmospheric stability)</span>
            </label>
            <input
              type="number"
              placeholder="Enter dispersion factor"
              className="input input-bordered"
              value={dispersionFactor}
              onChange={(e) => setDispersionFactor(e.target.value)}
            />
          </div>
          <button onClick={calculateConcentration} className="btn btn-primary mt-4">
            Calculate
          </button>
          {concentration !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">Concentration: {concentration.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}