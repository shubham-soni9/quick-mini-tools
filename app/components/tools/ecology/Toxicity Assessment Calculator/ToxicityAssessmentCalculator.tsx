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

export default function ToxicityAssessmentCalculator() {
  const [exposureDose, setExposureDose] = useState<number | string>('');
  const [referenceDose, setReferenceDose] = useState<number | string>('');
  const [hazardQuotient, setHazardQuotient] = useState<number | null>(null);

  const calculateHazardQuotient = () => {
    const ed = Number(exposureDose);
    const rfd = Number(referenceDose);

    if (isNaN(ed) || isNaN(rfd) || rfd <= 0) {
      setHazardQuotient(null);
      return;
    }

    setHazardQuotient(ed / rfd);
  };

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Toxicity Assessment Calculator (Hazard Quotient)</h3>
          <p className="text-base-content/70">Calculate a simplified Hazard Quotient (HQ)</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Exposure Dose (ED) (e.g., mg/kg/day)</span>
            </label>
            <input
              type="number"
              placeholder="Enter exposure dose"
              className="input input-bordered"
              value={exposureDose}
              onChange={(e) => setExposureDose(e.target.value)}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Reference Dose (RfD) (e.g., mg/kg/day)</span>
            </label>
            <input
              type="number"
              placeholder="Enter reference dose"
              className="input input-bordered"
              value={referenceDose}
              onChange={(e) => setReferenceDose(e.target.value)}
            />
          </div>
          <button onClick={calculateHazardQuotient} className="btn btn-primary mt-4">
            Calculate Hazard Quotient
          </button>
          {hazardQuotient !== null && (
            <div className="mt-4">
              <p className="text-lg font-bold">
                Hazard Quotient (HQ): {hazardQuotient.toFixed(2)}
                {hazardQuotient > 1 && <span className="text-error ml-2">(Potential for adverse effects)</span>}
                {hazardQuotient <= 1 && <span className="text-success ml-2">(Unlikely to cause adverse effects)</span>}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}