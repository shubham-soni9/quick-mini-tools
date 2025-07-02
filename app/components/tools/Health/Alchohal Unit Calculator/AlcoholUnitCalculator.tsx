"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DrinkEntry {
  type: string;
  volume: number;
  strength: number;
  units: number;
  timestamp: Date;
}

interface AlcoholData {
  totalUnits: number;
  weeklyUnits: number;
  dailyUnits: number;
  riskLevel: string;
  drinks: DrinkEntry[];
  timestamp: Date;
}

const AlcoholUnitCalculator: React.FC = () => {
  const [drinks, setDrinks] = useState<DrinkEntry[]>([]);
  const [totalUnits, setTotalUnits] = useState<number>(0);
  const [weeklyUnits, setWeeklyUnits] = useState<number>(0);
  const [dailyUnits, setDailyUnits] = useState<number>(0);
  const [riskLevel, setRiskLevel] = useState<string>('');
  const [history, setHistory] = useState<AlcoholData[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Predefined drink types
  const drinkTypes = [
    { name: 'Beer (5%)', volume: 330, strength: 5 },
    { name: 'Wine (12%)', volume: 175, strength: 12 },
    { name: 'Spirits (40%)', volume: 25, strength: 40 },
    { name: 'Cider (4.5%)', volume: 330, strength: 4.5 },
    { name: 'Alcopop (5%)', volume: 275, strength: 5 },
    { name: 'Custom', volume: 0, strength: 0 }
  ];

  // Calculate alcohol units: (volume × strength) ÷ 1000
  const calculateUnits = (volume: number, strength: number): number => {
    return (volume * strength) / 1000;
  };

  // Determine risk level based on weekly units
  const getRiskLevel = (units: number): string => {
    if (units <= 14) return 'Low Risk';
    if (units <= 21) return 'Medium Risk';
    if (units <= 35) return 'High Risk';
    return 'Very High Risk';
  };

  // Add drink
  const addDrink = (type: string, volume: number, strength: number) => {
    const units = calculateUnits(volume, strength);
    const newDrink: DrinkEntry = {
      type,
      volume,
      strength,
      units,
      timestamp: new Date()
    };
    
    const newDrinks = [...drinks, newDrink];
    setDrinks(newDrinks);
    updateTotals(newDrinks);
  };

  // Remove drink
  const removeDrink = (index: number) => {
    const newDrinks = drinks.filter((_, i) => i !== index);
    setDrinks(newDrinks);
    updateTotals(newDrinks);
  };

  // Update totals
  const updateTotals = (currentDrinks: DrinkEntry[]) => {
    const total = currentDrinks.reduce((sum, drink) => sum + drink.units, 0);
    const weekly = total * 7; // Assuming daily consumption
    const daily = total;
    const risk = getRiskLevel(weekly);

    setTotalUnits(total);
    setWeeklyUnits(weekly);
    setDailyUnits(daily);
    setRiskLevel(risk);
  };

  // Save to history
  const saveToHistory = () => {
    if (drinks.length === 0) return;

    const newData: AlcoholData = {
      totalUnits,
      weeklyUnits,
      dailyUnits,
      riskLevel,
      drinks: [...drinks],
      timestamp: new Date()
    };

    const newHistory = [newData, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('alcoholUnitCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('alcoholUnitCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          drinks: item.drinks.map((drink: any) => ({
            ...drink,
            timestamp: new Date(drink.timestamp)
          })),
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('alcoholUnitCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const text = `Alcohol Units: ${totalUnits.toFixed(1)}\nWeekly Units: ${weeklyUnits.toFixed(1)}\nRisk Level: ${riskLevel}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Quick examples
  const quickExamples = [
    { type: 'Beer (5%)', volume: 330, strength: 5, description: '1 Pint Beer' },
    { type: 'Wine (12%)', volume: 175, strength: 12, description: '1 Glass Wine' },
    { type: 'Spirits (40%)', volume: 25, strength: 40, description: '1 Shot Spirit' },
    { type: 'Wine (12%)', volume: 750, strength: 12, description: '1 Bottle Wine' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    addDrink(example.type, example.volume, example.strength);
  };

  // Chart data for drink breakdown
  const chartData = drinks.map(drink => ({
    name: drink.type,
    units: drink.units,
    volume: drink.volume
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  const tool = getToolById("alcohol-unit-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Alcohol Unit Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate alcohol units and assess drinking risk levels
            </p>
            
            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Add Drinks</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickExample(example)}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Drink Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Add Custom Drink</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Drink name"
                  className="input input-bordered input-sm"
                  id="drinkName"
                />
                <input
                  type="number"
                  placeholder="Volume (ml)"
                  className="input input-bordered input-sm"
                  id="drinkVolume"
                />
                <input
                  type="number"
                  placeholder="Strength (%)"
                  className="input input-bordered input-sm"
                  id="drinkStrength"
                />
              </div>
              <button
                onClick={() => {
                  const name = (document.getElementById('drinkName') as HTMLInputElement).value;
                  const volume = Number((document.getElementById('drinkVolume') as HTMLInputElement).value);
                  const strength = Number((document.getElementById('drinkStrength') as HTMLInputElement).value);
                  if (name && volume && strength) {
                    addDrink(name, volume, strength);
                    (document.getElementById('drinkName') as HTMLInputElement).value = '';
                    (document.getElementById('drinkVolume') as HTMLInputElement).value = '';
                    (document.getElementById('drinkStrength') as HTMLInputElement).value = '';
                  }
                }}
                className="btn btn-sm btn-primary mt-2"
              >
                Add Drink
              </button>
            </div>

            {/* Current Drinks */}
            {drinks.length > 0 && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Current Drinks</span>
                </label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {drinks.map((drink, index) => (
                    <div key={index} className="flex justify-between items-center bg-base-200 p-2 rounded">
                      <div className="text-sm">
                        <span className="font-medium">{drink.type}</span>
                        <span className="text-base-content/70 ml-2">
                          {drink.volume}ml ({drink.strength}%)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{drink.units.toFixed(1)} units</span>
                        <button
                          onClick={() => removeDrink(index)}
                          className="btn btn-xs btn-error"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="divider"></div>
            
            {/* Results */}
            {totalUnits > 0 && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Total Units</div>
                    <div className="text-lg font-bold text-primary">
                      {totalUnits.toFixed(1)}
                    </div>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Weekly Units</div>
                    <div className="text-lg font-bold text-secondary">
                      {weeklyUnits.toFixed(1)}
                    </div>
                  </div>
                </div>
                <div className="bg-base-200 rounded-lg p-3 text-center">
                  <div className="text-sm text-base-content/70">Risk Level</div>
                  <div className={`text-lg font-bold ${
                    riskLevel === 'Low Risk' ? 'text-success' :
                    riskLevel === 'Medium Risk' ? 'text-warning' :
                    riskLevel === 'High Risk' ? 'text-error' : 'text-error'
                  }`}>
                    {riskLevel}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={saveToHistory}
                    className="btn btn-sm btn-outline flex-1"
                  >
                    Save to History
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="btn btn-sm btn-outline flex-1"
                  >
                    {copied ? "Copied!" : "Copy Results"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Drink Breakdown Chart */}
          {chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Drink Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, units }) => `${name}: ${units.toFixed(1)}u`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="units"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => [value.toFixed(1), 'Units']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Calculation History */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Calculation History</h3>
                <div className="space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-xs btn-outline"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="btn btn-xs btn-error"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">
                      No calculation history yet.
                    </p>
                  ) : (
                    history.map((item, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">
                              {item.totalUnits.toFixed(1)} units ({item.riskLevel})
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.drinks.length} drinks | {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setDrinks(item.drinks);
                              updateTotals(item.drinks);
                            }}
                            className="ml-2 btn btn-xs btn-ghost"
                          >
                            Use
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Alcohol Units</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Alcohol units are a way to measure the amount of pure alcohol in a drink. One unit equals 10ml or 8g of pure alcohol.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Unit Calculation:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Formula:</strong> (Volume × Strength) ÷ 1000</li>
                  <li>• <strong>Example:</strong> 330ml beer at 5% = 1.65 units</li>
                  <li>• <strong>Standard Drinks:</strong> 1 pint beer ≈ 2.3 units</li>
                  <li>• <strong>Wine Glass:</strong> 175ml at 12% ≈ 2.1 units</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Risk Levels:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Low Risk:</strong> ≤14 units per week</li>
                  <li>• <strong>Medium Risk:</strong> 15-21 units per week</li>
                  <li>• <strong>High Risk:</strong> 22-35 units per week</li>
                  <li>• <strong>Very High Risk:</strong> &gt;35 units per week</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Health Guidelines:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Men and women should not regularly drink more than 14 units per week</li>
                <li>• Spread drinking over 3 or more days if drinking up to 14 units</li>
                <li>• Have several drink-free days each week</li>
                <li>• Pregnant women should avoid alcohol completely</li>
                <li>• Consult healthcare provider for personalized advice</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlcoholUnitCalculator; 