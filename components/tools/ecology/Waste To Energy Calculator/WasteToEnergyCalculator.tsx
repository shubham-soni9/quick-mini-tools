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

export default function WasteToEnergyCalculator() {
  // --- State Management ---
  // Inputs
  const [wasteInput, setWasteInput] = useState<number>(1000); // tonnes/day
  const [energyContent, setEnergyContent] = useState<number>(10); // MJ/kg
  const [plantEfficiency, setPlantEfficiency] = useState<number>(25); // %

  // Outputs
  const [results, setResults] = useState({
    totalEnergyOutput: 0,
    electricityGenerated: 0,
    heatRecovered: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'energyOutput' | 'breakdown'>('energyOutput');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateWasteToEnergy = () => {
    // Validate inputs
    if (wasteInput <= 0 || energyContent <= 0 || plantEfficiency <= 0 || plantEfficiency > 100) {
      setError('All input values must be positive numbers. Plant Efficiency must be between 0 and 100%.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Convert waste input to kg/day
    const wasteInput_kg_day = wasteInput * 1000;

    // Total potential energy in waste (MJ/day)
    const potentialEnergy = wasteInput_kg_day * energyContent;

    // Actual energy output (MJ/day)
    const actualEnergyOutput = potentialEnergy * (plantEfficiency / 100);

    // Assuming 30% of actual energy output is electricity and 70% is heat (typical for combined heat and power plants)
    const electricityGenerated = actualEnergyOutput * 0.3; // MJ/day
    const heatRecovered = actualEnergyOutput * 0.7; // MJ/day

    setResults({
      totalEnergyOutput: parseFloat(actualEnergyOutput.toFixed(2)),
      electricityGenerated: parseFloat(electricityGenerated.toFixed(2)),
      heatRecovered: parseFloat(heatRecovered.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const energyOutputData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Energy Output', value: results.totalEnergyOutput }
    ];
  }, [isCalculated, results.totalEnergyOutput]);

  const breakdownData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Electricity Generated', value: results.electricityGenerated },
      { name: 'Heat Recovered', value: results.heatRecovered }
    ];
  }, [isCalculated, results.electricityGenerated, results.heatRecovered]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setWasteInput(1000);
    setEnergyContent(10);
    setPlantEfficiency(25);
    setResults({ totalEnergyOutput: 0, electricityGenerated: 0, heatRecovered: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Waste-to-Energy Parameters</h2>
            
            {/* Waste Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Input (tonnes/day)</span></label>
              <input type="number" value={wasteInput} onChange={(e) => setWasteInput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" step="1" min="0" />
              <label className="label">
                <span className="label-text-alt">Amount of waste processed by the plant per day.</span>
              </label>
            </div>
            
            {/* Energy Content of Waste */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Content of Waste (MJ/kg)</span></label>
              <input type="number" value={energyContent} onChange={(e) => setEnergyContent(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="0.1" min="0" />
               <label className="label">
                <span className="label-text-alt">Average energy released per kilogram of waste when combusted.</span>
              </label>
            </div>

            {/* Plant Conversion Efficiency */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Plant Conversion Efficiency (%)</span></label>
              <input type="number" value={plantEfficiency} onChange={(e) => setPlantEfficiency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 25" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of waste's potential energy converted into usable energy.</span>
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
                        <p>This calculator estimates the energy output from a Waste-to-Energy (WtE) plant based on the amount of waste processed, its energy content, and the plant's conversion efficiency. WtE technologies play a role in sustainable waste management by recovering energy from non-recyclable waste.</p>
                        <p>The calculation provides total energy output, and a conceptual breakdown into electricity and heat, assuming a typical combined heat and power (CHP) plant configuration.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Energy Output (MJ/day) = Waste Input (kg/day) * Energy Content (MJ/kg) * (Plant Efficiency / 100)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Electricity Generated (MJ/day) = Total Energy Output * 0.3 (Conceptual)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Heat Recovered (MJ/day) = Total Energy Output * 0.7 (Conceptual)</p>
                        <p className="text-sm text-warning mt-2">Note: This is a simplified conceptual model. Actual WtE plant performance is influenced by waste composition variability, operational conditions, and specific technology. The electricity/heat split is illustrative.</p>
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
              <button onClick={calculateWasteToEnergy} className="btn btn-primary w-full btn-lg">
                 Calculate Energy Output
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate waste-to-energy output.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Output Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Energy Output:</span>
                    <span className="font-bold text-primary">{results.totalEnergyOutput} MJ/day</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Electricity Generated:</span>
                    <span className="font-bold text-accent">{results.electricityGenerated} MJ/day</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Heat Recovered:</span>
                    <span className="font-bold text-info">{results.heatRecovered} MJ/day</span>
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
                    <a className={`tab ${activeChart === 'energyOutput' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energyOutput')}>Total Energy Output</a> 
                    <a className={`tab ${activeChart === 'breakdown' ? 'tab-active' : ''}`} onClick={() => setActiveChart('breakdown')}>Energy Breakdown</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'energyOutput' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={energyOutputData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Energy (MJ/day)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Total Energy Output" fill="hsl(var(--p))" />
                        </BarChart>
                     </ResponsiveContainer>
                  )}

                   {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={breakdownData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="Energy Output" >
                            <Cell fill="hsl(var(--su))" />
                            <Cell fill="hsl(var(--in))" />
                        </Bar>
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