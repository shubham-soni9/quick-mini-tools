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

export default function BetaDiversityCalculator() {
  const [siteA, setSiteA] = useState("Species1, Species2, Species3, Species4");
  const [siteB, setSiteB] = useState("Species3, Species4, Species5, Species6");
  const [jaccardIndex, setJaccardIndex] = useState<number>(0);
  const [sorensenIndex, setSorensenIndex] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{name: string, value: number, color: string, description: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateBetaDiversity = async () => {
    const speciesA = new Set(siteA.split(',').map(s => s.trim()).filter(s => s !== ''));
    const speciesB = new Set(siteB.split(',').map(s => s.trim()).filter(s => s !== ''));

    if (speciesA.size === 0 || speciesB.size === 0) {
      setError('Please enter species for both sites.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    const intersection = new Set([...speciesA].filter(s => speciesB.has(s)));
    const union = new Set([...speciesA, ...speciesB]);

    const jaccard = intersection.size / union.size;
    const sorensen = (2 * intersection.size) / (speciesA.size + speciesB.size);

    setJaccardIndex(parseFloat(jaccard.toFixed(2)));
    setSorensenIndex(parseFloat(sorensen.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [
        { 
          name: 'Jaccard Index', 
          value: parseFloat(jaccard.toFixed(2)), 
          color: '#3b82f6',
          description: 'Measures similarity based on shared species relative to total species pool'
        },
        { 
          name: 'Sørensen Index', 
          value: parseFloat(sorensen.toFixed(2)), 
          color: '#8b5cf6',
          description: 'Measures similarity with higher weight given to shared species'
        },
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setSiteA("Species1, Species2, Species3, Species4");
    setSiteB("Species3, Species4, Species5, Species6");
    setJaccardIndex(0);
    setSorensenIndex(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Beta Diversity Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Species in Site A (comma-separated)</span></label>
              <textarea value={siteA} onChange={(e) => setSiteA(e.target.value)} className="textarea textarea-bordered h-24 w-full" placeholder="e.g., Oak, Maple, Pine"></textarea>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Species in Site B (comma-separated)</span></label>
              <textarea value={siteB} onChange={(e) => setSiteB(e.target.value)} className="textarea textarea-bordered h-24 w-full" placeholder="e.g., Pine, Birch, Spruce"></textarea>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Beta Diversity Calculator helps quantify the difference in species composition between two different sites or communities. It uses common ecological indices like Jaccard and Sørensen to measure similarity or dissimilarity.</p>
                        <p>Beta diversity is a key component of biodiversity, reflecting how species composition changes across a landscape.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Jaccard Index = (Number of shared species) / (Total number of species in both sites)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Sørensen Index = (2 * Number of shared species) / (Total species in Site A + Total species in Site B)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateBetaDiversity} className="btn btn-primary w-full btn-lg">
                 Calculate Beta Diversity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter species lists to calculate beta diversity</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Diversity Indices Results</h3>
                <div className="space-y-4 mt-2">
                  <div className="p-3 bg-primary/10 rounded-lg border-l-4 border-primary">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-base-content/70 font-medium">Jaccard Index:</span>
                        <p className="text-xs text-base-content/60 mt-1">Similarity based on shared species relative to total species pool</p>
                      </div>
                      <span className="font-bold text-primary text-xl">{jaccardIndex.toFixed(3)}</span>
                    </div>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-lg border-l-4 border-accent">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-base-content/70 font-medium">Sørensen Index:</span>
                        <p className="text-xs text-base-content/60 mt-1">Similarity with higher weight given to shared species</p>
                      </div>
                      <span className="font-bold text-accent text-xl">{sorensenIndex.toFixed(3)}</span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-info/10 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Summary:</h4>
                    <p className="text-xs">
                      {jaccardIndex > 0.6 ? 
                        "The communities show high similarity in species composition." :
                        jaccardIndex > 0.3 ? 
                        "The communities show moderate similarity in species composition." :
                        "The communities show low similarity in species composition."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Community Similarity Visualization</h3>
                <div className="h-80 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart 
                        data={chartData} 
                        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                        barSize={60}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis 
                          dataKey="name" 
                          tick={{ fontSize: 12, fill: '#6b7280' }}
                          tickLine={{ stroke: '#d1d5db' }}
                          axisLine={{ stroke: '#d1d5db' }}
                        />
                        <YAxis 
                          type="number" 
                          domain={[0, 1]} 
                          tick={{ fontSize: 12, fill: '#6b7280' }}
                          tickLine={{ stroke: '#d1d5db' }}
                          axisLine={{ stroke: '#d1d5db' }}
                          label={{ 
                            value: "Index Value (0-1)", 
                            angle: -90, 
                            position: "insideLeft",
                            style: { textAnchor: 'middle', fill: '#374151', fontSize: 14 }
                          }} 
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: '#ffffff',
                            border: '1px solid #d1d5db',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                          }}
                          formatter={(value: number, name: string, props: any) => [
                            `${value.toFixed(3)}`,
                            `${name}`
                          ]}
                          labelFormatter={(label) => `${label}`}
                        />
                        <Legend 
                          verticalAlign="top" 
                          height={36}
                          wrapperStyle={{ paddingBottom: '10px' }}
                        />
                        <Bar 
                          dataKey="value" 
                          name="Index Value"
                          radius={[4, 4, 0, 0]}
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
                    </div>
                  )}
                </div>
                <div className="mt-4 p-3 bg-base-200 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">Interpretation Guide:</h4>
                  <div className="text-xs space-y-1">
                    <p><span className="font-medium">0.0-0.2:</span> Very different communities</p>
                    <p><span className="font-medium">0.2-0.4:</span> Moderately different communities</p>
                    <p><span className="font-medium">0.4-0.6:</span> Somewhat similar communities</p>
                    <p><span className="font-medium">0.6-0.8:</span> Similar communities</p>
                    <p><span className="font-medium">0.8-1.0:</span> Very similar communities</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}