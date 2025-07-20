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

export default function SoilMoistureCalculator() {
  // --- State Management ---
  // Inputs
  const [wetSoilWeight, setWetSoilWeight] = useState<number>(150); // grams
  const [drySoilWeight, setDrySoilWeight] = useState<number>(120); // grams
  const [bulkDensity, setBulkDensity] = useState<number>(1.3); // g/cm³
  const [fieldCapacity, setFieldCapacity] = useState<number>(25); // gravimetric %
  const [wiltingPoint, setWiltingPoint] = useState<number>(10); // gravimetric %
  const [soilDepth, setSoilDepth] = useState<number>(30); // cm

  // Outputs
  const [results, setResults] = useState({
    gravimetricMoisture: 0,
    volumetricMoisture: 0,
    plantAvailableWater: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'moisture' | 'paw'>('moisture');
  const [showAbout, setShowAbout] = useState(true);
  const [moistureData, setMoistureData] = useState<Array<{name: string, value: number}>>([]);
  const [pawData, setPawData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateSoilMoisture = async () => {
    // Validate inputs
    if (wetSoilWeight <= 0 || drySoilWeight <= 0 || bulkDensity <= 0 || fieldCapacity < 0 || wiltingPoint < 0 || soilDepth <= 0) {
      setError('All input values must be positive numbers. Field Capacity and Wilting Point can be zero.');
      setIsCalculated(false);
      setMoistureData([]);
      setPawData([]);
      setIsChartLoading(false);
      return;
    }
    if (drySoilWeight >= wetSoilWeight) {
      setError('Dry Soil Weight must be less than Wet Soil Weight.');
      setIsCalculated(false);
      setMoistureData([]);
      setPawData([]);
      setIsChartLoading(false);
      return;
    }
    if (wiltingPoint >= fieldCapacity) {
        setError('Wilting Point must be less than Field Capacity.');
        setIsCalculated(false);
        setMoistureData([]);
        setPawData([]);
        setIsChartLoading(false);
        return;
    }
    setError('');

    // Gravimetric Soil Moisture Content (%)
    const gravimetricMoisture = ((wetSoilWeight - drySoilWeight) / drySoilWeight) * 100;

    // Volumetric Soil Moisture Content (%)
    // Assuming water density is 1 g/cm³
    const volumetricMoisture = (gravimetricMoisture / 100) * bulkDensity * 100; // Convert to percentage

    // Plant Available Water (PAW) in mm
    // PAW = (Field Capacity (gravimetric) - Wilting Point (gravimetric)) * Bulk Density * Soil Depth / 100 (to convert % to decimal)
    const plantAvailableWater = ((fieldCapacity - wiltingPoint) / 100) * bulkDensity * soilDepth * 10; // Convert cm to mm

    setResults({
      gravimetricMoisture: parseFloat(gravimetricMoisture.toFixed(2)),
      volumetricMoisture: parseFloat(volumetricMoisture.toFixed(2)),
      plantAvailableWater: parseFloat(plantAvailableWater.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setMoistureData([]);
    setPawData([]);

    setTimeout(() => {
      setMoistureData([
        { name: 'Gravimetric Moisture', value: parseFloat(gravimetricMoisture.toFixed(2)) },
        { name: 'Volumetric Moisture', value: parseFloat(volumetricMoisture.toFixed(2)) }
      ]);
      setPawData([
        { name: 'Plant Available Water', value: parseFloat(plantAvailableWater.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setWetSoilWeight(150);
    setDrySoilWeight(120);
    setBulkDensity(1.3);
    setFieldCapacity(25);
    setWiltingPoint(10);
    setSoilDepth(30);
    setResults({ gravimetricMoisture: 0, volumetricMoisture: 0, plantAvailableWater: 0 });
    setIsCalculated(false);
    setError('');
    setMoistureData([]);
    setPawData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Soil Sample Parameters</h2>
            
            {/* Wet Soil Weight */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wet Soil Weight (g)</span></label>
              <input type="number" value={wetSoilWeight} onChange={(e) => setWetSoilWeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 150" step="1" min="0" />
              <label className="label">
                <span className="label-text-alt">Weight of the soil sample before drying.</span>
              </label>
            </div>
            
            {/* Dry Soil Weight */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dry Soil Weight (g)</span></label>
              <input type="number" value={drySoilWeight} onChange={(e) => setDrySoilWeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 120" step="1" min="0" />
               <label className="label">
                <span className="label-text-alt">Weight of the soil sample after oven-drying.</span>
              </label>
            </div>

            {/* Bulk Density */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Bulk Density (g/cm³)</span></label>
              <input type="number" value={bulkDensity} onChange={(e) => setBulkDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.3" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Mass of dry soil per unit volume (including pore space).</span>
              </label>
            </div>

            <h3 className="card-title mt-4">Water Holding Capacity Parameters</h3>

            {/* Field Capacity */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Field Capacity (gravimetric %)</span></label>
              <input type="number" value={fieldCapacity} onChange={(e) => setFieldCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 25" step="0.1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Moisture content after excess water has drained away.</span>
              </label>
            </div>

            {/* Wilting Point */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wilting Point (gravimetric %)</span></label>
              <input type="number" value={wiltingPoint} onChange={(e) => setWiltingPoint(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="0.1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Moisture content at which plants permanently wilt.</span>
              </label>
            </div>

            {/* Soil Depth */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Depth (cm)</span></label>
              <input type="number" value={soilDepth} onChange={(e) => setSoilDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" step="1" min="0" />
               <label className="label">
                <span className="label-text-alt">Depth of the soil layer for which to calculate Plant Available Water.</span>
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
                        <p>This calculator determines soil moisture content (gravimetric and volumetric) and estimates Plant Available Water (PAW) based on soil sample weights, bulk density, and water holding capacities.</p>
                        <p>Understanding soil moisture is crucial for irrigation scheduling, crop management, and hydrological modeling. PAW is the water held in the soil between field capacity and wilting point, which plants can access.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Gravimetric Moisture (%) = ((Wet Soil Weight - Dry Soil Weight) / Dry Soil Weight) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volumetric Moisture (%) = (Gravimetric Moisture / 100) * Bulk Density * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Plant Available Water (mm) = ((Field Capacity - Wilting Point) / 100) * Bulk Density * Soil Depth * 10</p>
                        <p className="text-sm text-warning mt-2">Note: These calculations assume water density of 1 g/cm³. Accurate field capacity and wilting point values are crucial for reliable PAW estimates.</p>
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
              <button onClick={calculateSoilMoisture} className="btn btn-primary w-full btn-lg">
                 Calculate Soil Moisture
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate soil moisture and plant available water.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Soil Moisture Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Gravimetric Moisture:</span>
                    <span className="font-bold text-primary">{results.gravimetricMoisture}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volumetric Moisture:</span>
                    <span className="font-bold text-accent">{results.volumetricMoisture}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Plant Available Water (PAW):</span>
                    <span className="font-bold text-info">{results.plantAvailableWater} mm</span>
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
                    <a className={`tab ${activeChart === 'moisture' ? 'tab-active' : ''}`} onClick={() => setActiveChart('moisture')}>Moisture Content</a> 
                    <a className={`tab ${activeChart === 'paw' ? 'tab-active' : ''}`} onClick={() => setActiveChart('paw')}>Plant Available Water</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'moisture' && moistureData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={moistureData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis domain={[0, 100]}>
                               <Label value="Moisture (%)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Moisture Content" >
                               <Cell fill="hsl(var(--p))" />
                               <Cell fill="hsl(var(--ac))" />
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'paw' && pawData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={pawData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="Plant Available Water" barSize={40} fill="hsl(var(--su))" />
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