"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

// --- Constants ---
const LBS_TO_KG = 0.453592;
const OZ_TO_G = 28.3495;

const ONION_TYPES: { [key: string]: { factor: number; description: string } } = {
    'Raw or Cooked Onion': { factor: 1, description: 'Fresh, raw, or cooked onions' },
    'Dehydrated Flakes': { factor: 10, description: 'Dried, minced onion flakes' },
    'Onion Powder': { factor: 15, description: 'Highly concentrated powder' }
};

// Toxic dose in grams of raw onion equivalent per kg of body weight
const TOXICITY_THRESHOLDS = {
    MILD: 5,     // Signs possible, especially in sensitive breeds (e.g., Akita, Shiba Inu) [5, 10]
    MODERATE: 15,  // Widely cited toxic dose where signs are likely [2, 11]
    SEVERE: 30,    // High risk of severe poisoning
};

// --- Main Component ---
export default function DogOnionToxicityCalculator() {
  // --- State Management ---
  const [dogWeight, setDogWeight] = useState<number>(40);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [onionAmount, setOnionAmount] = useState<number>(0.5);
  const [onionUnit, setOnionUnit] = useState<'oz' | 'g'>('oz');
  const [onionType, setOnionType] = useState<string>('Raw or Cooked Onion');

  const [results, setResults] = useState({
    status: '',
    statusColor: '',
    message: '',
    equivalentAmountG: 0,
    moderateDoseG: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateToxicity = () => {
    if (dogWeight <= 0 || onionAmount < 0) {
      setError("Weight and amount consumed must be positive numbers.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    const weightInKg = weightUnit === 'lbs' ? dogWeight * LBS_TO_KG : dogWeight;
    const amountInG = onionUnit === 'oz' ? onionAmount * OZ_TO_G : onionAmount;
    
    const potencyFactor = ONION_TYPES[onionType].factor;
    const equivalentAmountG = amountInG * potencyFactor;

    const mildDoseG = weightInKg * TOXICITY_THRESHOLDS.MILD;
    const moderateDoseG = weightInKg * TOXICITY_THRESHOLDS.MODERATE;
    const severeDoseG = weightInKg * TOXICITY_THRESHOLDS.SEVERE;

    let status = '';
    let statusColor = '';
    let message = '';

    if (equivalentAmountG >= severeDoseG) {
        status = "SEVERE RISK";
        statusColor = "alert-error";
        message = "This is a dangerous and potentially life-threatening amount. Contact your veterinarian or an emergency pet poison hotline IMMEDIATELY.";
    } else if (equivalentAmountG >= moderateDoseG) {
        status = "HIGH RISK";
        statusColor = "alert-error";
        message = "This is a toxic amount that is likely to cause symptoms of poisoning. Contact your veterinarian immediately for guidance.";
    } else if (equivalentAmountG >= mildDoseG) {
        status = "MODERATE RISK";
        statusColor = "alert-warning";
        message = `This amount may cause mild signs of toxicity. It is strongly recommended to contact your veterinarian for advice. Monitor your dog closely for symptoms like lethargy, vomiting, or pale gums.`;
    } else {
        status = "LOW RISK";
        statusColor = "alert-success";
        message = "This amount is unlikely to cause toxicity in a healthy dog. However, it's always best to monitor for any signs of upset stomach. If your dog belongs to a sensitive breed (e.g., Akita, Shiba Inu), still consider contacting your vet.";
    }

    setResults({
        status,
        statusColor,
        message,
        equivalentAmountG: parseFloat(equivalentAmountG.toFixed(2)),
        moderateDoseG: parseFloat(moderateDoseG.toFixed(2))
    });
    setIsCalculated(true);
  };
  
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
        { name: 'Consumed (g)', value: results.equivalentAmountG },
        { name: 'Toxic Dose (g)', value: results.moderateDoseG }
    ];
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(40);
    setWeightUnit('lbs');
    setOnionAmount(0.5);
    setOnionUnit('oz');
    setOnionType('Raw or Cooked Onion');
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Toxicity Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={dogWeight} onChange={(e) => setDogWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'lbs' | 'kg')} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Amount of Onion Consumed</span></label>
              <div className="flex gap-2">
                <input type="number" value={onionAmount} onChange={(e) => setOnionAmount(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={onionUnit} onChange={(e) => setOnionUnit(e.target.value as 'oz' | 'g')} className="select select-bordered">
                  <option value="g">grams (g)</option>
                  <option value="oz">ounces (oz)</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Type of Onion Product</span></label>
              <select value={onionType} onChange={(e) => setOnionType(e.target.value)} className="select select-bordered w-full">
                {Object.keys(ONION_TYPES).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="my-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator estimates the potential toxicity of onion ingestion in dogs. Onions contain compounds called disulfides and thiosulfates which can cause oxidative damage to red blood cells, leading to hemolytic anemia. [2, 11]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>All Forms are Toxic:</strong> Powdered, raw, and cooked onions are all toxic to dogs. [3] Onion powder is the most concentrated and therefore most dangerous by weight.</li>
                            <li><strong>Symptoms:</strong> Signs of poisoning may not appear for several days and can include lethargy, weakness, vomiting, pale gums, and reddish urine. [11]</li>
                            <li><strong>Sensitive Breeds:</strong> Japanese breeds like Akita and Shiba Inu are more susceptible to the effects of onion toxicity. [10]</li>
                        </ul>
                        <div className="alert alert-error text-error-content">
                             <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <span><strong>DISCLAIMER:</strong> This is an educational tool, not a substitute for professional veterinary care. If your dog ate onion, contact your vet or a pet poison hotline immediately.</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="my-1"></div>
          </div>
        </div>

        {/* Right Side: Results */}
        <div className="flex-1 space-y-4 lg:ml-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateToxicity} className="btn btn-primary w-full btn-lg">
                 Calculate Toxicity Risk
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter details and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className={`alert ${results.statusColor} text-center`}>
                    <span className="text-xl font-bold">{results.status}</span>
                </div>
                <p className="text-center mt-4">{results.message}</p>
                <div className="divider text-sm">Summary</div>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Equivalent Raw Onion Consumed:</span> <span className="font-bold">{results.equivalentAmountG} g</span></div>
                    <div className="flex justify-between"><span>Moderate Toxic Dose for Your Dog:</span> <span className="font-bold">&gt; {results.moderateDoseG} g</span></div>
                </div>
              </div>
            </div>
            
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Toxicity Comparison Chart</h3>
                <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" domain={[0, 'dataMax + 10']} unit="g"/>
                            <YAxis type="category" dataKey="name" width={110} />
                            <Tooltip formatter={(value) => `${value} g`} />
                            <Bar dataKey="value" name="Amount (grams)">
                                <Cell fill={results.equivalentAmountG > results.moderateDoseG ? '#f87171' : '#82ca9d'} />
                                <Cell fill="#facc15" />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}