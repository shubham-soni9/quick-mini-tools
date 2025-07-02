"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Tool } from "@/app/components/constants";
import { getToolById } from "@/app/components/tools-categories";
import chemistryData from "@/app/components/tools/helper/chemistryData";

interface BufferCapacityData {
  acidMoles: number;
  baseMoles: number;
  volume: number;
  bufferCapacity: number;
  pHChange: number;
  addedAcidOrBase: number;
}

export default function BufferCapacityCalculator() {
  const [bufferData, setBufferData] = useState<BufferCapacityData>({
    acidMoles: 0,
    baseMoles: 0,
    volume: 0,
    bufferCapacity: 0,
    pHChange: 0,
    addedAcidOrBase: 0
  });
  const [showResults, setShowResults] = useState(false);

  // Calculate buffer capacity: β = (added acid/base in mol) / (volume in L × pH change)
  const calculateBufferCapacity = () => {
    if (bufferData.addedAcidOrBase > 0 && bufferData.volume > 0 && bufferData.pHChange > 0) {
      const bufferCapacity = bufferData.addedAcidOrBase / (bufferData.volume * bufferData.pHChange);
      setBufferData(prev => ({ ...prev, bufferCapacity }));
      setShowResults(true);
    }
  };

  const clearData = () => {
    setBufferData({
      acidMoles: 0,
      baseMoles: 0,
      volume: 0,
      bufferCapacity: 0,
      pHChange: 0,
      addedAcidOrBase: 0
    });
    setShowResults(false);
  };

  const copyToClipboard = () => {
    const content = `Added Acid/Base: ${bufferData.addedAcidOrBase} mol\nVolume: ${bufferData.volume} L\npH Change: ${bufferData.pHChange}\nBuffer Capacity: ${bufferData.bufferCapacity.toFixed(4)} mol/L/pH`;
    navigator.clipboard.writeText(content);
  };

  const quickExamples = [
    { name: "0.01 mol acid, 1 L, ΔpH 0.1", addedAcidOrBase: 0.01, volume: 1, pHChange: 0.1 },
    { name: "0.005 mol base, 0.5 L, ΔpH 0.05", addedAcidOrBase: 0.005, volume: 0.5, pHChange: 0.05 },
    { name: "0.02 mol acid, 2 L, ΔpH 0.2", addedAcidOrBase: 0.02, volume: 2, pHChange: 0.2 }
  ];

  const loadExample = (example: typeof quickExamples[0]) => {
    setBufferData(prev => ({
      ...prev,
      addedAcidOrBase: example.addedAcidOrBase,
      volume: example.volume,
      pHChange: example.pHChange
    }));
  };

  // Chart data: show buffer capacity as a function of pH change
  const chartData = showResults
    ? [
        { pHChange: 0.01, capacity: bufferData.addedAcidOrBase / (bufferData.volume * 0.01) },
        { pHChange: 0.05, capacity: bufferData.addedAcidOrBase / (bufferData.volume * 0.05) },
        { pHChange: bufferData.pHChange, capacity: bufferData.bufferCapacity },
        { pHChange: 0.2, capacity: bufferData.addedAcidOrBase / (bufferData.volume * 0.2) },
        { pHChange: 0.5, capacity: bufferData.addedAcidOrBase / (bufferData.volume * 0.5) }
      ]
    : [];

  const tool = getToolById("buffer-capacity-calculator");

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-center mb-2">{tool?.name}</h1>
        <p className="text-center text-gray-600 dark:text-gray-400">{tool?.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h3 className="card-title text-base">Calculate Buffer Capacity</h3>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Added Acid/Base (mol)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter moles of acid/base added"
                value={bufferData.addedAcidOrBase || ''}
                onChange={e => setBufferData({ ...bufferData, addedAcidOrBase: Number(e.target.value) })}
                step="0.001"
                min="0"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Volume of Solution (L)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter volume in liters"
                value={bufferData.volume || ''}
                onChange={e => setBufferData({ ...bufferData, volume: Number(e.target.value) })}
                step="0.01"
                min="0"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">pH Change (ΔpH)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter pH change"
                value={bufferData.pHChange || ''}
                onChange={e => setBufferData({ ...bufferData, pHChange: Number(e.target.value) })}
                step="0.001"
                min="0.001"
              />
            </div>
            <div className="card-actions justify-end mt-4">
              <button className="btn btn-outline" onClick={clearData}>Clear</button>
              <button className="btn btn-primary" onClick={calculateBufferCapacity} disabled={bufferData.addedAcidOrBase <= 0 || bufferData.volume <= 0 || bufferData.pHChange <= 0}>Calculate Buffer Capacity</button>
            </div>
          </div>
        </div>
        {/* Results */}
        {showResults && (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h3 className="card-title text-base">Results</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Buffer Capacity (β):</span>
                  <span className="font-bold text-lg text-primary">{bufferData.bufferCapacity.toFixed(4)} mol/L/pH</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Added Acid/Base:</span>
                  <span className="font-semibold">{bufferData.addedAcidOrBase} mol</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Volume:</span>
                  <span className="font-semibold">{bufferData.volume} L</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">pH Change:</span>
                  <span className="font-semibold">{bufferData.pHChange}</span>
                </div>
              </div>
              <div className="card-actions justify-end mt-4">
                <button className="btn btn-outline btn-sm" onClick={copyToClipboard}>Copy Results</button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Quick Examples */}
      <div className="card bg-base-100 shadow-xl mt-6">
        <div className="card-body">
          <h3 className="card-title text-base">Quick Examples</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickExamples.map((example, index) => (
              <button key={index} className="btn btn-outline" onClick={() => loadExample(example)}>{example.name}</button>
            ))}
          </div>
        </div>
      </div>
      {/* Chart */}
      {showResults && (
        <div className="card bg-base-100 shadow-xl mt-6">
          <div className="card-body">
            <h3 className="card-title text-base">Buffer Capacity vs pH Change</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="pHChange" label={{ value: 'ΔpH', position: 'insideBottom', offset: -10 }} />
                  <YAxis label={{ value: 'Buffer Capacity (mol/L/pH)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="capacity" stroke="#8884d8" name="Buffer Capacity" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
      {/* About Buffer Capacity Section */}
      <div className="card bg-base-100 shadow-xl mt-6">
        <div className="card-body">
          <h3 className="card-title text-base">About Buffer Capacity</h3>
          <div className="prose max-w-none">
            <p>Buffer capacity (β) is a measure of a buffer solution's ability to resist pH changes when an acid or base is added. It is defined as the amount of strong acid or base (in moles) required to change the pH of 1 liter of buffer solution by 1 unit.</p>
            <h4>Key Concepts:</h4>
            <ul>
              <li>• <strong>Buffer Capacity (β):</strong> β = (added acid/base in mol) / (volume in L × pH change)</li>
              <li>• <strong>pH Change (ΔpH):</strong> The change in pH after adding acid/base</li>
              <li>• <strong>Volume:</strong> Total volume of buffer solution in liters</li>
            </ul>
            <h4>Applications:</h4>
            <ul>
              <li>• <strong>Biological Systems:</strong> Maintaining pH in blood, cells, and tissues</li>
              <li>• <strong>Laboratory:</strong> Preparing buffer solutions for experiments</li>
              <li>• <strong>Industrial:</strong> Controlling pH in chemical processes</li>
            </ul>
            <h4>Factors Affecting Buffer Capacity:</h4>
            <ul>
              <li>• <strong>Concentration:</strong> Higher buffer concentration increases capacity</li>
              <li>• <strong>Ratio:</strong> Best when acid and base are present in similar amounts</li>
              <li>• <strong>pH Range:</strong> Maximum near the pKa of the buffer</li>
            </ul>
            <div className="alert alert-info mt-4">
              <div>
                <strong>Note:</strong> Buffer capacity is not constant and depends on the buffer's composition and pH. For best results, use a buffer with a pKa close to the desired pH.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 