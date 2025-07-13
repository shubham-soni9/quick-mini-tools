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

export default function ProtectedAreaCalculator() {
  const [totalSpecies, setTotalSpecies] = useState<number | string>('');
  const [targetProtectionPercentage, setTargetProtectionPercentage] = useState<number | string>('');
  const [totalRegionArea, setTotalRegionArea] = useState<number | string>('');
  const [requiredProtectedArea, setRequiredProtectedArea] = useState<number | null>(null);
  const [protectedSpeciesCount, setProtectedSpeciesCount] = useState<number | null>(null);

  const calculateProtectedArea = () => {
    const species = Number(totalSpecies);
    const percentage = Number(targetProtectionPercentage);
    const area = Number(totalRegionArea);

    if (isNaN(species) || isNaN(percentage) || isNaN(area) || percentage < 0 || percentage > 100 || area <= 0) {
      setRequiredProtectedArea(null);
      setProtectedSpeciesCount(null);
      return;
    }

    const calculatedArea = area * (percentage / 100);
    const calculatedSpecies = species * (percentage / 100);

    setRequiredProtectedArea(calculatedArea);
    setProtectedSpeciesCount(calculatedSpecies);
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Protected Area Calculator</h3>
          <p className="text-base-content/70">Calculate required protected area and estimated protected species count</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Total Species in Region</span>
            </label>
            <input
              type="number"
              placeholder="Enter total species count"
              className="input input-bordered"
              value={totalSpecies}
              onChange={(e) => setTotalSpecies(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Target Protection Percentage (%)</span>
            </label>
            <input
              type="number"
              placeholder="Enter percentage (e.g., 30 for 30%)"
              className="input input-bordered"
              value={targetProtectionPercentage}
              onChange={(e) => setTargetProtectionPercentage(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Total Region Area (e.g., sq km)</span>
            </label>
            <input
              type="number"
              placeholder="Enter total area"
              className="input input-bordered"
              value={totalRegionArea}
              onChange={(e) => setTotalRegionArea(e.target.value)}
            />
          </div>
          <button onClick={calculateProtectedArea} className="btn btn-primary mt-4">
            Calculate
          </button>
          {requiredProtectedArea !== null && protectedSpeciesCount !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">Required Protected Area: {requiredProtectedArea.toFixed(2)} sq km</p>
              <p className="text-lg font-bold">Estimated Protected Species Count: {protectedSpeciesCount.toFixed(0)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}