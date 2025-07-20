"use client";

import { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Label
} from 'recharts';

export default function WasteGenerationCalculator() {
  // --- State Management ---
  // Inputs
  const [population, setPopulation] = useState<number>(1000); // Number of people/households
  const [wastePerCapita, setWastePerCapita] = useState<number>(1); // kg/person/day
  const [calculationPeriod, setCalculationPeriod] = useState<number>(7); // days
  const [organicWastePercentage, setOrganicWastePercentage] = useState<number>(30);
  const [paperWastePercentage, setPaperWastePercentage] = useState<number>(25);
  const [plasticWastePercentage, setPlasticWastePercentage] = useState<number>(20);
  const [glassWastePercentage, setGlassWastePercentage] = useState<number>(10);
  const [metalWastePercentage, setMetalWastePercentage] = useState<number>(5);
  const [otherWastePercentage, setOtherWastePercentage] = useState<number>(10);

  // Outputs
  const [results, setResults] = useState({
    totalWasteGenerated: 0,
    organicWasteMass: 0,
    paperWasteMass: 0,
    plasticWasteMass: 0,
    glassWasteMass: 0,
    metalWasteMass: 0,
    otherWasteMass: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'composition' | 'total'>('composition');
  const [showAbout, setShowAbout] = useState(true);
  const [wasteCompositionData, setWasteCompositionData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [totalWasteData, setTotalWasteData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateWasteGeneration = async () => {
    // Validate inputs
    if (population <= 0 || wastePerCapita <= 0 || calculationPeriod <= 0) {
      setError('Population, Waste per Capita, and Calculation Period must be positive numbers.');
      setIsCalculated(false);
      setWasteCompositionData([]);
      setTotalWasteData([]);
      setIsChartLoading(false);
      return;
    }

    const totalPercentage = organicWastePercentage + paperWastePercentage + plasticWastePercentage + glassWastePercentage + metalWastePercentage + otherWastePercentage;
    if (totalPercentage !== 100) {
      setError(`Waste composition percentages must sum to 100%. Currently: ${totalPercentage}%`);
      setIsCalculated(false);
      setWasteCompositionData([]);
      setTotalWasteData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Total waste generated (kg)
    const totalWasteGenerated = population * wastePerCapita * calculationPeriod;

    // Waste breakdown by mass (kg)
    const organicWasteMass = totalWasteGenerated * (organicWastePercentage / 100);
    const paperWasteMass = totalWasteGenerated * (paperWastePercentage / 100);
    const plasticWasteMass = totalWasteGenerated * (plasticWastePercentage / 100);
    const glassWasteMass = totalWasteGenerated * (glassWastePercentage / 100);
    const metalWasteMass = totalWasteGenerated * (metalWastePercentage / 100);
    const otherWasteMass = totalWasteGenerated * (otherWastePercentage / 100);

    setResults({
      totalWasteGenerated: parseFloat(totalWasteGenerated.toFixed(2)),
      organicWasteMass: parseFloat(organicWasteMass.toFixed(2)),
      paperWasteMass: parseFloat(paperWasteMass.toFixed(2)),
      plasticWasteMass: parseFloat(plasticWasteMass.toFixed(2)),
      glassWasteMass: parseFloat(glassWasteMass.toFixed(2)),
      metalWasteMass: parseFloat(metalWasteMass.toFixed(2)),
      otherWasteMass: parseFloat(otherWasteMass.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setWasteCompositionData([]);
    setTotalWasteData([]);

    setTimeout(() => {
      setWasteCompositionData([
        { name: 'Organic', value: parseFloat(organicWasteMass.toFixed(2)), color: '#8884d8' },
        { name: 'Paper', value: parseFloat(paperWasteMass.toFixed(2)), color: '#82ca9d' },
        { name: 'Plastic', value: parseFloat(plasticWasteMass.toFixed(2)), color: '#ffc658' },
        { name: 'Glass', value: parseFloat(glassWasteMass.toFixed(2)), color: '#ff7300' },
        { name: 'Metal', value: parseFloat(metalWasteMass.toFixed(2)), color: '#0088FE' },
        { name: 'Other', value: parseFloat(otherWasteMass.toFixed(2)), color: '#FF8042' },
      ]);
      setTotalWasteData([
        { name: 'Total Waste Generated', value: parseFloat(totalWasteGenerated.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setPopulation(1000);
    setWastePerCapita(1);
    setCalculationPeriod(7);
    setOrganicWastePercentage(30);
    setPaperWastePercentage(25);
    setPlasticWastePercentage(20);
    setGlassWastePercentage(10);
    setMetalWastePercentage(5);
    setOtherWastePercentage(10);
    setResults({
      totalWasteGenerated: 0,
      organicWasteMass: 0,
      paperWasteMass: 0,
      plasticWasteMass: 0,
      glassWasteMass: 0,
      metalWasteMass: 0,
      otherWasteMass: 0,
    });
    setIsCalculated(false);
    setError('');
    setWasteCompositionData([]);
    setTotalWasteData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Waste Generation Parameters</h2>
            
            {/* Population */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Population / Number of Households</span></label>
              <input type="number" value={population} onChange={(e) => setPopulation(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" step="1" min="1" />
              <label className="label">
                <span className="label-text-alt">Number of individuals or households generating waste.</span>
              </label>
            </div>
            
            {/* Waste Per Capita */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Generated Per Capita/Household (kg/day)</span></label>
              <input type="number" value={wastePerCapita} onChange={(e) => setWastePerCapita(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Average waste generated per person or household per day.</span>
              </label>
            </div>

            {/* Calculation Period */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Calculation Period (days)</span></label>
              <input type="number" value={calculationPeriod} onChange={(e) => setCalculationPeriod(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7 (for a week)" step="1" min="1" />
               <label className="label">
                <span className="label-text-alt">Number of days for which to calculate total waste generation.</span>
              </label>
            </div>

            <h3 className="card-title mt-4">Waste Composition (%)</h3>

            {/* Organic Waste */}
            <div className="form-control">
              <label className="label"><span className="label-text-font-medium">Organic Waste (%)</span></label>
              <input type="number" value={organicWastePercentage} onChange={(e) => setOrganicWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" step="1" min="0" max="100" />
            </div>

            {/* Paper Waste */}
            <div className="form-control">
              <label className="label"><span className="label-text-font-medium">Paper Waste (%)</span></label>
              <input type="number" value={paperWastePercentage} onChange={(e) => setPaperWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 25" step="1" min="0" max="100" />
            </div>

            {/* Plastic Waste */}
            <div className="form-control">
              <label className="label"><span className="label-text-font-medium">Plastic Waste (%)</span></label>
              <input type="number" value={plasticWastePercentage} onChange={(e) => setPlasticWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" step="1" min="0" max="100" />
            </div>

            {/* Glass Waste */}
            <div className="form-control">
              <label className="label"><span className="label-text-font-medium">Glass Waste (%)</span></label>
              <input type="number" value={glassWastePercentage} onChange={(e) => setGlassWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="1" min="0" max="100" />
            </div>

            {/* Metal Waste */}
            <div className="form-control">
              <label className="label"><span className="label-text-font-medium">Metal Waste (%)</span></label>
              <input type="number" value={metalWastePercentage} onChange={(e) => setMetalWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" step="1" min="0" max="100" />
            </div>

            {/* Other Waste */}
            <div className="form-control">
              <label className="label"><span className="label-text-font-medium">Other Waste (%)</span></label>
              <input type="number" value={otherWastePercentage} onChange={(e) => setOtherWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="1" min="0" max="100" />
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator estimates the total waste generated by a population over a specified period and breaks down the waste by composition. Understanding waste generation is crucial for effective waste management planning and promoting sustainability.</p>
                        <p>The calculation considers the number of people/households, their average waste generation rate, and the duration of the calculation period. Waste composition helps identify opportunities for recycling and waste reduction strategies.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Waste Generated (kg) = Population * Waste Per Capita (kg/day) * Calculation Period (days)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Waste Component Mass (kg) = Total Waste Generated (kg) * (Component Percentage / 100)</p>
                        <p className="text-sm text-warning mt-2">Note: This is a simplified model. Actual waste generation and composition can vary significantly based on socio-economic factors, consumption patterns, and local waste management practices. Ensure waste composition percentages sum to 100%.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWasteGeneration} className="btn btn-primary w-full btn-lg">
                 Calculate Waste Generation
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate waste generation and composition.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Waste Generation Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Waste Generated:</span>
                    <span className="font-bold text-primary">{results.totalWasteGenerated} kg</span>
                  </div>
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-2">Waste Composition by Mass:</h4>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Organic Waste:</span>
                    <span className="font-bold text-accent">{results.organicWasteMass} kg</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Paper Waste:</span>
                    <span className="font-bold text-info">{results.paperWasteMass} kg</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Plastic Waste:</span>
                    <span className="font-bold text-warning">{results.plasticWasteMass} kg</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Glass Waste:</span>
                    <span className="font-bold text-secondary">{results.glassWasteMass} kg</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Metal Waste:</span>
                    <span className="font-bold text-success">{results.metalWasteMass} kg</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Other Waste:</span>
                    <span className="font-bold text-error">{results.otherWasteMass} kg</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'composition' ? 'tab-active' : ''}`} onClick={() => setActiveChart('composition')}>Waste Composition</a> 
                    <a className={`tab ${activeChart === 'total' ? 'tab-active' : ''}`} onClick={() => setActiveChart('total')}>Total Waste</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'composition' && wasteCompositionData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                           <Pie
                              data={wasteCompositionData}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                           >
                              {wasteCompositionData.map((entry, index) => (
                                 <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                           </Pie>
                           <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg`} />
                           <Legend />
                        </PieChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'total' && totalWasteData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={totalWasteData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg`} />
                        <Bar dataKey="value" name="Total Waste Generated" barSize={40} fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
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