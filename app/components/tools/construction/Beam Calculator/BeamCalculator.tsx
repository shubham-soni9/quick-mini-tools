"use client";

import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

const BeamCalculator = () => {
  // --- State Management ---
  const [beamLength, setBeamLength] = useState<number>(10); // in feet
  const [loadType, setLoadType] = useState<'point' | 'distributed'>('point');
  const [loadMagnitude, setLoadMagnitude] = useState<number>(1000); // in lbs
  const [loadPosition, setLoadPosition] = useState<number>(5); // in feet from left support (for point load)
  const [youngsModulus, setYoungsModulus] = useState<number>(29000000); // in psi (for steel)
  const [momentOfInertia, setMomentOfInertia] = useState<number>(100); // in in^4

  // Outputs
  const [reactionA, setReactionA] = useState<string | null>(null);
  const [reactionB, setReactionB] = useState<string | null>(null);
  const [maxMoment, setMaxMoment] = useState<string | null>(null);
  const [maxShear, setMaxShear] = useState<string | null>(null);
  const [maxDeflection, setMaxDeflection] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateBeamProperties = () => {
    setError('');
    setIsCalculated(false);

    // Input validation
    if (beamLength <= 0 || loadMagnitude <= 0 || youngsModulus <= 0 || momentOfInertia <= 0) {
      setError('All input values must be positive numbers.');
      return;
    }
    if (loadType === 'point' && (loadPosition <= 0 || loadPosition >= beamLength)) {
      setError('Point load position must be between the supports (0 and beam length).');
      return;
    }

    // Convert units for calculation (e.g., feet to inches, lbs to lbs)
    const L = Number(beamLength) * 12; // Beam length in inches
    const E = Number(youngsModulus); // Young's Modulus in psi
    const I = Number(momentOfInertia); // Moment of Inertia in in^4
    const P = Number(loadMagnitude); // Load in lbs
    const a = Number(loadPosition) * 12; // Load position in inches
    const b = L - a; // Distance from load to right support in inches

    let Ra, Rb, M_max, V_max, Delta_max;

    if (loadType === 'point') {
      // Simply Supported Beam with Point Load
      Ra = (P * b) / L;
      Rb = (P * a) / L;
      M_max = (P * a * b) / L; // Max moment at load position
      V_max = Math.max(Ra, Rb); // Max shear is the larger reaction
      Delta_max = (P * a * b * (L * L - a * a - b * b)) / (6 * E * I * L); // Max deflection

    } else { // distributed load
      // Simply Supported Beam with Uniformly Distributed Load
      const w = Number(loadMagnitude) / Number(beamLength); // Load per unit length (lbs/ft)
      const w_in = w / 12; // Load per unit length (lbs/inch)

      Ra = (w * beamLength) / 2;
      Rb = (w * beamLength) / 2;
      M_max = (w_in * L * L) / 8; // Max moment at center
      V_max = (w * beamLength) / 2; // Max shear at supports
      Delta_max = (5 * w_in * L * L * L * L) / (384 * E * I); // Max deflection at center
    }

    setReactionA(isNaN(Ra) ? '0.00' : Ra.toFixed(2));
    setReactionB(isNaN(Rb) ? '0.00' : Rb.toFixed(2));
    setMaxMoment(isNaN(M_max) ? '0.00' : M_max.toFixed(2));
    setMaxShear(isNaN(V_max) ? '0.00' : V_max.toFixed(2));
    setMaxDeflection(isNaN(Delta_max) ? '0.0000' : Delta_max.toFixed(4)); // Deflection can be very small
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const deflectionChartData = useMemo(() => {
    if (!isCalculated || !maxDeflection) return [];
    const data = [];
    const numPoints = 20;
    const L = Number(beamLength) * 12; // Beam length in inches
    const E = Number(youngsModulus); // Young's Modulus in psi
    const I = Number(momentOfInertia); // Moment of Inertia in in^4
    const P = Number(loadMagnitude); // Load in lbs
    const a = Number(loadPosition) * 12; // Load position in inches
    const b = L - a; // Distance from load to right support in inches

    for (let i = 0; i <= numPoints; i++) {
      const x_ft = (i / numPoints) * beamLength;
      const x = x_ft * 12; // Position in inches
      let delta = 0;

      if (loadType === 'point') {
        if (x <= a) {
          delta = (P * b * x * (L * L - x * x - b * b)) / (6 * E * I * L);
        } else {
          delta = (P * a * (L - x) * (L * L - (L - x) * (L - x) - a * a)) / (6 * E * I * L);
        }
      } else {
        const w_in = Number(loadMagnitude) / Number(beamLength) / 12; // Load per unit length (lbs/inch)
        delta = (w_in * x * (L - x) * (L * L + x * (L - x))) / (24 * E * I);
      }
      data.push({ position: x_ft.toFixed(1), deflection: isNaN(delta) ? '0.0000' : delta.toFixed(4) });
    }
    return data;
  }, [isCalculated, beamLength, loadType, loadMagnitude, loadPosition, youngsModulus, momentOfInertia, maxDeflection]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setBeamLength(10);
    setLoadType('point');
    setLoadMagnitude(1000);
    setLoadPosition(5);
    setYoungsModulus(29000000);
    setMomentOfInertia(100);
    setReactionA(null);
    setReactionB(null);
    setMaxMoment(null);
    setMaxShear(null);
    setMaxDeflection(null);
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Beam Properties & Loading</h2>
            
            {/* Beam Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Beam Length (feet)</span>
              </label>
              <input 
                type="number" 
                value={beamLength} 
                onChange={(e) => setBeamLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
              />
            </div>

            {/* Load Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Load Type</span>
              </label>
              <select 
                value={loadType} 
                onChange={(e) => setLoadType(e.target.value as 'point' | 'distributed')} 
                className="select select-bordered w-full"
              >
                <option value="point">Point Load (at a specific position)</option>
                <option value="distributed">Uniformly Distributed Load (over entire beam)</option>
              </select>
            </div>

            {/* Load Magnitude */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Load Magnitude (lbs)</span>
              </label>
              <input 
                type="number" 
                value={loadMagnitude} 
                onChange={(e) => setLoadMagnitude(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                min="0"
              />
            </div>

            {/* Load Position (only for point load) */}
            {loadType === 'point' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Point Load Position (feet from left support)</span>
                </label>
                <input 
                  type="number" 
                  value={loadPosition} 
                  onChange={(e) => setLoadPosition(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 5" 
                  min="0"
                  max={beamLength}
                />
              </div>
            )}

            <h3 className="card-title mt-6">Material Properties</h3>
            {/* Young's Modulus */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Young's Modulus (E) (psi)</span>
                <span className="label-text-alt text-base-content/60">e.g., Steel: 29,000,000</span>
              </label>
              <input 
                type="number" 
                value={youngsModulus} 
                onChange={(e) => setYoungsModulus(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 29000000" 
                min="0"
              />
            </div>

            {/* Moment of Inertia */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Moment of Inertia (I) (in⁴)</span>
                <span className="label-text-alt text-base-content/60">Depends on beam cross-section</span>
              </label>
              <input 
                type="number" 
                value={momentOfInertia} 
                onChange={(e) => setMomentOfInertia(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 100" 
                min="0"
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>

            {/* About Section */}
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This calculator determines reactions, maximum bending moment, maximum shear force, and maximum deflection for a simply supported beam under a point load or uniformly distributed load.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Beam Length:</strong> Total length of the beam.</li>
                    <li><strong>Load Type:</strong> Point load (concentrated at a single point) or Uniformly Distributed Load (spread evenly).</li>
                    <li><strong>Load Magnitude:</strong> The force applied to the beam.</li>
                    <li><strong>Load Position:</strong> Distance from the left support for a point load.</li>
                    <li><strong>Young's Modulus (E):</strong> A measure of the stiffness of an elastic material.</li>
                    <li><strong>Moment of Inertia (I):</strong> A measure of an object's resistance to changes in its rotation.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Formulas used are for simply supported beams. Units are converted internally for calculation (feet to inches).</p>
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
              <button onClick={calculateBeamProperties} className="btn btn-primary w-full btn-lg">
                Calculate Beam Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter beam details to calculate properties</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Beam Properties</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Reaction at A (left support):</span>
                    <span className="font-bold text-primary">{reactionA} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Reaction at B (right support):</span>
                    <span className="font-bold text-primary">{reactionB} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Maximum Bending Moment:</span>
                    <span className="font-bold text-accent">{maxMoment} lb-in</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Maximum Shear Force:</span>
                    <span className="font-bold text-info">{maxShear} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Maximum Deflection:</span>
                    <span className="font-bold text-warning">{maxDeflection} inches</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Beam Deflection Profile</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={deflectionChartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="position" label={{ value: "Position along beam (feet)", position: "insideBottom", offset: -5 }} />
                      <YAxis label={{ value: "Deflection (inches)", angle: -90, position: "insideLeft" }} />
                      <Tooltip formatter={(value: any) => `${typeof value === 'number' && !isNaN(value) ? value.toFixed(4) : '0.0000'} inches`} />
                      <Legend />
                      <Line type="monotone" dataKey="deflection" stroke="hsl(var(--p))" dot={false} />
                      {loadType === 'point' && !isNaN(loadPosition) && <ReferenceLine x={loadPosition.toFixed(1)} stroke="red" label="Load" />} 
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BeamCalculator;