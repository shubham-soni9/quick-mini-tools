"use client";

import { useState, useEffect } from 'react';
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
  AreaChart,
  Area
} from 'recharts';

interface AttenuationDetails {
  inputVoltage: number;
  outputVoltage: number;
  inputPower: number;
  outputPower: number;
  frequency: number;
  distance: number;
  attenuationType: 'voltage' | 'power' | 'distance';
  attenuation: number;
  attenuationDB: number;
  gain: number;
  gainDB: number;
}

interface FrequencyResponse {
  frequency: number;
  attenuation: number;
  gain: number;
}

export default function AttenuationCalculator() {
  const [attenuationDetails, setAttenuationDetails] = useState<AttenuationDetails>({
    inputVoltage: 10,
    outputVoltage: 5,
    inputPower: 100,
    outputPower: 25,
    frequency: 1000,
    distance: 100,
    attenuationType: 'voltage',
    attenuation: 0,
    attenuationDB: 0,
    gain: 0,
    gainDB: 0
  });

  const [frequencyResponse, setFrequencyResponse] = useState<FrequencyResponse[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'response'>(null);
  const [activeChart, setActiveChart] = useState<'attenuation' | 'gain' | 'frequency' | 'comparison'>('attenuation');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Calculate voltage attenuation
  const calculateVoltageAttenuation = (input: number, output: number): number => {
    if (input === 0) return 0;
    return input / output;
  };

  // Calculate power attenuation
  const calculatePowerAttenuation = (input: number, output: number): number => {
    if (output === 0) return 0;
    return input / output;
  };

  // Calculate attenuation in decibels
  const calculateAttenuationDB = (attenuation: number): number => {
    return 20 * Math.log10(attenuation);
  };

  // Calculate power attenuation in decibels
  const calculatePowerAttenuationDB = (input: number, output: number): number => {
    if (output === 0) return 0;
    return 10 * Math.log10(input / output);
  };

  // Calculate gain
  const calculateGain = (output: number, input: number): number => {
    if (input === 0) return 0;
    return output / input;
  };

  // Calculate gain in decibels
  const calculateGainDB = (gain: number): number => {
    return 20 * Math.log10(gain);
  };

  // Calculate frequency response
  const calculateFrequencyResponse = (baseFreq: number, baseAttenuation: number): FrequencyResponse[] => {
    const response: FrequencyResponse[] = [];
    const frequencies = [10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000];
    
    frequencies.forEach(freq => {
      // Simple frequency-dependent attenuation model
      const freqRatio = freq / baseFreq;
      const attenuation = baseAttenuation * Math.sqrt(freqRatio);
      const gain = 1 / attenuation;
      
      response.push({
        frequency: freq,
        attenuation: Math.round(attenuation * 100) / 100,
        gain: Math.round(gain * 100) / 100
      });
    });
    
    return response;
  };

  // Process attenuation calculation
  const calculateAttenuation = () => {
    let attenuation = 0;
    let attenuationDB = 0;
    let gain = 0;
    let gainDB = 0;

    if (attenuationDetails.attenuationType === 'voltage') {
      attenuation = calculateVoltageAttenuation(attenuationDetails.inputVoltage, attenuationDetails.outputVoltage);
      attenuationDB = calculateAttenuationDB(attenuation);
      gain = calculateGain(attenuationDetails.outputVoltage, attenuationDetails.inputVoltage);
      gainDB = calculateGainDB(gain);
    } else if (attenuationDetails.attenuationType === 'power') {
      attenuation = calculatePowerAttenuation(attenuationDetails.inputPower, attenuationDetails.outputPower);
      attenuationDB = calculatePowerAttenuationDB(attenuationDetails.inputPower, attenuationDetails.outputPower);
      gain = calculateGain(attenuationDetails.outputPower, attenuationDetails.inputPower);
      gainDB = calculateGainDB(gain);
    } else {
      // Distance-based attenuation (simplified model)
      const distanceRatio = attenuationDetails.distance / 100;
      attenuation = 1 + (distanceRatio * 0.1);
      attenuationDB = calculateAttenuationDB(attenuation);
      gain = 1 / attenuation;
      gainDB = calculateGainDB(gain);
    }

    const response = calculateFrequencyResponse(attenuationDetails.frequency, attenuation);

    setAttenuationDetails(prev => ({
      ...prev,
      attenuation: Math.round(attenuation * 1000) / 1000,
      attenuationDB: Math.round(attenuationDB * 100) / 100,
      gain: Math.round(gain * 1000) / 1000,
      gainDB: Math.round(gainDB * 100) / 100
    }));

    setFrequencyResponse(response);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'response') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setAttenuationDetails({
      inputVoltage: 0,
      outputVoltage: 0,
      inputPower: 0,
      outputPower: 0,
      frequency: 1000,
      distance: 100,
      attenuationType: 'voltage',
      attenuation: 0,
      attenuationDB: 0,
      gain: 0,
      gainDB: 0
    });
    setFrequencyResponse([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const attenuationData = isCalculated ? [
    { name: 'Input', value: attenuationDetails.attenuationType === 'voltage' ? attenuationDetails.inputVoltage : attenuationDetails.inputPower },
    { name: 'Output', value: attenuationDetails.attenuationType === 'voltage' ? attenuationDetails.outputVoltage : attenuationDetails.outputPower },
    { name: 'Loss', value: (attenuationDetails.attenuationType === 'voltage' ? attenuationDetails.inputVoltage : attenuationDetails.inputPower) - (attenuationDetails.attenuationType === 'voltage' ? attenuationDetails.outputVoltage : attenuationDetails.outputPower) }
  ] : [];

  const COLORS = ['#0088FE', '#00C49F', '#FF8042'];

  // Prepare frequency response data
  const frequencyData = frequencyResponse.map(item => ({
    frequency: item.frequency,
    attenuation: item.attenuation,
    gain: item.gain
  }));

  // Prepare comparison data
  const comparisonData = isCalculated ? [
    { parameter: 'Attenuation', value: attenuationDetails.attenuation, unit: 'ratio' },
    { parameter: 'Attenuation (dB)', value: attenuationDetails.attenuationDB, unit: 'dB' },
    { parameter: 'Gain', value: attenuationDetails.gain, unit: 'ratio' },
    { parameter: 'Gain (dB)', value: attenuationDetails.gainDB, unit: 'dB' }
  ] : [];

  // Custom tooltip for frequency response
  const FrequencyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const attenuation = payload.find((item: any) => item.dataKey === 'attenuation')?.value;
      const gain = payload.find((item: any) => item.dataKey === 'gain')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Frequency: {label} Hz</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Attenuation: <span className="font-medium">{attenuation?.toFixed(3)}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Gain: <span className="font-medium">{gain?.toFixed(3)}</span>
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
            {/* Attenuation Type Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Attenuation Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={attenuationDetails.attenuationType}
                onChange={(e) => setAttenuationDetails({ ...attenuationDetails, attenuationType: e.target.value as 'voltage' | 'power' | 'distance' })}
                className="select select-bordered w-full"
              >
                <option value="voltage">Voltage Attenuation</option>
                <option value="power">Power Attenuation</option>
                <option value="distance">Distance-based Attenuation</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose the type of attenuation to calculate
                </span>
              </div>
            </div>

            {/* Input/Output Values - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Input Value */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">
                      {attenuationDetails.attenuationType === 'voltage' ? 'Input Voltage (V)' : 
                       attenuationDetails.attenuationType === 'power' ? 'Input Power (W)' : 'Distance (m)'}
                    </span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={attenuationDetails.attenuationType === 'voltage' ? attenuationDetails.inputVoltage : 
                           attenuationDetails.attenuationType === 'power' ? attenuationDetails.inputPower : attenuationDetails.distance}
                    onChange={(e) => setAttenuationDetails({ 
                      ...attenuationDetails, 
                      inputVoltage: attenuationDetails.attenuationType === 'voltage' ? Number(e.target.value) : attenuationDetails.inputVoltage,
                      inputPower: attenuationDetails.attenuationType === 'power' ? Number(e.target.value) : attenuationDetails.inputPower,
                      distance: attenuationDetails.attenuationType === 'distance' ? Number(e.target.value) : attenuationDetails.distance
                    })}
                    placeholder={`Enter ${attenuationDetails.attenuationType === 'voltage' ? 'input voltage' : 
                                attenuationDetails.attenuationType === 'power' ? 'input power' : 'distance'}`}
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      {attenuationDetails.attenuationType === 'voltage' ? 'Input voltage in volts' : 
                       attenuationDetails.attenuationType === 'power' ? 'Input power in watts' : 'Distance in meters'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Output Value */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">
                      {attenuationDetails.attenuationType === 'voltage' ? 'Output Voltage (V)' : 
                       attenuationDetails.attenuationType === 'power' ? 'Output Power (W)' : 'Reference Distance (m)'}
                    </span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={attenuationDetails.attenuationType === 'voltage' ? attenuationDetails.outputVoltage : 
                           attenuationDetails.attenuationType === 'power' ? attenuationDetails.outputPower : 100}
                    onChange={(e) => setAttenuationDetails({ 
                      ...attenuationDetails, 
                      outputVoltage: attenuationDetails.attenuationType === 'voltage' ? Number(e.target.value) : attenuationDetails.outputVoltage,
                      outputPower: attenuationDetails.attenuationType === 'power' ? Number(e.target.value) : attenuationDetails.outputPower
                    })}
                    placeholder={`Enter ${attenuationDetails.attenuationType === 'voltage' ? 'output voltage' : 
                                attenuationDetails.attenuationType === 'power' ? 'output power' : 'reference distance'}`}
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                    disabled={attenuationDetails.attenuationType === 'distance'}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      {attenuationDetails.attenuationType === 'voltage' ? 'Output voltage in volts' : 
                       attenuationDetails.attenuationType === 'power' ? 'Output power in watts' : 'Reference distance (fixed at 100m)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Frequency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Frequency (Hz)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={attenuationDetails.frequency}
                onChange={(e) => setAttenuationDetails({ ...attenuationDetails, frequency: Number(e.target.value) })}
                placeholder="Enter frequency"
                className="input input-bordered w-full"
                min="0"
                step="1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Operating frequency in hertz for frequency response analysis
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Attenuation: ${attenuationDetails.attenuation.toFixed(3)}\nAttenuation (dB): ${attenuationDetails.attenuationDB.toFixed(2)} dB\nGain: ${attenuationDetails.gain.toFixed(3)}\nGain (dB): ${attenuationDetails.gainDB.toFixed(2)} dB`,
                  'summary'
                )}
                disabled={attenuationDetails.attenuation === 0}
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

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="text-sm text-base-content/70">
                  <p className="mb-2">Advanced attenuation models and frequency response analysis are available in the calculation results.</p>
                  <p>• Frequency-dependent attenuation modeling</p>
                  <p>• Power vs voltage attenuation calculations</p>
                  <p>• Distance-based signal loss estimation</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateAttenuation}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (attenuationDetails.attenuationType === 'voltage' && (attenuationDetails.inputVoltage <= 0 || attenuationDetails.outputVoltage <= 0)) ||
                  (attenuationDetails.attenuationType === 'power' && (attenuationDetails.inputPower <= 0 || attenuationDetails.outputPower <= 0)) ||
                  (attenuationDetails.attenuationType === 'distance' && attenuationDetails.distance <= 0) ||
                  attenuationDetails.frequency <= 0
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Attenuation
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter attenuation parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Attenuation Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Attenuation Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Attenuation Ratio:</span>
                    <span className="font-bold text-lg text-primary">{attenuationDetails.attenuation.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Attenuation (dB):</span>
                    <span className="font-semibold text-warning">{attenuationDetails.attenuationDB.toFixed(2)} dB</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Gain Ratio:</span>
                    <span className="font-semibold">{attenuationDetails.gain.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Gain (dB):</span>
                    <span className="font-semibold text-success">{attenuationDetails.gainDB.toFixed(2)} dB</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Type:</span>
                    <span className="font-semibold capitalize">
                      {attenuationDetails.attenuationType} Attenuation
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-semibold">
                      {attenuationDetails.frequency.toLocaleString()} Hz
                    </span>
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
                      onClick={() => setActiveChart('attenuation')}
                      className={`btn btn-xs ${activeChart === 'attenuation' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Attenuation
                    </button>
                    <button
                      onClick={() => setActiveChart('gain')}
                      className={`btn btn-xs ${activeChart === 'gain' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Gain
                    </button>
                    <button
                      onClick={() => setActiveChart('frequency')}
                      className={`btn btn-xs ${activeChart === 'frequency' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Frequency
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'attenuation' && attenuationData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={attenuationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis 
                          tickFormatter={(value) => 
                            attenuationDetails.attenuationType === 'voltage' ? `${value}V` : 
                            attenuationDetails.attenuationType === 'power' ? `${value}W` : `${value}m`
                          }
                        />
                        <Tooltip 
                          formatter={(value) => [
                            `${value} ${attenuationDetails.attenuationType === 'voltage' ? 'V' : 
                             attenuationDetails.attenuationType === 'power' ? 'W' : 'm'}`, 
                            ''
                          ]}
                        />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'attenuation' && attenuationData.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate attenuation to view chart</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'gain' && frequencyData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={frequencyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="frequency" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="gain" stroke="#00C49F" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'gain' && frequencyData.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate attenuation to view gain chart</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'frequency' && frequencyData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={frequencyData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="frequency" />
                        <YAxis />
                        <Tooltip content={<FrequencyTooltip />} />
                        <Area type="monotone" dataKey="attenuation" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="gain" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'frequency' && frequencyData.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate attenuation to view frequency response</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'comparison' && comparisonData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="parameter" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value, name) => [
                            `${value} ${comparisonData.find(item => item.parameter === name)?.unit || ''}`, 
                            name
                          ]}
                        />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && comparisonData.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate attenuation to view comparison</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(
                        frequencyResponse.map(item => 
                          `Frequency: ${item.frequency} Hz, Attenuation: ${item.attenuation.toFixed(3)}, Gain: ${item.gain.toFixed(3)}`
                        ).join('\n'),
                        'response'
                      )}
                      disabled={frequencyResponse.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Frequency Response
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Frequency Response Table */}
      {isCalculated && frequencyResponse.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Frequency Response Analysis</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Frequency (Hz)</th>
                    <th>Attenuation</th>
                    <th>Gain</th>
                    <th>Attenuation (dB)</th>
                    <th>Gain (dB)</th>
                  </tr>
                </thead>
                <tbody>
                  {frequencyResponse.map((item, index) => (
                    <tr key={index}>
                      <td className="font-mono">{item.frequency.toLocaleString()}</td>
                      <td className="font-mono">{item.attenuation.toFixed(3)}</td>
                      <td className="font-mono">{item.gain.toFixed(3)}</td>
                      <td className="font-mono">{calculateAttenuationDB(item.attenuation).toFixed(2)}</td>
                      <td className="font-mono">{calculateGainDB(item.gain).toFixed(2)}</td>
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