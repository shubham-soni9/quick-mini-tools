"use client";

import React, { useState } from 'react';
import { BarChart, Bar, Cell, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, LineChart, Line, PieChart, Pie, Legend } from 'recharts';

interface CompostingResults {
  totalWaste: number;
  compostYield: number;
  volumeReduction: number;
  carbonReduction: number;
  nitrogenContent: number;
  phosphorusContent: number;
  potassiumContent: number;
  maturityTime: number;
  energyContent: number;
  costSavings: number;
}

const CompostingCalculator: React.FC = () => {
  const [organicWaste, setOrganicWaste] = useState<number>(100);
  const [moistureContent, setMoistureContent] = useState<number>(60);
  const [carbonNitrogenRatio, setCarbonNitrogenRatio] = useState<number>(30);
  const [temperature, setTemperature] = useState<number>(55);
  const [compostingTime, setCompostingTime] = useState<number>(90);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<CompostingResults | null>(null);
  const [error, setError] = useState<string>('');

  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [compostQualityData, setCompostQualityData] = useState<Array<{parameter: string, value: number, unit: string}>>([]);
  const [processData, setProcessData] = useState<Array<{week: number, temperature: number, moisture: number, ph: number}>>([]);
  const [nutrientData, setNutrientData] = useState<Array<{nutrient: string, value: number, color: string}>>([]);

  const calculateComposting = async () => {
    if (organicWaste <= 0 || moistureContent < 0 || moistureContent > 100 || carbonNitrogenRatio <= 0 || temperature <= 0 || compostingTime <= 0) {
      setError('Please enter valid values. Organic waste must be positive, moisture content between 0-100%, and all other values must be positive.');
      setIsCalculated(false);
      setCompostQualityData([]);
      setProcessData([]);
      setNutrientData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');
    
    // Calculate composting results
    const dryMatter = organicWaste * (1 - moistureContent / 100);
    const compostYield = dryMatter * 0.6; // 60% conversion efficiency
    const volumeReduction = ((organicWaste - compostYield) / organicWaste) * 100;
    
    // Carbon reduction (assuming 50% carbon content in organic waste)
    const carbonReduction = (organicWaste * 0.5 * 0.4) * 3.67; // CO2 equivalent
    
    // Nutrient content calculations
    const nitrogenContent = compostYield * 0.02; // 2% N
    const phosphorusContent = compostYield * 0.01; // 1% P
    const potassiumContent = compostYield * 0.015; // 1.5% K
    
    // Maturity time based on C:N ratio and temperature
    const baseTime = 90;
    const cnFactor = Math.max(0.5, Math.min(2, carbonNitrogenRatio / 30));
    const tempFactor = Math.max(0.5, Math.min(1.5, temperature / 55));
    const maturityTime = baseTime * cnFactor / tempFactor;
    
    // Energy content (MJ/kg)
    const energyContent = compostYield * 12; // 12 MJ/kg
    
    // Cost savings (assuming $50/ton disposal cost)
    const disposalCost = (organicWaste / 1000) * 50;
    const processingCost = organicWaste * 0.02; // $20/ton processing
    const costSavings = disposalCost - processingCost;

    const calculatedResults: CompostingResults = {
      totalWaste: organicWaste,
      compostYield,
      volumeReduction,
      carbonReduction,
      nitrogenContent,
      phosphorusContent,
      potassiumContent,
      maturityTime,
      energyContent,
      costSavings
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setCompostQualityData([]);
    setProcessData([]);
    setNutrientData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Compost quality data
      const qualityData = [
        { parameter: 'Organic Matter', value: 60, unit: '%' },
        { parameter: 'pH Level', value: 6.8, unit: '' },
        { parameter: 'CEC', value: 120, unit: 'meq/100g' },
        { parameter: 'Bulk Density', value: 0.6, unit: 'g/cm³' },
        { parameter: 'Water Holding', value: 45, unit: '%' }
      ];
      setCompostQualityData(qualityData);

      // Process monitoring data
      const processMonitoring = [];
      for (let week = 0; week <= Math.ceil(compostingTime / 7); week++) {
        const temp = temperature + (week < 4 ? week * 5 : (week < 8 ? 20 - (week - 4) * 2 : 55));
        const moisture = moistureContent - (week * 2);
        const ph = 6.5 + (week * 0.1);
        processMonitoring.push({
          week,
          temperature: Math.max(20, temp),
          moisture: Math.max(30, moisture),
          ph: Math.min(8.5, ph)
        });
      }
      setProcessData(processMonitoring);

      // Nutrient composition data
      const nutrientComposition = [
        { nutrient: 'Nitrogen (N)', value: nitrogenContent, color: '#8884d8' },
        { nutrient: 'Phosphorus (P)', value: phosphorusContent, color: '#82ca9d' },
        { nutrient: 'Potassium (K)', value: potassiumContent, color: '#ffc658' },
        { nutrient: 'Carbon (C)', value: compostYield * 0.4, color: '#8dd1e1' }
      ];
      setNutrientData(nutrientComposition);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setOrganicWaste(100);
    setMoistureContent(60);
    setCarbonNitrogenRatio(30);
    setTemperature(55);
    setCompostingTime(90);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setCompostQualityData([]);
    setProcessData([]);
    setNutrientData([]);
    setIsChartLoading(false);
  };

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#8dd1e1'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Composting Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calculate composting efficiency, nutrient content, and environmental benefits. 
            Optimize your composting process for maximum yield and quality.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Input Parameters</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Organic Waste Amount (kg)
                  </label>
                  <input
                    type="number"
                    value={organicWaste}
                    onChange={(e) => setOrganicWaste(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter waste amount"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Moisture Content (%)
                  </label>
                  <input
                    type="number"
                    value={moistureContent}
                    onChange={(e) => setMoistureContent(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter moisture content"
                    min="0"
                    max="100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Carbon:Nitrogen Ratio
                  </label>
                  <input
                    type="number"
                    value={carbonNitrogenRatio}
                    onChange={(e) => setCarbonNitrogenRatio(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter C:N ratio"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Temperature (°C)
                  </label>
                  <input
                    type="number"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter temperature"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Composting Time (days)
                  </label>
                  <input
                    type="number"
                    value={compostingTime}
                    onChange={(e) => setCompostingTime(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter composting time"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={calculateComposting}
                    className="btn btn-primary flex-1"
                  >
                    Calculate
                  </button>
                  <button
                    onClick={resetCalculator}
                    className="btn btn-outline flex-1"
                  >
                    Reset
                  </button>
                </div>

                {error && (
                  <div className="alert alert-error">
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {isCalculated && results && (
              <>
                {/* Key Results */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Compost Yield</div>
                    <div className="stat-value text-primary">{results.compostYield.toFixed(1)} kg</div>
                    <div className="stat-desc">Final product</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Volume Reduction</div>
                    <div className="stat-value text-success">{results.volumeReduction.toFixed(1)}%</div>
                    <div className="stat-desc">Waste reduction</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Carbon Reduction</div>
                    <div className="stat-value text-info">{results.carbonReduction.toFixed(1)} kg CO₂</div>
                    <div className="stat-desc">Climate impact</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Maturity Time</div>
                    <div className="stat-value text-warning">{results.maturityTime.toFixed(0)} days</div>
                    <div className="stat-desc">Processing time</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Energy Content</div>
                    <div className="stat-value text-secondary">{results.energyContent.toFixed(0)} MJ</div>
                    <div className="stat-desc">Potential energy</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Cost Savings</div>
                    <div className="stat-value text-accent">${results.costSavings.toFixed(0)}</div>
                    <div className="stat-desc">Economic benefit</div>
                  </div>
                </div>

                {/* Nutrient Content */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Nutrient Content</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-xl">
                      <div className="text-2xl font-bold text-blue-600">{results.nitrogenContent.toFixed(2)} kg</div>
                      <div className="text-sm text-gray-600">Nitrogen (N)</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-xl">
                      <div className="text-2xl font-bold text-green-600">{results.phosphorusContent.toFixed(2)} kg</div>
                      <div className="text-sm text-gray-600">Phosphorus (P)</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-xl">
                      <div className="text-2xl font-bold text-yellow-600">{results.potassiumContent.toFixed(2)} kg</div>
                      <div className="text-sm text-gray-600">Potassium (K)</div>
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Compost Quality Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Compost Quality Parameters</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : compostQualityData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={compostQualityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="parameter" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#10b981" />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>

                  {/* Process Monitoring Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Process Monitoring</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : processData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={processData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="week" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="temperature" stroke="#ef4444" name="Temperature (°C)" />
                          <Line type="monotone" dataKey="moisture" stroke="#3b82f6" name="Moisture (%)" />
                          <Line type="monotone" dataKey="ph" stroke="#10b981" name="pH" />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>
                </div>

                {/* Nutrient Composition Chart */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Nutrient Composition</h3>
                  {isChartLoading ? (
                    <div className="flex justify-center items-center h-64">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : nutrientData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={nutrientData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ nutrient, percent }) => `${nutrient} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {nutrientData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex justify-center items-center h-64 text-gray-500">
                      Click Calculate to generate chart
                    </div>
                  )}
                </div>
              </>
            )}

            {!isCalculated && (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                <div className="text-6xl mb-4">🌱</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Calculate</h3>
                <p className="text-gray-600 mb-6">
                  Enter your composting parameters and click Calculate to see detailed results, 
                  including compost quality, process monitoring, and nutrient composition.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-gray-600">Compost yield and quality</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-gray-600">Environmental benefits</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <span className="text-sm text-gray-600">Process optimization</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompostingCalculator;