"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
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

interface AtomEconomyData {
  reactants: Array<{ formula: string; mass: number }>;
  products: Array<{ formula: string; mass: number }>;
  totalReactantMass: number;
  totalProductMass: number;
  desiredProductMass: number;
  atomEconomy: number;
  wasteMass: number;
  efficiency: number;
}

export default function AtomEconomyCalculator() {
  const [aeData, setAeData] = useState<AtomEconomyData>({
    reactants: [{ formula: '', mass: 0 }],
    products: [{ formula: '', mass: 0 }],
    totalReactantMass: 0,
    totalProductMass: 0,
    desiredProductMass: 0,
    atomEconomy: 0,
    wasteMass: 0,
    efficiency: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Add reactant
  const addReactant = () => {
    setAeData(prev => ({
      ...prev,
      reactants: [...prev.reactants, { formula: '', mass: 0 }]
    }));
  };

  // Remove reactant
  const removeReactant = (index: number) => {
    if (aeData.reactants.length > 1) {
      setAeData(prev => ({
        ...prev,
        reactants: prev.reactants.filter((_, i) => i !== index)
      }));
    }
  };

  // Update reactant
  const updateReactant = (index: number, field: 'formula' | 'mass', value: string | number) => {
    setAeData(prev => ({
      ...prev,
      reactants: prev.reactants.map((reactant, i) => 
        i === index ? { ...reactant, [field]: value } : reactant
      )
    }));
  };

  // Add product
  const addProduct = () => {
    setAeData(prev => ({
      ...prev,
      products: [...prev.products, { formula: '', mass: 0 }]
    }));
  };

  // Remove product
  const removeProduct = (index: number) => {
    if (aeData.products.length > 1) {
      setAeData(prev => ({
        ...prev,
        products: prev.products.filter((_, i) => i !== index)
      }));
    }
  };

  // Update product
  const updateProduct = (index: number, field: 'formula' | 'mass', value: string | number) => {
    setAeData(prev => ({
      ...prev,
      products: prev.products.map((product, i) => 
        i === index ? { ...product, [field]: value } : product
      )
    }));
  };

  // Calculate atom economy
  const calculateAtomEconomy = () => {
    const totalReactantMass = aeData.reactants.reduce((sum, reactant) => sum + reactant.mass, 0);
    const totalProductMass = aeData.products.reduce((sum, product) => sum + product.mass, 0);
    const desiredProductMass = aeData.products[0]?.mass || 0;
    
    const atomEconomy = (desiredProductMass / totalReactantMass) * 100;
    const wasteMass = totalReactantMass - desiredProductMass;
    const efficiency = (desiredProductMass / totalProductMass) * 100;

    setAeData(prev => ({
      ...prev,
      totalReactantMass: Math.round(totalReactantMass * 1000) / 1000,
      totalProductMass: Math.round(totalProductMass * 1000) / 1000,
      desiredProductMass: Math.round(desiredProductMass * 1000) / 1000,
      atomEconomy: Math.round(atomEconomy * 100) / 100,
      wasteMass: Math.round(wasteMass * 1000) / 1000,
      efficiency: Math.round(efficiency * 100) / 100
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setAeData({
      reactants: [{ formula: '', mass: 0 }],
      products: [{ formula: '', mass: 0 }],
      totalReactantMass: 0,
      totalProductMass: 0,
      desiredProductMass: 0,
      atomEconomy: 0,
      wasteMass: 0,
      efficiency: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    let content = `Atom Economy Calculation\n\nReactants:\n`;
    aeData.reactants.forEach((reactant, index) => {
      content += `${index + 1}. ${reactant.formula}: ${reactant.mass} g\n`;
    });
    
    content += `\nProducts:\n`;
    aeData.products.forEach((product, index) => {
      content += `${index + 1}. ${product.formula}: ${product.mass} g\n`;
    });
    
    content += `\nResults:\n`;
    content += `Total Reactant Mass: ${aeData.totalReactantMass} g\n`;
    content += `Desired Product Mass: ${aeData.desiredProductMass} g\n`;
    content += `Atom Economy: ${aeData.atomEconomy}%\n`;
    content += `Waste Mass: ${aeData.wasteMass} g\n`;
    content += `Efficiency: ${aeData.efficiency}%`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for mass distribution
  const massDistributionData = [
    { type: 'Desired Product', value: aeData.desiredProductMass, color: '#4ECDC4' },
    { type: 'Waste', value: aeData.wasteMass, color: '#FF6B6B' }
  ];

  // Chart data for efficiency comparison
  const efficiencyData = [
    { metric: 'Atom Economy', value: aeData.atomEconomy, color: '#4ECDC4' },
    { metric: 'Efficiency', value: aeData.efficiency, color: '#FF6B6B' }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  const tool = getToolById("atom-economy-calculator");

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
              <h3 className="card-title text-base">Reaction Components</h3>
              
              {/* Reactants */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-base-content">Reactants</h4>
                  <button
                    onClick={addReactant}
                    className="btn btn-sm btn-outline"
                  >
                    Add Reactant
                  </button>
                </div>
                
                {aeData.reactants.map((reactant, index) => (
                  <div key={index} className="flex gap-2 items-end">
                    <div className="form-control flex-1">
                      <label className="label">
                        <span className="label-text text-sm">Formula</span>
                      </label>
                      <input
                        type="text"
                        value={reactant.formula}
                        onChange={(e) => updateReactant(index, 'formula', e.target.value)}
                        placeholder="e.g., H2O, CO2"
                        className="input input-bordered input-sm"
                      />
                    </div>
                    <div className="form-control flex-1">
                      <label className="label">
                        <span className="label-text text-sm">Mass (g)</span>
                      </label>
                      <input
                        type="number"
                        value={reactant.mass || ''}
                        onChange={(e) => updateReactant(index, 'mass', Number(e.target.value))}
                        placeholder="0.0"
                        className="input input-bordered input-sm"
                        step="0.001"
                        min="0"
                      />
                    </div>
                    {aeData.reactants.length > 1 && (
                      <button
                        onClick={() => removeReactant(index)}
                        className="btn btn-sm btn-error"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Products */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-base-content">Products</h4>
                  <button
                    onClick={addProduct}
                    className="btn btn-sm btn-outline"
                  >
                    Add Product
                  </button>
                </div>
                
                {aeData.products.map((product, index) => (
                  <div key={index} className="flex gap-2 items-end">
                    <div className="form-control flex-1">
                      <label className="label">
                        <span className="label-text text-sm">Formula</span>
                        {index === 0 && <span className="label-text-alt text-xs text-primary">(Desired)</span>}
                      </label>
                      <input
                        type="text"
                        value={product.formula}
                        onChange={(e) => updateProduct(index, 'formula', e.target.value)}
                        placeholder="e.g., H2O, CO2"
                        className="input input-bordered input-sm"
                      />
                    </div>
                    <div className="form-control flex-1">
                      <label className="label">
                        <span className="label-text text-sm">Mass (g)</span>
                      </label>
                      <input
                        type="number"
                        value={product.mass || ''}
                        onChange={(e) => updateProduct(index, 'mass', Number(e.target.value))}
                        placeholder="0.0"
                        className="input input-bordered input-sm"
                        step="0.001"
                        min="0"
                      />
                    </div>
                    {aeData.products.length > 1 && (
                      <button
                        onClick={() => removeProduct(index)}
                        className="btn btn-sm btn-error"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculateAtomEconomy}
                  disabled={aeData.reactants.some(r => !r.formula || r.mass <= 0) || 
                           aeData.products.some(p => !p.formula || p.mass <= 0)}
                  className="btn btn-primary w-full"
                >
                  Calculate Atom Economy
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
                    <div className="stat-title text-sm">Total Reactant Mass</div>
                    <div className="stat-value text-2xl">{aeData.totalReactantMass} g</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Desired Product Mass</div>
                    <div className="stat-value text-2xl">{aeData.desiredProductMass} g</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Atom Economy</div>
                    <div className="stat-value text-2xl text-primary">{aeData.atomEconomy}%</div>
                  </div>
                  
                  <div className="stat bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                    <div className="stat-title text-sm text-secondary">Waste Mass</div>
                    <div className="stat-value text-2xl text-secondary">{aeData.wasteMass} g</div>
                  </div>
                  
                  <div className="stat bg-accent/10 rounded-lg p-4 border border-accent/20">
                    <div className="stat-title text-sm text-accent">Efficiency</div>
                    <div className="stat-value text-2xl text-accent">{aeData.efficiency}%</div>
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
              <h3 className="card-title text-base">About Atom Economy</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Atom economy measures the efficiency of a chemical reaction in terms of atom utilization.
                </p>
                <p>
                  <strong>Atom Economy = (Mass of Desired Product / Total Mass of Reactants) × 100</strong>
                </p>
                <p>
                  Higher atom economy indicates less waste and more efficient use of starting materials.
                </p>
                <p>
                  Ideal atom economy is 100%, meaning all atoms from reactants are incorporated into the desired product.
                </p>
                <p>
                  This concept is fundamental to green chemistry and sustainable chemical processes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mass Distribution Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Mass Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={massDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {massDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Efficiency Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Efficiency Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={efficiencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="metric" />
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