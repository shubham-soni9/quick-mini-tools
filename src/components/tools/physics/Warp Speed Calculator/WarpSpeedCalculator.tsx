"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

interface WarpInputs {
  warpFactor: number;
  distance: number; // light years
  time: number; // years
  mode: "distance" | "time";
}

interface HistoryItem {
  warpFactor: number;
  distance: number;
  time: number;
  speed: number;
  mode: "distance" | "time";
}

// Star Trek TNG warp formula: v = c * (warp^10/3) for warp < 9, then steeper
function calculateWarpSpeed(warp: number): number {
  if (warp < 9) {
    return Math.pow(warp, 10 / 3);
  } else if (warp < 10) {
    // Steep curve for high warp
    return Math.pow(warp, 10 / 3) + Math.pow(10, (warp - 9) * 10);
  } else {
    return 0; // warp 10 is infinite speed
  }
}

export default function WarpSpeedCalculator() {
  const [inputs, setInputs] = useState<WarpInputs>({
    warpFactor: 5,
    distance: 10,
    time: 0,
    mode: "distance"
  });
  const [result, setResult] = useState<{ speed: number; time: number; distance: number } | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copied, setCopied] = useState(false);

  // Handle calculation
  function handleCalculate() {
    setError("");
    const { warpFactor, distance, time, mode } = inputs;
    if (warpFactor <= 0 || warpFactor >= 10) {
      setError("Warp factor must be between 0 and 10 (exclusive)");
      setResult(null);
      return;
    }
    if (mode === "distance" && distance <= 0) {
      setError("Distance must be positive");
      setResult(null);
      return;
    }
    if (mode === "time" && time <= 0) {
      setError("Time must be positive");
      setResult(null);
      return;
    }
    const speed = calculateWarpSpeed(warpFactor); // in c
    if (mode === "distance") {
      const travelTime = distance / speed;
      setResult({ speed, time: travelTime, distance });
      setHistory([
        { warpFactor, distance, time: travelTime, speed, mode },
        ...history.slice(0, 9)
      ]);
    } else {
      const travelDistance = speed * time;
      setResult({ speed, time, distance: travelDistance });
      setHistory([
        { warpFactor, distance: travelDistance, time, speed, mode },
        ...history.slice(0, 9)
      ]);
    }
  }

  // Copy result
  function handleCopy() {
    if (result) {
      navigator.clipboard.writeText(
        `Warp Factor: ${inputs.warpFactor}\nSpeed: ${result.speed.toFixed(2)}c\nDistance: ${result.distance.toFixed(2)} ly\nTime: ${result.time.toFixed(2)} years`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  }

  // Chart data: speed vs. warp
  const chartData = Array.from({ length: 91 }, (_, i) => {
    const warp = i * 0.1 + 1;
    return {
      warp: Number(warp.toFixed(1)),
      speed: Number(calculateWarpSpeed(warp).toFixed(2))
    };
  }).filter(d => d.warp < 10);

  // Chart data: time vs. distance for current warp
  const timeChartData = Array.from({ length: 21 }, (_, i) => {
    const dist = i * 5;
    const speed = calculateWarpSpeed(inputs.warpFactor);
    return {
      distance: dist,
      time: speed > 0 ? Number((dist / speed).toFixed(2)) : 0
    };
  });

  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body space-y-4">
          <h3 className="card-title">Warp Speed Calculator</h3>
          <p className="text-base-content/70">Find Star Trek ship velocity, distance, and time travel based on warp factor</p>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Warp Factor</span>
              <span className="label-text-alt">(0 &lt; warp &lt; 10)</span>
            </label>
            <input
              type="number"
              className="input input-bordered w-full"
              value={inputs.warpFactor}
              min={0.01}
              max={9.99}
              step={0.01}
              onChange={e => setInputs({ ...inputs, warpFactor: Number(e.target.value) })}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Calculation Mode</span>
            </label>
            <select
              className="select select-bordered w-full"
              value={inputs.mode}
              onChange={e => setInputs({ ...inputs, mode: e.target.value as "distance" | "time" })}
            >
              <option value="distance">Given Distance (find time)</option>
              <option value="time">Given Time (find distance)</option>
            </select>
          </div>
          {inputs.mode === "distance" ? (
            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Distance</span>
                <span className="label-text-alt">light years</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={inputs.distance}
                min={0.01}
                step={0.01}
                onChange={e => setInputs({ ...inputs, distance: Number(e.target.value) })}
              />
            </div>
          ) : (
            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Time</span>
                <span className="label-text-alt">years</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={inputs.time}
                min={0.01}
                step={0.01}
                onChange={e => setInputs({ ...inputs, time: Number(e.target.value) })}
              />
            </div>
          )}
          {error && (
            <div className="alert alert-error mt-2">
              <span>{error}</span>
            </div>
          )}
          <div className="flex gap-2 mt-4">
            <button className="btn btn-primary" onClick={handleCalculate}>
              Calculate
            </button>
            <button className="btn btn-outline" onClick={handleCopy} disabled={!result}>
              {copied ? "Copied!" : "Copy Result"}
            </button>
          </div>
          {result && !error && (
            <div className="mt-4">
              <div className="text-lg font-bold">
                Speed: {result.speed.toFixed(2)}c
                <span className="ml-2 text-base-content/60">({(result.speed * 299792.458).toLocaleString(undefined, { maximumFractionDigits: 0 })} km/s)</span>
              </div>
              <div className="text-lg font-bold">
                Distance: {result.distance.toFixed(2)} ly
              </div>
              <div className="text-lg font-bold">
                Time: {result.time.toFixed(2)} years
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chart Section */}
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title text-base mb-2">Warp Factor vs. Speed</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="warp" label={{ value: "Warp Factor", position: "insideBottom", offset: -5 }} />
                <YAxis label={{ value: "Speed (c)", angle: -90, position: "insideLeft" }} />
                <Tooltip formatter={(v: number) => v.toFixed(2)} />
                <Line type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title text-base mb-2">Travel Time vs. Distance (Current Warp)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="distance" label={{ value: "Distance (ly)", position: "insideBottom", offset: -5 }} />
                <YAxis label={{ value: "Time (years)", angle: -90, position: "insideLeft" }} />
                <Tooltip formatter={(v: number) => v.toFixed(2)} />
                <Line type="monotone" dataKey="time" stroke="#10b981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* History Section */}
      {history.length > 0 && (
        <div className="card bg-base-100">
          <div className="card-body">
            <h3 className="card-title text-base mb-2">Calculation History</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Warp</th>
                    <th>Speed (c)</th>
                    <th>Distance (ly)</th>
                    <th>Time (years)</th>
                    <th>Mode</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.warpFactor.toFixed(2)}</td>
                      <td>{item.speed.toFixed(2)}</td>
                      <td>{item.distance.toFixed(2)}</td>
                      <td>{item.time.toFixed(2)}</td>
                      <td className="capitalize">{item.mode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}