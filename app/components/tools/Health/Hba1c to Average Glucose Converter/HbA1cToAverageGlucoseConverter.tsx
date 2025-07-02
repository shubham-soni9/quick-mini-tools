"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface HbA1cResult {
  hba1c: number;
  averageGlucose: number;
  glucoseRange: { min: number; max: number };
  category: string;
  riskLevel: string;
  recommendations: string[];
  timestamp: Date;
}

const HbA1cToAverageGlucoseConverter: React.FC = () => {
  const [hba1c, setHbA1c] = useState<number>(6.0);
  const [result, setResult] = useState<HbA1cResult | null>(null);
  const [history, setHistory] = useState<HbA1cResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "summary" | "glucose">(null);

  const calculateAverageGlucose = (): HbA1cResult => {
    // ADA formula: Average Glucose = (HbA1c * 28.7) - 46.7
    const averageGlucose = (hba1c * 28.7) - 46.7;
    const minGlucose = averageGlucose - 15;
    const maxGlucose = averageGlucose + 15;

    let category = 'Normal';
    let riskLevel = 'Low';
    let recommendations: string[] = [];

    if (hba1c < 5.7) {
      category = 'Normal';
      riskLevel = 'Low';
      recommendations.push('Maintain healthy lifestyle habits');
    } else if (hba1c < 6.5) {
      category = 'Prediabetes';
      riskLevel = 'Moderate';
      recommendations.push('Focus on weight management and exercise');
      recommendations.push('Monitor blood glucose regularly');
      recommendations.push('Consider dietary changes to reduce carbohydrate intake');
    } else if (hba1c < 7.0) {
      category = 'Diabetes (Controlled)';
      riskLevel = 'Moderate';
      recommendations.push('Continue current diabetes management plan');
      recommendations.push('Regular monitoring and medical follow-up');
    } else if (hba1c < 8.0) {
      category = 'Diabetes (Suboptimal)';
      riskLevel = 'High';
      recommendations.push('Consult healthcare provider for treatment adjustment');
      recommendations.push('Increase monitoring frequency');
      recommendations.push('Focus on medication adherence and lifestyle changes');
    } else {
      category = 'Diabetes (Poor Control)';
      riskLevel = 'Very High';
      recommendations.push('Immediate medical consultation required');
      recommendations.push('Intensive diabetes management needed');
      recommendations.push('Consider medication adjustments');
    }

    return {
      hba1c,
      averageGlucose: Math.round(averageGlucose),
      glucoseRange: { min: Math.round(minGlucose), max: Math.round(maxGlucose) },
      category,
      riskLevel,
      recommendations,
      timestamp: new Date()
    };
  };

  useEffect(() => {
    const newResult = calculateAverageGlucose();
    setResult(newResult);
  }, [hba1c]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('hba1cConverterHistory');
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

  const addToHistory = () => {
    if (result) {
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('hba1cConverterHistory', JSON.stringify(newHistory));
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('hba1cConverterHistory');
  };

  const copyToClipboard = (type: "summary" | "glucose") => {
    if (!result) return;
    
    let text = '';
    if (type === "summary") {
      text = `HbA1c to Average Glucose Converter Summary\n\nHbA1c: ${result.hba1c}%\nAverage Glucose: ${result.averageGlucose} mg/dL\nGlucose Range: ${result.glucoseRange.min}-${result.glucoseRange.max} mg/dL\n\nCategory: ${result.category}\nRisk Level: ${result.riskLevel}`;
    } else {
      text = `${result.averageGlucose} mg/dL (${result.glucoseRange.min}-${result.glucoseRange.max})`;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const quickExamples = [
    { hba1c: 5.5, description: 'Normal' },
    { hba1c: 6.0, description: 'Prediabetes' },
    { hba1c: 7.0, description: 'Controlled Diabetes' },
    { hba1c: 8.5, description: 'Poor Control' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setHbA1c(example.hba1c);
  };

  const chartData = result ? [
    { name: 'HbA1c', value: result.hba1c, target: 6.5 },
    { name: 'Avg Glucose', value: result.averageGlucose / 20, target: 140 / 20 }
  ] : [];

  const tool = getToolById("hba1c-to-average-glucose-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                HbA1c to Average Glucose Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert HbA1c percentage to estimated average glucose levels for diabetes monitoring
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">HbA1c (%)</span>
              </label>
              <input
                type="number"
                value={hba1c}
                onChange={(e) => setHbA1c(Number(e.target.value))}
                className="input input-bordered w-full"
                min="3.0"
                max="15.0"
                step="0.1"
              />
            </div>

            <div className="divider"></div>
            
            {result && (
              <div className="space-y-4">
                <div className="bg-base-200 p-4 rounded-lg text-center">
                  <div className="text-sm font-medium text-base-content/70">Estimated Average Glucose</div>
                  <div className="text-3xl font-bold text-base-content">{result.averageGlucose} mg/dL</div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Range: {result.glucoseRange.min} - {result.glucoseRange.max} mg/dL
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Category</div>
                    <div className="text-lg font-semibold text-base-content">{result.category}</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Risk Level</div>
                    <div className="text-lg font-semibold text-base-content">{result.riskLevel}</div>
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
                    onClick={() => copyToClipboard("glucose")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "glucose" ? "Copied!" : "Copy Glucose"}
                  </button>
                </div>
              </div>
            )}

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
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
          </div>
        </div>
        
        <div className="space-y-3 flex-1">
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">HbA1c vs Target</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="target" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Conversion History</h3>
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
                    <p className="text-base-content/50 text-sm">No conversion history yet.</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">HbA1c: {item.hba1c}% → {item.averageGlucose} mg/dL</div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.category} • {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => setHbA1c(item.hba1c)}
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
          <h3 className="card-title text-base">About HbA1c to Glucose Conversion</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              HbA1c (glycated hemoglobin) reflects average blood glucose levels over 2-3 months. 
              This converter uses the ADA formula to estimate average glucose from HbA1c values.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">HbA1c Categories:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>&lt;5.7%:</strong> Normal (low diabetes risk)</li>
                  <li>• <strong>5.7-6.4%:</strong> Prediabetes (increased risk)</li>
                  <li>• <strong>6.5%+:</strong> Diabetes (diagnostic threshold)</li>
                  <li>• <strong>&lt;7.0%:</strong> Target for most diabetics</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Conversion Formula:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>ADA Formula:</strong> Avg Glucose = (HbA1c × 28.7) - 46.7</li>
                  <li>• <strong>Range:</strong> ±15 mg/dL from calculated average</li>
                  <li>• <strong>Units:</strong> mg/dL (US standard)</li>
                  <li>• <strong>Accuracy:</strong> ±15% of actual values</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Medical Disclaimer:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This converter provides estimates for educational purposes only</li>
                <li>• Always consult healthcare providers for medical advice</li>
                <li>• Individual variations may affect actual glucose levels</li>
                <li>• Regular monitoring and medical supervision are essential</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HbA1cToAverageGlucoseConverter; 