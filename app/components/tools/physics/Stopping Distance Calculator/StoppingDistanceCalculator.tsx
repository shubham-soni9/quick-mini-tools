"use client";

import { useState } from 'react';

export default function StoppingDistanceCalculator() {
  const [result, setResult] = useState(0);
  
  const calculate = () => {
    // TODO: Implement calculation logic
    setResult(Math.random() * 100);
  };
  
  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Stopping Distance Calculator</h3>
          <p className="text-base-content/70">Find the distance your car travels before stopping</p>
          <button onClick={calculate} className="btn btn-primary">
            Calculate
          </button>
          {result > 0 && (
            <div className="mt-4">
              <p className="text-lg font-bold">Result: {result.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}