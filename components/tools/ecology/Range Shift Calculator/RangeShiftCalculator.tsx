"use client";

import { useState } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceDot,
  Label,
  Cell,
  Line
} from 'recharts';

export default function RangeShiftCalculator() {
  // --- State Management ---
  // Inputs
  const [initialLat, setInitialLat] = useState<number>(40);
  const [initialLon, setInitialLon] = useState<number>(-100);
  const [finalLat, setFinalLat] = useState<number>(41);
  const [finalLon, setFinalLon] = useState<number>(-99);

  // Outputs
  const [results, setResults] = useState<{
    shiftDistanceKm: number;
    shiftDirection: string;
    latChange: number;
    lonChange: number;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [activeChart, setActiveChart] = useState('map');
  
  const [shiftData, setShiftData] = useState<Array<{x: number, y: number, name: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // Constants for Haversine formula (simplified for small distances, or use a library for accuracy)
  const R = 6371; // Radius of Earth in kilometers

  // --- Calculation Logic ---
  const calculateRangeShift = async () => {
    setError('');
    setIsCalculated(false);
    setResults(null);
    setShiftData([]);
    setIsChartLoading(false);

    if (isNaN(initialLat) || isNaN(initialLon) || isNaN(finalLat) || isNaN(finalLon)) {
      setError('Please enter valid numerical coordinates.');
      return;
    }

    // Convert degrees to radians
    const toRadians = (deg: number) => deg * (Math.PI / 180);
    const lat1 = toRadians(initialLat);
    const lon1 = toRadians(initialLon);
    const lat2 = toRadians(finalLat);
    const lon2 = toRadians(finalLon);

    // Haversine formula to calculate distance between two lat/lon points
    const dLat = lat2 - lat1;
    const dLon = lon2 - lon1;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1) * Math.cos(lat2) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in kilometers

    // Determine direction
    let direction = '';
    const latDiff = finalLat - initialLat;
    const lonDiff = finalLon - initialLon;

    if (latDiff > 0.01) direction += 'North';
    else if (latDiff < -0.01) direction += 'South';

    if (lonDiff > 0.01) direction += 'East';
    else if (lonDiff < -0.01) direction += 'West';

    if (direction === '') direction = 'No significant shift';

    setResults({
      shiftDistanceKm: parseFloat(distance.toFixed(2)),
      shiftDirection: direction,
      latChange: parseFloat(latDiff.toFixed(2)),
      lonChange: parseFloat(lonDiff.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setTimeout(() => {
      setShiftData([
        { x: initialLon, y: initialLat, name: 'Initial Range Centroid' },
        { x: finalLon, y: finalLat, name: 'Final Range Centroid' }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- Data for Charts (Memoized) ---
  // const shiftData = useMemo(() => {
  //   if (!isCalculated || !results) return [];
  //   return [
  //     { x: initialLon, y: initialLat, name: 'Initial Range Centroid' },
  //     { x: finalLon, y: finalLat, name: 'Final Range Centroid' }
  //   ];
  // }, [isCalculated, initialLat, initialLon, finalLat, finalLon, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialLat(40);
    setInitialLon(-100);
    setFinalLat(41);
    setFinalLon(-99);
    setResults(null);
    setIsCalculated(false);
    setError('');
    setShiftData([]);
    setIsChartLoading(false);
  };
  
  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Species Range Coordinates</h2>
            
            {/* Initial Latitude */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Latitude (degrees)</span></label>
              <input type="number" value={initialLat} onChange={(e) => setInitialLat(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 40.71" />
              <label className="label">
                <span className="label-text-alt">Latitude of the initial range centroid</span>
              </label>
            </div>
            
            {/* Initial Longitude */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Longitude (degrees)</span></label>
              <input type="number" value={initialLon} onChange={(e) => setInitialLon(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., -74.01" />
               <label className="label">
                <span className="label-text-alt">Longitude of the initial range centroid</span>
              </label>
            </div>

            {/* Final Latitude */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Final Latitude (degrees)</span></label>
              <input type="number" value={finalLat} onChange={(e) => setFinalLat(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 41.88" />
               <label className="label">
                <span className="label-text-alt">Latitude of the final range centroid</span>
              </label>
            </div>

            {/* Final Longitude */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Final Longitude (degrees)</span></label>
              <input type="number" value={finalLon} onChange={(e) => setFinalLon(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., -87.63" />
               <label className="label">
                <span className="label-text-alt">Longitude of the final range centroid</span>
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
                        <p>The Range Shift Calculator helps quantify the geographic movement of species ranges, often in response to environmental changes like climate change. It calculates the distance and direction of shift between an initial and final geographic centroid of a species' distribution.</p>
                        <p>Understanding range shifts is crucial for predicting ecological impacts, informing conservation strategies, and managing species in a changing world.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Distance calculated using Haversine formula.</p>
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
              <button onClick={calculateRangeShift} className="btn btn-primary w-full btn-lg">
                 Calculate Range Shift
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter coordinates to calculate species range shift</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Range Shift Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Shift Distance:</span>
                    <span className="font-bold text-primary">{results.shiftDistanceKm} km</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Shift Direction:</span>
                    <span className="font-bold text-accent">{results.shiftDirection}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Latitude Change:</span>
                    <span className="font-bold text-info">{results.latChange} degrees</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Longitude Change:</span>
                    <span className="font-bold text-secondary">{results.lonChange} degrees</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'map' ? 'tab-active' : ''}`} onClick={() => setActiveChart('map')}>Range Shift Map</a> 
                  </div>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : shiftData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                      margin={{
                        top: 20,
                        right: 20,
                        bottom: 20,
                        left: 20,
                      }}
                    >
                      <CartesianGrid />
                      <XAxis type="number" dataKey="x" name="Longitude" unit="°" domain={['auto', 'auto']}>
                        <Label value="Longitude" offset={0} position="bottom" />
                      </XAxis>
                      <YAxis type="number" dataKey="y" name="Latitude" unit="°" domain={['auto', 'auto']}>
                        <Label value="Latitude" angle={-90} position="left" />
                      </YAxis>
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(value: number, name: string) => [`${value.toFixed(2)}°`, name]} />
                      <Legend />
                      <Scatter name="Range Centroids" data={shiftData} fill="#8884d8">
                        <Cell fill="#3B82F6" /> {/* Initial - Blue */}
                        <Cell fill="#10B981" /> {/* Final - Green */}
                      </Scatter>
                      {/* Optional: Add a line connecting the two points */}
                      {isCalculated && results && (
                        <Line
                          type="monotone"
                          dataKey="y"
                          data={shiftData}
                          stroke="#8B5CF6"
                          strokeDasharray="5 5"
                          dot={false}
                          activeDot={false}
                          isAnimationActive={false}
                        />
                      )}
                    </ScatterChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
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
