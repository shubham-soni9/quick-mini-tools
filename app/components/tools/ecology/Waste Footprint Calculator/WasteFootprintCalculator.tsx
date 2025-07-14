"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Label
} from 'recharts';

export default function WasteFootprintCalculator() {
  // --- State Management ---
  // Inputs
  const [weeklyWasteGenerated, setWeeklyWasteGenerated] = useState<number>(10); // kg/week
  const [recyclingRate, setRecyclingRate] = useState<number>(30); // %
  const [compostingRate, setCompostingRate] = useState<number>(10); // %
  const [dietType, setDietType] = useState<string>('average'); // meat_heavy, average, vegetarian, vegan
  const [consumptionLevel, setConsumptionLevel] = useState<string>('medium'); // high, medium, low

  // Outputs
  const [results, setResults] = useState({
    totalWasteFootprint: 0,
    landfillWaste: 0,
    divertedWaste: 0,
    wasteFootprintCategory: 'Medium',
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'wasteBreakdown' | 'footprintImpact'>('wasteBreakdown');
  const [showAbout, setShowAbout] = useState(true);

  // --- Constants for Conceptual Calculation ---
  const CO2E_PER_KG_LANDFILL_WASTE = 2; // Conceptual kg CO2e per kg of landfill waste (due to methane)
  const DIET_CO2E_ANNUAL: { [key: string]: number } = {
    meat_heavy: 1500, // kg CO2e/year
    average: 1000,
    vegetarian: 700,
    vegan: 500,
  };
  const CONSUMPTION_CO2E_ANNUAL: { [key: string]: number } = {
    high: 1200, // kg CO2e/year from product lifecycle, packaging, etc.
    medium: 800,
    low: 400,
  };

  // --- Calculation Logic (Simplified for Demonstration) ---
  const calculateWasteFootprint = () => {
    // Validate inputs
    if (weeklyWasteGenerated < 0 || recyclingRate < 0 || recyclingRate > 100 ||
        compostingRate < 0 || compostingRate > 100) {
      setError('Please enter valid non-negative numbers. Percentages should be between 0 and 100.');
      setIsCalculated(false);
      return;
    }
    if (recyclingRate + compostingRate > 100) {
        setError('Recycling Rate and Composting Rate cannot sum to more than 100%.');
        setIsCalculated(false);
        return;
    }
    setError('');

    // Calculate landfill and diverted waste
    const nonDivertedPercentage = 100 - recyclingRate - compostingRate;
    const landfillWaste = weeklyWasteGenerated * (nonDivertedPercentage / 100);
    const divertedWaste = weeklyWasteGenerated - landfillWaste;

    // Calculate CO2e from landfill waste (annualized)
    const landfillCO2e = landfillWaste * 52 * CO2E_PER_KG_LANDFILL_WASTE; // 52 weeks in a year

    // Add CO2e from diet and consumption
    const dietCO2e = DIET_CO2E_ANNUAL[dietType] || 0;
    const consumptionCO2e = CONSUMPTION_CO2E_ANNUAL[consumptionLevel] || 0;

    const totalWasteFootprint = landfillCO2e + dietCO2e + consumptionCO2e;

    let wasteFootprintCategory = 'Low';
    if (totalWasteFootprint >= 2000) {
      wasteFootprintCategory = 'High';
    } else if (totalWasteFootprint >= 1000) {
      wasteFootprintCategory = 'Medium';
    }

    setResults({
      totalWasteFootprint: parseFloat(totalWasteFootprint.toFixed(2)),
      landfillWaste: parseFloat(landfillWaste.toFixed(2)),
      divertedWaste: parseFloat(divertedWaste.toFixed(2)),
      wasteFootprintCategory: wasteFootprintCategory,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const wasteBreakdownData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Landfill Waste', value: results.landfillWaste },
      { name: 'Diverted Waste', value: results.divertedWaste }
    ];
  }, [isCalculated, results.landfillWaste, results.divertedWaste]);

  const footprintImpactData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Waste Footprint', value: results.totalWasteFootprint }
    ];
  }, [isCalculated, results.totalWasteFootprint]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setWeeklyWasteGenerated(10);
    setRecyclingRate(30);
    setCompostingRate(10);
    setDietType('average');
    setConsumptionLevel('medium');
    setResults({ totalWasteFootprint: 0, landfillWaste: 0, divertedWaste: 0, wasteFootprintCategory: 'Medium' });
    setIsCalculated(false);
    setError('');
  };

  const getFootprintColor = (category: string) => {
    switch (category) {
      case 'High': return 'text-error';
      case 'Medium': return 'text-warning';
      case 'Low': return 'text-success';
      default: return 'text-base-content';
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Waste & Lifestyle Parameters</h2>
            
            {/* Weekly Waste Generated */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Weekly Waste Generated (kg)</span></label>
              <input type="number" value={weeklyWasteGenerated} onChange={(e) => setWeeklyWasteGenerated(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="0.1" min="0" />
              <label className="label">
                <span className="label-text-alt">Total mass of waste generated per week before recycling/composting.</span>
              </label>
            </div>
            
            {/* Recycling Rate */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Recycling Rate (%)</span></label>
              <input type="number" value={recyclingRate} onChange={(e) => setRecyclingRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of waste diverted to recycling.</span>
              </label>
            </div>

            {/* Composting Rate */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Composting Rate (%)</span></label>
              <input type="number" value={compostingRate} onChange={(e) => setCompostingRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of waste diverted to composting.</span>
              </label>
            </div>

            {/* Diet Type */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Diet Type</span></label>
              <select value={dietType} onChange={(e) => setDietType(e.target.value)} className="select select-bordered w-full">
                <option value="meat_heavy">Meat Heavy</option>
                <option value="average">Average</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
              </select>
               <label className="label">
                <span className="label-text-alt">Your typical dietary habits (influences food-related waste footprint).</span>
              </label>
            </div>

            {/* Consumption Level */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Consumption Level</span></label>
              <select value={consumptionLevel} onChange={(e) => setConsumptionLevel(e.target.value)} className="select select-bordered w-full">
                <option value="high">High (frequent new purchases, disposables)</option>
                <option value="medium">Medium (balanced)</option>
                <option value="low">Low (minimal new purchases, reusables)</option>
              </select>
               <label className="label">
                <span className="label-text-alt">Your general consumption habits (influences product/packaging waste footprint).</span>
              </label>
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
                        <p>This calculator provides a simplified conceptual estimate of your waste footprint, expressed in terms of CO2 equivalent emissions. It considers direct waste generation, recycling/composting efforts, and indirect impacts from diet and consumption habits.</p>
                        <p>A waste footprint is a measure of the environmental impact associated with the waste we generate, including greenhouse gas emissions from landfills and the energy/resources consumed in producing and disposing of goods.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Landfill Waste (kg/week) = Weekly Waste Generated * (1 - (Recycling Rate + Composting Rate) / 100)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Waste Footprint (kg CO2e/year) = (Landfill Waste * 52 * 2) + Diet CO2e + Consumption CO2e</p>
                        <p className="text-sm text-warning mt-2">Note: This is a highly simplified conceptual model for educational purposes. Actual waste footprint calculation is complex and requires detailed life cycle assessments. The CO2e values are illustrative estimates.</p>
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
              <button onClick={calculateWasteFootprint} className="btn btn-primary w-full btn-lg">
                 Calculate Waste Footprint
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate your waste footprint.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Your Estimated Waste Footprint</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Waste Footprint:</span>
                    <span className="font-bold text-primary">{results.totalWasteFootprint} kg CO2e/year</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Landfill Waste:</span>
                    <span className="font-bold text-accent">{results.landfillWaste} kg/week</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Diverted Waste:</span>
                    <span className="font-bold text-info">{results.divertedWaste} kg/week</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Footprint Category:</span>
                    <span className={`font-bold ${getFootprintColor(results.wasteFootprintCategory)}`}>{results.wasteFootprintCategory}</span>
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
                    <a className={`tab ${activeChart === 'wasteBreakdown' ? 'tab-active' : ''}`} onClick={() => setActiveChart('wasteBreakdown')}>Waste Breakdown</a> 
                    <a className={`tab ${activeChart === 'footprintImpact' ? 'tab-active' : ''}`} onClick={() => setActiveChart('footprintImpact')}>Footprint Impact</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'wasteBreakdown' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={wasteBreakdownData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Mass (kg/week)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg`} />
                           <Legend />
                           <Bar dataKey="value" name="Waste Mass" >
                               <Cell fill="hsl(var(--er))" />
                               <Cell fill="hsl(var(--su))" />
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  )}

                   {activeChart === 'footprintImpact' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={footprintImpactData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg CO2e`} />
                        <Bar dataKey="value" name="Total Waste Footprint" barSize={40} fill="hsl(var(--p))" />
                      </BarChart>
                    </ResponsiveContainer>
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