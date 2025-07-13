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

export default function WalkwayCalculator() {
  const [length, setLength] = useState<number>(10); // meters
  const [width, setWidth] = useState<number>(1); // meters
  const [baseThickness, setBaseThickness] = useState<number>(0.1); // meters (10 cm)
  const [surfaceThickness, setSurfaceThickness] = useState<number>(0.05); // meters (5 cm)
  const [materialType, setMaterialType] = useState<'pavers' | 'gravel' | 'concrete'>('pavers');
  const [paverLength, setPaverLength] = useState<number>(0.2); // meters (20 cm)
  const [paverWidth, setPaverWidth] = useState<number>(0.1); // meters (10 cm)
  const [jointWidth, setJointWidth] = useState<number>(0.003); // meters (3 mm)

  const [results, setResults] = useState({
    walkwayArea: 0,
    baseVolume: 0,
    surfaceVolume: 0,
    numPavers: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateWalkway = () => {
    if (length <= 0 || width <= 0 || baseThickness <= 0 || surfaceThickness <= 0) {
      setError('All dimensions and thicknesses must be positive numbers.');
      setIsCalculated(false);
      return;
    }

    if (materialType === 'pavers' && (paverLength <= 0 || paverWidth <= 0 || jointWidth < 0)) {
      setError('Paver dimensions and joint width must be positive numbers. Joint width can be zero.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const walkwayArea = length * width;
    const baseVolume = walkwayArea * baseThickness;
    let surfaceVolume = 0;
    let numPavers = 0;

    if (materialType === 'pavers') {
      const effectivePaverLength = paverLength + jointWidth;
      const effectivePaverWidth = paverWidth + jointWidth;
      numPavers = Math.ceil((length / effectivePaverLength) * (width / effectivePaverWidth));
      numPavers = Math.ceil(numPavers * 1.05); // Add 5% for cuts and waste
    } else {
      surfaceVolume = walkwayArea * surfaceThickness;
    }
    
    setResults({
      walkwayArea: parseFloat(walkwayArea.toFixed(2)),
      baseVolume: parseFloat(baseVolume.toFixed(2)),
      surfaceVolume: parseFloat(surfaceVolume.toFixed(2)),
      numPavers: numPavers,
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setLength(10);
    setWidth(1);
    setBaseThickness(0.1);
    setSurfaceThickness(0.05);
    setMaterialType('pavers');
    setPaverLength(0.2);
    setPaverWidth(0.1);
    setJointWidth(0.003);
    setResults({
      walkwayArea: 0,
      baseVolume: 0,
      surfaceVolume: 0,
      numPavers: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const materialData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [
      { name: 'Base Material', value: results.baseVolume, unit: 'm³' },
    ];
    if (materialType !== 'pavers') {
      data.push({ name: 'Surface Material', value: results.surfaceVolume, unit: 'm³' });
    }
    return data;
  }, [isCalculated, results.baseVolume, results.surfaceVolume, materialType]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Walkway Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Walkway Length (meters)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Walkway Width (meters)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <h2 className="card-title mt-4">Material Specifications</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Base Thickness (meters)</span></label>
              <input type="number" value={baseThickness} onChange={(e) => setBaseThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1" />
              <label className="label"><span className="label-text-alt">Typically 0.10 - 0.15 meters (4-6 inches)</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Surface Material Type</span></label>
              <select className="select select-bordered w-full" value={materialType} onChange={(e) => setMaterialType(e.target.value as 'pavers' | 'gravel' | 'concrete')}>
                <option value="pavers">Pavers</option>
                <option value="gravel">Gravel</option>
                <option value="concrete">Concrete</option>
              </select>
            </div>

            {materialType === 'pavers' && (
              <>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Paver Length (meters)</span></label>
                  <input type="number" value={paverLength} onChange={(e) => setPaverLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.2" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Paver Width (meters)</span></label>
                  <input type="number" value={paverWidth} onChange={(e) => setPaverWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Joint Width (meters)</span></label>
                  <input type="number" value={jointWidth} onChange={(e) => setJointWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.003" />
                  <label className="label"><span className="label-text-alt">Typically 0.003 - 0.006 meters (1/8 - 1/4 inch)</span></label>
                </div>
              </>
            )}

            {materialType !== 'pavers' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Surface Thickness (meters)</span></label>
                <input type="number" value={surfaceThickness} onChange={(e) => setSurfaceThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.05" />
                <label className="label"><span className="label-text-alt">Typically 0.05 - 0.10 meters (2-4 inches) for gravel/concrete.</span></label>
              </div>
            )}
            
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
                        <p>This Walkway Calculator helps you estimate the materials needed for your walkway project, including the area, volume of base material, and surface material (pavers, gravel, or concrete). Accurate measurements are crucial for a successful and cost-effective build.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWalkway} className="btn btn-primary w-full btn-lg">
                 Calculate Walkway Materials
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate walkway materials</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Walkway Material Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Walkway Area:</span>
                    <span className="font-bold text-primary">{results.walkwayArea} m²</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Base Material Volume:</span>
                    <span className="font-bold text-accent">{results.baseVolume} m³</span>
                  </div>
                  {materialType === 'pavers' && (
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Estimated Number of Pavers (incl. 5% waste):</span>
                      <span className="font-bold text-info">{results.numPavers}</span>
                    </div>
                  )}
                  {materialType !== 'pavers' && (
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Surface Material Volume:</span>
                      <span className="font-bold text-info">{results.surfaceVolume} m³</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {isCalculated && materialType !== 'pavers' && (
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