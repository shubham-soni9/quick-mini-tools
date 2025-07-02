"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import chemistryData from "@/app/components/tools/helper/chemistryData";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface ElectronegativityData {
  element1: string;
  element2: string;
  electronegativity1: number;
  electronegativity2: number;
  difference: number;
  bondType: string;
  percentIonicCharacter: number;
}

export default function ElectronegativityCalculator() {
  const [enData, setEnData] = useState<ElectronegativityData>({
    element1: '',
    element2: '',
    electronegativity1: 0,
    electronegativity2: 0,
    difference: 0,
    bondType: '',
    percentIonicCharacter: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate electronegativity difference and bond type
  const calculateElectronegativity = () => {
    const element1Data = chemistryData.getElementData(enData.element1);
    const element2Data = chemistryData.getElementData(enData.element2);
    
    if (!element1Data || !element2Data) return;

    const en1 = element1Data.electronegativity;
    const en2 = element2Data.electronegativity;
    const difference = Math.abs(en1 - en2);
    
    // Determine bond type based on electronegativity difference
    let bondType = '';
    let percentIonic = 0;
    
    if (difference === 0) {
      bondType = 'Pure Covalent';
      percentIonic = 0;
    } else if (difference < 0.5) {
      bondType = 'Nonpolar Covalent';
      percentIonic = difference * 100;
    } else if (difference < 1.7) {
      bondType = 'Polar Covalent';
      percentIonic = difference * 100;
    } else {
      bondType = 'Ionic';
      percentIonic = Math.min(difference * 100, 100);
    }

    setEnData(prev => ({
      ...prev,
      electronegativity1: en1,
      electronegativity2: en2,
      difference: Math.round(difference * 100) / 100,
      bondType,
      percentIonicCharacter: Math.round(percentIonic * 100) / 100
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setEnData({
      element1: '',
      element2: '',
      electronegativity1: 0,
      electronegativity2: 0,
      difference: 0,
      bondType: '',
      percentIonicCharacter: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Element 1: ${enData.element1} (EN: ${enData.electronegativity1})
Element 2: ${enData.element2} (EN: ${enData.electronegativity2})
Electronegativity Difference: ${enData.difference}
Bond Type: ${enData.bondType}
Percent Ionic Character: ${enData.percentIonicCharacter}%`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for electronegativity comparison
  const electronegativityData = [
    { element: enData.element1, value: enData.electronegativity1, color: '#FF6B6B' },
    { element: enData.element2, value: enData.electronegativity2, color: '#4ECDC4' }
  ];

  // Chart data for bond type distribution
  const bondTypeData = [
    { type: 'Covalent Character', value: 100 - enData.percentIonicCharacter, color: '#4ECDC4' },
    { type: 'Ionic Character', value: enData.percentIonicCharacter, color: '#FF6B6B' }
  ];

  const tool = getToolById("electronegativity-calculator");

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
              <h3 className="card-title text-base">Element Properties</h3>
              
              {/* Element 1 */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element 1</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={enData.element1}
                  onChange={(e) => {
                    const symbol = e.target.value.toUpperCase();
                    setEnData({ ...enData, element1: symbol });
                  }}
                  placeholder="e.g., H, O, N, C"
                  className="input input-bordered w-full"
                  maxLength={2}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Chemical symbol of the first element
                  </span>
                </div>
              </div>

              {/* Element 2 */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element 2</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={enData.element2}
                  onChange={(e) => {
                    const symbol = e.target.value.toUpperCase();
                    setEnData({ ...enData, element2: symbol });
                  }}
                  placeholder="e.g., H, O, N, C"
                  className="input input-bordered w-full"
                  maxLength={2}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Chemical symbol of the second element
                  </span>
                </div>
              </div>

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculateElectronegativity}
                  disabled={!enData.element1 || !enData.element2}
                  className="btn btn-primary w-full"
                >
                  Calculate Bond Type
                </button>
              </div>

              {/* Clear Button */}
              <div className="form-control">
                <button
                  onClick={clearAll}
                  className="btn btn-outline w-full"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-6">
          {/* Results Card */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body space-y-4">
                <h3 className="card-title text-base">Results</h3>
                
                <div className="space-y-3">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">{enData.element1} Electronegativity</div>
                    <div className="stat-value text-2xl">{enData.electronegativity1}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">{enData.element2} Electronegativity</div>
                    <div className="stat-value text-2xl">{enData.electronegativity2}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Difference</div>
                    <div className="stat-value text-2xl">{enData.difference}</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Bond Type</div>
                    <div className="stat-value text-lg text-primary">{enData.bondType}</div>
                  </div>
                  
                  <div className="stat bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                    <div className="stat-title text-sm text-secondary">Ionic Character</div>
                    <div className="stat-value text-2xl text-secondary">{enData.percentIonicCharacter}%</div>
                  </div>
                </div>

                {/* Copy Button */}
                <button
                  onClick={copyToClipboard}
                  className="btn btn-outline btn-sm w-full"
                >
                  {copied ? 'Copied!' : 'Copy Results'}
                </button>
              </div>
            </div>
          )}

          {/* About Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">About Electronegativity</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Electronegativity is a measure of an atom's ability to attract electrons in a chemical bond.
                </p>
                <p>
                  The Pauling scale ranges from 0.7 (Cs) to 4.0 (F), with higher values indicating stronger electron attraction.
                </p>
                <p>
                  Bond type is determined by the electronegativity difference (ΔEN):
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>ΔEN &lt; 0.5: Nonpolar covalent</li>
                  <li>0.5 ≤ ΔEN &lt; 1.7: Polar covalent</li>
                  <li>ΔEN ≥ 1.7: Ionic</li>
                </ul>
                <p>
                  Percent ionic character increases with electronegativity difference.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Electronegativity Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Electronegativity Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={electronegativityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="element" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bond Character Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Bond Character Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bondTypeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 