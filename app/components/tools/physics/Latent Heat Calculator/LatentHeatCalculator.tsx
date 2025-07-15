"use client";

import { useState } from 'react';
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
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';

interface LatentHeatDetails {
  mass: number;
  latentHeat: number;
  heatEnergy: number;
  material: string;
  phaseChange: 'fusion' | 'vaporization' | 'sublimation';
  temperature: number;
  pressure: number;
  specificHeat: number;
  unit: 'J/kg' | 'kJ/kg' | 'cal/g';
}

interface CalculationHistory {
  id: number;
  mass: number;
  latentHeat: number;
  heatEnergy: number;
  material: string;
  phaseChange: string;
  timestamp: Date;
}

type LatentHeatCalculatorProps = {
  initialMass?: number;
  initialHeat?: number;
};

export default function LatentHeatCalculator({ 
  initialMass = 100,
  initialHeat = 334000
}: LatentHeatCalculatorProps): React.JSX.Element {
  const [details, setDetails] = useState<LatentHeatDetails>({
    mass: initialMass,
    latentHeat: initialHeat,
    heatEnergy: 0,
    material: 'Water',
    phaseChange: 'fusion',
    temperature: 0,
    pressure: 101325,
    specificHeat: 4186,
    unit: 'J/kg'
  });

  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'energy' | 'material' | 'phase' | 'comparison'>('energy');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Material latent heat values (J/kg)
  const materialLatentHeats = {
    'Water': {
      fusion: 334000,
      vaporization: 2260000,
      sublimation: 2594000,
      specificHeat: 4186,
      meltingPoint: 0,
      boilingPoint: 100
    },
    'Ice': {
      fusion: 334000,
      vaporization: 2260000,
      sublimation: 2594000,
      specificHeat: 2100,
      meltingPoint: 0,
      boilingPoint: 100
    },
    'Ethanol': {
      fusion: 109000,
      vaporization: 841000,
      sublimation: 950000,
      specificHeat: 2440,
      meltingPoint: -114,
      boilingPoint: 78
    },
    'Mercury': {
      fusion: 11300,
      vaporization: 296000,
      sublimation: 307300,
      specificHeat: 140,
      meltingPoint: -39,
      boilingPoint: 357
    },
    'Lead': {
      fusion: 24500,
      vaporization: 871000,
      sublimation: 895500,
      specificHeat: 130,
      meltingPoint: 328,
      boilingPoint: 1749
    },
    'Aluminum': {
      fusion: 397000,
      vaporization: 10500000,
      sublimation: 10897000,
      specificHeat: 900,
      meltingPoint: 660,
      boilingPoint: 2519
    },
    'Iron': {
      fusion: 272000,
      vaporization: 6090000,
      sublimation: 6362000,
      specificHeat: 450,
      meltingPoint: 1538,
      boilingPoint: 2862
    },
    'Copper': {
      fusion: 205000,
      vaporization: 5069000,
      sublimation: 5274000,
      specificHeat: 385,
      meltingPoint: 1085,
      boilingPoint: 2562
    },
    'Gold': {
      fusion: 64500,
      vaporization: 1578000,
      sublimation: 1642500,
      specificHeat: 129,
      meltingPoint: 1064,
      boilingPoint: 2856
    },
    'Silver': {
      fusion: 105000,
      vaporization: 2336000,
      sublimation: 2441000,
      specificHeat: 235,
      meltingPoint: 962,
      boilingPoint: 2162
    }
  };

  // Calculate latent heat energy
  const calculateLatentHeat = () => {
    const heatEnergy = details.mass * details.latentHeat;
    
    setDetails(prev => ({
      ...prev,
      heatEnergy
    }));

    // Add to history
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      mass: details.mass,
      latentHeat: details.latentHeat,
      heatEnergy,
      material: details.material,
      phaseChange: details.phaseChange,
      timestamp: new Date()
    };

    setHistory(prev => [newCalculation, ...prev.slice(0, 9)]);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'history') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setDetails({
      mass: 0,
      latentHeat: 334000,
      heatEnergy: 0,
      material: 'Water',
      phaseChange: 'fusion',
      temperature: 0,
      pressure: 101325,
      specificHeat: 4186,
      unit: 'J/kg'
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const energyData = [
    { name: 'Mass', value: details.mass },
    { name: 'Latent Heat Energy', value: details.heatEnergy },
    { name: 'Latent Heat per kg', value: details.latentHeat }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

  // Material comparison data
  const materialComparisonData = Object.entries(materialLatentHeats).map(([material, props]) => ({
    material,
    fusion: props.fusion / 1000, // Convert to kJ/kg
    vaporization: props.vaporization / 1000,
    sublimation: props.sublimation / 1000,
    specificHeat: props.specificHeat
  }));

  // Phase change comparison data
  const phaseChangeData = Object.entries(materialLatentHeats).slice(0, 8).map(([material, props]) => ({
    material,
    fusion: props.fusion / 1000,
    vaporization: props.vaporization / 1000,
    sublimation: props.sublimation / 1000
  }));

  // Energy vs Mass data
  const energyMassData = [];
  const massRange = details.mass * 2;
  for (let m = 0; m <= massRange; m += massRange / 20) {
    const energy = m * details.latentHeat;
    energyMassData.push({
      mass: m,
      energy: energy / 1000, // Convert to kJ
      latentHeat: details.latentHeat / 1000
    });
  }

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Mass and Material */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-2/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Mass (kg)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.mass}
                    onChange={(e) => setDetails({ ...details, mass: Number(e.target.value) })}
                    placeholder="Enter mass"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of the material in kilograms
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Material</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.material}
                    onChange={(e) => {
                      const material = e.target.value;
                      const materialData = materialLatentHeats[material as keyof typeof materialLatentHeats];
                      setDetails({
                        ...details,
                        material,
                        latentHeat: materialData[details.phaseChange],
                        specificHeat: materialData.specificHeat,
                        temperature: materialData.meltingPoint
                      });
                    }}
                    className="select select-bordered w-full"
                  >
                    {Object.keys(materialLatentHeats).map(material => (
                      <option key={material} value={material}>{material}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Material type affects latent heat values
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase Change Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Phase Change Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={details.phaseChange}
                onChange={(e) => {
                  const phaseChange = e.target.value as 'fusion' | 'vaporization' | 'sublimation';
                  const materialData = materialLatentHeats[details.material as keyof typeof materialLatentHeats];
                  setDetails({
                    ...details,
                    phaseChange,
                    latentHeat: materialData[phaseChange],
                    temperature: phaseChange === 'fusion' ? materialData.meltingPoint : materialData.boilingPoint
                  });
                }}
                className="select select-bordered w-full"
              >
                <option value="fusion">Fusion (Melting/Freezing)</option>
                <option value="vaporization">Vaporization (Boiling/Condensation)</option>
                <option value="sublimation">Sublimation (Solid to Gas)</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Type of phase change to calculate
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Material: ${details.material}\nPhase Change: ${details.phaseChange}\nMass: ${details.mass} kg\nLatent Heat: ${(details.latentHeat / 1000).toFixed(2)} kJ/kg\nHeat Energy: ${(details.heatEnergy / 1000).toFixed(2)} kJ`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Custom Latent Heat */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom Latent Heat</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={details.latentHeat}
                      onChange={(e) => setDetails({ ...details, latentHeat: Number(e.target.value) })}
                      placeholder="Enter latent heat"
                      className="input input-bordered flex-1"
                      step="1000"
                      min="0"
                    />
                    <select
                      value={details.unit}
                      onChange={(e) => setDetails({ ...details, unit: e.target.value as 'J/kg' | 'kJ/kg' | 'cal/g' })}
                      className="select select-bordered"
                    >
                      <option value="J/kg">J/kg</option>
                      <option value="kJ/kg">kJ/kg</option>
                      <option value="cal/g">cal/g</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Latent heat of the material
                    </span>
                  </div>
                </div>

                {/* Temperature and Pressure */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Temperature (°C)</span>
                    </label>
                    <input
                      type="number"
                      value={details.temperature}
                      onChange={(e) => setDetails({ ...details, temperature: Number(e.target.value) })}
                      placeholder="Enter temperature"
                      className="input input-bordered w-full"
                      step="0.1"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Temperature during phase change
                      </span>
                    </div>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Pressure (Pa)</span>
                    </label>
                    <input
                      type="number"
                      value={details.pressure}
                      onChange={(e) => setDetails({ ...details, pressure: Number(e.target.value) })}
                      placeholder="Enter pressure"
                      className="input input-bordered w-full"
                      step="1000"
                      min="0"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Pressure during phase change
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateLatentHeat}
                className="btn btn-primary w-full btn-lg"
                disabled={details.mass <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Latent Heat
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter material details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Latent Heat Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Latent Heat Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Heat Energy:</span>
                    <span className="font-bold text-lg text-primary">{(details.heatEnergy / 1000).toFixed(2)} kJ</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Latent Heat:</span>
                    <span className="font-semibold">{(details.latentHeat / 1000).toFixed(2)} kJ/kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Phase Change:</span>
                    <span className="font-semibold capitalize">{details.phaseChange}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Material:</span>
                    <span className="font-semibold">{details.material}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold text-warning">{details.mass} kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Temperature:</span>
                    <span className="font-semibold">{details.temperature}°C</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Specific Heat:</span>
                    <span className="font-semibold">{details.specificHeat} J/kg·K</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('energy')}
                      className={`btn btn-xs ${activeChart === 'energy' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Energy
                    </button>
                    <button
                      onClick={() => setActiveChart('material')}
                      className={`btn btn-xs ${activeChart === 'material' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Materials
                    </button>
                    <button
                      onClick={() => setActiveChart('phase')}
                      className={`btn btn-xs ${activeChart === 'phase' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Phases
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Compare
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'energy' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={energyData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {energyData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(2)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'material' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={materialComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="material" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)} kJ/kg`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(0)} kJ/kg`, 'Latent Heat']}
                        />
                        <Legend />
                        <Bar dataKey="fusion" fill="#0088FE" name="Fusion" />
                        <Bar dataKey="vaporization" fill="#FF8042" name="Vaporization" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'phase' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={energyMassData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="mass" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(1)} kJ`}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'energy' ? `${Number(value).toFixed(2)} kJ` : `${Number(value).toFixed(1)} kJ/kg`,
                            name === 'energy' ? 'Energy' : 'Latent Heat'
                          ]}
                          labelFormatter={(label) => `Mass: ${label} kg`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="energy" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="latentHeat" stroke="#82ca9d" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={phaseChangeData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="material" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)} kJ/kg`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(0)} kJ/kg`, 'Latent Heat']}
                        />
                        <Legend />
                        <Bar dataKey="fusion" stackId="a" fill="#0088FE" name="Fusion" />
                        <Bar dataKey="vaporization" stackId="a" fill="#FF8042" name="Vaporization" />
                        <Bar dataKey="sublimation" stackId="a" fill="#00C49F" name="Sublimation" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Calculation History */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Calculation History</h3>
              <button
                onClick={() => copyToClipboard(
                  history.map(calc => 
                    `${calc.material}: ${calc.mass}kg, ${(calc.heatEnergy / 1000).toFixed(2)}kJ (${calc.phaseChange})`
                  ).join('\n'),
                  'history'
                )}
                className="btn btn-outline btn-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy History
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Mass (kg)</th>
                    <th>Heat Energy (kJ)</th>
                    <th>Latent Heat (kJ/kg)</th>
                    <th>Phase Change</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-medium">{calc.material}</td>
                      <td className="font-mono">{calc.mass}</td>
                      <td className="font-mono">{(calc.heatEnergy / 1000).toFixed(2)}</td>
                      <td className="font-mono">{(calc.latentHeat / 1000).toFixed(2)}</td>
                      <td className="font-medium text-primary capitalize">{calc.phaseChange}</td>
                      <td className="text-sm text-base-content/60">
                        {calc.timestamp.toLocaleTimeString()}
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