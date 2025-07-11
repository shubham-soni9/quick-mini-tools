"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Data for the HHHHHMM scale categories
interface QOLCategory {
  id: keyof typeof DEFAULT_SCORES;
  name: string;
  description: string;
}

const DEFAULT_SCORES = {
  hurt: 5,
  hunger: 5,
  hydration: 5,
  hygiene: 5,
  happiness: 5,
  mobility: 5,
  moreGoodDays: 5,
} as const;

const QOL_CATEGORIES: QOLCategory[] = [
  { id: 'hurt', name: 'Hurt', description: 'Adequate pain control, including the ability to breathe easily.' },
  { id: 'hunger', name: 'Hunger', description: 'Is the dog eating enough? Does hand-feeding help?' },
  { id: 'hydration', name: 'Hydration', description: 'Is the dog taking in enough fluids to stay hydrated?' },
  { id: 'hygiene', name: 'Hygiene', description: 'Can the dog be kept clean and brushed? Are they free from sores?' },
  { id: 'happiness', name: 'Happiness', description: 'Does the dog show joy and interest in their surroundings?' },
  { id: 'mobility', name: 'Mobility', description: 'Can the dog get up and move around without assistance?' },
  { id: 'moreGoodDays', name: 'More Good Days', description: 'Are there more good days than bad days?' },
];

/**
 * A responsive and user-friendly tool to help assess a dog's quality of life.
 * This calculator is based on the HHHHHMM scale developed by Dr. Alice Villalobos,
 * a renowned veterinary oncologist, to provide a subjective but structured assessment.
 * The UI is built with DaisyUI and features Recharts for clear data visualization.
 */
export default function DogQualityOfLifeCalculator() {
  // --- State Management ---
  const [scores, setScores] = useState(DEFAULT_SCORES);
  
  const [totalScore, setTotalScore] = useState(0);

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateQOL = () => {
    const total = Object.values(scores).reduce((acc, val) => acc + val, 0);
    setTotalScore(total);
    setIsCalculated(true);
  };
  
  // --- Memoized Data for Chart ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return QOL_CATEGORIES.map(category => ({
      name: category.name,
      score: scores[category.id],
    }));
  }, [scores, isCalculated]);

  // --- UI Helper Functions ---
  const handleScoreChange = (id: keyof typeof DEFAULT_SCORES, value: string) => {
    setScores(prev => ({ ...prev, [id]: Number(value) }));
  };
  
  const getScoreInterpretation = (score: number) => {
    if (score > 35) {
      return { text: 'Acceptable Quality of Life', className: 'text-success' };
    }
    return { text: 'Serious Consideration Needed', className: 'text-error' };
  };

  const clearAll = () => {
    setScores(DEFAULT_SCORES);
    setTotalScore(0);
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Quality of Life Assessment</h2>
            <p className="text-sm text-base-content/70">For each category, rate your dog on a scale of 0 (Poor) to 10 (Excellent).</p>
            
            <div className="space-y-4">
                {QOL_CATEGORIES.map(category => (
                    <ScoreSlider 
                        key={category.id}
                        label={category.name}
                        description={category.description}
                        value={scores[category.id]}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleScoreChange(category.id, e.target.value)}
                    />
                ))}
            </div>

            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>
            <div className="space-y-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This tool is based on the HHHHHMM Quality of Life Scale developed by Dr. Alice Villalobos, a veterinary oncologist, to help owners and veterinarians assess a dog's well-being, especially during illness or old age. [2, 7, 14]</p>
                        <p>It provides a framework to quantify subjective feelings into a more objective score across seven key categories. [9, 11] A total score over 35 is generally considered to represent an acceptable quality of life for continuing hospice or palliative care. [1, 7, 8]</p>
                        <p className="font-bold text-error-content">Disclaimer: This calculator is an educational tool, not a substitute for professional veterinary advice. The decision to pursue treatment or euthanasia is deeply personal and should be made in consultation with your veterinarian. [6, 7]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateQOL} className="btn btn-primary w-full btn-lg">
                 Calculate Quality of Life Score
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Rate each category and click the button to see the results.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Assessment Result</h3>
                  <div className="text-center my-4">
                      <div className="text-base-content/70">Total Score</div>
                      <div className="text-5xl font-bold my-1">{totalScore} <span className="text-3xl text-base-content/50">/ 70</span></div>
                      <div className={`font-semibold ${getScoreInterpretation(totalScore).className}`}>{getScoreInterpretation(totalScore).text}</div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Score Breakdown</h3>
                  <div className="h-80 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis domain={[0, 10]} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="score" name="Score (0-10)">
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.score > 5 ? '#82ca9d' : '#f87171'} />
                          ))}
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

// Sub-component for a consistent slider style
interface ScoreSliderProps {
  label: string;
  description: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ScoreSlider = ({ label, description, value, onChange }: ScoreSliderProps) => (
    <div className="form-control">
        <label className="label">
            <span className="label-text font-medium">{label}</span>
        </label>
        <p className="text-xs text-base-content/60 -mt-2 mb-2 px-1">{description}</p>
        <div className="flex items-center gap-4">
            <span className="text-sm">0</span>
            <input 
                type="range"
                min="0"
                max="10"
                value={value}
                onChange={onChange}
                className="range range-primary"
            />
            <span className="text-sm">10</span>
        </div>
        <div className="text-center font-semibold text-primary mt-1">{value}</div>
    </div>
);