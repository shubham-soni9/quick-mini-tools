"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { periodicTable, getElementData, calculateMolarMass, parseFormula } from "@/app/components/tools/helper/chemistryData";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface ElementComposition {
  symbol: string;
  name: string;
  count: number;
  atomicMass: number;
  totalMass: number;
  percentComposition: number;
}

interface PercentCompositionData {
  formula: string;
  molarMass: number;
  elements: ElementComposition[];
  totalPercent: number;
}

export default function PercentCompositionCalculator() {
  const [pcData, setPcData] = useState<PercentCompositionData>({
    formula: '',
    molarMass: 0,
    elements: [],
    totalPercent: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate percent composition
  const calculatePercentComposition = () => {
    if (!pcData.formula) return;

    const elements = parseFormula(pcData.formula);
    const elementCompositions: ElementComposition[] = [];
    let totalMolarMass = 0;

    // Calculate individual element contributions
    elements.forEach(({ symbol, count }) => {
      const elementData = getElementData(symbol);
      if (elementData) {
        const atomicMass = elementData.mass;
        const totalMass = atomicMass * count;
        totalMolarMass += totalMass;

        elementCompositions.push({
          symbol,
          name: elementData.name,
          count,
          atomicMass,
          totalMass,
          percentComposition: 0 // Will be calculated after total mass is known
        });
      }
    });

    // Calculate percent composition for each element
    elementCompositions.forEach(element => {
      element.percentComposition = (element.totalMass / totalMolarMass) * 100;
    });

    // Calculate total percent (should be 100%)
    const totalPercent = elementCompositions.reduce((sum, element) => sum + element.percentComposition, 0);

    setPcData(prev => ({
      ...prev,
      molarMass: Math.round(totalMolarMass * 1000) / 1000,
      elements: elementCompositions,
      totalPercent: Math.round(totalPercent * 100) / 100
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setPcData({
      formula: '',
      molarMass: 0,
      elements: [],
      totalPercent: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    let content = `Formula: ${pcData.formula}\nMolar Mass: ${pcData.molarMass} g/mol\n\nPercent Composition:\n`;
    
    pcData.elements.forEach(element => {
      content += `${element.symbol}: ${element.percentComposition.toFixed(2)}%\n`;
    });
    
    content += `\nTotal: ${pcData.totalPercent}%`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for percent composition
  const compositionData = pcData.elements.map(element => ({
    name: element.symbol,
    value: Math.round(element.percentComposition * 100) / 100,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }));

  // Chart data for element masses
  const massData = pcData.elements.map(element => ({
    element: element.symbol,
    mass: Math.round(element.totalMass * 1000) / 1000,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  const tool = getToolById("percent-composition-calculator");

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
              <h3 className="card-title text-base">Chemical Formula</h3>
              
              {/* Chemical Formula */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Chemical Formula</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={pcData.formula}
                  onChange={(e) => {
                    const formula = e.target.value;
                    setPcData({ ...pcData, formula });
                  }}
                  placeholder="e.g., H2O, CO2, C6H12O6"
                  className="input input-bordered w-full"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Enter the chemical formula (use proper subscripts)
                  </span>
                </div>
              </div>

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculatePercentComposition}
                  disabled={!pcData.formula}
                  className="btn btn-primary w-full"
                >
                  Calculate Percent Composition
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
                    <div className="stat-title text-sm">Formula</div>
                    <div className="stat-value text-lg">{pcData.formula}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Molar Mass</div>
                    <div className="stat-value text-2xl">{pcData.molarMass} g/mol</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Total Percent</div>
                    <div className="stat-value text-2xl text-primary">{pcData.totalPercent}%</div>
                  </div>
                </div>

                {/* Element Breakdown */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Element Breakdown:</h4>
                  {pcData.elements.map((element, index) => (
                    <div key={element.symbol} className="flex justify-between items-center p-2 bg-base-200 rounded">
                      <span className="text-sm font-medium">{element.symbol} ({element.count})</span>
                      <span className="text-sm">{element.percentComposition.toFixed(2)}%</span>
                    </div>
                  ))}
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
              <h3 className="card-title text-base">About Percent Composition</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Percent composition shows the percentage by mass of each element in a compound.
                </p>
                <p>
                  It's calculated as: % Element = (Mass of Element / Total Mass of Compound) × 100
                </p>
                <p>
                  This is useful for determining empirical formulas and understanding compound stoichiometry.
                </p>
                <p>
                  The sum of all percent compositions should equal 100%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Percent Composition Pie Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Percent Composition</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={compositionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {compositionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Element Masses Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Element Masses</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={massData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="element" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="mass" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 