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

export default function ProtectedAreaCalculator() {
  const [totalSpecies, setTotalSpecies] = useState<number>(1000);
  const [targetProtectionPercentage, setTargetProtectionPercentage] = useState<number>(30);
  const [totalRegionArea, setTotalRegionArea] = useState<number>(10000);
  const [areaUnit, setAreaUnit] = useState<string>('km²');
  const [biodiversityLevel, setBiodiversityLevel] = useState<number>(7);
  const [threatLevel, setThreatLevel] = useState<number>(5);
  const [requiredProtectedArea, setRequiredProtectedArea] = useState<number | null>(null);
  const [protectedSpeciesCount, setProtectedSpeciesCount] = useState<number | null>(null);
  const [protectionEfficiency, setProtectionEfficiency] = useState<number | null>(null);
  const [conservationPriority, setConservationPriority] = useState<string>('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{percentage: number, area: number, species: number, efficiency: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const areaUnits = [
    { value: 'km²', label: 'Square Kilometers (km²)' },
    { value: 'mi²', label: 'Square Miles (mi²)' },
    { value: 'ha', label: 'Hectares (ha)' },
    { value: 'acres', label: 'Acres' },
    { value: 'm²', label: 'Square Meters (m²)' }
  ];

  const protectionCategories = [
    { value: 'strict', label: 'Strict Nature Reserve' },
    { value: 'wilderness', label: 'Wilderness Area' },
    { value: 'national_park', label: 'National Park' },
    { value: 'habitat', label: 'Habitat/Species Management' },
    { value: 'landscape', label: 'Protected Landscape/Seascape' }
  ];

  const calculateProtectedArea = async () => {
    if (totalSpecies <= 0 || targetProtectionPercentage < 0 || targetProtectionPercentage > 100 || totalRegionArea <= 0 || biodiversityLevel < 1 || biodiversityLevel > 10 || threatLevel < 1 || threatLevel > 10) {
      setError('All input values must be valid. Species and area must be positive, percentage 0-100, and levels 1-10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Calculate required protected area
    const calculatedArea = totalRegionArea * (targetProtectionPercentage / 100);
    setRequiredProtectedArea(parseFloat(calculatedArea.toFixed(2)));

    // Calculate protected species count
    const calculatedSpecies = totalSpecies * (targetProtectionPercentage / 100);
    setProtectedSpeciesCount(parseFloat(calculatedSpecies.toFixed(0)));

    // Calculate protection efficiency based on biodiversity and threat levels
    const efficiency = Math.min(100, (biodiversityLevel * 10) - (threatLevel * 5) + 50);
    setProtectionEfficiency(parseFloat(efficiency.toFixed(1)));

    // Determine conservation priority
    let priority = '';
    if (biodiversityLevel >= 8 && threatLevel >= 7) priority = 'Very High Priority';
    else if (biodiversityLevel >= 6 && threatLevel >= 5) priority = 'High Priority';
    else if (biodiversityLevel >= 4 && threatLevel >= 3) priority = 'Moderate Priority';
    else if (biodiversityLevel >= 2 && threatLevel >= 1) priority = 'Low Priority';
    else priority = 'Minimal Priority';
    setConservationPriority(priority);

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let p = 5; p <= 100; p += 5) {
        const area = totalRegionArea * (p / 100);
        const species = totalSpecies * (p / 100);
        const eff = Math.min(100, (biodiversityLevel * 10) - (threatLevel * 5) + 50);
        
        data.push({ 
          percentage: p, 
          area: parseFloat(area.toFixed(0)),
          species: parseFloat(species.toFixed(0)),
          efficiency: parseFloat(eff.toFixed(1))
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setTotalSpecies(1000);
    setTargetProtectionPercentage(30);
    setTotalRegionArea(10000);
    setAreaUnit('km²');
    setBiodiversityLevel(7);
    setThreatLevel(5);
    setRequiredProtectedArea(null);
    setProtectedSpeciesCount(null);
    setProtectionEfficiency(null);
    setConservationPriority('');
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getPriorityColor = (priority: string) => {
    if (priority.includes('Very High')) return 'text-error';
    if (priority.includes('High')) return 'text-error';
    if (priority.includes('Moderate')) return 'text-warning';
    if (priority.includes('Low')) return 'text-info';
    return 'text-success';
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 80) return 'text-success';
    if (efficiency >= 60) return 'text-info';
    if (efficiency >= 40) return 'text-warning';
    return 'text-error';
  };

  const priorityColor = conservationPriority ? getPriorityColor(conservationPriority) : '';
  const efficiencyColor = protectionEfficiency ? getEfficiencyColor(protectionEfficiency) : '';

  const remainingArea = totalRegionArea - (requiredProtectedArea || 0);
  const unprotectedSpecies = totalSpecies - (protectedSpeciesCount || 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Protected Area Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Total Species in Region</span>
              </label>
              <input 
                type="number" 
                value={totalSpecies} 
                onChange={(e) => setTotalSpecies(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Total number of species in the region</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Target Protection Percentage</span>
              </label>
              <input 
                type="number" 
                value={targetProtectionPercentage} 
                onChange={(e) => setTargetProtectionPercentage(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 30" 
                min="0" 
                max="100"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Percentage of area to protect (0-100%)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Total Region Area</span>
              </label>
              <input 
                type="number" 
                value={totalRegionArea} 
                onChange={(e) => setTotalRegionArea(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10000" 
                step="0.01" 
                min="0.01"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Total area of the region</span>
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

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Biodiversity Level (1-10)</span>
              </label>
              <input 
                type="number" 
                value={biodiversityLevel} 
                onChange={(e) => setBiodiversityLevel(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 7" 
                min="1" 
                max="10"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Biodiversity richness (1=Low, 10=Very High)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Threat Level (1-10)</span>
              </label>
              <input 
                type="number" 
                value={threatLevel} 
                onChange={(e) => setThreatLevel(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5" 
                min="1" 
                max="10"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Conservation threat level (1=Low, 10=Very High)</span>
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
                        <p>The Protected Area Calculator determines the required area and species count for conservation based on target protection percentages and biodiversity assessments.</p>
                        <p>Protected areas are essential for biodiversity conservation, ecosystem services, and climate change mitigation.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Protected Area = Total Area × (Protection Percentage ÷ 100)</p>
                        <p className="text-xs text-base-content/60">Where protection percentage determines the fraction of total area to be conserved.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Protected Species = Total Species × (Protection Percentage ÷ 100)</p>
                        <p className="text-xs text-base-content/60">Estimated species count that would be protected under the designated area.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateProtectedArea} className="btn btn-primary w-full btn-lg">
                 Calculate Protected Area
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate protected area requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Protected Area Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Required Protected Area:</span>
                    <span className="font-bold text-primary">{requiredProtectedArea?.toLocaleString()} {areaUnit}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Protected Species Count:</span>
                    <span className="font-bold text-success">{protectedSpeciesCount?.toLocaleString()} species</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Protection Efficiency:</span>
                    <span className={`font-bold ${efficiencyColor}`}>{protectionEfficiency}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Conservation Priority:</span>
                    <span className={`font-bold ${priorityColor}`}>{conservationPriority}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Remaining Area:</span>
                    <span className="font-bold text-info">{remainingArea.toLocaleString()} {areaUnit}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Unprotected Species:</span>
                    <span className="font-bold text-warning">{unprotectedSpecies.toLocaleString()} species</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Protection vs Percentage Relationship</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="percentage" 
                        label={{ value: "Protection Percentage (%)", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "Area (" + areaUnit + ")", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          typeof value === 'number' ? value.toLocaleString() : value,
                          name === 'area' ? 'Area' : name === 'species' ? 'Species' : 'Efficiency'
                        ]}
                        labelFormatter={(label) => `${label}% Protection`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="area" 
                        stroke="#3B82F6" 
                        activeDot={{ r: 8 }}
                        strokeWidth={2}
                        name="Protected Area"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="species" 
                        stroke="#10B981" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="Protected Species"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Protected Area" to generate chart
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