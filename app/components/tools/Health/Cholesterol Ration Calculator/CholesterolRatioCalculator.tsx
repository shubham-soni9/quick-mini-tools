"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface CholesterolResult {
  totalCholesterol: number;
  hdl: number;
  ldl: number;
  triglycerides: number;
  totalHdlRatio: number;
  ldlHdlRatio: number;
  triglyceridesHdlRatio: number;
  riskLevel: string;
  riskCategory: string;
  recommendations: string[];
  timestamp: Date;
}

const CholesterolRatioCalculator: React.FC = () => {
  const [totalCholesterol, setTotalCholesterol] = useState<number>(200);
  const [hdl, setHdl] = useState<number>(50);
  const [ldl, setLdl] = useState<number>(100);
  const [triglycerides, setTriglycerides] = useState<number>(150);
  const [result, setResult] = useState<CholesterolResult | null>(null);
  const [history, setHistory] = useState<CholesterolResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "summary" | "ratios">(null);

  const calculateRatios = (): CholesterolResult => {
    const totalHdlRatio = totalCholesterol / hdl;
    const ldlHdlRatio = ldl / hdl;
    const triglyceridesHdlRatio = triglycerides / hdl;

    let riskLevel = 'Low';
    let riskCategory = 'Optimal';
    let recommendations: string[] = [];

    // Total Cholesterol/HDL Ratio
    if (totalHdlRatio < 3.5) {
      riskLevel = 'Very Low';
      riskCategory = 'Excellent';
    } else if (totalHdlRatio < 4.5) {
      riskLevel = 'Low';
      riskCategory = 'Good';
    } else if (totalHdlRatio < 5.5) {
      riskLevel = 'Moderate';
      riskCategory = 'Average';
    } else if (totalHdlRatio < 7.0) {
      riskLevel = 'High';
      riskCategory = 'Above Average';
    } else {
      riskLevel = 'Very High';
      riskCategory = 'High Risk';
    }

    // LDL/HDL Ratio
    if (ldlHdlRatio > 5.0) {
      riskLevel = 'Very High';
      riskCategory = 'High Risk';
    } else if (ldlHdlRatio > 3.5) {
      riskLevel = 'High';
      riskCategory = 'Above Average';
    }

    // Generate recommendations
    if (totalHdlRatio > 5.5) {
      recommendations.push('Consider lifestyle changes to improve cholesterol profile');
    }
    if (hdl < 40) {
      recommendations.push('Focus on increasing HDL through exercise and healthy fats');
    }
    if (ldl > 130) {
      recommendations.push('Reduce saturated and trans fats in diet');
    }
    if (triglycerides > 200) {
      recommendations.push('Limit refined carbohydrates and alcohol intake');
    }
    if (recommendations.length === 0) {
      recommendations.push('Maintain current healthy lifestyle habits');
    }

    return {
      totalCholesterol,
      hdl,
      ldl,
      triglycerides,
      totalHdlRatio: Math.round(totalHdlRatio * 100) / 100,
      ldlHdlRatio: Math.round(ldlHdlRatio * 100) / 100,
      triglyceridesHdlRatio: Math.round(triglyceridesHdlRatio * 100) / 100,
      riskLevel,
      riskCategory,
      recommendations,
      timestamp: new Date()
    };
  };

  useEffect(() => {
    const newResult = calculateRatios();
    setResult(newResult);
  }, [totalCholesterol, hdl, ldl, triglycerides]);

  const addToHistory = () => {
    if (result) {
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('cholesterolRatioHistory', JSON.stringify(newHistory));
    }
  };

  useEffect(() => {
    const savedHistory = localStorage.getItem('cholesterolRatioHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('cholesterolRatioHistory');
  };

  const copyToClipboard = (type: "summary" | "ratios") => {
    if (!result) return;
    
    let text = '';
    if (type === "summary") {
      text = `Cholesterol Ratio Calculator Summary\n\nTotal Cholesterol: ${result.totalCholesterol} mg/dL\nHDL: ${result.hdl} mg/dL\nLDL: ${result.ldl} mg/dL\nTriglycerides: ${result.triglycerides} mg/dL\n\nRatios:\nTotal/HDL Ratio: ${result.totalHdlRatio}\nLDL/HDL Ratio: ${result.ldlHdlRatio}\nTriglycerides/HDL Ratio: ${result.triglyceridesHdlRatio}\n\nRisk Level: ${result.riskLevel}\nCategory: ${result.riskCategory}`;
    } else {
      text = `Total/HDL: ${result.totalHdlRatio}\nLDL/HDL: ${result.ldlHdlRatio}\nTriglycerides/HDL: ${result.triglyceridesHdlRatio}`;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const quickExamples = [
    { total: 180, hdl: 60, ldl: 90, trig: 120, description: 'Optimal' },
    { total: 220, hdl: 45, ldl: 140, trig: 180, description: 'Moderate Risk' },
    { total: 280, hdl: 35, ldl: 190, trig: 250, description: 'High Risk' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setTotalCholesterol(example.total);
    setHdl(example.hdl);
    setLdl(example.ldl);
    setTriglycerides(example.trig);
  };

  const chartData = result ? [
    { name: 'Total/HDL', value: result.totalHdlRatio, optimal: 3.5 },
    { name: 'LDL/HDL', value: result.ldlHdlRatio, optimal: 2.5 },
    { name: 'Trig/HDL', value: result.triglyceridesHdlRatio, optimal: 2.0 }
  ] : [];

  const tool = getToolById("cholesterol-ratio-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Cholesterol Ratio Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate cardiovascular risk using HDL, LDL, and total cholesterol ratios
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Total Cholesterol (mg/dL)</span>
                </label>
                <input
                  type="number"
                  value={totalCholesterol}
                  onChange={(e) => setTotalCholesterol(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="100"
                  max="600"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">HDL (mg/dL)</span>
                </label>
                <input
                  type="number"
                  value={hdl}
                  onChange={(e) => setHdl(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="20"
                  max="100"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">LDL (mg/dL)</span>
                </label>
                <input
                  type="number"
                  value={ldl}
                  onChange={(e) => setLdl(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="50"
                  max="300"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Triglycerides (mg/dL)</span>
                </label>
                <input
                  type="number"
                  value={triglycerides}
                  onChange={(e) => setTriglycerides(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="50"
                  max="500"
                />
              </div>
            </div>

            <div className="divider"></div>
            
            {result && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Total/HDL Ratio</div>
                    <div className="text-2xl font-bold text-base-content">{result.totalHdlRatio}</div>
                    <div className="text-xs text-base-content/50">Optimal: &lt;3.5</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">LDL/HDL Ratio</div>
                    <div className="text-2xl font-bold text-base-content">{result.ldlHdlRatio}</div>
                    <div className="text-xs text-base-content/50">Optimal: &lt;2.5</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Trig/HDL Ratio</div>
                    <div className="text-2xl font-bold text-base-content">{result.triglyceridesHdlRatio}</div>
                    <div className="text-xs text-base-content/50">Optimal: &lt;2.0</div>
                  </div>
                </div>

                <div className="bg-base-200 p-4 rounded-lg">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-base-content">Risk Level: {result.riskLevel}</div>
                    <div className="text-sm text-base-content/70">{result.riskCategory}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-base-content">Recommendations:</h4>
                  <ul className="space-y-1">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-base-content/80">• {rec}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard("summary")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "summary" ? "Copied!" : "Copy Summary"}
                  </button>
                  <button
                    onClick={() => copyToClipboard("ratios")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "ratios" ? "Copied!" : "Copy Ratios"}
                  </button>
                </div>
              </div>
            )}

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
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
          </div>
        </div>
        
        <div className="space-y-3 flex-1">
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ratio Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="optimal" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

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
                    <p className="text-base-content/50 text-sm">No calculation history yet.</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">Total/HDL: {item.totalHdlRatio}</div>
                            <div className="text-base-content/70 text-xs mt-1">
                              Risk: {item.riskLevel} • {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setTotalCholesterol(item.totalCholesterol);
                              setHdl(item.hdl);
                              setLdl(item.ldl);
                              setTriglycerides(item.triglycerides);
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

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Cholesterol Ratios</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Cholesterol ratios are important indicators of cardiovascular health risk. They provide a more comprehensive 
              view than individual cholesterol values alone.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Ratios:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Total/HDL:</strong> &lt;3.5 optimal, &gt;5.5 high risk</li>
                  <li>• <strong>LDL/HDL:</strong> &lt;2.5 optimal, &gt;5.0 high risk</li>
                  <li>• <strong>Triglycerides/HDL:</strong> &lt;2.0 optimal, &gt;4.0 high risk</li>
                  <li>• <strong>Non-HDL/HDL:</strong> &lt;3.0 optimal, &gt;4.5 high risk</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Risk Factors:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• High ratios indicate increased cardiovascular risk</li>
                  <li>• HDL levels below 40 mg/dL increase risk</li>
                  <li>• Triglycerides above 200 mg/dL are concerning</li>
                  <li>• Family history and lifestyle factors matter</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Medical Disclaimer:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This calculator provides estimates for educational purposes only</li>
                <li>• Always consult healthcare providers for medical advice</li>
                <li>• Individual risk factors may vary significantly</li>
                <li>• Regular cholesterol screening is recommended</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CholesterolRatioCalculator; 