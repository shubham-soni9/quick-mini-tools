"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

interface PhotonInputs {
  wavelength: number; // nm
  frequency: number; // Hz
  waveNumber: number; // cm^-1
  mode: "wavelength" | "frequency" | "wave_number";
}

interface CalculationResult {
  energy: number;
  wavelength: number;
  frequency: number;
  waveNumber: number;
  energyEV: number;
  colorName: string;
}

export default function PhotonEnergyCalculator() {
  const [inputs, setInputs] = useState<PhotonInputs>({
    wavelength: 500, // visible light
    frequency: 0,
    waveNumber: 0,
    mode: "wavelength"
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'energy_vs_wavelength' | 'energy_vs_frequency' | 'spectrum_breakdown'>('energy_vs_wavelength');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const h = 6.62607015e-34; // Planck's constant in J⋅s
  const c = 299792458; // Speed of light in m/s
  const eV = 1.602176634e-19; // Electron volt in J

  // Calculate photon energy: E = hν = hc/λ
  function calculateEnergy(wavelength: number, frequency: number, waveNumber: number): number {
    if (wavelength > 0) {
      return (h * c) / (wavelength * 1e-9); // Convert nm to m
    } else if (frequency > 0) {
      return h * frequency;
    } else if (waveNumber > 0) {
      return h * c * waveNumber * 100; // Convert cm^-1 to m^-1
    }
    return 0;
  }

  // Convert wavelength to frequency
  function wavelengthToFrequency(wavelength: number): number {
    return c / (wavelength * 1e-9);
  }

  // Convert frequency to wavelength
  function frequencyToWavelength(frequency: number): number {
    return (c / frequency) * 1e9; // Convert to nm
  }

  // Convert wavelength to wave number
  function wavelengthToWaveNumber(wavelength: number): number {
    return 1e7 / wavelength; // Convert nm to cm^-1
  }

  // Get color name for wavelength
  function getColorName(wavelength: number): string {
    if (wavelength < 400) return "Ultraviolet";
    if (wavelength < 450) return "Violet";
    if (wavelength < 485) return "Blue";
    if (wavelength < 500) return "Cyan";
    if (wavelength < 565) return "Green";
    if (wavelength < 590) return "Yellow";
    if (wavelength < 625) return "Orange";
    if (wavelength < 740) return "Red";
    return "Infrared";
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let wavelength = 0;
    let frequency = 0;
    let waveNumber = 0;
    
    if (inputs.mode === "wavelength") {
      if (inputs.wavelength <= 0) {
        setError("Wavelength must be positive");
        setResult(null);
        return;
      }
      wavelength = inputs.wavelength;
      frequency = wavelengthToFrequency(wavelength);
      waveNumber = wavelengthToWaveNumber(wavelength);
    } else if (inputs.mode === "frequency") {
      if (inputs.frequency <= 0) {
        setError("Frequency must be positive");
        setResult(null);
        return;
      }
      frequency = inputs.frequency;
      wavelength = frequencyToWavelength(frequency);
      waveNumber = wavelengthToWaveNumber(wavelength);
    } else {
      if (inputs.waveNumber <= 0) {
        setError("Wave number must be positive");
        setResult(null);
        return;
      }
      waveNumber = inputs.waveNumber;
      wavelength = 1e7 / waveNumber; // Convert cm^-1 to nm
      frequency = wavelengthToFrequency(wavelength);
    }

    const energy = calculateEnergy(wavelength, frequency, waveNumber);
    const energyEV = energy / eV;
    const colorName = getColorName(wavelength);
    
    const calculationResult: CalculationResult = { 
      energy, 
      wavelength, 
      frequency, 
      waveNumber, 
      energyEV,
      colorName
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        wavelength, 
        frequency, 
        waveNumber, 
        energy,
        energyEV,
        colorName,
        timestamp: new Date()
      },
      ...history.slice(0, 9)
    ]);
  }

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'history') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setInputs({
      wavelength: 500,
      frequency: 0,
      waveNumber: 0,
      mode: "wavelength"
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: energy vs. wavelength (visible spectrum)
  const energyVsWavelengthData = Array.from({ length: 21 }, (_, i) => {
    const wavelength = 380 + i * 18; // 380 to 740 nm (visible spectrum)
    const energy = calculateEnergy(wavelength, 0, 0);
    return {
      wavelength: Number(wavelength.toFixed(0)),
      energy: Number((energy / eV).toFixed(2)), // in eV
      color: getColorName(wavelength)
    };
  });

  // Chart data: energy vs. frequency
  const energyVsFrequencyData = Array.from({ length: 21 }, (_, i) => {
    const frequency = 1e14 + i * 1e14; // 1e14 to 2.1e15 Hz
    const energy = h * frequency;
    return {
      frequency: Number((frequency / 1e14).toFixed(1)), // in units of 10^14 Hz
      energy: Number((energy / eV).toFixed(2)) // in eV
    };
  });

  // Chart data: spectrum breakdown
  const spectrumBreakdownData = [
    { region: 'Gamma Ray', minWavelength: 0.01, maxWavelength: 0.1, energy: calculateEnergy(0.05, 0, 0) / eV },
    { region: 'X-Ray', minWavelength: 0.1, maxWavelength: 10, energy: calculateEnergy(5, 0, 0) / eV },
    { region: 'Ultraviolet', minWavelength: 10, maxWavelength: 400, energy: calculateEnergy(200, 0, 0) / eV },
    { region: 'Visible', minWavelength: 400, maxWavelength: 700, energy: calculateEnergy(550, 0, 0) / eV },
    { region: 'Infrared', minWavelength: 700, maxWavelength: 1000000, energy: calculateEnergy(500000, 0, 0) / eV }
  ];

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];

  // Custom tooltips
  const WavelengthTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Wavelength: {label} nm</p>
          <p className="text-sm">
            Energy: <span className="font-medium">{payload[0].value.toFixed(2)} eV</span>
          </p>
          <p className="text-sm">
            Color: <span className="font-medium">{payload[0].payload.color}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const FrequencyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Frequency: {label} × 10¹⁴ Hz</p>
          <p className="text-sm">
            Energy: <span className="font-medium">{payload[0].value.toFixed(2)} eV</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h3 className="card-title">Photon Energy Calculator</h3>
            <p className="text-base-content/70">Calculate photon energy from wavelength, frequency, or wave number</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Input Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "wavelength" | "frequency" | "wave_number" })}
              >
                <option value="wavelength">Wavelength</option>
                <option value="frequency">Frequency</option>
                <option value="wave_number">Wave Number</option>
              </select>
            </div>

            {inputs.mode === "wavelength" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Wavelength</span>
                  <span className="label-text-alt">nm</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.wavelength}
                  min={1}
                  step={1}
                  onChange={e => setInputs({ ...inputs, wavelength: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Wavelength in nanometers (visible: 380-740 nm)
                  </span>
                </div>
              </div>
            )}

            {inputs.mode === "frequency" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Frequency</span>
                  <span className="label-text-alt">Hz</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.frequency}
                  min={1e6}
                  step={1e12}
                  onChange={e => setInputs({ ...inputs, frequency: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Frequency in hertz
                  </span>
                </div>
              </div>
            )}

            {inputs.mode === "wave_number" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Wave Number</span>
                  <span className="label-text-alt">cm⁻¹</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.waveNumber}
                  min={1}
                  step={100}
                  onChange={e => setInputs({ ...inputs, waveNumber: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Wave number in cm⁻¹ (reciprocal wavelength)
                  </span>
                </div>
              </div>
            )}

            {error && (
              <div className="alert alert-error mt-2">
                <span>{error}</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Photon Energy: ${result?.energy.toExponential(2)} J (${result?.energyEV.toFixed(2)} eV)\nWavelength: ${result?.wavelength.toFixed(2)} nm\nFrequency: ${result?.frequency.toExponential(2)} Hz`,
                  'summary'
                )}
                disabled={!result}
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
                onClick={handleCalculate}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  inputs.mode === "wavelength" ? inputs.wavelength <= 0 :
                  inputs.mode === "frequency" ? inputs.frequency <= 0 :
                  inputs.waveNumber <= 0
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Energy
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter photon details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Energy:</span>
                    <span className="font-bold text-lg text-primary">{result.energy.toExponential(2)} J</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({result.energyEV.toFixed(2)} eV)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Wavelength:</span>
                    <span className="font-semibold">{result.wavelength.toFixed(2)} nm</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({result.colorName})
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-semibold">{result.frequency.toExponential(2)} Hz</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Wave Number:</span>
                    <span className="font-semibold">{result.waveNumber.toFixed(2)} cm⁻¹</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Planck's Constant:</span>
                    <span className="font-semibold">{h.toExponential(2)} J⋅s</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('energy_vs_wavelength')}
                      className={`btn btn-xs ${activeChart === 'energy_vs_wavelength' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      E vs λ
                    </button>
                    <button
                      onClick={() => setActiveChart('energy_vs_frequency')}
                      className={`btn btn-xs ${activeChart === 'energy_vs_frequency' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      E vs ν
                    </button>
                    <button
                      onClick={() => setActiveChart('spectrum_breakdown')}
                      className={`btn btn-xs ${activeChart === 'spectrum_breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Spectrum
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'energy_vs_wavelength' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={energyVsWavelengthData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="wavelength" label={{ value: "Wavelength (nm)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Energy (eV)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<WavelengthTooltip />} />
                        <Line type="monotone" dataKey="energy" stroke="#3b82f6" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy_vs_frequency' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={energyVsFrequencyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="frequency" label={{ value: "Frequency (×10¹⁴ Hz)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Energy (eV)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<FrequencyTooltip />} />
                        <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'spectrum_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={spectrumBreakdownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="region" />
                        <YAxis label={{ value: "Energy (eV)", angle: -90, position: "insideLeft" }} />
                        <Tooltip formatter={(value: number) => value.toExponential(2)} />
                        <Bar dataKey="energy" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Calculation History</h3>
              <button
                onClick={() => copyToClipboard(
                  history.map(item => 
                    `${item.mode.replace('_', ' ')}: E=${item.energy.toExponential(2)} J (${item.energyEV.toFixed(2)} eV), λ=${item.wavelength.toFixed(2)} nm`
                  ).join('\n'),
                  'history'
                )}
                className="btn btn-outline btn-sm"
              >
                {copied === 'history' ? 'Copied!' : 'Copy History'}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Mode</th>
                    <th>Wavelength (nm)</th>
                    <th>Frequency (Hz)</th>
                    <th>Energy (eV)</th>
                    <th>Color</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{item.wavelength.toFixed(2)}</td>
                      <td className="font-mono">{item.frequency.toExponential(2)}</td>
                      <td className="font-mono">{item.energyEV.toFixed(2)}</td>
                      <td className="capitalize">{item.colorName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}