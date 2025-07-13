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

export default function ProductivityCalculator() {
  const [gpp, setGpp] = useState<number | string>('');
  const [respiration, setRespiration] = useState<number | string>('');
  const [npp, setNpp] = useState<number | null>(null);

  const calculateNPP = () => {
    const grossPrimaryProductivity = Number(gpp);
    const ecosystemRespiration = Number(respiration);

    if (isNaN(grossPrimaryProductivity) || isNaN(ecosystemRespiration)) {
      setNpp(null);
      return;
    }

    setNpp(grossPrimaryProductivity - ecosystemRespiration);
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Productivity Calculator</h3>
          <p className="text-base-content/70">Calculate primary and secondary productivity rates</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Gross Primary Productivity (GPP)</span>
            </label>
            <input
              type="number"
              placeholder="Enter GPP (e.g., gC/m²/year)"
              className="input input-bordered"
              value={gpp}
              onChange={(e) => setGpp(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Ecosystem Respiration (R)</span>
            </label>
            <input
              type="number"
              placeholder="Enter Respiration (e.g., gC/m²/year)"
              className="input input-bordered"
              value={respiration}
              onChange={(e) => setRespiration(e.target.value)}
            />
          </div>
          <button onClick={calculateNPP} className="btn btn-primary mt-4">
            Calculate Net Primary Productivity (NPP)
          </button>
          {npp !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">Net Primary Productivity (NPP): {npp.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}