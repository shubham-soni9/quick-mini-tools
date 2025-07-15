"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Main Component for the Cat Quality of Life Calculator
export default function CatQualityOfLifeCalculator() {
  // --- State Management ---
  const [scores, setScores] = useState({
    hurt: 5,
    hunger: 5,
    hydration: 5,
    hygiene: 5,
    happiness: 5,
    mobility: 5,
    moreGoodDays: 5,
  });
  const [results, setResults] = useState({ totalScore: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const criteria = [
    { key: 'hurt', label: 'Hurt', description: 'Is your cat in pain? (0: Constant severe pain, 10: No pain)' },
    { key: 'hunger', label: 'Hunger', description: 'Is your cat eating enough? (0: Refuses food, 10: Eats eagerly)' },
    { key: 'hydration', label: 'Hydration', description: 'Is your cat drinking enough? (0: Dehydrated, 10: Well hydrated)' },
    { key: 'hygiene', label: 'Hygiene', description: 'Is your cat able to keep clean? (0: Soiled, 10: Perfectly clean)' },
    { key: 'happiness', label: 'Happiness', description: 'Does your cat show joy? (0: Depressed, 10: Happy and purring)' },
    { key: 'mobility', label: 'Mobility', description: 'Can your cat move around? (0: Immobile, 10: Moves with ease)' },
    { key: 'moreGoodDays', label: 'More Good Days', description: 'Are there more good days than bad? (0: All bad, 10: All good)' },
  ];

  // --- Calculation Logic ---
  const calculateQOL = () => {
    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    setResults({ totalScore: total });
    setIsCalculated(true);
  };

  const handleScoreChange = (key: keyof typeof scores, value: string) => {
    setScores(prev => ({ ...prev, [key]: Number(value) }));
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setScores({ hurt: 5, hunger: 5, hydration: 5, hygiene: 5, happiness: 5, mobility: 5, moreGoodDays: 5 });
    setResults({ totalScore: 0 });
    setIsCalculated(false);
  };
  
  const getScoreInterpretation = () => {
    const score = results.totalScore;
    if (score > 50) return { text: "Acceptable Quality of Life", color: "text-success" };
    if (score >= 35 && score <= 50) return { text: "Further Evaluation Needed", color: "text-warning" };
    return { text: "Poor Quality of Life", color: "text-error" };
  };
  
  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return criteria.map(c => ({
      name: c.label,
      score: scores[c.key as keyof typeof scores]
    }));
  }, [isCalculated, scores, criteria]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-2">
            <h2 className="card-title">Quality of Life Assessment (0-10)</h2>
            
            {criteria.map(c => (
              <div key={c.key} className="form-control">
                <label className="label"><span className="label-text font-medium">{c.label}</span></label>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  value={scores[c.key as keyof typeof scores]} 
                  onChange={(e) => handleScoreChange(c.key as keyof typeof scores, e.target.value)}
                  className="range range-primary" 
                />
                 <div className="w-full flex justify-between text-xs px-2">
                    <span>0</span>
                    <span>5</span>
                    <span>10</span>
                </div>
                <label className="label"><span className="label-text-alt">{c.description}</span></label>
              </div>
            ))}
            
            <div className="flex justify-end pt-2">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Reset All
              </button>
            </div>
             <div className="divider my-0 py-0"></div>
            {/* About Section */}
             <div className="form-control">
                <div className="py-1"></div>
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start -ml-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                 <div className="py-1"></div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator uses the 'HHHHHMM' scale, a veterinary standard for assessing quality of life in pets. It helps owners make objective, compassionate decisions regarding hospice care.</p>
                        <p>A score above 35 is generally considered acceptable, but this tool does not replace a consultation with a qualified veterinarian.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateQOL} className="btn btn-primary w-full btn-lg">Calculate Score</button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Set the scores and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base">Calculation Results</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Total Score:</span>
                      <span className="font-bold text-primary">{results.totalScore.toFixed(0)} / 70</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Interpretation:</span>
                      <span className={`font-bold ${getScoreInterpretation().color}`}>{getScoreInterpretation().text}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">Score Breakdown</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" domain={[0, 10]} />
                            <YAxis type="category" dataKey="name" width={80} />
                            <Tooltip formatter={(value) => `${value} / 10`} />
                            <Bar dataKey="score" name="Score" background={{ fill: '#eee' }}>
                                {chartData.map((entry, index) => {
                                    const color = entry.score >= 7 ? '#82ca9d' : entry.score >= 4 ? '#ffc658' : '#ff8042';
                                    return <Cell key={`cell-${index}`} fill={color} />;
                                })}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                   </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}