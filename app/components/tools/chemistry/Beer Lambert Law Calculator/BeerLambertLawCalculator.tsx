"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label
} from 'recharts';

type CalculationTarget = 'absorbance' | 'concentration' | 'molarAbsorptivity' | 'pathLength';

export default function BeerLambertLawCalculator() {
  // --- State Management ---
  const [target, setTarget] = useState<CalculationTarget>('absorbance');
  const [values, setValues] = useState({
    absorbance: 1.0,
    molarAbsorptivity: 1000, // L mol⁻¹ cm⁻¹
    pathLength: 1, // cm
    concentration: 0.001, // mol L⁻¹
  });
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: Number(value) }));
  };

  // --- Calculation Logic ---
  const calculate = () => {
    setError('');
    setIsCalculated(false);
    const { absorbance, molarAbsorptivity, pathLength, concentration } = values;

    if (Object.values(values).some(v => v < 0)) {
      setError('All input values must be non-negative.');
      return;
    }

    let calculatedValue: number;
    try {
        switch (target) {
            case 'absorbance':
                calculatedValue = molarAbsorptivity * pathLength * concentration;
                break;
            case 'concentration':
                if (molarAbsorptivity === 0 || pathLength === 0) throw new Error('Molar absorptivity and path length cannot be zero.');
                calculatedValue = absorbance / (molarAbsorptivity * pathLength);
                break;
            case 'molarAbsorptivity':
                if (concentration === 0 || pathLength === 0) throw new Error('Concentration and path length cannot be zero.');
                calculatedValue = absorbance / (concentration * pathLength);
                break;
            case 'pathLength':
                if (molarAbsorptivity === 0 || concentration === 0) throw new Error('Molar absorptivity and concentration cannot be zero.');
                calculatedValue = absorbance / (molarAbsorptivity * concentration);
                break;
            default:
                throw new Error('Invalid calculation target.');
        }
        if (!isFinite(calculatedValue)) {
            throw new Error('Calculation resulted in an invalid number. Check for division by zero.');
        }
        setResult(calculatedValue);
        setIsCalculated(true);
    } catch (e: unknown) {
        setError(e.message);
    }
  };

  // --- Data for Chart ---
  const chartData = useMemo(() => {
    if (!isCalculated || target !== 'absorbance') return [];
    const { molarAbsorptivity, pathLength } = values;
    const data = [];
    for (let i = 0; i <= 10; i++) {
        const c = (result || 0) * (i / 5) / (molarAbsorptivity * pathLength);
        data.push({
            concentration: c,
            absorbance: molarAbsorptivity * pathLength * c,
        });
    }
    return data;
  }, [isCalculated, result, values, target]);

  const clearAll = () => {
    setValues({ absorbance: 1.0, molarAbsorptivity: 1000, pathLength: 1, concentration: 0.001 });
    setResult(null);
    setIsCalculated(false);
    setError('');
  };
  
  const getUnit = (variable: CalculationTarget) => {
      switch(variable) {
          case 'absorbance': return '(unitless)';
          case 'concentration': return 'mol/L';
          case 'molarAbsorptivity': return 'L mol⁻¹ cm⁻¹';
          case 'pathLength': return 'cm';
      }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Input */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Beer-Lambert Law Parameters</h2>
            
            <div className="form-control">
                <label className="label"><span className="label-text font-medium">Variable to Calculate</span></label>
                <select value={target} onChange={(e) => setTarget(e.target.value as CalculationTarget)} className="select select-bordered w-full">
                    <option value="absorbance">Absorbance (A)</option>
                    <option value="concentration">Concentration (c)</option>
                    <option value="molarAbsorptivity">Molar Absorptivity (ε)</option>
                    <option value="pathLength">Path Length (l)</option>
                </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Absorbance (A)</span></label>
              <input type="number" name="absorbance" value={values.absorbance} onChange={handleInputChange} className="input input-bordered w-full" disabled={target === 'absorbance'} />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Molar Absorptivity (ε)</span></label>
              <input type="number" name="molarAbsorptivity" value={values.molarAbsorptivity} onChange={handleInputChange} className="input input-bordered w-full" disabled={target === 'molarAbsorptivity'} />
              <label className="label"><span className="label-text-alt">Unit: L mol⁻¹ cm⁻¹</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Path Length (l)</span></label>
              <input type="number" name="pathLength" value={values.pathLength} onChange={handleInputChange} className="input input-bordered w-full" disabled={target === 'pathLength'} />
              <label className="label"><span className="label-text-alt">Unit: cm</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Concentration (c)</span></label>
              <input type="number" name="concentration" value={values.concentration} onChange={handleInputChange} className="input input-bordered w-full" disabled={target === 'concentration'} />
              <label className="label"><span className="label-text-alt">Unit: mol/L</span></label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Reset
                </button>
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculate} className="btn btn-primary w-full btn-lg">
                 Calculate {target.charAt(0).toUpperCase() + target.slice(1)}
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
            </div>
          </div>

          {isCalculated && result !== null && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Calculation Result</h3>
                  <div className="text-center text-4xl font-bold text-primary py-4">
                    {result.toExponential(4)}
                  </div>
                  <div className="text-center text-lg">
                    <span className="text-base-content/70 capitalize">{target}: </span>
                    <span className={`font-bold ml-2`}>{result.toExponential(4)} {getUnit(target)}</span>
                  </div>
                </div>
              </div>

              {target === 'absorbance' && chartData.length > 0 && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base mb-4">Absorbance vs. Concentration</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="concentration" type="number" domain={['dataMin', 'dataMax']} tickFormatter={(tick) => tick.toExponential(1)}>
                            <Label value="Concentration (mol/L)" position="insideBottom" offset={-15} />
                          </XAxis>
                          <YAxis>
                            <Label value="Absorbance" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                          </YAxis>
                          <Tooltip formatter={(value: number) => value.toFixed(3)} />
                          <Legend />
                          <Line type="monotone" dataKey="absorbance" stroke="hsl(var(--p))" dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
