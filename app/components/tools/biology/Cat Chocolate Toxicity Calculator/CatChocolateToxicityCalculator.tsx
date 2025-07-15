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
  ReferenceLine
} from 'recharts';

// --- Constants ---
const LBS_TO_KG = 0.453592;
const OZ_TO_G = 28.3495;

// Average total methylxanthines (theobromine + caffeine) per gram
const CHOCOLATE_TYPES: { [key: string]: { mg_per_g: number } } = {
    'White Chocolate': { mg_per_g: 0.25 },
    'Milk Chocolate': { mg_per_g: 2.3 },
    'Dark Chocolate (Semi-Sweet)': { mg_per_g: 5.7 },
    'Baking Chocolate (Unsweetened)': { mg_per_g: 16 },
    'Cocoa Powder (Unsweetened)': { mg_per_g: 20 },
};

// Toxicity thresholds in mg of methylxanthines per kg of body weight
const TOXICITY_THRESHOLDS = {
    MILD: 20,      // Mild signs (vomiting, agitation)
    SERIOUS: 40,   // Serious signs (cardiac issues)
    SEVERE: 60,    // Seizures, life-threatening
};

// --- Main Component ---
export default function CatChocolateToxicityCalculator() {
  // --- State Management ---
  const [catWeight, setCatWeight] = useState<number>(10);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [chocolateAmount, setChocolateAmount] = useState<number>(1);
  const [chocolateUnit, setChocolateUnit] = useState<'oz' | 'g'>('oz');
  const [chocolateType, setChocolateType] = useState<string>('Milk Chocolate');

  const [results, setResults] = useState({
    status: '',
    statusColor: '',
    message: '',
    consumedDoseMgKg: 0,
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateToxicity = () => {
    if (catWeight <= 0 || chocolateAmount < 0) {
      setError("Weight and amount must be positive numbers.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    const weightInKg = weightUnit === 'lbs' ? catWeight * LBS_TO_KG : catWeight;
    const amountInG = chocolateUnit === 'oz' ? chocolateAmount * OZ_TO_G : chocolateAmount;
    
    const methylxanthine_mg_per_g = CHOCOLATE_TYPES[chocolateType].mg_per_g;
    const totalMgConsumed = amountInG * methylxanthine_mg_per_g;
    const consumedDoseMgKg = totalMgConsumed / weightInKg;

    let status = '';
    let statusColor = '';
    let message = '';

    if (chocolateType === 'White Chocolate' && consumedDoseMgKg < TOXICITY_THRESHOLDS.MILD) {
        status = "LOW TOXICITY RISK";
        statusColor = "alert-success";
        message = "White chocolate contains negligible amounts of toxic compounds. The main concern is the high fat and sugar content, which can cause pancreatitis or stomach upset. Monitor for vomiting or diarrhea.";
    } else if (consumedDoseMgKg >= TOXICITY_THRESHOLDS.SEVERE) {
        status = "SEVERE RISK";
        statusColor = "alert-error";
        message = "This is a potentially lethal dose. This is a life-threatening emergency. Contact your veterinarian or an emergency pet poison hotline IMMEDIATELY.";
    } else if (consumedDoseMgKg >= TOXICITY_THRESHOLDS.SERIOUS) {
        status = "HIGH RISK";
        statusColor = "alert-error";
        message = "This dose can cause serious signs of poisoning, including cardiac arrhythmias and seizures. Contact your veterinarian immediately for guidance.";
    } else if (consumedDoseMgKg >= TOXICITY_THRESHOLDS.MILD) {
        status = "MODERATE RISK";
        statusColor = "alert-warning";
        message = `This amount may cause mild to moderate signs of toxicity, such as vomiting, diarrhea, and restlessness. It is strongly recommended to contact your veterinarian for advice.`;
    } else {
        status = "LOW RISK";
        statusColor = "alert-success";
        message = "This amount is unlikely to cause significant toxicity, but may still cause mild stomach upset. Monitor your cat for any symptoms.";
    }

    setResults({
        status,
        statusColor,
        message,
        consumedDoseMgKg: parseFloat(consumedDoseMgKg.toFixed(2)),
    });
    setIsCalculated(true);
  };
  
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [{ name: 'Dose (mg/kg)', value: results.consumedDoseMgKg }];
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCatWeight(10);
    setWeightUnit('lbs');
    setChocolateAmount(1);
    setChocolateUnit('oz');
    setChocolateType('Milk Chocolate');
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
              <label className="label"><span className="label-text font-medium">Cat's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={catWeight} onChange={(e) => setCatWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'lbs' | 'kg')} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Type of Chocolate</span></label>
              <select value={chocolateType} onChange={(e) => setChocolateType(e.target.value)} className="select select-bordered w-full">
                {Object.keys(CHOCOLATE_TYPES).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Amount Consumed</span></label>
              <div className="flex gap-2">
                <input type="number" value={chocolateAmount} onChange={(e) => setChocolateAmount(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={chocolateUnit} onChange={(e) => setChocolateUnit(e.target.value as 'oz' | 'g')} className="select select-bordered">
                  <option value="oz">ounces (oz)</option>
                  <option value="g">grams (g)</option>
                </select>
              </div>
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
                        <p>This calculator estimates the potential toxicity of chocolate ingestion in cats. The primary toxins are the methylxanthines <strong>theobromine and caffeine</strong>. [5]</p>
                        <p>Cats are more sensitive to these compounds than humans. The darker and more bitter the chocolate, the more dangerous it is. [3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Symptoms:</strong> Vomiting, diarrhea, restlessness, increased heart rate, and in severe cases, seizures and heart failure. [5]</li>
                        </ul>
                        <div className="alert alert-error text-error-content">
                             <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <span><strong>DISCLAIMER:</strong> This is an educational tool. If you suspect your cat has eaten any amount of chocolate, it is critical to contact your veterinarian or a pet poison hotline immediately for advice. [2]</span>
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
              </div>
            </div>
            
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Toxicity Dose Chart (mg/kg)</h3>
                <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" domain={[0, TOXICITY_THRESHOLDS.SEVERE + 20]} unit=" mg/kg"/>
                            <YAxis type="category" dataKey="name" hide />
                            <Tooltip formatter={(value) => `${value} mg/kg`}/>
                            <Legend />
                            <ReferenceLine x={TOXICITY_THRESHOLDS.MILD} stroke="#facc15" strokeDasharray="3 3" label={{ value: "Mild", position: "insideTopLeft" }}/>
                            <ReferenceLine x={TOXICITY_THRESHOLDS.SERIOUS} stroke="#fb923c" strokeDasharray="3 3" label={{ value: "Serious", position: "insideTopLeft" }}/>
                            <ReferenceLine x={TOXICITY_THRESHOLDS.SEVERE} stroke="#f87171" strokeDasharray="3 3" label={{ value: "Severe", position: "insideTopLeft" }}/>
                            <Bar dataKey="value" name="Consumed Dose" fill="#8884d8" barSize={40} />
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