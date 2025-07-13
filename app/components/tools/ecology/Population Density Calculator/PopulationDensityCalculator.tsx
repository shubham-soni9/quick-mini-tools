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

export default function PopulationDensityCalculator() {
  const [population, setPopulation] = useState<number | string>('');
  const [landArea, setLandArea] = useState<number | string>('');
  const [density, setDensity] = useState<number | null>(null);

  const calculateDensity = () => {
    const pop = Number(population);
    const area = Number(landArea);

    if (isNaN(pop) || isNaN(area) || area <= 0) {
      setDensity(null);
      return;
    }

    setDensity(pop / area);
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Population Density Calculator</h3>
          <p className="text-base-content/70">Calculate population density and spatial distribution metrics</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Population</span>
            </label>
            <input
              type="number"
              placeholder="Enter population"
              className="input input-bordered"
              value={population}
              onChange={(e) => setPopulation(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Land Area (e.g., sq km, sq miles)</span>
            </label>
            <input
              type="number"
              placeholder="Enter land area"
              className="input input-bordered"
              value={landArea}
              onChange={(e) => setLandArea(e.target.value)}
            />
          </div>
          <button onClick={calculateDensity} className="btn btn-primary mt-4">
            Calculate
          </button>
          {density !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">Population Density: {density.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}