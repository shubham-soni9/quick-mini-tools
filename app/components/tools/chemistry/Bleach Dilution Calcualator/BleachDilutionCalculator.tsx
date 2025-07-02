"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Tool } from "@/app/components/constants";
import { getToolById } from "@/app/components/tools-categories";

interface BleachDilutionData {
  stockConcentration: number;
  targetConcentration: number;
  targetVolume: number;
  stockVolume: number;
  waterVolume: number;
  chlorineContent: number;
  sodiumHypochlorite: number;
}

export default function BleachDilutionCalculator() {
  const [bleachData, setBleachData] = useState<BleachDilutionData>({
    stockConcentration: 0,
    targetConcentration: 0,
    targetVolume: 0,
    stockVolume: 0,
    waterVolume: 0,
    chlorineContent: 0,
    sodiumHypochlorite: 0
  });

  const [showResults, setShowResults] = useState(false);

  // Calculate bleach dilution
  const calculateBleachDilution = () => {
    if (bleachData.stockConcentration > 0 && bleachData.targetConcentration > 0 && 
        bleachData.targetVolume > 0) {
      
      // Calculate volumes using dilution formula: C1V1 = C2V2
      const stockVolume = (bleachData.targetConcentration * bleachData.targetVolume) / bleachData.stockConcentration;
      const waterVolume = bleachData.targetVolume - stockVolume;
      
      // Calculate chlorine content (assuming 5.25% NaOCl = 5% available chlorine)
      const chlorineContent = (bleachData.targetConcentration * bleachData.targetVolume) / 100;
      const sodiumHypochlorite = chlorineContent * 1.05; // NaOCl is about 5% more than available chlorine
      
      setBleachData(prev => ({
        ...prev,
        stockVolume,
        waterVolume,
        chlorineContent,
        sodiumHypochlorite
      }));
      setShowResults(true);
    }
  };

  const clearData = () => {
    setBleachData({
      stockConcentration: 0,
      targetConcentration: 0,
      targetVolume: 0,
      stockVolume: 0,
      waterVolume: 0,
      chlorineContent: 0,
      sodiumHypochlorite: 0
    });
    setShowResults(false);
  };

  const copyToClipboard = () => {
    const content = `Stock Concentration: ${bleachData.stockConcentration}%
Target Concentration: ${bleachData.targetConcentration}%
Target Volume: ${bleachData.targetVolume} mL
Stock Volume needed: ${bleachData.stockVolume.toFixed(2)} mL
Water Volume needed: ${bleachData.waterVolume.toFixed(2)} mL
Chlorine Content: ${bleachData.chlorineContent.toFixed(2)} g
Sodium Hypochlorite: ${bleachData.sodiumHypochlorite.toFixed(2)} g`;
    
    navigator.clipboard.writeText(content);
  };

  const quickExamples = [
    {
      name: "Dilute 5.25% to 0.5%",
      stockConcentration: 5.25,
      targetConcentration: 0.5,
      targetVolume: 1000
    },
    {
      name: "Dilute 6% to 1%",
      stockConcentration: 6,
      targetConcentration: 1,
      targetVolume: 500
    },
    {
      name: "Dilute 5.25% to 0.1%",
      stockConcentration: 5.25,
      targetConcentration: 0.1,
      targetVolume: 1000
    }
  ];

  const loadExample = (example: typeof quickExamples[0]) => {
    setBleachData(prev => ({
      ...prev,
      stockConcentration: example.stockConcentration,
      targetConcentration: example.targetConcentration,
      targetVolume: example.targetVolume
    }));
  };

  // Generate chart data
  const chartData = showResults ? [
    { component: 'Stock Bleach', volume: bleachData.stockVolume, concentration: bleachData.stockConcentration },
    { component: 'Water', volume: bleachData.waterVolume, concentration: 0 },
    { component: 'Final Solution', volume: bleachData.targetVolume, concentration: bleachData.targetConcentration }
  ] : [];

  const tool = getToolById("bleach-dilution-calculator");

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
            <h3 className="card-title text-base">Calculate Bleach Dilution</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Stock Concentration (%)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter stock bleach concentration"
                value={bleachData.stockConcentration || ''}
                onChange={(e) => setBleachData({ ...bleachData, stockConcentration: Number(e.target.value) })}
                step="0.01"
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
                value={bleachData.targetConcentration || ''}
                onChange={(e) => setBleachData({ ...bleachData, targetConcentration: Number(e.target.value) })}
                step="0.01"
                min="0"
                max="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Target Volume (mL)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter total volume needed"
                value={bleachData.targetVolume || ''}
                onChange={(e) => setBleachData({ ...bleachData, targetVolume: Number(e.target.value) })}
                step="1"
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
                onClick={calculateBleachDilution}
                disabled={bleachData.stockConcentration <= 0 || bleachData.targetConcentration <= 0 || 
                         bleachData.targetVolume <= 0}
              >
                Calculate Dilution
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
                  <span className="text-base-content/70">Stock Volume needed:</span>
                  <span className="font-bold text-lg text-primary">{bleachData.stockVolume.toFixed(2)} mL</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Water Volume needed:</span>
                  <span className="font-bold text-lg text-primary">{bleachData.waterVolume.toFixed(2)} mL</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Chlorine Content:</span>
                  <span className="font-semibold">{bleachData.chlorineContent.toFixed(2)} g</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Sodium Hypochlorite:</span>
                  <span className="font-semibold">{bleachData.sodiumHypochlorite.toFixed(2)} g</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Total Volume:</span>
                  <span className="font-semibold">{bleachData.targetVolume} mL</span>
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
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="component" />
                  <YAxis label={{ value: 'Volume (mL)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="volume" stroke="#8884d8" name="Volume (mL)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* About Bleach Dilution Section */}
      <div className="card bg-base-100 shadow-xl mt-6">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Bleach Dilution
          </h3>
          <div className="prose max-w-none">
            <p>
              Bleach dilution is the process of mixing concentrated sodium hypochlorite solution 
              with water to achieve a desired concentration for specific applications.
            </p>
            
            <h4>Key Concepts:</h4>
            <ul>
              <li>• <strong>Dilution Formula:</strong> C1V1 = C2V2 (concentration × volume)</li>
              <li>• <strong>Available Chlorine:</strong> The active disinfecting component</li>
              <li>• <strong>Sodium Hypochlorite:</strong> The chemical compound in bleach</li>
              <li>• <strong>Concentration:</strong> Usually expressed as percentage by weight</li>
            </ul>

            <h4>Common Applications:</h4>
            <ul>
              <li>• <strong>Disinfection:</strong> 0.5-1% for general surface disinfection</li>
              <li>• <strong>Sanitization:</strong> 0.1-0.2% for food contact surfaces</li>
              <li>• <strong>Water Treatment:</strong> 0.05-0.1% for drinking water</li>
              <li>• <strong>Medical:</strong> 0.5-5% depending on application</li>
            </ul>

            <h4>Safety Considerations:</h4>
            <ul>
              <li>• <strong>Ventilation:</strong> Use in well-ventilated areas</li>
              <li>• <strong>Protection:</strong> Wear gloves and eye protection</li>
              <li>• <strong>Storage:</strong> Keep away from acids and heat</li>
              <li>• <strong>Mixing:</strong> Always add bleach to water, never water to bleach</li>
            </ul>

            <h4>Typical Concentrations:</h4>
            <div className="bg-base-200 p-4 rounded-lg">
              <p><strong>Household Bleach:</strong> 5.25-6% sodium hypochlorite</p>
              <p><strong>Industrial Bleach:</strong> 10-15% sodium hypochlorite</p>
              <p><strong>Pool Chlorine:</strong> 10-12% available chlorine</p>
              <p><strong>Laundry Bleach:</strong> 3-6% sodium hypochlorite</p>
            </div>

            <div className="alert alert-warning mt-4">
              <div>
                <strong>Warning:</strong> Bleach is corrosive and can cause skin burns and eye damage. 
                Always follow safety guidelines and manufacturer instructions.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 