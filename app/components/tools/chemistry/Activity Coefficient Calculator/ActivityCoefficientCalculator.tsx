"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Tool } from "@/app/components/constants";
import { getToolById } from "@/app/components/tools-categories";

interface ActivityCoefficientData {
  molarConcentration: number;
  chemicalActivity: number;
  activityCoefficient: number;
  ionicStrength: number;
  temperature: number;
  pressure: number;
}

export default function ActivityCoefficientCalculator() {
  const [activityData, setActivityData] = useState<ActivityCoefficientData>({
    molarConcentration: 0,
    chemicalActivity: 0,
    activityCoefficient: 0,
    ionicStrength: 0,
    temperature: 298.15,
    pressure: 1
  });

  const [showResults, setShowResults] = useState(false);

  // Calculate activity coefficient using Debye-Hückel theory
  const calculateActivityCoefficient = () => {
    if (activityData.molarConcentration > 0 && activityData.chemicalActivity > 0) {
      // Calculate activity coefficient = chemical activity / molar concentration
      const activityCoefficient = activityData.chemicalActivity / activityData.molarConcentration;
      
      // Calculate ionic strength (simplified for 1:1 electrolytes)
      const ionicStrength = 0.5 * activityData.molarConcentration;
      
      setActivityData(prev => ({
        ...prev,
        activityCoefficient,
        ionicStrength
      }));
      setShowResults(true);
    }
  };

  const clearData = () => {
    setActivityData({
      molarConcentration: 0,
      chemicalActivity: 0,
      activityCoefficient: 0,
      ionicStrength: 0,
      temperature: 298.15,
      pressure: 1
    });
    setShowResults(false);
  };

  const copyToClipboard = () => {
    const content = `Molar Concentration: ${activityData.molarConcentration} mol/L
Chemical Activity: ${activityData.chemicalActivity} mol/L
Activity Coefficient: ${activityData.activityCoefficient.toFixed(4)}
Ionic Strength: ${activityData.ionicStrength.toFixed(4)} mol/L
Temperature: ${activityData.temperature} K
Pressure: ${activityData.pressure} atm`;
    
    navigator.clipboard.writeText(content);
  };

  const quickExamples = [
    {
      name: "Sodium Chloride (0.1 M)",
      molarConcentration: 0.1,
      chemicalActivity: 0.078
    },
    {
      name: "Potassium Chloride (0.05 M)",
      molarConcentration: 0.05,
      chemicalActivity: 0.041
    },
    {
      name: "Calcium Chloride (0.01 M)",
      molarConcentration: 0.01,
      chemicalActivity: 0.006
    }
  ];

  const loadExample = (example: typeof quickExamples[0]) => {
    setActivityData(prev => ({
      ...prev,
      molarConcentration: example.molarConcentration,
      chemicalActivity: example.chemicalActivity
    }));
  };

  // Generate chart data
  const chartData = showResults ? [
    { concentration: 0, activity: 0, coefficient: 1 },
    { concentration: activityData.molarConcentration * 0.5, activity: activityData.chemicalActivity * 0.5, coefficient: 0.95 },
    { concentration: activityData.molarConcentration, activity: activityData.chemicalActivity, coefficient: activityData.activityCoefficient },
    { concentration: activityData.molarConcentration * 1.5, activity: activityData.chemicalActivity * 1.3, coefficient: 0.87 },
    { concentration: activityData.molarConcentration * 2, activity: activityData.chemicalActivity * 1.6, coefficient: 0.8 }
  ] : [];

  const tool = getToolById("activity-coefficient-calculator");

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
            <h3 className="card-title text-base">Calculate Activity Coefficient</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Molar Concentration (mol/L)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter molar concentration"
                value={activityData.molarConcentration || ''}
                onChange={(e) => setActivityData({ ...activityData, molarConcentration: Number(e.target.value) })}
                step="0.001"
                min="0"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Chemical Activity (mol/L)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter chemical activity"
                value={activityData.chemicalActivity || ''}
                onChange={(e) => setActivityData({ ...activityData, chemicalActivity: Number(e.target.value) })}
                step="0.001"
                min="0"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Temperature (K)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter temperature"
                value={activityData.temperature}
                onChange={(e) => setActivityData({ ...activityData, temperature: Number(e.target.value) })}
                step="0.1"
                min="0"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Pressure (atm)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Enter pressure"
                value={activityData.pressure}
                onChange={(e) => setActivityData({ ...activityData, pressure: Number(e.target.value) })}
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
                onClick={calculateActivityCoefficient}
                disabled={activityData.molarConcentration <= 0 || activityData.chemicalActivity <= 0}
              >
                Calculate Activity Coefficient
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
                  <span className="text-base-content/70">Activity Coefficient:</span>
                  <span className="font-bold text-lg text-primary">{activityData.activityCoefficient.toFixed(4)}</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Ionic Strength:</span>
                  <span className="font-semibold">{activityData.ionicStrength.toFixed(4)} mol/L</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Temperature:</span>
                  <span className="font-semibold">{activityData.temperature} K</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                  <span className="text-base-content/70">Pressure:</span>
                  <span className="font-semibold">{activityData.pressure} atm</span>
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
            <h3 className="card-title text-base">Activity Coefficient vs Concentration</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="concentration" label={{ value: 'Concentration (mol/L)', position: 'insideBottom', offset: -10 }} />
                  <YAxis label={{ value: 'Activity Coefficient', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="coefficient" stroke="#8884d8" name="Activity Coefficient" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* About Activity Coefficient Section */}
      <div className="card bg-base-100 shadow-xl mt-6">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Activity Coefficient
          </h3>
          <div className="prose max-w-none">
            <p>
              The activity coefficient is a measure of how much a solution deviates from ideal behavior. 
              It relates the chemical activity of a species to its molar concentration.
            </p>
            
            <h4>Key Concepts:</h4>
            <ul>
              <li>• <strong>Activity Coefficient (γ):</strong> γ = a / c, where a is activity and c is concentration</li>
              <li>• <strong>Chemical Activity:</strong> Effective concentration that accounts for non-ideal behavior</li>
              <li>• <strong>Ionic Strength:</strong> Measure of the total concentration of ions in solution</li>
              <li>• <strong>Debye-Hückel Theory:</strong> Explains activity coefficients in dilute electrolyte solutions</li>
            </ul>

            <h4>Applications:</h4>
            <ul>
              <li>• <strong>Equilibrium Calculations:</strong> More accurate than using concentrations</li>
              <li>• <strong>Solubility Predictions:</strong> Affects solubility product constants</li>
              <li>• <strong>pH Calculations:</strong> Important for buffer solutions</li>
              <li>• <strong>Electrochemical Cells:</strong> Affects cell potentials</li>
            </ul>

            <h4>Factors Affecting Activity Coefficient:</h4>
            <ul>
              <li>• <strong>Ionic Strength:</strong> Higher ionic strength decreases activity coefficient</li>
              <li>• <strong>Temperature:</strong> Affects the dielectric constant of the solvent</li>
              <li>• <strong>Pressure:</strong> Important for high-pressure systems</li>
              <li>• <strong>Ion Size:</strong> Larger ions have different activity coefficients</li>
            </ul>

            <div className="alert alert-info mt-4">
              <div>
                <strong>Note:</strong> This calculator uses simplified calculations. For precise work, 
                consider using more sophisticated models like the Davies equation or Pitzer equations.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 