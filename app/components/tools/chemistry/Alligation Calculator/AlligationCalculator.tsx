"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AlligationData {
  concentration1: number;
  concentration2: number;
  targetConcentration: number;
  volume1: number;
  volume2: number;
  totalVolume: number;
  ratio1: number;
  ratio2: number;
}

export default function AlligationCalculator() {
  const [alligationData, setAlligationData] = useState<AlligationData>({
    concentration1: 0,
    concentration2: 0,
    targetConcentration: 0,
    volume1: 0,
    volume2: 0,
    totalVolume: 0,
    ratio1: 0,
    ratio2: 0
  });

  const [showResults, setShowResults] = useState(false);

  // Calculate alligation ratios and volumes
  const calculateAlligation = () => {
    if (alligationData.concentration1 > 0 && alligationData.concentration2 > 0 && 
        alligationData.targetConcentration > 0 && alligationData.totalVolume > 0) {
      
      // Calculate alligation ratios
      const ratio1 = Math.abs(alligationData.concentration2 - alligationData.targetConcentration);
      const ratio2 = Math.abs(alligationData.concentration1 - alligationData.targetConcentration);
      const totalRatio = ratio1 + ratio2;
      
      // Calculate volumes needed
      const volume1 = (ratio1 / totalRatio) * alligationData.totalVolume;
      const volume2 = (ratio2 / totalRatio) * alligationData.totalVolume;
      
      setAlligationData(prev => ({
        ...prev,
        volume1,
        volume2,
        ratio1,
        ratio2
      }));
      setShowResults(true);
    }
  };

  const clearData = () => {
    setAlligationData({
      concentration1: 0,
      concentration2: 0,
      targetConcentration: 0,
      volume1: 0,
      volume2: 0,
      totalVolume: 0,
      ratio1: 0,
      ratio2: 0
    });
    setShowResults(false);
  };

  const copyToClipboard = () => {
    const content = `Concentration 1: ${alligationData.concentration1}%
Concentration 2: ${alligationData.concentration2}%
Target Concentration: ${alligationData.targetConcentration}%
Volume 1 needed: ${alligationData.volume1.toFixed(2)} mL
Volume 2 needed: ${alligationData.volume2.toFixed(2)} mL
Total Volume: ${alligationData.totalVolume} mL
Ratio 1: ${alligationData.ratio1.toFixed(2)}
Ratio 2: ${alligationData.ratio2.toFixed(2)}`;
    
    navigator.clipboard.writeText(content);
  };

  const quickExamples = [
    {
      name: "Dilute 95% to 70%",
      concentration1: 95,
      concentration2: 0,
      targetConcentration: 70,
      totalVolume: 100
    },
    {
      name: "Mix 10% and 2% to 5%",
      concentration1: 10,
      concentration2: 2,
      targetConcentration: 5,
      totalVolume: 100
    },
    {
      name: "Dilute 50% to 25%",
      concentration1: 50,
      concentration2: 0,
      targetConcentration: 25,
      totalVolume: 100
    }
  ];

  const loadExample = (example: typeof quickExamples[0]) => {
    setAlligationData(prev => ({
      ...prev,
      concentration1: example.concentration1,
      concentration2: example.concentration2,
      targetConcentration: example.targetConcentration,
      totalVolume: example.totalVolume
    }));
  };

  // Generate chart data
  const chartData = showResults ? [
    { component: 'Solution 1', volume: alligationData.volume1, concentration: alligationData.concentration1 },
    { component: 'Solution 2', volume: alligationData.volume2, concentration: alligationData.concentration2 },
    { component: 'Final Mix', volume: alligationData.totalVolume, concentration: alligationData.targetConcentration }
  ] : [];

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-center mb-2">Alligation Calculator</h1>
        <p className="text-center text-gray-600 dark:text-gray-400">This tool helps you calculate the proportions of two solutions with different concentrations that need to be mixed to obtain a desired intermediate concentration.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h3 className="card-title text-base">Calculate Alligation</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Concentration 1 (%)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter first concentration"
                value={alligationData.concentration1 || ''}
                onChange={(e) => setAlligationData({ ...alligationData, concentration1: Number(e.target.value) })}
                step="0.1"
                min="0"
                max="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Concentration 2 (%)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter second concentration"
                value={alligationData.concentration2 || ''}
                onChange={(e) => setAlligationData({ ...alligationData, concentration2: Number(e.target.value) })}
                step="0.1"
                min="0"
                max="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Target Concentration (%)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter desired concentration"
                value={alligationData.targetConcentration || ''}
                onChange={(e) => setAlligationData({ ...alligationData, targetConcentration: Number(e.target.value) })}
                step="0.1"
                min="0"
                max="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Total Volume (mL)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter total volume needed"
                value={alligationData.totalVolume || ''}
                onChange={(e) => setAlligationData({ ...alligationData, totalVolume: Number(e.target.value) })}
                step="0.1"
                min="0"
              />
            </div>

            <div className="card-actions justify-end mt-4">
              <button
                className="btn btn-outline"
                onClick={clearData}
              >
                Clear
              </button>
              <button
                className="btn btn-primary"
                onClick={calculateAlligation}
                disabled={alligationData.concentration1 <= 0 || alligationData.concentration2 <= 0 || 
                         alligationData.targetConcentration <= 0 || alligationData.totalVolume <= 0}
              >
                Calculate Alligation
              </button>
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
                  <span className="text-base-content/70">Volume 1 needed:</span>
                  <span className="font-bold text-lg text-primary">{alligationData.volume1.toFixed(2)} mL</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Volume 2 needed:</span>
                  <span className="font-bold text-lg text-primary">{alligationData.volume2.toFixed(2)} mL</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Alligation Ratio 1:</span>
                  <span className="font-semibold">{alligationData.ratio1.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Alligation Ratio 2:</span>
                  <span className="font-semibold">{alligationData.ratio2.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Total Volume:</span>
                  <span className="font-semibold">{alligationData.totalVolume} mL</span>
                </div>
              </div>

              <div className="card-actions justify-end mt-4">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={copyToClipboard}
                >
                  Copy Results
                </button>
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
              <button
                key={index}
                className="btn btn-outline"
                onClick={() => loadExample(example)}
              >
                {example.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      {showResults && (
        <div className="card bg-base-100 shadow-xl mt-6">
          <div className="card-body">
            <h3 className="card-title text-base">Volume Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="component" />
                  <YAxis label={{ value: 'Volume (mL)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="volume" fill="#8884d8" name="Volume (mL)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* About Alligation Section */}
      <div className="card bg-base-100 shadow-xl mt-6">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Alligation
          </h3>
          <div className="prose max-w-none">
            <p>
              Alligation is a mathematical method used to determine the proportions of two solutions 
              with different concentrations that need to be mixed to obtain a desired intermediate concentration.
            </p>
            
            <h4>Key Concepts:</h4>
            <ul>
              <li>• <strong>Alligation Ratio:</strong> The ratio of parts of each solution needed</li>
              <li>• <strong>Target Concentration:</strong> The desired final concentration</li>
              <li>• <strong>Volume Calculation:</strong> V1/V2 = (C2 - Ctarget)/(Ctarget - C1)</li>
              <li>• <strong>Total Volume:</strong> Sum of volumes from both solutions</li>
            </ul>

            <h4>Applications:</h4>
            <ul>
              <li>• <strong>Pharmacy:</strong> Diluting concentrated solutions to working concentrations</li>
              <li>• <strong>Laboratory:</strong> Preparing standard solutions from stock solutions</li>
              <li>• <strong>Manufacturing:</strong> Mixing chemicals to achieve specific concentrations</li>
              <li>• <strong>Quality Control:</strong> Adjusting product concentrations</li>
            </ul>

            <h4>Alligation Method:</h4>
            <ol>
              <li>1. Write the two concentrations on the left side</li>
              <li>2. Write the target concentration in the middle</li>
              <li>3. Calculate the differences (higher - target and target - lower)</li>
              <li>4. These differences become the ratio of parts needed</li>
              <li>5. Convert ratios to volumes based on total volume needed</li>
            </ol>

            <h4>Example:</h4>
            <div className="bg-base-200 p-4 rounded-lg">
              <p><strong>To make 70% solution from 95% and 0% (water):</strong></p>
              <p>95% ——— 70% ——— 0%</p>
              <p>Ratio: 70 parts 95% : 25 parts 0%</p>
              <p>For 100 mL: 70 mL of 95% + 30 mL of water</p>
            </div>

            <div className="alert alert-info mt-4">
              <div>
                <strong>Note:</strong> Alligation assumes ideal mixing behavior. For precise work, 
                consider density changes and volume contraction/expansion effects.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 