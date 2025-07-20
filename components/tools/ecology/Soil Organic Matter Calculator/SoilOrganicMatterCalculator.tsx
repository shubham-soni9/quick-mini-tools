"use client";

import { useState } from 'react';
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

export default function SoilOrganicMatterCalculator() {
  // --- State Management ---
  // Inputs
  const [organicCarbonPercentage, setOrganicCarbonPercentage] = useState<number>(2); // %
  const [bulkDensity, setBulkDensity] = useState<number>(1.3); // g/cm³
  const [soilDepth, setSoilDepth] = useState<number>(30); // cm

  // Outputs
  const [results, setResults] = useState({
    soilOrganicMatterPercentage: 0,
    organicCarbonStorage: 0,
    soilOrganicMatterStorage: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'percentage' | 'storage'>('percentage');
  const [showAbout, setShowAbout] = useState(true);
  const [percentageData, setPercentageData] = useState<Array<{name: string, value: number}>>([]);
  const [storageData, setStorageData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateSOM = async () => {
    // Validate inputs
    if (organicCarbonPercentage <= 0 || bulkDensity <= 0 || soilDepth <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setPercentageData([]);
      setStorageData([]);
      setIsChartLoading(false);
      return;
    }
    if (organicCarbonPercentage > 100) {
        setError('Organic Carbon Percentage cannot exceed 100%.');
        setIsCalculated(false);
        setPercentageData([]);
        setStorageData([]);
        setIsChartLoading(false);
        return;
    }
    setError('');

    // Convert Organic Carbon to Soil Organic Matter (Van Bemmelen factor: 1.724)
    const somPercentage = organicCarbonPercentage * 1.724;

    // Calculate Soil Mass per Hectare (tonnes/ha)
    // Assuming bulkDensity in g/cm³, soilDepth in cm
    // 1 hectare = 10,000 m² = 10^8 cm²
    // Soil Mass (kg/cm²) = bulkDensity (g/cm³) * soilDepth (cm) / 1000 (g/kg)
    // Soil Mass (kg/m²) = bulkDensity (g/cm³) * soilDepth (cm) * 10 (conversion factor)
    // Soil Mass (tonnes/ha) = bulkDensity (g/cm³) * soilDepth (cm) * 100 (conversion factor)
    const soilMassPerHectare = bulkDensity * soilDepth * 100; // tonnes/ha

    // Calculate Organic Carbon Storage (tonnes/ha)
    const ocStorage = soilMassPerHectare * (organicCarbonPercentage / 100);

    // Calculate Soil Organic Matter Storage (tonnes/ha)
    const somStorage = soilMassPerHectare * (somPercentage / 100);

    setResults({
      soilOrganicMatterPercentage: parseFloat(somPercentage.toFixed(2)),
      organicCarbonStorage: parseFloat(ocStorage.toFixed(2)),
      soilOrganicMatterStorage: parseFloat(somStorage.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setPercentageData([]);
    setStorageData([]);

    setTimeout(() => {
      setPercentageData([
        { name: 'Organic Carbon', value: organicCarbonPercentage },
        { name: 'Soil Organic Matter', value: parseFloat(somPercentage.toFixed(2)) }
      ]);
      setStorageData([
        { name: 'Organic Carbon Storage', value: parseFloat(ocStorage.toFixed(2)) },
        { name: 'Soil Organic Matter Storage', value: parseFloat(somStorage.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setOrganicCarbonPercentage(2);
    setBulkDensity(1.3);
    setSoilDepth(30);
    setResults({ soilOrganicMatterPercentage: 0, organicCarbonStorage: 0, soilOrganicMatterStorage: 0 });
    setIsCalculated(false);
    setError('');
    setPercentageData([]);
    setStorageData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Soil Parameters</h2>
            
            {/* Organic Carbon Percentage */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Organic Carbon Percentage (%)</span></label>
              <input type="number" value={organicCarbonPercentage} onChange={(e) => setOrganicCarbonPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" step="0.1" min="0" max="100" />
              <label className="label">
                <span className="label-text-alt">Percentage of organic carbon in the soil (from lab analysis).</span>
              </label>
            </div>
            
            {/* Bulk Density */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Bulk Density (g/cm³)</span></label>
              <input type="number" value={bulkDensity} onChange={(e) => setBulkDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.3" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Mass of dry soil per unit volume (e.g., 1.3 g/cm³ for loam).</span>
              </label>
            </div>

            {/* Soil Depth */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Depth (cm)</span></label>
              <input type="number" value={soilDepth} onChange={(e) => setSoilDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" step="1" min="0" />
               <label className="label">
                <span className="label-text-alt">Depth of the soil layer being analyzed.</span>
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
                        <p>This calculator estimates Soil Organic Matter (SOM) percentage and the amount of organic carbon and soil organic matter stored in a given soil volume (per hectare).</p>
                        <p>Soil organic matter is a crucial component of healthy soils, influencing soil structure, water retention, nutrient availability, and carbon sequestration. Organic carbon is a key component of SOM.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Soil Organic Matter (%) = Organic Carbon (%) * 1.724 (Van Bemmelen factor)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Soil Mass (tonnes/ha) = Bulk Density (g/cm³) * Soil Depth (cm) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Organic Carbon Storage (tonnes/ha) = Soil Mass (tonnes/ha) * (Organic Carbon (%) / 100)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Soil Organic Matter Storage (tonnes/ha) = Soil Mass (tonnes/ha) * (Soil Organic Matter (%) / 100)</p>
                        <p className="text-sm text-warning mt-2">Note: The Van Bemmelen factor (1.724) is an average and can vary. For precise measurements, laboratory analysis is recommended.</p>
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
              <button onClick={calculateSOM} className="btn btn-primary w-full btn-lg">
                 Calculate Soil Organic Matter
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate soil organic matter and carbon storage.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Soil Organic Matter Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Soil Organic Matter:</span>
                    <span className="font-bold text-primary">{results.soilOrganicMatterPercentage}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Organic Carbon Storage:</span>
                    <span className="font-bold text-accent">{results.organicCarbonStorage} tonnes/ha</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Soil Organic Matter Storage:</span>
                    <span className="font-bold text-info">{results.soilOrganicMatterStorage} tonnes/ha</span>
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
                    <a className={`tab ${activeChart === 'percentage' ? 'tab-active' : ''}`} onClick={() => setActiveChart('percentage')}>Percentage</a> 
                    <a className={`tab ${activeChart === 'storage' ? 'tab-active' : ''}`} onClick={() => setActiveChart('storage')}>Storage</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'percentage' && percentageData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={percentageData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis domain={[0, (dataMax: number) => Math.max(dataMax * 1.2, 10)]}>
                               <Label value="Percentage (%)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Percentage" >
                               <Cell fill="hsl(var(--p))" />
                               <Cell fill="hsl(var(--ac))" />
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'storage' && storageData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={storageData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="Storage" >
                            <Cell fill="hsl(var(--su))" />
                            <Cell fill="hsl(var(--in))" />
                        </Bar>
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