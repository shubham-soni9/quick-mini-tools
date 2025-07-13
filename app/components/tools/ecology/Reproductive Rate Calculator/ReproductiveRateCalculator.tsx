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

export default function ReproductiveRateCalculator() {
  const [birthRate, setBirthRate] = useState<number | string>('');
  const [deathRate, setDeathRate] = useState<number | string>('');
  const [reproductiveRate, setReproductiveRate] = useState<number | null>(null);

  const calculateReproductiveRate = () => {
    const br = Number(birthRate);
    const dr = Number(deathRate);

    if (isNaN(br) || isNaN(dr) || dr < 0) {
      setReproductiveRate(null);
      return;
    }

    if (dr === 0) {
      setReproductiveRate(Infinity); // Or handle as appropriate for your model
    } else {
      setReproductiveRate(br / dr);
    }
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Reproductive Rate Calculator</h3>
          <p className="text-base-content/70">Calculate net reproductive rate and generation time</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Birth Rate (e.g., births per individual per unit time)</span>
            </label>
            <input
              type="number"
              placeholder="Enter birth rate"
              className="input input-bordered"
              value={birthRate}
              onChange={(e) => setBirthRate(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Death Rate (e.g., deaths per individual per unit time)</span>
            </label>
            <input
              type="number"
              placeholder="Enter death rate"
              className="input input-bordered"
              value={deathRate}
              onChange={(e) => setDeathRate(e.target.value)}
            />
          </div>
          <button onClick={calculateReproductiveRate} className="btn btn-primary mt-4">
            Calculate
          </button>
          {reproductiveRate !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">
                Reproductive Rate (R0): {reproductiveRate === Infinity ? 'Infinity' : reproductiveRate.toFixed(2)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}