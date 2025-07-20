"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

interface CapillaryInputs {
  density: number; // kg/m^3
  height: number; // m
  radius: number; // m
  contactAngle: number; // degrees
  gravity: number; // m/s^2
}

interface DuNouyInputs {
  force: number; // N
  ringRadius: number; // m
  correctionFactor: number; // unitless, default 1
}

export default function SurfaceTensionCalculator() {
  const [method, setMethod] = useState<"capillary" | "ring">("capillary");
  const [capillary, setCapillary] = useState<CapillaryInputs>({
    density: 998,
    height: 0.03,
    radius: 0.0005,
    contactAngle: 0,
    gravity: 9.81
  });
  const [duNouy, setDuNouy] = useState<DuNouyInputs>({
    force: 0.02,
    ringRadius: 0.01,
    correctionFactor: 1
  });
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string>("");
  const [history, setHistory] = useState<Array<{
    method: string;
    value: number;
    params: CapillaryInputs | DuNouyInputs;
  }>>([]);
  const [copied, setCopied] = useState(false);

  // Capillary Rise Calculation
  function calculateCapillary(inputs: CapillaryInputs): number {
    const { density, height, radius, contactAngle, gravity } = inputs;
    const thetaRad = (contactAngle * Math.PI) / 180;
    const cosTheta = Math.cos(thetaRad);
    if (cosTheta === 0) throw new Error("Contact angle leads to division by zero");
    return (density * gravity * height * radius) / (2 * cosTheta);
  }

  // Du Noüy Ring Calculation
  function calculateDuNouy(inputs: DuNouyInputs): number {
    const { force, ringRadius, correctionFactor } = inputs;
    if (ringRadius === 0) throw new Error("Ring radius cannot be zero");
    return force / (4 * Math.PI * ringRadius * correctionFactor);
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    try {
      let value = 0;
      if (method === "capillary") {
        if (
          capillary.density <= 0 ||
          capillary.height <= 0 ||
          capillary.radius <= 0 ||
          capillary.gravity <= 0
        ) {
          setError("All values must be positive and non-zero.");
          setResult(null);
          return;
        }
        value = calculateCapillary(capillary);
        setHistory([
          ...history,
          { method: "Capillary Rise", value, params: { ...capillary } }
        ]);
      } else {
        if (duNouy.force <= 0 || duNouy.ringRadius <= 0 || duNouy.correctionFactor <= 0) {
          setError("All values must be positive and non-zero.");
          setResult(null);
          return;
        }
        value = calculateDuNouy(duNouy);
        setHistory([
          ...history,
          { method: "Du Noüy Ring", value, params: { ...duNouy } }
        ]);
      }
      setResult(value);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Calculation error");
      setResult(null);
    }
  }

  // Chart data for capillary rise: how γ changes with height
  const capillaryChartData = Array.from({ length: 21 }, (_, i) => {
    const h = 0.005 + i * 0.005; // 0.005m to 0.105m
    try {
      const gamma = calculateCapillary({ ...capillary, height: h });
      return { height: Number(h.toFixed(2)), gamma: Number((gamma * 1000).toFixed(2)) }; // mN/m
    } catch {
      return { height: Number(h.toFixed(2)), gamma: 0 };
    }
  });

  // Chart data for Du Noüy: how γ changes with force
  const duNouyChartData = Array.from({ length: 21 }, (_, i) => {
    const F = 0.001 + i * 0.005; // 0.001N to 0.101N
    try {
      const gamma = calculateDuNouy({ ...duNouy, force: F });
      return { force: Number(F.toFixed(2)), gamma: Number((gamma * 1000).toFixed(2)) }; // mN/m
    } catch {
      return { force: Number(F.toFixed(2)), gamma: 0 };
    }
  });

  // Copy result
  function handleCopy() {
    if (result !== null) {
      navigator.clipboard.writeText(result.toFixed(2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  }

  // DaisyUI UI
  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body space-y-4">
          <h3 className="card-title">Surface Tension Calculator</h3>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Method</span>
            </label>
            <select
              className="select select-bordered w-full"
              value={method}
              onChange={e => setMethod(e.target.value as "capillary" | "ring")}
            >
              <option value="capillary">Capillary Rise (Jurin&apos;s Law)</option>
              <option value="ring">Du Noüy Ring</option>
            </select>
          </div>

          {/* Inputs for Capillary Rise */}
          {method === "capillary" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Density */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Density</span>
                  <span className="label-text-alt">kg/m³</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={capillary.density}
                    min={0}
                    step={1}
                    onChange={e => setCapillary({ ...capillary, density: Number(e.target.value) })}
                  />
                </div>
              </div>
              {/* Height */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Height</span>
                  <span className="label-text-alt">m</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={capillary.height}
                    min={0}
                    step={0.0001}
                    onChange={e => setCapillary({ ...capillary, height: Number(e.target.value) })}
                  />
                </div>
              </div>
              {/* Radius */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Radius</span>
                  <span className="label-text-alt">m</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={capillary.radius}
                    min={0}
                    step={0.00001}
                    onChange={e => setCapillary({ ...capillary, radius: Number(e.target.value) })}
                  />
                </div>
              </div>
              {/* Contact Angle */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Contact Angle</span>
                  <span className="label-text-alt">°</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={capillary.contactAngle}
                    min={0}
                    max={180}
                    step={0.1}
                    onChange={e => setCapillary({ ...capillary, contactAngle: Number(e.target.value) })}
                  />
                </div>
              </div>
              {/* Gravity */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Gravity</span>
                  <span className="label-text-alt">m/s²</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={capillary.gravity}
                    min={0}
                    step={0.01}
                    onChange={e => setCapillary({ ...capillary, gravity: Number(e.target.value) })}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Inputs for Du Noüy Ring */}
          {method === "ring" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Force */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Force</span>
                  <span className="label-text-alt">N</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={duNouy.force}
                    min={0}
                    step={0.00001}
                    onChange={e => setDuNouy({ ...duNouy, force: Number(e.target.value) })}
                  />
                </div>
              </div>
              {/* Ring Radius */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Ring Radius</span>
                  <span className="label-text-alt">m</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={duNouy.ringRadius}
                    min={0}
                    step={0.00001}
                    onChange={e => setDuNouy({ ...duNouy, ringRadius: Number(e.target.value) })}
                  />
                </div>
              </div>
              {/* Correction Factor */}
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Correction Factor</span>
                  <span className="label-text-alt">(f, default 1)</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={duNouy.correctionFactor}
                    min={0.0001}
                    step={0.0001}
                    onChange={e => setDuNouy({ ...duNouy, correctionFactor: Number(e.target.value) })}
                  />
                </div>
              </div>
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
            <button className="btn btn-outline" onClick={handleCopy} disabled={result === null}>
              {copied ? "Copied!" : "Copy Result"}
            </button>
          </div>

          {result !== null && !error && (
            <div className="mt-4">
              <div className="text-lg font-bold">
                Surface Tension: {result.toFixed(2)} N/m
                <span className="ml-2 text-base-content/60">({(result * 1000).toFixed(2)} mN/m)</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chart Section */}
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title text-base mb-2">Visualize Surface Tension</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {method === "capillary" ? (
                <LineChart data={capillaryChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="height" label={{ value: "Height (m)", position: "insideBottom", offset: -5 }} />
                  <YAxis label={{ value: "γ (mN/m)", angle: -90, position: "insideLeft" }} />
                  <Tooltip formatter={(v: number) => v.toFixed(2)} />
                  <Line type="monotone" dataKey="gamma" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <Legend />
                </LineChart>
              ) : (
                <LineChart data={duNouyChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="force" label={{ value: "Force (N)", position: "insideBottom", offset: -5 }} />
                  <YAxis label={{ value: "γ (mN/m)", angle: -90, position: "insideLeft" }} />
                  <Tooltip formatter={(v: number) => v.toFixed(2)} />
                  <Line type="monotone" dataKey="gamma" stroke="#10b981" strokeWidth={2} dot={false} />
                  <Legend />
                </LineChart>
              )}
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
                    <th>Method</th>
                    <th>Result (N/m)</th>
                    <th>Parameters</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.method}</td>
                      <td>{item.value.toFixed(2)}</td>
                      <td>
                        <pre className="text-xs whitespace-pre-wrap break-all">{JSON.stringify(item.params, (k, v) => typeof v === "number" ? Number(v.toFixed(2)) : v, 2)}</pre>
                      </td>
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