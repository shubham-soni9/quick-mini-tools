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
  Cell,
  Label
} from 'recharts';

export default function RestorationSuccessCalculator() {
  // --- State Management ---
  // Inputs
  const [baselineIndex, setBaselineIndex] = useState<number>(10); // e.g., initial ecological health score
  const [postRestorationIndex, setPostRestorationIndex] = useState<number>(50); // e.g., ecological health after restoration
  const [targetIndex, setTargetIndex] = useState<number>(80); // e.g., desired ecological health target

  // Outputs
  const [results, setResults] = useState({
    restorationSuccessScore: 0,
    progressToTarget: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'indices' | 'progress'>('indices');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateRestorationSuccess = async () => {
    // Validate inputs
    if (baselineIndex < 0 || postRestorationIndex < 0 || targetIndex < 0) {
      setError('All index values must be non-negative.');
      setIsCalculated(false);
      setIndexComparisonData([]);
      setProgressChartData([]);
      return;
    }
    if (postRestorationIndex < baselineIndex) {
      setError('Post-Restoration Index must be greater than or equal to Baseline Index for success.');
      setIsCalculated(false);
      setIndexComparisonData([]);
      setProgressChartData([]);
      return;
    }
    if (targetIndex < baselineIndex) {
      setError('Target Index must be greater than or equal to Baseline Index.');
      setIsCalculated(false);
      setIndexComparisonData([]);
      setProgressChartData([]);
      return;
    }
    if (targetIndex === baselineIndex && postRestorationIndex > baselineIndex) {
        setError('If Target Index is same as Baseline, Post-Restoration cannot exceed it.');
        setIsCalculated(false);
        setIndexComparisonData([]);
        setProgressChartData([]);
        return;
    }
    setError('');

    let restorationSuccessScore = 0;
    if (baselineIndex === 0) {
        // If baseline is 0, success is directly proportional to post-restoration index relative to target
        restorationSuccessScore = targetIndex > 0 ? (postRestorationIndex / targetIndex) * 100 : (postRestorationIndex > 0 ? 100 : 0);
    } else {
        restorationSuccessScore = ((postRestorationIndex - baselineIndex) / baselineIndex) * 100;
    }

    let progressToTarget = 0;
    if (targetIndex === baselineIndex) {
        progressToTarget = postRestorationIndex >= baselineIndex ? 100 : 0; // If target is baseline, any improvement means 100% progress to target
    } else {
        progressToTarget = ((postRestorationIndex - baselineIndex) / (targetIndex - baselineIndex)) * 100;
    }
    
    setResults({
      restorationSuccessScore: parseFloat(restorationSuccessScore.toFixed(2)),
      progressToTarget: parseFloat(progressToTarget.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const indexData = [
        { name: 'Baseline', value: baselineIndex },
        { name: 'Post-Restoration', value: postRestorationIndex },
        { name: 'Target', value: targetIndex }
      ];
      const progressData = [
        { name: 'Progress to Target', value: parseFloat(progressToTarget.toFixed(2)) }
      ];
      setIndexComparisonData(indexData);
      setProgressChartData(progressData);
      setIsChartLoading(false);
    }, 0);
  };

  const [indexComparisonData, setIndexComparisonData] = useState<Array<{name: string, value: number}>>([]);
  const [progressChartData, setProgressChartData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setBaselineIndex(10);
    setPostRestorationIndex(50);
    setTargetIndex(80);
    setResults({ restorationSuccessScore: 0, progressToTarget: 0 });
    setIsCalculated(false);
    setError('');
    setIndexComparisonData([]);
    setProgressChartData([]);
    setIsChartLoading(false);
  };
  
  const getSuccessLevel = () => {
      if(results.progressToTarget >= 100) return { text: "Target Achieved!", color: "text-success"};
      if(results.progressToTarget >= 75) return { text: "Excellent Progress", color: "text-primary"};
      if(results.progressToTarget >= 50) return { text: "Good Progress", color: "text-info"};
      if(results.progressToTarget >= 25) return { text: "Moderate Progress", color: "text-warning"};
      return {text: "Early Stages", color: "text-base-content"}
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Restoration Metrics</h2>
            
            {/* Baseline Ecological Index */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Baseline Ecological Index</span></label>
              <input type="number" value={baselineIndex} onChange={(e) => setBaselineIndex(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
              <label className="label">
                <span className="label-text-alt">Score representing ecological health before restoration (e.g., 0-100)</span>
              </label>
            </div>
            
            {/* Post-Restoration Ecological Index */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Post-Restoration Ecological Index</span></label>
              <input type="number" value={postRestorationIndex} onChange={(e) => setPostRestorationIndex(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
               <label className="label">
                <span className="label-text-alt">Score representing ecological health after restoration</span>
              </label>
            </div>

            {/* Target Ecological Index */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Target Ecological Index</span></label>
              <input type="number" value={targetIndex} onChange={(e) => setTargetIndex(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 80" />
               <label className="label">
                <span className="label-text-alt">Desired ecological health target score</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Restoration Success Calculator helps evaluate the effectiveness of ecological restoration projects by comparing baseline ecological conditions to post-restoration conditions and a defined target. It provides insights into the progress made and the overall success of the restoration efforts.</p>
                        <p>Ecological restoration aims to assist the recovery of an ecosystem that has been degraded, damaged, or destroyed. Measuring success is crucial for adaptive management and demonstrating the value of restoration investments.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Restoration Success Score = ((Post-Restoration Index - Baseline Index) / Baseline Index) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Progress to Target = ((Post-Restoration Index - Baseline Index) / (Target Index - Baseline Index)) * 100</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRestorationSuccess} className="btn btn-primary w-full btn-lg">
                 Calculate Restoration Success
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter index values to calculate restoration success</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Restoration Efficacy</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Restoration Success Score:</span>
                    <span className="font-bold text-primary">{results.restorationSuccessScore}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Progress Towards Target:</span>
                    <span className="font-bold text-accent">{results.progressToTarget}%</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Overall Status:</span>
                    <span className={`font-bold ${getSuccessLevel().color}`}>{getSuccessLevel().text}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'indices' ? 'tab-active' : ''}`} onClick={() => setActiveChart('indices')}>Index Comparison</a> 
                    <a className={`tab ${activeChart === 'progress' ? 'tab-active' : ''}`} onClick={() => setActiveChart('progress')}>Progress to Target</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : (activeChart === 'indices' && indexComparisonData.length > 0) ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={indexComparisonData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis domain={[0, (dataMax: number) => Math.max(dataMax + 10, 100)]}>
                               <Label value="Ecological Index Score" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => value.toFixed(2)} />
                           <Legend />
                           <Bar dataKey="value" name="Index Score">
                               <Cell fill="#F59E0B" /> {/* Warning - Baseline */}
                               <Cell fill="#10B981" /> {/* Success - Post-Restoration */}
                               <Cell fill="#3B82F6" /> {/* Primary - Target */}
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  ) : (activeChart === 'progress' && progressChartData.length > 0) ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={progressChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 100]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
                        <Bar dataKey="value" name="Progress" barSize={40} fill="#EF4444" /> {/* Accent */}
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Restoration Success" to generate chart
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
