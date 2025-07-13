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

export default function PatioCalculator() {
  const [length, setLength] = useState<number>(3); // meters
  const [width, setWidth] = useState<number>(4); // meters
  const [baseThickness, setBaseThickness] = useState<number>(0.15); // meters (15 cm)
  const [beddingThickness, setBeddingThickness] = useState<number>(0.05); // meters (5 cm)
  const [paverLength, setPaverLength] = useState<number>(0.3); // meters (30 cm)
  const [paverWidth, setPaverWidth] = useState<number>(0.3); // meters (30 cm)
  const [jointWidth, setJointWidth] = useState<number>(0.003); // meters (3 mm)

  const [results, setResults] = useState({
    patioArea: 0,
    gravelVolume: 0,
    sandVolume: 0,
    numPavers: 0,
    paverArea: 0,
    jointArea: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePatio = () => {
    if (length <= 0 || width <= 0 || baseThickness <= 0 || beddingThickness <= 0 || paverLength <= 0 || paverWidth <= 0 || jointWidth < 0) {
      setError('All dimensions must be positive numbers. Joint width can be zero.');
      setIsCalculated(false);
      return;
    }
    if (jointWidth >= paverLength || jointWidth >= paverWidth) {
      setError('Joint width cannot be greater than or equal to paver dimensions.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const patioArea = length * width;
    const gravelVolume = patioArea * baseThickness;
    const sandVolume = patioArea * beddingThickness;

    const paverArea = paverLength * paverWidth;
    const effectivePaverLength = paverLength + jointWidth;
    const effectivePaverWidth = paverWidth + jointWidth;
    const numPavers = Math.ceil((length / effectivePaverLength) * (width / effectivePaverWidth));
    
    setResults({
      patioArea: parseFloat(patioArea.toFixed(2)),
      gravelVolume: parseFloat(gravelVolume.toFixed(2)),
      sandVolume: parseFloat(sandVolume.toFixed(2)),
      numPavers: Math.ceil(numPavers * 1.05), // Add 5% for cuts and waste
      paverArea: parseFloat(paverArea.toFixed(2)),
      jointArea: parseFloat((effectivePaverLength * effectivePaverWidth - paverArea).toFixed(4)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setLength(3);
    setWidth(4);
    setBaseThickness(0.15);
    setBeddingThickness(0.05);
    setPaverLength(0.3);
    setPaverWidth(0.3);
    setJointWidth(0.003);
    setResults({
      patioArea: 0,
      gravelVolume: 0,
      sandVolume: 0,
      numPavers: 0,
      paverArea: 0,
      jointArea: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const materialData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Gravel Base', value: results.gravelVolume, unit: 'm³' },
      { name: 'Sand Bedding', value: results.sandVolume, unit: 'm³' },
    ];
  }, [isCalculated, results.gravelVolume, results.sandVolume]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Patio Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Patio Length (meters)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Patio Width (meters)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>

            <h2 className="card-title mt-4">Material Thickness</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Base Thickness (meters)</span></label>
              <input type="number" value={baseThickness} onChange={(e) => setBaseThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.15" />
              <label className="label"><span className="label-text-alt">Typically 0.10 - 0.20 meters (4-8 inches)</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Bedding Layer Thickness (meters)</span></label>
              <input type="number" value={beddingThickness} onChange={(e) => setBeddingThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.05" />
              <label className="label"><span className="label-text-alt">Typically 0.025 - 0.05 meters (1-2 inches)</span></label>
            </div>

            <h2 className="card-title mt-4">Paver Dimensions</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Paver Length (meters)</span></label>
              <input type="number" value={paverLength} onChange={(e) => setPaverLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.3" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Paver Width (meters)</span></label>
              <input type="number" value={paverWidth} onChange={(e) => setPaverWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.3" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Joint Width (meters)</span></label>
              <input type="number" value={jointWidth} onChange={(e) => setJointWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.003" />
              <label className="label"><span className="label-text-alt">Typically 0.003 - 0.006 meters (1/8 - 1/4 inch)</span></label>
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
                        <p>This Patio Calculator helps you estimate the materials needed for your patio project, including the area, volume of gravel and sand, and the number of pavers required. Accurate measurements are crucial for a successful and cost-effective build.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePatio} className="btn btn-primary w-full btn-lg">
                 Calculate Patio Materials
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate patio materials</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Patio Material Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Patio Area:</span>
                    <span className="font-bold text-primary">{results.patioArea} m²</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Gravel Volume:</span>
                    <span className="font-bold text-accent">{results.gravelVolume} m³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Sand Volume:</span>
                    <span className="font-bold text-info">{results.sandVolume} m³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Pavers (incl. 5% waste):</span>
                    <span className="font-bold text-success">{results.numPavers}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Material Volumes</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={materialData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Volume (m³)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string, props: any) => [`${value.toFixed(2)} ${props.payload.unit}`, name]} />
                      <Legend />
                      <Bar dataKey="value" name="Volume">
                        {
                          materialData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : 'hsl(var(--su))'} />
                          ))
                        }
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}