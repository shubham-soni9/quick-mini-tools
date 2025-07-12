"use client";

import { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DeckCalculator = () => {
  // --- State Management ---
  const [deckLength, setDeckLength] = useState<number>(12); // in feet
  const [deckWidth, setDeckWidth] = useState<number>(10); // in feet
  const [deckingBoardWidth, setDeckingBoardWidth] = useState<number>(5.5); // in inches (e.g., for 6-inch board)
  const [deckingBoardSpacing, setDeckingBoardSpacing] = useState<number>(0.125); // in inches (e.g., 1/8 inch)
  const [joistSpacing, setJoistSpacing] = useState<number>(16); // in inches (e.g., 16" on center)
  const [numFootings, setNumFootings] = useState<number>(6); // Example: 2 rows of 3 footings
  const [footingDiameter, setFootingDiameter] = useState<number>(10); // in inches
  const [footingDepth, setFootingDepth] = useState<number>(3); // in feet
  const [wastePercentage, setWastePercentage] = useState<number>(10); // Default 10% waste
  const [deckingPricePerLinearFt, setDeckingPricePerLinearFt] = useState<number>(2.50); // $/linear foot
  const [joistPricePerLinearFt, setJoistPricePerLinearFt] = useState<number>(1.80); // $/linear foot
  const [concretePricePerYard, setConcretePricePerYard] = useState<number>(120); // $/cubic yard

  // Outputs
  const [deckingLinearFt, setDeckingLinearFt] = useState<string | null>(null);
  const [joistsLinearFt, setJoistsLinearFt] = useState<string | null>(null);
  const [concreteCubicYards, setConcreteCubicYards] = useState<string | null>(null);
  const [deckingCost, setDeckingCost] = useState<string | null>(null);
  const [joistCost, setJoistCost] = useState<string | null>(null);
  const [concreteCost, setConcreteCost] = useState<string | null>(null);
  const [totalMaterialCost, setTotalMaterialCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateDeck = () => {
    setError('');
    setIsCalculated(false);

    // Input validation
    if (deckLength <= 0 || deckWidth <= 0 || deckingBoardWidth <= 0 || deckingBoardSpacing < 0 || joistSpacing <= 0 || numFootings <= 0 || footingDiameter <= 0 || footingDepth <= 0 || wastePercentage < 0 || wastePercentage > 100 || deckingPricePerLinearFt <= 0 || joistPricePerLinearFt <= 0 || concretePricePerYard <= 0) {
      setError('Please enter positive values for all dimensions and prices, and a waste percentage between 0 and 100.');
      return;
    }

    // --- Decking Calculation ---
    const totalDeckWidthInches = deckWidth * 12;
    const effectiveBoardWidth = deckingBoardWidth + deckingBoardSpacing;
    const numDeckingBoards = Math.ceil(totalDeckWidthInches / effectiveBoardWidth);
    const rawDeckingLinearFt = numDeckingBoards * deckLength;
    const finalDeckingLinearFt = rawDeckingLinearFt * (1 + wastePercentage / 100);

    // --- Joist Calculation ---
    // Assuming joists run along the deckWidth and span the deckLength
    // Number of joists = (Deck Length in inches / Joist Spacing) + 1 (for the last joist)
    const numJoists = Math.ceil((deckLength * 12) / joistSpacing) + 1;
    const rawJoistsLinearFt = numJoists * deckWidth; // Each joist is deckWidth long
    const finalJoistsLinearFt = rawJoistsLinearFt * (1 + wastePercentage / 100);

    // --- Footing Concrete Calculation ---
    const footingRadiusFt = (footingDiameter / 2) / 12; // Convert inches to feet
    const singleFootingVolumeCubicFeet = Math.PI * footingRadiusFt * footingRadiusFt * footingDepth;
    const rawTotalConcreteCubicFeet = singleFootingVolumeCubicFeet * numFootings;
    const finalTotalConcreteCubicFeet = rawTotalConcreteCubicFeet * (1 + wastePercentage / 100);
    const finalConcreteCubicYards = finalTotalConcreteCubicFeet / 27; // 1 cubic yard = 27 cubic feet

    // --- Cost Calculation ---
    const calculatedDeckingCost = finalDeckingLinearFt * deckingPricePerLinearFt;
    const calculatedJoistCost = finalJoistsLinearFt * joistPricePerLinearFt;
    const calculatedConcreteCost = finalConcreteCubicYards * concretePricePerYard;
    const calculatedTotalMaterialCost = calculatedDeckingCost + calculatedJoistCost + calculatedConcreteCost;

    setDeckingLinearFt(finalDeckingLinearFt.toFixed(2));
    setJoistsLinearFt(finalJoistsLinearFt.toFixed(2));
    setConcreteCubicYards(finalConcreteCubicYards.toFixed(2));
    setDeckingCost(calculatedDeckingCost.toFixed(2));
    setJoistCost(calculatedJoistCost.toFixed(2));
    setConcreteCost(calculatedConcreteCost.toFixed(2));
    setTotalMaterialCost(calculatedTotalMaterialCost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !deckingCost || !joistCost || !concreteCost) return [];
    return [
      { name: 'Decking Boards', value: Number(deckingCost), color: 'hsl(var(--p))' },
      { name: 'Joists', value: Number(joistCost), color: 'hsl(var(--s))' },
      { name: 'Footing Concrete', value: Number(concreteCost), color: 'hsl(var(--a))' },
    ];
  }, [isCalculated, deckingCost, joistCost, concreteCost]);

  const COLORS = [
    'hsl(var(--p))', // Primary
    'hsl(var(--s))', // Secondary
    'hsl(var(--a))', // Accent
  ];

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDeckLength(12);
    setDeckWidth(10);
    setDeckingBoardWidth(5.5);
    setDeckingBoardSpacing(0.125);
    setJoistSpacing(16);
    setNumFootings(6);
    setFootingDiameter(10);
    setFootingDepth(3);
    setWastePercentage(10);
    setDeckingPricePerLinearFt(2.50);
    setJoistPricePerLinearFt(1.80);
    setConcretePricePerYard(120);
    setDeckingLinearFt(null);
    setJoistsLinearFt(null);
    setConcreteCubicYards(null);
    setDeckingCost(null);
    setJoistCost(null);
    setConcreteCost(null);
    setTotalMaterialCost(null);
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
            <h2 className="card-title">Deck Dimensions & Material Details</h2>
            
            {/* Deck Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Deck Length (feet)</span>
              </label>
              <input 
                type="number" 
                value={deckLength} 
                onChange={(e) => setDeckLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 12" 
                min="0"
              />
            </div>

            {/* Deck Width */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Deck Width (feet)</span>
              </label>
              <input 
                type="number" 
                value={deckWidth} 
                onChange={(e) => setDeckWidth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
              />
            </div>

            <h3 className="card-title mt-6">Decking Details</h3>
            {/* Decking Board Width */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Decking Board Width (inches)</span>
                <span className="label-text-alt text-base-content/60">e.g., 5.5 for a 6-inch board</span>
              </label>
              <input 
                type="number" 
                value={deckingBoardWidth} 
                onChange={(e) => setDeckingBoardWidth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5.5" 
                min="0"
                step="0.1"
              />
            </div>

            {/* Decking Board Spacing */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Decking Board Spacing (inches)</span>
                <span className="label-text-alt text-base-content/60">Gap between boards, e.g., 0.125 for 1/8"</span>
              </label>
              <input 
                type="number" 
                value={deckingBoardSpacing} 
                onChange={(e) => setDeckingBoardSpacing(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 0.125" 
                min="0"
                step="0.01"
              />
            </div>

            {/* Decking Price Per Linear Foot */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Decking Price per Linear Foot ($)</span>
              </label>
              <input 
                type="number" 
                value={deckingPricePerLinearFt} 
                onChange={(e) => setDeckingPricePerLinearFt(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 2.50" 
                min="0"
                step="0.01"
              />
            </div>

            <h3 className="card-title mt-6">Joist & Footing Details</h3>
            {/* Joist Spacing */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Joist Spacing (inches on center)</span>
                <span className="label-text-alt text-base-content/60">e.g., 16 or 24</span>
              </label>
              <input 
                type="number" 
                value={joistSpacing} 
                onChange={(e) => setJoistSpacing(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 16" 
                min="0"
              />
            </div>

            {/* Joist Price Per Linear Foot */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Joist Price per Linear Foot ($)</span>
              </label>
              <input 
                type="number" 
                value={joistPricePerLinearFt} 
                onChange={(e) => setJoistPricePerLinearFt(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1.80" 
                min="0"
                step="0.01"
              />
            </div>

            {/* Number of Footings */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Number of Concrete Footings</span>
              </label>
              <input 
                type="number" 
                value={numFootings} 
                onChange={(e) => setNumFootings(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 6" 
                min="0"
              />
            </div>

            {/* Footing Diameter */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Footing Diameter (inches)</span>
              </label>
              <input 
                type="number" 
                value={footingDiameter} 
                onChange={(e) => setFootingDiameter(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
              />
            </div>

            {/* Footing Depth */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Footing Depth (feet)</span>
              </label>
              <input 
                type="number" 
                value={footingDepth} 
                onChange={(e) => setFootingDepth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 3" 
                min="0"
              />
            </div>

            {/* Concrete Price Per Cubic Yard */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Concrete Price per Cubic Yard ($)</span>
              </label>
              <input 
                type="number" 
                value={concretePricePerYard} 
                onChange={(e) => setConcretePricePerYard(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 120" 
                min="0"
                step="0.01"
              />
            </div>

            {/* Waste Percentage */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Waste Percentage (%)</span>
                <span className="label-text-alt text-base-content/60">Typically 10-15% for wood, 5-10% for concrete</span>
              </label>
              <input 
                type="number" 
                value={wastePercentage} 
                onChange={(e) => setWastePercentage(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
                max="100"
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
                  <p>This calculator estimates the amount of decking boards, joists, and concrete for footings needed for a rectangular deck, along with their approximate material costs.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Decking Boards:</strong> Calculated based on deck area, board width, and spacing.</li>
                    <li><strong>Joists:</strong> Calculated based on deck length and joist spacing.</li>
                    <li><strong>Footing Concrete:</strong> Calculated based on number of footings, diameter, and depth.</li>
                    <li><strong>Waste:</strong> An additional percentage is added to all materials for cuts, errors, etc.</li>
                    <li><strong>Costs:</strong> Based on calculated quantities and prices per linear foot or cubic yard.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Decking Linear Ft = (Deck Width (in) / (Board Width + Spacing)) × Deck Length (ft) × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Joists Linear Ft = (Deck Length (in) / Joist Spacing) × Deck Width (ft) × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Concrete Volume (cu yds) = Num Footings × π × (Footing Diameter/2/12)² × Footing Depth × (1 + Waste %) / 27</p>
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
              <button onClick={calculateDeck} className="btn btn-primary w-full btn-lg">
                Calculate Deck Materials
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter deck dimensions and material details to calculate requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Material Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Decking Boards Needed:</span>
                    <span className="font-bold text-primary">{deckingLinearFt} linear ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Joists Needed:</span>
                    <span className="font-bold text-accent">{joistsLinearFt} linear ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concrete for Footings:</span>
                    <span className="font-bold text-info">{concreteCubicYards} cu yards</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Decking Cost:</span>
                    <span className="font-bold text-primary">${deckingCost}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Joist Cost:</span>
                    <span className="font-bold text-accent">${joistCost}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Concrete Cost:</span>
                    <span className="font-bold text-info">${concreteCost}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Estimated Material Cost:</span>
                    <span className="font-bold text-warning text-xl">${totalMaterialCost}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Material Cost Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                      <Legend />
                    </PieChart>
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

export default DeckCalculator;