"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

interface HydrogenIonData {
  pH: number;
  hydrogenIonConcentration: number;
  hydroxideIonConcentration: number;
  pOH: number;
  isAcidic: boolean;
  isBasic: boolean;
  isNeutral: boolean;
}

export default function HydrogenIonConcentrationCalculator() {
  const [hydrogenIonData, setHydrogenIonData] = useState<HydrogenIonData>({
    pH: 7,
    hydrogenIonConcentration: 1e-7,
    hydroxideIonConcentration: 1e-7,
    pOH: 7,
    isAcidic: false,
    isBasic: false,
    isNeutral: true
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate hydrogen ion concentration from pH
  const calculateFromPH = (pH: number) => {
    const hydrogenIonConcentration = Math.pow(10, -pH);
    const hydroxideIonConcentration = 1e-14 / hydrogenIonConcentration;
    const pOH = -Math.log10(hydroxideIonConcentration);
    
    setHydrogenIonData({
      pH,
      hydrogenIonConcentration,
      hydroxideIonConcentration,
      pOH,
      isAcidic: pH < 7,
      isBasic: pH > 7,
      isNeutral: pH === 7
    });
    setIsCalculated(true);
  };

  // Calculate pH from hydrogen ion concentration
  const calculateFromConcentration = (concentration: number) => {
    const pH = -Math.log10(concentration);
    const hydroxideIonConcentration = 1e-14 / concentration;
    const pOH = -Math.log10(hydroxideIonConcentration);
    
    setHydrogenIonData({
      pH,
      hydrogenIonConcentration: concentration,
      hydroxideIonConcentration,
      pOH,
      isAcidic: pH < 7,
      isBasic: pH > 7,
      isNeutral: pH === 7
    });
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setHydrogenIonData({
      pH: 7,
      hydrogenIonConcentration: 1e-7,
      hydroxideIonConcentration: 1e-7,
      pOH: 7,
      isAcidic: false,
      isBasic: false,
      isNeutral: true
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `pH: ${hydrogenIonData.pH.toFixed(2)}
Hydrogen Ion Concentration: ${hydrogenIonData.hydrogenIonConcentration.toExponential(2)} M
Hydroxide Ion Concentration: ${hydrogenIonData.hydroxideIonConcentration.toExponential(2)} M
pOH: ${hydrogenIonData.pOH.toFixed(2)}
Solution Type: ${hydrogenIonData.isAcidic ? 'Acidic' : hydrogenIonData.isBasic ? 'Basic' : 'Neutral'}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for pH scale
  const phScaleData = [
    { pH: 0, concentration: 1, type: 'Very Acidic', color: '#FF0000' },
    { pH: 3, concentration: 0.001, type: 'Acidic', color: '#FF6666' },
    { pH: 5, concentration: 0.00001, type: 'Weakly Acidic', color: '#FFCCCC' },
    { pH: 7, concentration: 0.0000001, type: 'Neutral', color: '#FFFFFF' },
    { pH: 9, concentration: 0.000000001, type: 'Weakly Basic', color: '#CCCCFF' },
    { pH: 11, concentration: 0.00000000001, type: 'Basic', color: '#6666FF' },
    { pH: 14, concentration: 0.00000000000001, type: 'Very Basic', color: '#0000FF' }
  ];

  // Chart data for ion concentrations
  const ionData = [
    { 
      ion: 'H⁺', 
      concentration: hydrogenIonData.hydrogenIonConcentration, 
      color: '#FF6B6B' 
    },
    { 
      ion: 'OH⁻', 
      concentration: hydrogenIonData.hydroxideIonConcentration, 
      color: '#4ECDC4' 
    }
  ];

  const tool = getToolById("hydrogen-ion-concentration-calculator");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-base-content">{tool?.name}</h1>
        <p className="text-base-content/60 max-w-2xl mx-auto">
          {tool?.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section - Left Side */}
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body space-y-4">
              <h3 className="card-title text-base">Calculate Hydrogen Ion Concentration</h3>
              
              {/* pH Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">pH Value</span>
                  <span className="label-text-alt text-base-content/60">0-14</span>
                </label>
                <input
                  type="number"
                  value={hydrogenIonData.pH}
                  onChange={(e) => {
                    const pH = Number(e.target.value);
                    setHydrogenIonData(prev => ({ ...prev, pH }));
                  }}
                  placeholder="Enter pH value"
                  className="input input-bordered w-full"
                  min="0"
                  max="14"
                  step="0.01"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    pH = -log[H⁺] (0 = very acidic, 7 = neutral, 14 = very basic)
                  </span>
                </div>
              </div>

              {/* Hydrogen Ion Concentration Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Hydrogen Ion Concentration (M)</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="number"
                  value={hydrogenIonData.hydrogenIonConcentration}
                  onChange={(e) => {
                    const concentration = Number(e.target.value);
                    setHydrogenIonData(prev => ({ ...prev, hydrogenIonConcentration: concentration }));
                  }}
                  placeholder="Enter concentration in mol/L"
                  className="input input-bordered w-full"
                  min="0"
                  step="1e-15"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Concentration of H⁺ ions in moles per liter
                  </span>
                </div>
              </div>

              {/* Quick Examples */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Quick Examples</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {[0, 3, 7, 11, 14].map((pH) => (
                    <button
                      key={pH}
                      onClick={() => calculateFromPH(pH)}
                      className="btn btn-outline btn-xs"
                    >
                      pH {pH}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end gap-2">
                <button
                  onClick={copyToClipboard}
                  disabled={!isCalculated}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>{copied ? 'Copied!' : 'Copy Results'}</span>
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
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-6">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={() => calculateFromPH(hydrogenIonData.pH)}
                className="btn btn-primary w-full btn-lg"
                disabled={hydrogenIonData.pH < 0 || hydrogenIonData.pH > 14}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Ion Concentrations
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter pH value to see results
                </p>
              )}
            </div>
          </div>

          {/* Results - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">pH:</span>
                    <span className="font-bold text-lg text-primary">{hydrogenIonData.pH.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">H⁺ Concentration:</span>
                    <span className="font-semibold">{hydrogenIonData.hydrogenIonConcentration.toExponential(2)} M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">OH⁻ Concentration:</span>
                    <span className="font-semibold">{hydrogenIonData.hydroxideIonConcentration.toExponential(2)} M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">pOH:</span>
                    <span className="font-semibold">{hydrogenIonData.pOH.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Solution Type:</span>
                    <span className={`font-semibold ${
                      hydrogenIonData.isAcidic ? 'text-error' : 
                      hydrogenIonData.isBasic ? 'text-info' : 'text-success'
                    }`}>
                      {hydrogenIonData.isAcidic ? 'Acidic' : hydrogenIonData.isBasic ? 'Basic' : 'Neutral'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ion Concentrations</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="ion" />
                      <YAxis />
                      <Tooltip formatter={(value: any) => [(value as number).toExponential(2) + ' M', 'Concentration']} />
                      <Bar dataKey="concentration" fill="#8884d8">
                        {ionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* About Hydrogen Ion Concentration Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Hydrogen Ion Concentration
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Hydrogen ion concentration is a fundamental concept in chemistry that determines the acidity or basicity of a solution. 
              It&apos;s directly related to pH through the relationship pH = -log[H⁺].
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Relationships:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• pH = -log[H⁺]</li>
                  <li>• pOH = -log[OH⁻]</li>
                  <li>• pH + pOH = 14 (at 25°C)</li>
                  <li>• [H⁺] × [OH⁻] = 1×10⁻¹⁴</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">pH Scale:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• pH &lt; 7: Acidic solution</li>
                  <li>• pH = 7: Neutral solution</li>
                  <li>• pH &gt; 7: Basic solution</li>
                  <li>• Each pH unit = 10× change in [H⁺]</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Water quality testing and environmental monitoring</li>
                <li>• Biological systems and enzyme activity</li>
                <li>• Industrial processes and chemical manufacturing</li>
                <li>• Food preservation and safety</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 