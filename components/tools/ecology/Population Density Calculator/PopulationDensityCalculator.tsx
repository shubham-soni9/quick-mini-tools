"use client";

import { useState, useMemo } from 'react';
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
  Cell
} from 'recharts';

export default function PopulationDensityCalculator() {
  const [population, setPopulation] = useState<number>(1000000);
  const [landArea, setLandArea] = useState<number>(1000);
  const [areaUnit, setAreaUnit] = useState<string>('km²');
  const [density, setDensity] = useState<number | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const areaUnits = [
    { value: 'km²', label: 'Square Kilometers (km²)' },
    { value: 'mi²', label: 'Square Miles (mi²)' },
    { value: 'ha', label: 'Hectares (ha)' },
    { value: 'acres', label: 'Acres' },
    { value: 'm²', label: 'Square Meters (m²)' }
  ];

  const calculateDensity = async () => {
    if (population <= 0 || landArea <= 0) {
      setError('Population and land area must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    const densityValue = population / landArea;
    setDensity(parseFloat(densityValue.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [
        { name: 'Population', value: population, color: '#10b981' },
        { name: 'Land Area', value: landArea, color: '#3b82f6' }
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setPopulation(1000000);
    setLandArea(1000);
    setAreaUnit('km²');
    setDensity(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getDensityInterpretation = (density: number, unit: string) => {
    if (unit === 'km²') {
      if (density < 10) return 'Very Low Density';
      if (density < 50) return 'Low Density';
      if (density < 100) return 'Moderate Density';
      if (density < 500) return 'High Density';
      if (density < 1000) return 'Very High Density';
      return 'Extremely High Density';
    }
    return 'Density Level';
  };

  const getDensityColor = (density: number, unit: string) => {
    if (unit === 'km²') {
      if (density < 10) return 'text-success';
      if (density < 50) return 'text-info';
      if (density < 100) return 'text-warning';
      if (density < 500) return 'text-error';
      if (density < 1000) return 'text-error';
      return 'text-error';
    }
    return 'text-primary';
  };

  const densityInterpretation = density ? getDensityInterpretation(density, areaUnit) : '';
  const densityColor = density ? getDensityColor(density, areaUnit) : '';

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Population Density Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Population Size</span>
              </label>
              <input 
                type="number" 
                value={population} 
                onChange={(e) => setPopulation(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000000" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Total number of people</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Land Area</span>
              </label>
              <input 
                type="number" 
                value={landArea} 
                onChange={(e) => setLandArea(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                step="0.01" 
                min="0.01"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Area of the region</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Area Unit</span>
              </label>
              <select 
                value={areaUnit} 
                onChange={(e) => setAreaUnit(e.target.value)} 
                className="select select-bordered w-full"
              >
                {areaUnits.map(unit => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
              </select>
              <label className="label">
                <span className="label-text-alt text-base-content/60">Unit of measurement for area</span>
              </label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Population Density Calculator determines the number of people per unit area, providing insights into spatial distribution and urbanization patterns.</p>
                        <p>Population density is a key metric for understanding resource distribution, infrastructure needs, and environmental impact.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Density = Population ÷ Land Area</p>
                        <p className="text-xs text-base-content/60">Where density is people per unit area, population is total count, and land area is the region's size.</p>
                        <p className="text-xs text-base-content/60">Common units: people/km², people/mi², people/ha</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDensity} className="btn btn-primary w-full btn-lg">
                 Calculate Population Density
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate population density</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Population Density Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Population Density:</span>
                    <span className="font-bold text-primary">{density?.toLocaleString()} people/{areaUnit}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Population:</span>
                    <span className="font-bold text-success">{population.toLocaleString()} people</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Land Area:</span>
                    <span className="font-bold text-info">{landArea.toLocaleString()} {areaUnit}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Density Level:</span>
                    <span className={`font-bold ${densityColor}`}>{densityInterpretation}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">People per Hectare:</span>
                    <span className="font-bold text-warning">
                      {areaUnit === 'ha' ? density?.toFixed(2) : 
                       areaUnit === 'km²' ? (density! / 100).toFixed(2) :
                       areaUnit === 'mi²' ? (density! / 259).toFixed(2) :
                       areaUnit === 'acres' ? (density! / 2.471).toFixed(2) :
                       areaUnit === 'm²' ? (density! * 10000).toFixed(2) : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Population vs Land Area Distribution</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value, name) => [
                          name === 'Population' ? value.toLocaleString() + ' people' : value.toLocaleString() + ' ' + areaUnit,
                          name
                        ]}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Population Density" to generate chart
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}