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

export default function ThermalPollutionCalculator() {
  const [initialTemp, setInitialTemp] = useState<number | string>('');
  const [heatAdded, setHeatAdded] = useState<number | string>('');
  const [waterVolume, setWaterVolume] = useState<number | string>('');
  const [finalTemp, setFinalTemp] = useState<number | null>(null);

  const calculateFinalTemperature = () => {
    const initial = Number(initialTemp);
    const heat = Number(heatAdded);
    const volume = Number(waterVolume);

    if (isNaN(initial) || isNaN(heat) || isNaN(volume) || volume <= 0) {
      setFinalTemp(null);
      return;
    }

    // Simplified calculation: assuming specific heat capacity of water is 4.186 J/g°C
    // and density is 1 g/mL (or 1 kg/L). Heat added in Joules, volume in Liters.
    // Change in Temp = Heat / (Volume * Specific Heat Capacity * Density)
    // For simplicity, let's assume heat added is in kJ and volume in Liters, resulting in °C
    // If heat is in kJ, and volume in Liters, and specific heat is 4.186 kJ/kg°C (approx)
    // and 1L water is 1kg, then Delta T = Heat / (Volume * 4.186)
    const deltaTemp = heat / (volume * 4.186);
    setFinalTemp(initial + deltaTemp);
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Thermal Pollution Calculator</h3>
          <p className="text-base-content/70">Calculate thermal pollution effects on aquatic ecosystems (simplified)</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Initial Water Temperature (°C)</span>
            </label>
            <input
              type="number"
              placeholder="Enter initial temperature"
              className="input input-bordered"
              value={initialTemp}
              onChange={(e) => setInitialTemp(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Heat Added (kJ)</span>
            </label>
            <input
              type="number"
              placeholder="Enter heat added"
              className="input input-bordered"
              value={heatAdded}
              onChange={(e) => setHeatAdded(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Water Volume (Liters)</span>
            </label>
            <input
              type="number"
              placeholder="Enter water volume"
              className="input input-bordered"
              value={waterVolume}
              onChange={(e) => setWaterVolume(e.target.value)}
            />
          </div>
          <button onClick={calculateFinalTemperature} className="btn btn-primary mt-4">
            Calculate Final Temperature
          </button>
          {finalTemp !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">Final Water Temperature: {finalTemp.toFixed(2)} °C</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}