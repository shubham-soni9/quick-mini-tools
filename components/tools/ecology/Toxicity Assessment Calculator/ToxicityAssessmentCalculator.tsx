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

export default function ToxicityAssessmentCalculator() {
  const [exposureDose, setExposureDose] = useState<number>(0.1);
  const [referenceDose, setReferenceDose] = useState<number>(1.0);
  const [exposureDuration, setExposureDuration] = useState<number>(365);
  const [bodyWeight, setBodyWeight] = useState<number>(70);
  const [hazardQuotient, setHazardQuotient] = useState<number | null>(null);
  const [marginOfExposure, setMarginOfExposure] = useState<number | null>(null);
  const [riskLevel, setRiskLevel] = useState<string>('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{dose: number, hq: number, risk: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const toxicityCategories = [
    { value: 'acute', label: 'Acute Toxicity' },
    { value: 'chronic', label: 'Chronic Toxicity' },
    { value: 'carcinogenic', label: 'Carcinogenic' },
    { value: 'developmental', label: 'Developmental' },
    { value: 'reproductive', label: 'Reproductive' }
  ];

  const calculateToxicity = async () => {
    if (exposureDose < 0 || referenceDose <= 0 || exposureDuration <= 0 || bodyWeight <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Hazard Quotient = Exposure Dose / Reference Dose
    const hq = exposureDose / referenceDose;
    setHazardQuotient(parseFloat(hq.toFixed(3)));

    // Margin of Exposure = Reference Dose / Exposure Dose
    const moe = referenceDose / exposureDose;
    setMarginOfExposure(parseFloat(moe.toFixed(2)));

    // Risk Level Assessment
    let risk = '';
    if (hq >= 10) risk = 'Very High Risk';
    else if (hq >= 1) risk = 'High Risk';
    else if (hq >= 0.1) risk = 'Moderate Risk';
    else if (hq >= 0.01) risk = 'Low Risk';
    else risk = 'Very Low Risk';
    setRiskLevel(risk);

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let dose = 0.01; dose <= referenceDose * 2; dose += referenceDose * 0.1) {
        const hqValue = dose / referenceDose;
        let riskCategory = 'Very Low Risk';
        if (hqValue >= 10) riskCategory = 'Very High Risk';
        else if (hqValue >= 1) riskCategory = 'High Risk';
        else if (hqValue >= 0.1) riskCategory = 'Moderate Risk';
        else if (hqValue >= 0.01) riskCategory = 'Low Risk';
        
        data.push({ 
          dose: parseFloat(dose.toFixed(3)), 
          hq: parseFloat(hqValue.toFixed(3)),
          risk: riskCategory
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setExposureDose(0.1);
    setReferenceDose(1.0);
    setExposureDuration(365);
    setBodyWeight(70);
    setHazardQuotient(null);
    setMarginOfExposure(null);
    setRiskLevel('');
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getRiskColor = (hq: number) => {
    if (hq >= 10) return 'text-error';
    if (hq >= 1) return 'text-error';
    if (hq >= 0.1) return 'text-warning';
    if (hq >= 0.01) return 'text-info';
    return 'text-success';
  };

  const getRiskColorClass = hazardQuotient ? getRiskColor(hazardQuotient) : '';

  const dailyExposure = exposureDose * exposureDuration;
  const totalExposure = dailyExposure * bodyWeight;

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Toxicity Assessment Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Exposure Dose (ED)</span>
              </label>
              <input 
                type="number" 
                value={exposureDose} 
                onChange={(e) => setExposureDose(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 0.1" 
                step="0.001" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Daily exposure dose (mg/kg/day)</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Reference Dose (RfD)</span>
              </label>
              <input 
                type="number" 
                value={referenceDose} 
                onChange={(e) => setReferenceDose(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1.0" 
                step="0.001" 
                min="0.001"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Safe reference dose (mg/kg/day)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Exposure Duration</span>
              </label>
              <input 
                type="number" 
                value={exposureDuration} 
                onChange={(e) => setExposureDuration(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 365" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Duration of exposure (days)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Body Weight</span>
              </label>
              <input 
                type="number" 
                value={bodyWeight} 
                onChange={(e) => setBodyWeight(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 70" 
                step="0.1" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Body weight of exposed individual (kg)</span>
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
                        <p>The Toxicity Assessment Calculator determines the Hazard Quotient (HQ) to evaluate potential health risks from chemical exposure.</p>
                        <p>HQ compares the actual exposure dose to a safe reference dose, providing a simple risk assessment metric.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Hazard Quotient (HQ) = Exposure Dose ÷ Reference Dose</p>
                        <p className="text-xs text-base-content/60">Where HQ ≥ 1 indicates potential for adverse effects, and HQ &lt; 1 suggests unlikely adverse effects.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Margin of Exposure (MoE) = Reference Dose ÷ Exposure Dose</p>
                        <p className="text-xs text-base-content/60">Higher MoE values indicate greater safety margins.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateToxicity} className="btn btn-primary w-full btn-lg">
                 Calculate Toxicity Assessment
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate toxicity metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Toxicity Assessment Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Hazard Quotient (HQ):</span>
                    <span className="font-bold text-primary">{hazardQuotient?.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Risk Level:</span>
                    <span className={`font-bold ${getRiskColorClass}`}>{riskLevel}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Margin of Exposure (MoE):</span>
                    <span className="font-bold text-success">{marginOfExposure}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Daily Exposure:</span>
                    <span className="font-bold text-info">{dailyExposure.toFixed(2)} mg/day</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Exposure:</span>
                    <span className="font-bold text-warning">{totalExposure.toFixed(2)} mg</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Safety Assessment:</span>
                    <span className={`font-bold ${hazardQuotient! >= 1 ? 'text-error' : 'text-success'}`}>
                      {hazardQuotient! >= 1 ? 'Potential for adverse effects' : 'Unlikely to cause adverse effects'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Hazard Quotient vs Dose Relationship</h3>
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
                        dataKey="dose" 
                        label={{ value: "Exposure Dose (mg/kg/day)", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "Hazard Quotient (HQ)", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          typeof value === 'number' ? value.toFixed(3) : value,
                          name === 'hq' ? 'Hazard Quotient' : 'Risk'
                        ]}
                        labelFormatter={(label) => `Dose: ${label} mg/kg/day`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="hq" 
                        stroke="#ef4444" 
                        activeDot={{ r: 8 }}
                        strokeWidth={2}
                        name="Hazard Quotient"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Toxicity Assessment" to generate chart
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