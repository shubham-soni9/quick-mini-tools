"use client";

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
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
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface PopulationData {
  initialPopulation: number;
  growthRate: number;
  timePeriod: number;
  timeUnit: 'years' | 'months' | 'days';
  carryingCapacity?: number;
  birthRate: number;
  deathRate: number;
  immigrationRate: number;
  emigrationRate: number;
}

interface PopulationProjection {
  period: number;
  population: number;
  growth: number;
  growthRate: number;
  netMigration: number;
  naturalGrowth: number;
}

export default function PopulationGrowthCalculator() {
  const [populationData, setPopulationData] = useState<PopulationData>({
    initialPopulation: 1000000,
    growthRate: 2.5,
    timePeriod: 50,
    timeUnit: 'years',
    carryingCapacity: 5000000,
    birthRate: 15,
    deathRate: 8,
    immigrationRate: 3,
    emigrationRate: 2
  });

  const [projections, setProjections] = useState<PopulationProjection[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'projection'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'composition' | 'rates' | 'comparison'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [displayedPeriods, setDisplayedPeriods] = useState(20);

  // Calculate population growth using exponential growth model
  const calculateExponentialGrowth = (initial: number, rate: number, time: number): number => {
    return initial * Math.pow(1 + rate / 100, time);
  };

  // Calculate logistic growth with carrying capacity
  const calculateLogisticGrowth = (initial: number, rate: number, time: number, capacity: number): number => {
    const k = capacity;
    const r = rate / 100;
    const t = time;
    const N0 = initial;
    
    return k / (1 + ((k - N0) / N0) * Math.exp(-r * t));
  };

  // Calculate population projections
  const calculateProjections = () => {
    const periods = populationData.timePeriod;
    const projections: PopulationProjection[] = [];
    
    for (let i = 0; i <= periods; i++) {
      let population: number;
      
      if (populationData.carryingCapacity && populationData.carryingCapacity > 0) {
        population = calculateLogisticGrowth(
          populationData.initialPopulation,
          populationData.growthRate,
          i,
          populationData.carryingCapacity
        );
      } else {
        population = calculateExponentialGrowth(
          populationData.initialPopulation,
          populationData.growthRate,
          i
        );
      }

      const netMigration = (populationData.immigrationRate - populationData.emigrationRate) / 1000 * population;
      const naturalGrowth = (populationData.birthRate - populationData.deathRate) / 1000 * population;
      const totalGrowth = population - (i === 0 ? populationData.initialPopulation : projections[i - 1]?.population || populationData.initialPopulation);
      const growthRate = i === 0 ? 0 : ((population - (projections[i - 1]?.population || populationData.initialPopulation)) / (projections[i - 1]?.population || populationData.initialPopulation)) * 100;

      projections.push({
        period: i,
        population: Math.round(population),
        growth: Math.round(totalGrowth),
        growthRate: Math.round(growthRate * 100) / 100,
        netMigration: Math.round(netMigration),
        naturalGrowth: Math.round(naturalGrowth)
      });
    }
    
    setProjections(projections);
    setIsCalculated(true);
    setDisplayedPeriods(20);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'projection') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setPopulationData({
      initialPopulation: 0,
      growthRate: 0,
      timePeriod: 1,
      timeUnit: 'years',
      carryingCapacity: 0,
      birthRate: 0,
      deathRate: 0,
      immigrationRate: 0,
      emigrationRate: 0
    });
    setProjections([]);
    setIsCalculated(false);
    setDisplayedPeriods(20);
  };

  // Prepare data for charts
  const growthData = projections.map(proj => ({
    period: proj.period,
    population: proj.population,
    growth: proj.growth
  }));

  const compositionData = projections.length > 0 ? [
    { name: 'Initial Population', value: populationData.initialPopulation },
    { name: 'Natural Growth', value: projections[projections.length - 1]?.naturalGrowth || 0 },
    { name: 'Net Migration', value: projections[projections.length - 1]?.netMigration || 0 }
  ] : [];

  const ratesData = projections.map(proj => ({
    period: proj.period,
    growthRate: proj.growthRate,
    birthRate: populationData.birthRate,
    deathRate: populationData.deathRate,
    netMigrationRate: populationData.immigrationRate - populationData.emigrationRate
  }));

  const comparisonData = projections.map(proj => ({
    period: proj.period,
    exponential: calculateExponentialGrowth(populationData.initialPopulation, populationData.growthRate, proj.period),
    logistic: populationData.carryingCapacity ? calculateLogisticGrowth(populationData.initialPopulation, populationData.growthRate, proj.period, populationData.carryingCapacity) : 0
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Custom tooltips
  const GrowthTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Period {label}</p>
          <p className="text-sm">
            Population: <span className="font-medium">{payload[0].value?.toLocaleString()}</span>
          </p>
          {payload[1] && (
            <p className="text-sm">
              Growth: <span className="font-medium">{payload[1].value?.toLocaleString()}</span>
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const RatesTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Period {label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm">
              <span className="inline-block w-3 h-3 mr-1" style={{ backgroundColor: entry.color }}></span>
              {entry.name}: <span className="font-medium">{entry.value?.toFixed(2)}%</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Initial Population and Growth Rate */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Population</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={populationData.initialPopulation}
                    onChange={(e) => setPopulationData({ ...populationData, initialPopulation: Number(e.target.value) })}
                    placeholder="Enter initial population"
                    className="input input-bordered w-full"
                    min="1"
                    step="1000"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Starting population size
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Annual Growth Rate (%)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={populationData.growthRate}
                    onChange={(e) => setPopulationData({ ...populationData, growthRate: Number(e.target.value) })}
                    placeholder="Enter growth rate"
                    className="input input-bordered w-full"
                    min="-50"
                    max="50"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Annual population growth percentage
                  </div>
                </div>
              </div>
            </div>

            {/* Time Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Time Period</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={populationData.timePeriod}
                  onChange={(e) => setPopulationData({ ...populationData, timePeriod: Number(e.target.value) })}
                  placeholder="Enter time period"
                  className="input input-bordered flex-1"
                  min="1"
                  max="1000"
                />
                <select
                  value={populationData.timeUnit}
                  onChange={(e) => setPopulationData({ ...populationData, timeUnit: e.target.value as 'years' | 'months' | 'days' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                  <option value="days">Days</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                Projection time period
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Initial Population: ${populationData.initialPopulation.toLocaleString()}\nGrowth Rate: ${populationData.growthRate}%\nFinal Population: ${projections[projections.length - 1]?.population.toLocaleString() || 0}\nTotal Growth: ${projections[projections.length - 1]?.growth.toLocaleString() || 0}`,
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
                {/* Carrying Capacity */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Carrying Capacity (Optional)</span>
                  </label>
                  <input
                    type="number"
                    value={populationData.carryingCapacity || ''}
                    onChange={(e) => setPopulationData({ ...populationData, carryingCapacity: Number(e.target.value) || undefined })}
                    placeholder="Enter carrying capacity"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Maximum sustainable population (for logistic growth)
                  </div>
                </div>

                {/* Birth and Death Rates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Birth Rate (per 1000)</span>
                    </label>
                    <input
                      type="number"
                      value={populationData.birthRate}
                      onChange={(e) => setPopulationData({ ...populationData, birthRate: Number(e.target.value) })}
                      placeholder="Enter birth rate"
                      className="input input-bordered w-full"
                      min="0"
                      max="100"
                      step="0.1"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Death Rate (per 1000)</span>
                    </label>
                    <input
                      type="number"
                      value={populationData.deathRate}
                      onChange={(e) => setPopulationData({ ...populationData, deathRate: Number(e.target.value) })}
                      placeholder="Enter death rate"
                      className="input input-bordered w-full"
                      min="0"
                      max="100"
                      step="0.1"
                    />
                  </div>
                </div>

                {/* Migration Rates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Immigration Rate (per 1000)</span>
                    </label>
                    <input
                      type="number"
                      value={populationData.immigrationRate}
                      onChange={(e) => setPopulationData({ ...populationData, immigrationRate: Number(e.target.value) })}
                      placeholder="Enter immigration rate"
                      className="input input-bordered w-full"
                      min="0"
                      max="100"
                      step="0.1"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Emigration Rate (per 1000)</span>
                    </label>
                    <input
                      type="number"
                      value={populationData.emigrationRate}
                      onChange={(e) => setPopulationData({ ...populationData, emigrationRate: Number(e.target.value) })}
                      placeholder="Enter emigration rate"
                      className="input input-bordered w-full"
                      min="0"
                      max="100"
                      step="0.1"
                    />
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
                onClick={calculateProjections}
                className="btn btn-primary w-full btn-lg"
                disabled={populationData.initialPopulation <= 0 || populationData.timePeriod <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Calculate Projection
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter population data and click Calculate to see projections
                </p>
              )}
            </div>
          </div>

          {/* Population Summary - Only show when calculated */}
          {isCalculated && projections.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Population Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Population:</span>
                    <span className="font-bold text-lg text-primary">{populationData.initialPopulation.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Population:</span>
                    <span className="font-semibold">{projections[projections.length - 1].population.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Growth:</span>
                    <span className="font-semibold text-success">{projections[projections.length - 1].growth.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Growth Rate:</span>
                    <span className="font-semibold text-warning">{projections[projections.length - 1].growthRate}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Natural Growth:</span>
                    <span className="font-semibold">{projections[projections.length - 1].naturalGrowth.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Net Migration:</span>
                    <span className="font-semibold">{projections[projections.length - 1].netMigration.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time Period:</span>
                    <span className="font-semibold">
                      {populationData.timePeriod} {populationData.timeUnit}
                      {populationData.timePeriod > 1 ? 's' : ''}
                    </span>
                  </div>
                  {populationData.carryingCapacity && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Carrying Capacity:</span>
                      <span className="font-semibold">{populationData.carryingCapacity.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && projections.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('growth')}
                      className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Growth
                    </button>
                    <button
                      onClick={() => setActiveChart('composition')}
                      className={`btn btn-xs ${activeChart === 'composition' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Composition
                    </button>
                    <button
                      onClick={() => setActiveChart('rates')}
                      className={`btn btn-xs ${activeChart === 'rates' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Rates
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'growth' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={growthData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                        />
                        <Tooltip content={<GrowthTooltip />} />
                        <Legend />
                        <Line type="monotone" dataKey="population" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="growth" stroke="#82ca9d" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'composition' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={compositionData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {compositionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [value?.toLocaleString(), '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'rates' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={ratesData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis />
                        <Tooltip content={<RatesTooltip />} />
                        <Area type="monotone" dataKey="growthRate" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="birthRate" stackId="2" stroke="#00C49F" fill="#00C49F" />
                        <Area type="monotone" dataKey="deathRate" stackId="2" stroke="#FFBB28" fill="#FFBB28" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && populationData.carryingCapacity && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={comparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                        />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="exponential" stroke="#8884d8" strokeWidth={2} dot={false} name="Exponential" />
                        <Line type="monotone" dataKey="logistic" stroke="#82ca9d" strokeWidth={2} dot={false} name="Logistic" />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Population Projections Table */}
      {isCalculated && projections.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Population Projections</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Population</th>
                    <th>Growth</th>
                    <th>Growth Rate (%)</th>
                    <th>Natural Growth</th>
                    <th>Net Migration</th>
                  </tr>
                </thead>
                <tbody>
                  {projections.slice(0, displayedPeriods).map((proj) => (
                    <tr key={proj.period}>
                      <td className="font-mono">{proj.period}</td>
                      <td className="font-mono">{proj.population.toLocaleString()}</td>
                      <td className="font-mono">{proj.growth.toLocaleString()}</td>
                      <td className="font-mono">{proj.growthRate}%</td>
                      <td className="font-mono">{proj.naturalGrowth.toLocaleString()}</td>
                      <td className="font-mono">{proj.netMigration.toLocaleString()}</td>
                    </tr>
                  ))}
                  {projections.length > displayedPeriods && (
                    <tr>
                      <td colSpan={6} className="text-center text-base-content/60">
                        ... and {projections.length - displayedPeriods} more periods
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {projections.length > displayedPeriods ? (
                <button
                  onClick={() => setDisplayedPeriods(Math.min(displayedPeriods + 20, projections.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(20, projections.length - displayedPeriods)} More Periods
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {projections.length} periods displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
