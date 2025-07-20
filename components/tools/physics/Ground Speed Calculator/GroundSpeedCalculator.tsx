"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell
} from 'recharts';

interface FlightInputs {
  trueAirspeed: number;
  windSpeed: number;
  windDirection: number;
  heading: number;
}

interface FlightResults {
  groundSpeed: number;
  windCorrectionAngle: number;
  course: number;
  driftAngle: number;
  crosswind: number;
  headwind: number;
}

export default function GroundSpeedCalculator() {
  const [inputs, setInputs] = useState<FlightInputs>({
    trueAirspeed: 150,
    windSpeed: 20,
    windDirection: 270,
    heading: 90
  });

  const [results, setResults] = useState<FlightResults | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'wind' | 'speed' | 'radar'>('wind');
  const [copied, setCopied] = useState<null | 'summary' | 'data'>(null);

  // Calculate ground speed and related parameters
  const calculateGroundSpeed = () => {
    const { trueAirspeed, windSpeed, windDirection, heading } = inputs;
    
    // Convert angles to radians
    const headingRad = (heading * Math.PI) / 180;
    const windDirRad = (windDirection * Math.PI) / 180;
    
    // Calculate wind angle relative to aircraft heading
    const windAngle = windDirRad - headingRad;
    
    // Calculate wind components
    const headwind = windSpeed * Math.cos(windAngle);
    const crosswind = windSpeed * Math.sin(windAngle);
    
    // Calculate ground speed using vector addition
    const groundSpeed = Math.sqrt(
      Math.pow(trueAirspeed + headwind, 2) + Math.pow(crosswind, 2)
    );
    
    // Calculate wind correction angle (WCA)
    const windCorrectionAngle = Math.atan2(crosswind, trueAirspeed + headwind) * (180 / Math.PI);
    
    // Calculate course (heading + WCA)
    const course = heading + windCorrectionAngle;
    
    // Calculate drift angle
    const driftAngle = Math.atan2(crosswind, trueAirspeed) * (180 / Math.PI);
    
    setResults({
      groundSpeed: parseFloat(groundSpeed.toFixed(2)),
      windCorrectionAngle: parseFloat(windCorrectionAngle.toFixed(2)),
      course: parseFloat(course.toFixed(2)),
      driftAngle: parseFloat(driftAngle.toFixed(2)),
      crosswind: parseFloat(crosswind.toFixed(2)),
      headwind: parseFloat(headwind.toFixed(2))
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setInputs({
      trueAirspeed: 150,
      windSpeed: 20,
      windDirection: 270,
      heading: 90
    });
    setResults(null);
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'data') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Data for wind analysis chart
  const windData = results ? [
    { component: 'Headwind', value: parseFloat(Math.abs(results.headwind).toFixed(2)), color: results.headwind < 0 ? '#EF4444' : '#10B981' },
    { component: 'Crosswind', value: parseFloat(Math.abs(results.crosswind).toFixed(2)), color: '#3B82F6' }
  ] : [];

  // Data for speed comparison chart
  const speedData = results ? [
    { type: 'True Airspeed', value: parseFloat(inputs.trueAirspeed.toFixed(2)), color: '#8884d8' },
    { type: 'Ground Speed', value: results.groundSpeed, color: '#82ca9d' }
  ] : [];

  // Data for radar chart
  const radarData = results ? [
    {
      subject: 'TAS',
      A: parseFloat(inputs.trueAirspeed.toFixed(2)),
      fullMark: Math.max(inputs.trueAirspeed, results.groundSpeed) * 1.2
    },
    {
      subject: 'GS',
      A: results.groundSpeed,
      fullMark: Math.max(inputs.trueAirspeed, results.groundSpeed) * 1.2
    },
    {
      subject: 'Wind',
      A: parseFloat(inputs.windSpeed.toFixed(2)),
      fullMark: Math.max(inputs.trueAirspeed, results.groundSpeed) * 1.2
    }
  ] : [];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="font-semibold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value.toFixed(2)} knots`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const getWindDirectionName = (degrees: number): string => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Flight Parameters</h2>
            <p className="text-sm text-base-content/70 -mt-2 mb-4">Calculate ground speed and wind correction.</p>

            {/* True Airspeed */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">True Airspeed</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.trueAirspeed}
                  onChange={(e) => setInputs({ ...inputs, trueAirspeed: Number(e.target.value) })}
                  placeholder="Enter airspeed"
                  className="input input-bordered join-item w-full"
                  min="0"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">kts</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="500" 
                value={inputs.trueAirspeed} 
                onChange={(e) => setInputs({ ...inputs, trueAirspeed: Number(e.target.value) })}
                className="range range-primary mt-3" 
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Aircraft speed through the air
                </span>
              </div>
            </div>

            {/* Wind Speed */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Wind Speed</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.windSpeed}
                  onChange={(e) => setInputs({ ...inputs, windSpeed: Number(e.target.value) })}
                  placeholder="Enter wind speed"
                  className="input input-bordered join-item w-full"
                  min="0"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">kts</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={inputs.windSpeed} 
                onChange={(e) => setInputs({ ...inputs, windSpeed: Number(e.target.value) })}
                className="range range-secondary mt-3" 
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Wind speed in knots
                </span>
              </div>
            </div>

            {/* Wind Direction */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Wind Direction</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.windDirection}
                  onChange={(e) => setInputs({ ...inputs, windDirection: Number(e.target.value) })}
                  placeholder="Enter direction"
                  className="input input-bordered join-item w-full"
                  min="0"
                  max="359"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">°</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  {getWindDirectionName(inputs.windDirection)} ({inputs.windDirection.toFixed(1)}°)
                </span>
              </div>
            </div>

            {/* Aircraft Heading */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Aircraft Heading</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.heading}
                  onChange={(e) => setInputs({ ...inputs, heading: Number(e.target.value) })}
                  placeholder="Enter heading"
                  className="input input-bordered join-item w-full"
                  min="0"
                  max="359"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">°</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  {getWindDirectionName(inputs.heading)} ({inputs.heading.toFixed(1)}°)
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `True Airspeed: ${inputs.trueAirspeed.toFixed(2)}kts\nWind Speed: ${inputs.windSpeed.toFixed(2)}kts\nWind Direction: ${inputs.windDirection.toFixed(2)}°\nHeading: ${inputs.heading.toFixed(2)}°\nGround Speed: ${results?.groundSpeed.toFixed(2)}kts\nWind Correction: ${results?.windCorrectionAngle.toFixed(2)}°\nCourse: ${results?.course.toFixed(2)}°\nDrift Angle: ${results?.driftAngle.toFixed(2)}°`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateGroundSpeed}
                className="btn btn-primary w-full btn-lg"
                disabled={inputs.trueAirspeed <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Ground Speed
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results */}
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body items-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h2 className="card-title text-xl mt-4">Results will be shown here</h2>
                <p className="text-base-content/60">Enter your parameters and click "Calculate".</p>
              </div>
            </div>
          ) : (
            <>
              {/* Summary Results */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Flight Analysis</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Ground Speed:</span>
                      <span className="font-bold text-lg text-primary">{results?.groundSpeed.toFixed(2)} kts</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Wind Correction:</span>
                      <span className="font-semibold text-secondary">{results?.windCorrectionAngle.toFixed(2)}°</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Course:</span>
                      <span className="font-semibold">{results?.course.toFixed(2)}°</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Drift Angle:</span>
                      <span className="font-semibold">{results?.driftAngle.toFixed(2)}°</span>
                    </div>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Headwind/Tailwind:</span>
                      <span className={`font-semibold ${results?.headwind !== undefined && results.headwind < 0 ? 'text-success' : 'text-error'}`}>
                        {results?.headwind !== undefined ? results.headwind.toFixed(2) : '--'} kts
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Crosswind:</span>
                      <span className="font-semibold text-info">{results?.crosswind.toFixed(2)} kts</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">Visual Analysis</h3>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setActiveChart('wind')}
                        className={`btn btn-xs ${activeChart === 'wind' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Wind
                      </button>
                      <button
                        onClick={() => setActiveChart('speed')}
                        className={`btn btn-xs ${activeChart === 'speed' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Speed
                      </button>
                      <button
                        onClick={() => setActiveChart('radar')}
                        className={`btn btn-xs ${activeChart === 'radar' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Radar
                      </button>
                    </div>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'wind' ? (
                        <BarChart data={windData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="component" />
                          <YAxis 
                            unit=" kts" 
                            tickFormatter={(value) => Number(value).toFixed(2)}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="value" fill="#8884d8">
                            {windData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      ) : activeChart === 'speed' ? (
                        <BarChart data={speedData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="type" />
                          <YAxis 
                            unit=" kts" 
                            tickFormatter={(value) => Number(value).toFixed(2)}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="value" fill="#8884d8">
                            {speedData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      ) : (
                        <RadarChart data={radarData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="subject" />
                          <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} />
                          <Radar name="Speed" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                          <Legend />
                        </RadarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              {isCalculated && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Quick Actions</h3>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => copyToClipboard(
                            windData.map(row => 
                              `${row.component}: ${row.value.toFixed(2)}kts`
                            ).join('\n'),
                            'data'
                          )}
                          disabled={windData.length === 0}
                          className="btn btn-outline btn-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy Data
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Ground Speed Calculation</h3>
          <div className="space-y-3 text-sm">
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div>
                <h4 className="font-bold">Aviation Navigation</h4>
                <div className="text-xs">Ground speed is the actual speed of an aircraft relative to the ground, accounting for wind effects.</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-primary">Key Concepts</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• TAS: True Airspeed (speed through air)</li>
                  <li>• GS: Ground Speed (speed over ground)</li>
                  <li>• WCA: Wind Correction Angle</li>
                  <li>• Course: Actual track flown</li>
                </ul>
              </div>
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-secondary">Wind Effects</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• Headwind: Reduces ground speed</li>
                  <li>• Tailwind: Increases ground speed</li>
                  <li>• Crosswind: Causes drift</li>
                  <li>• WCA compensates for drift</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}