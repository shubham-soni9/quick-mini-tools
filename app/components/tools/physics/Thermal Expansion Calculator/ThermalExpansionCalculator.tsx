"use client";

import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface ThermalExpansionDetails {
  initialLength: number;
  coefficient: number;
  initialTemp: number;
  finalTemp: number;
  changeInLength: number;
  finalLength: number;
  strain: number;
  stress: number;
  material: string;
  materialType: 'linear' | 'area' | 'volume';
}

interface CalculationHistory {
  id: number;
  initialLength: number;
  coefficient: number;
  initialTemp: number;
  finalTemp: number;
  changeInLength: number;
  finalLength: number;
  material: string;
  timestamp: Date;
}

type ThermalExpansionCalculatorProps = {
  initialLength?: number;
  initialTempChange?: number;
};

const ThermalExpansionCalculator = ({ 
  initialLength = 100,
  initialTempChange = 80
}: ThermalExpansionCalculatorProps) => {
  const [details, setDetails] = useState<ThermalExpansionDetails>({
    initialLength,
    coefficient: 0.000012,
    initialTemp: 20,
    finalTemp: initialTempChange + 20,
    changeInLength: 0,
    finalLength: 0,
    strain: 0,
    stress: 0,
    material: 'Steel',
    materialType: 'linear'
  });

  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [activeChart, setActiveChart] = useState<'expansion' | 'temperature' | 'material' | 'comparison'>('expansion');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Material coefficients (linear expansion coefficients in 1/°C)
  const materialCoefficients = {
    'Steel': 0.000012,
    'Aluminum': 0.000023,
    'Copper': 0.000017,
    'Brass': 0.000019,
    'Iron': 0.000012,
    'Glass': 0.000009,
    'Concrete': 0.000012,
    'Wood': 0.000003,
    'Plastic': 0.000070,
    'Gold': 0.000014,
    'Silver': 0.000019,
    'Lead': 0.000029
  };

  // Calculate thermal expansion
  const calculateExpansion = () => {
    const deltaT = details.finalTemp - details.initialTemp;
    const changeInLength = details.initialLength * details.coefficient * deltaT;
    const finalLength = details.initialLength + changeInLength;
    const strain = changeInLength / details.initialLength;
    const stress = strain * 200000000; // Assuming Young's modulus of 200 GPa for steel

    setDetails(prev => ({
      ...prev,
      changeInLength,
      finalLength,
      strain,
      stress
    }));

    // Add to history
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      initialLength: details.initialLength,
      coefficient: details.coefficient,
      initialTemp: details.initialTemp,
      finalTemp: details.finalTemp,
      changeInLength,
      finalLength,
      material: details.material,
      timestamp: new Date()
    };

    setHistory(prev => [newCalculation, ...prev.slice(0, 9)]);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, p0: string) => {
    navigator.clipboard.writeText(content);
  };

  // Clear all
  const clearAll = () => {
    setDetails({
      initialLength: 0,
      coefficient: 0.000012,
      initialTemp: 0,
      finalTemp: 0,
      changeInLength: 0,
      finalLength: 0,
      strain: 0,
      stress: 0,
      material: 'Steel',
      materialType: 'linear'
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const expansionData = [
    { name: 'Initial Length', value: details.initialLength },
    { name: 'Change in Length', value: Math.abs(details.changeInLength) },
    { name: 'Final Length', value: details.finalLength }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

  // Temperature vs Expansion data
  const temperatureData = [];
  const tempRange = 50;
  for (let i = details.initialTemp - tempRange; i <= details.initialTemp + tempRange; i += 5) {
    const deltaT = i - details.initialTemp;
    const expansion = details.initialLength * details.coefficient * deltaT;
    temperatureData.push({
      temperature: i,
      expansion: expansion,
      length: details.initialLength + expansion
    });
  }

  // Material comparison data
  const materialComparisonData = Object.entries(materialCoefficients).map(([material, coeff]) => ({
    material,
    coefficient: coeff * 1000000, // Convert to ppm/°C for better visualization
    expansion: details.initialLength * coeff * (details.finalTemp - details.initialTemp)
  }));

  // Comparison data for different materials
  const comparisonData = Object.entries(materialCoefficients).slice(0, 8).map(([material, coeff]) => ({
    material,
    expansion: details.initialLength * coeff * (details.finalTemp - details.initialTemp),
    coefficient: coeff * 1000000
  }));

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Initial Length and Material */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-2/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Length (mm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.initialLength}
                    onChange={(e) => setDetails({ ...details, initialLength: Number(e.target.value) })}
                    placeholder="Enter initial length"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Original length of the material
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
                      setDetails({
                        ...details,
                        material,
                        coefficient: materialCoefficients[material as keyof typeof materialCoefficients] || 0.000012
                      });
                    }}
                    className="select select-bordered w-full"
                  >
                    {Object.keys(materialCoefficients).map(material => (
                      <option key={material} value={material}>{material}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Material type affects expansion coefficient
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Temperature Range */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Temperature (°C)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.initialTemp}
                    onChange={(e) => setDetails({ ...details, initialTemp: Number(e.target.value) })}
                    placeholder="Enter initial temperature"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Starting temperature of the material
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Final Temperature (°C)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.finalTemp}
                    onChange={(e) => setDetails({ ...details, finalTemp: Number(e.target.value) })}
                    placeholder="Enter final temperature"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Final temperature of the material
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Initial Length: ${details.initialLength} mm\nMaterial: ${details.material}\nTemperature Change: ${details.finalTemp - details.initialTemp}°C\nChange in Length: ${details.changeInLength.toFixed(6)} mm\nFinal Length: ${details.finalLength.toFixed(6)} mm`,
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
                {/* Custom Coefficient */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom Expansion Coefficient (1/°C)</span>
                  </label>
                  <input
                    type="number"
                    value={details.coefficient}
                    onChange={(e) => setDetails({ ...details, coefficient: Number(e.target.value) })}
                    placeholder="Enter custom coefficient"
                    className="input input-bordered w-full"
                    step="0.000001"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Linear thermal expansion coefficient
                    </span>
                  </div>
                </div>

                {/* Material Type */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Expansion Type</span>
                  </label>
                  <select
                    value={details.materialType}
                    onChange={(e) => setDetails({ ...details, materialType: e.target.value as 'linear' | 'area' | 'volume' })}
                    className="select select-bordered w-full"
                  >
                    <option value="linear">Linear Expansion</option>
                    <option value="area">Area Expansion</option>
                    <option value="volume">Volume Expansion</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Type of thermal expansion to calculate
                    </span>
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
                onClick={calculateExpansion}
                className="btn btn-primary w-full btn-lg"
                disabled={details.initialLength <= 0 || details.initialTemp === details.finalTemp}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Expansion
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter material details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Expansion Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Expansion Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Change in Length:</span>
                    <span className="font-bold text-lg text-primary">{details.changeInLength.toFixed(6)} mm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Length:</span>
                    <span className="font-semibold">{details.finalLength.toFixed(6)} mm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Temperature Change:</span>
                    <span className="font-semibold">{details.finalTemp - details.initialTemp}°C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Strain:</span>
                    <span className="font-semibold">{(details.strain * 100).toFixed(4)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Material:</span>
                    <span className="font-semibold">{details.material}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Coefficient:</span>
                    <span className="font-semibold text-warning">{(details.coefficient * 1000000).toFixed(2)} ppm/°C</span>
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
                      onClick={() => setActiveChart('expansion')}
                      className={`btn btn-xs ${activeChart === 'expansion' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Expansion
                    </button>
                    <button
                      onClick={() => setActiveChart('temperature')}
                      className={`btn btn-xs ${activeChart === 'temperature' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Temperature
                    </button>
                    <button
                      onClick={() => setActiveChart('material')}
                      className={`btn btn-xs ${activeChart === 'material' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Materials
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
                  {activeChart === 'expansion' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={expansionData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {expansionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(6)} mm`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'temperature' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={temperatureData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="temperature" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(6)} mm`}
                        />
                        <Tooltip 
                          formatter={(value, name) => [`${Number(value).toFixed(6)} mm`, name === 'expansion' ? 'Expansion' : 'Length']}
                          labelFormatter={(label) => `Temperature: ${label}°C`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="expansion" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="length" stroke="#82ca9d" strokeWidth={2} dot={false} />
                      </LineChart>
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
                          tickFormatter={(value) => `${value.toFixed(1)} ppm/°C`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(1)} ppm/°C`, 'Coefficient']}
                        />
                        <Legend />
                        <Bar dataKey="coefficient" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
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
                          tickFormatter={(value) => `${value.toFixed(6)} mm`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(6)} mm`, 'Expansion']}
                        />
                        <Legend />
                        <Bar dataKey="expansion" fill="#FF8042" />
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
                    `${calc.material}: ${calc.initialLength}mm → ${calc.finalLength.toFixed(6)}mm (ΔT: ${calc.finalTemp - calc.initialTemp}°C)`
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
                    <th>Initial Length (mm)</th>
                    <th>Final Length (mm)</th>
                    <th>Change (mm)</th>
                    <th>ΔT (°C)</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-medium">{calc.material}</td>
                      <td className="font-mono">{calc.initialLength}</td>
                      <td className="font-mono">{calc.finalLength.toFixed(6)}</td>
                      <td className="font-mono">{calc.changeInLength.toFixed(6)}</td>
                      <td className="font-mono">{calc.finalTemp - calc.initialTemp}</td>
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

export default ThermalExpansionCalculator;