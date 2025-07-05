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
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface PHCalculation {
  concentration: number;
  concentrationType: 'molar' | 'molal' | 'normal';
  acidType: 'strong' | 'weak';
  ka?: number;
  ph: number;
  poh: number;
  h3oConcentration: number;
  ohConcentration: number;
  pka?: number;
  percentIonization?: number;
}

interface BufferCalculation {
  weakAcidConcentration: number;
  conjugateBaseConcentration: number;
  ka: number;
  ph: number;
  bufferCapacity: number;
}

export default function PHCalculator() {
  const [calculationType, setCalculationType] = useState<'simple' | 'buffer' | 'titration'>('simple');
  const [phCalculation, setPhCalculation] = useState<PHCalculation>({
    concentration: 0.1,
    concentrationType: 'molar',
    acidType: 'strong',
    ka: 1.8e-5,
    ph: 0,
    poh: 0,
    h3oConcentration: 0,
    ohConcentration: 0,
    pka: 0,
    percentIonization: 0
  });

  const [bufferCalculation, setBufferCalculation] = useState<BufferCalculation>({
    weakAcidConcentration: 0.1,
    conjugateBaseConcentration: 0.1,
    ka: 1.8e-5,
    ph: 0,
    bufferCapacity: 0
  });

  const [titrationData, setTitrationData] = useState<any[]>([]);
  const [titrationType, setTitrationType] = useState<'strong-strong' | 'strong-weak' | 'weak-strong' | 'weak-weak'>('strong-strong');
  const [acidConcentration, setAcidConcentration] = useState(0.1);
  const [baseConcentration, setBaseConcentration] = useState(0.1);
  const [acidVolume, setAcidVolume] = useState(50);
  const [baseVolume, setBaseVolume] = useState(0);
  const [ka, setKa] = useState(1.8e-5);
  const [kb, setKb] = useState(1.8e-5);

  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'ph' | 'concentration' | 'buffer' | 'titration'>('ph');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate pH for strong acids
  const calculateStrongAcidPH = (concentration: number): number => {
    return -Math.log10(concentration);
  };

  // Calculate pH for weak acids
  const calculateWeakAcidPH = (concentration: number, ka: number): number => {
    const h3o = Math.sqrt(ka * concentration);
    return -Math.log10(h3o);
  };

  // Calculate pH for strong bases
  const calculateStrongBasePH = (concentration: number): number => {
    const poh = -Math.log10(concentration);
    return 14 - poh;
  };

  // Calculate pH for weak bases
  const calculateWeakBasePH = (concentration: number, kb: number): number => {
    const oh = Math.sqrt(kb * concentration);
    const poh = -Math.log10(oh);
    return 14 - poh;
  };

  // Calculate buffer pH
  const calculateBufferPH = (weakAcidConc: number, conjugateBaseConc: number, ka: number): number => {
    return -Math.log10(ka) + Math.log10(conjugateBaseConc / weakAcidConc);
  };

  // Calculate buffer capacity
  const calculateBufferCapacity = (weakAcidConc: number, conjugateBaseConc: number, ka: number): number => {
    const h3o = Math.pow(10, -calculateBufferPH(weakAcidConc, conjugateBaseConc, ka));
    const bufferCapacity = 2.303 * weakAcidConc * conjugateBaseConc / (weakAcidConc + conjugateBaseConc);
    return bufferCapacity;
  };

  // Generate titration curve data
  const generateTitrationData = () => {
    const data = [];
    const totalVolume = acidVolume + baseVolume;
    const maxVolume = acidVolume * 2; // Go up to 2x equivalence point

    for (let volume = 0; volume <= maxVolume; volume += 0.5) {
      let ph = 0;
      const equivalenceVolume = (acidConcentration * acidVolume) / baseConcentration;

      if (volume < equivalenceVolume) {
        // Before equivalence point
        const remainingAcid = (acidConcentration * acidVolume - baseConcentration * volume) / (acidVolume + volume);
        if (titrationType.includes('strong')) {
          ph = calculateStrongAcidPH(remainingAcid);
        } else {
          ph = calculateWeakAcidPH(remainingAcid, ka);
        }
      } else if (Math.abs(volume - equivalenceVolume) < 0.1) {
        // At equivalence point
        if (titrationType === 'strong-strong') {
          ph = 7;
        } else if (titrationType === 'strong-weak') {
          const saltConcentration = (acidConcentration * acidVolume) / (acidVolume + volume);
          ph = 7 + 0.5 * Math.log10(saltConcentration / kb);
        } else if (titrationType === 'weak-strong') {
          const saltConcentration = (acidConcentration * acidVolume) / (acidVolume + volume);
          ph = 7 - 0.5 * Math.log10(saltConcentration / ka);
        }
      } else {
        // After equivalence point
        const excessBase = (baseConcentration * volume - acidConcentration * acidVolume) / (acidVolume + volume);
        if (titrationType.includes('strong')) {
          ph = calculateStrongBasePH(excessBase);
        } else {
          ph = calculateWeakBasePH(excessBase, kb);
        }
      }

      data.push({
        volume: volume,
        ph: Math.max(0, Math.min(14, ph))
      });
    }

    return data;
  };

  // Calculate pH based on calculation type
  const calculatePH = () => {
    if (calculationType === 'simple') {
      let ph = 0;
      let poh = 0;
      let h3oConcentration = 0;
      let ohConcentration = 0;
      let pka = 0;
      let percentIonization = 0;

      if (phCalculation.acidType === 'strong') {
        if (phCalculation.concentrationType === 'molar') {
          ph = calculateStrongAcidPH(phCalculation.concentration);
          h3oConcentration = phCalculation.concentration;
        }
      } else {
        if (phCalculation.ka) {
          ph = calculateWeakAcidPH(phCalculation.concentration, phCalculation.ka);
          h3oConcentration = Math.sqrt(phCalculation.ka * phCalculation.concentration);
          pka = -Math.log10(phCalculation.ka);
          percentIonization = (h3oConcentration / phCalculation.concentration) * 100;
        }
      }

      poh = 14 - ph;
      ohConcentration = Math.pow(10, -poh);

      setPhCalculation(prev => ({
        ...prev,
        ph: Math.round(ph * 1000) / 1000,
        poh: Math.round(poh * 1000) / 1000,
        h3oConcentration: Math.round(h3oConcentration * 1e12) / 1e12,
        ohConcentration: Math.round(ohConcentration * 1e12) / 1e12,
        pka: Math.round(pka * 1000) / 1000,
        percentIonization: Math.round(percentIonization * 100) / 100
      }));
    } else if (calculationType === 'buffer') {
      const ph = calculateBufferPH(
        bufferCalculation.weakAcidConcentration,
        bufferCalculation.conjugateBaseConcentration,
        bufferCalculation.ka
      );
      const bufferCapacity = calculateBufferCapacity(
        bufferCalculation.weakAcidConcentration,
        bufferCalculation.conjugateBaseConcentration,
        bufferCalculation.ka
      );

      setBufferCalculation(prev => ({
        ...prev,
        ph: Math.round(ph * 1000) / 1000,
        bufferCapacity: Math.round(bufferCapacity * 1e6) / 1e6
      }));
    } else if (calculationType === 'titration') {
      const data = generateTitrationData();
      setTitrationData(data);
    }

    setIsCalculated(true);
  };

  // Clear all calculations
  const clearAll = () => {
    setPhCalculation({
      concentration: 0,
      concentrationType: 'molar',
      acidType: 'strong',
      ka: 1.8e-5,
      ph: 0,
      poh: 0,
      h3oConcentration: 0,
      ohConcentration: 0,
      pka: 0,
      percentIonization: 0
    });
    setBufferCalculation({
      weakAcidConcentration: 0.1,
      conjugateBaseConcentration: 0.1,
      ka: 1.8e-5,
      ph: 0,
      bufferCapacity: 0
    });
    setTitrationData([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const phScaleData = [
    { ph: 0, solution: 'Battery Acid', color: '#FF0000' },
    { ph: 1, solution: 'Stomach Acid', color: '#FF3300' },
    { ph: 2, solution: 'Lemon Juice', color: '#FF6600' },
    { ph: 3, solution: 'Orange Juice', color: '#FF9900' },
    { ph: 4, solution: 'Tomato Juice', color: '#FFCC00' },
    { ph: 5, solution: 'Black Coffee', color: '#FFFF00' },
    { ph: 6, solution: 'Milk', color: '#CCFF00' },
    { ph: 7, solution: 'Pure Water', color: '#00FF00' },
    { ph: 8, solution: 'Sea Water', color: '#00CC00' },
    { ph: 9, solution: 'Baking Soda', color: '#009900' },
    { ph: 10, solution: 'Milk of Magnesia', color: '#006600' },
    { ph: 11, solution: 'Ammonia', color: '#003300' },
    { ph: 12, solution: 'Soapy Water', color: '#0000FF' },
    { ph: 13, solution: 'Bleach', color: '#000099' },
    { ph: 14, solution: 'Drain Cleaner', color: '#000066' }
  ];

  const concentrationData = [
    { name: 'H₃O⁺', value: phCalculation.h3oConcentration, color: '#FF4444' },
    { name: 'OH⁻', value: phCalculation.ohConcentration, color: '#4444FF' }
  ];

  const bufferData = [
    { name: 'Weak Acid', value: bufferCalculation.weakAcidConcentration, color: '#FF8800' },
    { name: 'Conjugate Base', value: bufferCalculation.conjugateBaseConcentration, color: '#0088FF' }
  ];

  // Custom tooltip for pH scale
  const PHTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">pH {label}</p>
          <p className="text-sm">{payload[0].payload.solution}</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for titration
  const TitrationTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Volume: {label} mL</p>
          <p className="text-sm">pH: {payload[0].value.toFixed(2)}</p>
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
            {/* Calculation Type Selector */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content mb-2">Calculation Type</span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setCalculationType('simple')}
                  className={`btn btn-sm ${calculationType === 'simple' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Simple pH
                </button>
                <button
                  onClick={() => setCalculationType('buffer')}
                  className={`btn btn-sm ${calculationType === 'buffer' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Buffer
                </button>
                <button
                  onClick={() => setCalculationType('titration')}
                  className={`btn btn-sm ${calculationType === 'titration' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Titration
                </button>
              </div>
            </div>

            {/* Simple pH Calculation Inputs */}
            {calculationType === 'simple' && (
              <>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content mr-2">Solution Type</span>
                  </label>
                  <select
                    value={phCalculation.acidType}
                    onChange={(e) => setPhCalculation({ ...phCalculation, acidType: e.target.value as 'strong' | 'weak' })}
                    className="select select-bordered"
                  >
                    <option value="strong">Strong Acid</option>
                    <option value="weak">Weak Acid</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Concentration</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={phCalculation.concentration}
                      onChange={(e) => setPhCalculation({ ...phCalculation, concentration: Number(e.target.value) })}
                      placeholder="Enter concentration"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.001"
                    />
                    <select
                      value={phCalculation.concentrationType}
                      onChange={(e) => setPhCalculation({ ...phCalculation, concentrationType: e.target.value as 'molar' | 'molal' | 'normal' })}
                      className="select select-bordered"
                    >
                      <option value="molar">M</option>
                      <option value="molal">m</option>
                      <option value="normal">N</option>
                    </select>
                  </div>
                </div>

                {phCalculation.acidType === 'weak' && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Ka (Acid Dissociation Constant)</span>
                    </label>
                    <input
                      type="number"
                      value={phCalculation.ka}
                      onChange={(e) => setPhCalculation({ ...phCalculation, ka: Number(e.target.value) })}
                      placeholder="Enter Ka value"
                      className="input input-bordered"
                      min="0"
                      step="1e-10"
                    />
                  </div>
                )}
              </>
            )}

            {/* Buffer Calculation Inputs */}
            {calculationType === 'buffer' && (
              <>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content mr-2">Weak Acid Concentration (M)</span>
                  </label>
                  <input
                    type="number"
                    value={bufferCalculation.weakAcidConcentration}
                    onChange={(e) => setBufferCalculation({ ...bufferCalculation, weakAcidConcentration: Number(e.target.value) })}
                    placeholder="Enter weak acid concentration"
                    className="input input-bordered"
                    min="0"
                    step="0.001"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content mr-2">Conjugate Base Concentration (M)</span>
                  </label>
                  <input
                    type="number"
                    value={bufferCalculation.conjugateBaseConcentration}
                    onChange={(e) => setBufferCalculation({ ...bufferCalculation, conjugateBaseConcentration: Number(e.target.value) })}
                    placeholder="Enter conjugate base concentration"
                    className="input input-bordered"
                    min="0"
                    step="0.001"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content mr-2">Ka Value</span>
                  </label>
                  <input
                    type="number"
                    value={bufferCalculation.ka}
                    onChange={(e) => setBufferCalculation({ ...bufferCalculation, ka: Number(e.target.value) })}
                    placeholder="Enter Ka value"
                    className="input input-bordered"
                    min="0"
                    step="1e-10"
                  />
                </div>
              </>
            )}

            {/* Titration Calculation Inputs */}
            {calculationType === 'titration' && (
              <>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content mr-2">Titration Type</span>
                  </label>
                  <select
                    value={titrationType}
                    onChange={(e) => setTitrationType(e.target.value as any)}
                    className="select select-bordered"
                  >
                    <option value="strong-strong">Strong Acid - Strong Base</option>
                    <option value="strong-weak">Strong Acid - Weak Base</option>
                    <option value="weak-strong">Weak Acid - Strong Base</option>
                    <option value="weak-weak">Weak Acid - Weak Base</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Acid Concentration (M)</span>
                    </label>
                    <input
                      type="number"
                      value={acidConcentration}
                      onChange={(e) => setAcidConcentration(Number(e.target.value))}
                      placeholder="Acid conc."
                      className="input input-bordered"
                      min="0"
                      step="0.001"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Base Concentration (M)</span>
                    </label>
                    <input
                      type="number"
                      value={baseConcentration}
                      onChange={(e) => setBaseConcentration(Number(e.target.value))}
                      placeholder="Base conc."
                      className="input input-bordered"
                      min="0"
                      step="0.001"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Acid Volume (mL)</span>
                    </label>
                    <input
                      type="number"
                      value={acidVolume}
                      onChange={(e) => setAcidVolume(Number(e.target.value))}
                      placeholder="Acid volume"
                      className="input input-bordered"
                      min="0"
                      step="1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Base Volume (mL)</span>
                    </label>
                    <input
                      type="number"
                      value={baseVolume}
                      onChange={(e) => setBaseVolume(Number(e.target.value))}
                      placeholder="Base volume"
                      className="input input-bordered"
                      min="0"
                      step="1"
                    />
                  </div>
                </div>

                {(titrationType.includes('weak')) && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Ka Value</span>
                      </label>
                      <input
                        type="number"
                        value={ka}
                        onChange={(e) => setKa(Number(e.target.value))}
                        placeholder="Ka value"
                        className="input input-bordered"
                        min="0"
                        step="1e-10"
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Kb Value</span>
                      </label>
                      <input
                        type="number"
                        value={kb}
                        onChange={(e) => setKb(Number(e.target.value))}
                        placeholder="Kb value"
                        className="input input-bordered"
                        min="0"
                        step="1e-10"
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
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
                onClick={calculatePH}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (calculationType === 'simple' && phCalculation.concentration <= 0) ||
                  (calculationType === 'buffer' && (bufferCalculation.weakAcidConcentration <= 0 || bufferCalculation.conjugateBaseConcentration <= 0)) ||
                  (calculationType === 'titration' && (acidConcentration <= 0 || baseConcentration <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate pH
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter solution details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">pH Results</h3>
                <div className="space-y-3">
                  {calculationType === 'simple' && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">pH:</span>
                        <span className={`font-bold text-lg ${phCalculation.ph < 7 ? 'text-error' : phCalculation.ph > 7 ? 'text-success' : 'text-primary'}`}>
                          {phCalculation.ph}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">pOH:</span>
                        <span className="font-semibold">{phCalculation.poh}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">[H₃O⁺]:</span>
                        <span className="font-semibold">{phCalculation.h3oConcentration.toExponential(2)} M</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">[OH⁻]:</span>
                        <span className="font-semibold">{phCalculation.ohConcentration.toExponential(2)} M</span>
                      </div>
                      {phCalculation.acidType === 'weak' && (
                        <>
                          <div className="flex justify-between items-center">
                            <span className="text-base-content/70">pKa:</span>
                            <span className="font-semibold">{phCalculation.pka}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-base-content/70">% Ionization:</span>
                            <span className="font-semibold">{phCalculation.percentIonization}%</span>
                          </div>
                        </>
                      )}
                    </>
                  )}

                  {calculationType === 'buffer' && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Buffer pH:</span>
                        <span className="font-bold text-lg text-primary">{bufferCalculation.ph}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Buffer Capacity:</span>
                        <span className="font-semibold">{bufferCalculation.bufferCapacity.toExponential(2)} mol/L</span>
                      </div>
                    </>
                  )}

                  {calculationType === 'titration' && (
                    <div className="text-center">
                      <p className="text-base-content/70">Titration curve generated</p>
                      <p className="text-sm text-base-content/60">View the chart below for pH vs volume data</p>
                    </div>
                  )}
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
                      onClick={() => setActiveChart('ph')}
                      className={`btn btn-xs ${activeChart === 'ph' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      pH Scale
                    </button>
                    <button
                      onClick={() => setActiveChart('concentration')}
                      className={`btn btn-xs ${activeChart === 'concentration' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Concentrations
                    </button>
                    <button
                      onClick={() => setActiveChart('buffer')}
                      className={`btn btn-xs ${activeChart === 'buffer' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Buffer
                    </button>
                    <button
                      onClick={() => setActiveChart('titration')}
                      className={`btn btn-xs ${activeChart === 'titration' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Titration
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'ph' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={phScaleData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="ph" />
                        <YAxis />
                        <Tooltip content={<PHTooltip />} />
                        <Bar dataKey="ph" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'concentration' && calculationType === 'simple' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={concentrationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                                                 <Tooltip formatter={(value: any) => [value.toExponential(2) + ' M', '']} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'buffer' && calculationType === 'buffer' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={bufferData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => [value + ' M', '']} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'titration' && calculationType === 'titration' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={titrationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="volume" />
                        <YAxis domain={[0, 14]} />
                        <Tooltip content={<TitrationTooltip />} />
                        <Line type="monotone" dataKey="ph" stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* pH Scale Reference */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">pH Scale Reference</h3>
          <div className="overflow-x-auto">
            <div className="flex items-center space-x-1 min-w-max">
              {phScaleData.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-xs"
                  style={{ width: '60px' }}
                >
                  <div
                    className="w-full h-8 rounded-t"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <div className="text-center mt-1">
                    <div className="font-semibold">{item.ph}</div>
                    <div className="text-xs text-base-content/60">{item.solution}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
