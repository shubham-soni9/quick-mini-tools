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
  Cell
} from 'recharts';

/**
 * A responsive and user-friendly calculator to estimate the cost of owning a dog.
 * It breaks down expenses into one-time initial costs and recurring annual costs,
 * allowing users to input their own figures or use provided averages.
 * The UI is built with DaisyUI and features Recharts for clear data visualization.
 */
export default function DogCostCalculator() {
  // --- State Management ---
  const [initialCosts, setInitialCosts] = useState({
    adoptionFee: 350,
    spayNeuter: 200,
    vaccinations: 150,
    microchip: 50,
    supplies: 250, // (bed, crate, bowls, leash, collar)
  });

  const [annualCosts, setAnnualCosts] = useState({
    food: 500,
    vetCheckups: 250,
    preventatives: 200, // (flea, tick, heartworm)
    grooming: 300,
    training: 150,
    toysAndTreats: 100,
    petInsurance: 400,
    boarding: 200,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic (Memoized) ---
  const totals = useMemo(() => {
    const totalInitial = Object.values(initialCosts).reduce((acc, val) => acc + Number(val || 0), 0);
    const totalAnnual = Object.values(annualCosts).reduce((acc, val) => acc + Number(val || 0), 0);
    const firstYearTotal = totalInitial + totalAnnual;
    return { totalInitial, totalAnnual, firstYearTotal };
  }, [initialCosts, annualCosts, isCalculated]);
  
  const chartData = useMemo(() => {
    if(!isCalculated) return [];
    return [
        { name: 'First Year', cost: totals.firstYearTotal },
        { name: 'Subsequent Years', cost: totals.totalAnnual }
    ]
  }, [totals, isCalculated])

  // --- Event Handlers ---
  const handleInitialChange = (e) => {
    const { name, value } = e.target;
    setInitialCosts(prev => ({ ...prev, [name]: Number(value) }));
  };

  const handleAnnualChange = (e) => {
    const { name, value } = e.target;
    setAnnualCosts(prev => ({ ...prev, [name]: Number(value) }));
  };
  
  const calculateCosts = () => {
    setIsCalculated(true);
  }

  const clearAll = () => {
    setInitialCosts({ adoptionFee: 350, spayNeuter: 200, vaccinations: 150, microchip: 50, supplies: 250 });
    setAnnualCosts({ food: 500, vetCheckups: 250, preventatives: 200, grooming: 300, training: 150, toysAndTreats: 100, petInsurance: 400, boarding: 200 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Estimated Dog Ownership Costs</h2>
            <p className="text-sm text-base-content/70">Adjust the values below to match your expectations. All values are in your local currency.</p>
            
            {/* One-Time Initial Costs */}
            <div>
                <h3 className="font-medium text-lg mb-2">One-Time Initial Costs</h3>
                <div className="space-y-2">
                    <CostInput label="Adoption/Breeder Fee" name="adoptionFee" value={initialCosts.adoptionFee} onChange={handleInitialChange} />
                    <CostInput label="Spaying/Neutering" name="spayNeuter" value={initialCosts.spayNeuter} onChange={handleInitialChange} />
                    <CostInput label="Initial Vaccinations" name="vaccinations" value={initialCosts.vaccinations} onChange={handleInitialChange} />
                    <CostInput label="Microchipping" name="microchip" value={initialCosts.microchip} onChange={handleInitialChange} />
                    <CostInput label="Supplies (Crate, Bed, etc.)" name="supplies" value={initialCosts.supplies} onChange={handleInitialChange} />
                </div>
            </div>

            {/* Recurring Annual Costs */}
            <div>
                <h3 className="font-medium text-lg mb-2">Recurring Annual Costs</h3>
                <div className="space-y-2">
                    <CostInput label="Food & Treats" name="food" value={annualCosts.food} onChange={handleAnnualChange} />
                    <CostInput label="Routine Vet Check-ups" name="vetCheckups" value={annualCosts.vetCheckups} onChange={handleAnnualChange} />
                    <CostInput label="Flea/Tick/Worm Preventatives" name="preventatives" value={annualCosts.preventatives} onChange={handleAnnualChange} />
                    <CostInput label="Grooming" name="grooming" value={annualCosts.grooming} onChange={handleAnnualChange} />
                    <CostInput label="Training Classes" name="training" value={annualCosts.training} onChange={handleAnnualChange} />
                    <CostInput label="Toys & Enrichment" name="toysAndTreats" value={annualCosts.toysAndTreats} onChange={handleAnnualChange} />
                    <CostInput label="Pet Insurance" name="petInsurance" value={annualCosts.petInsurance} onChange={handleAnnualChange} />
                    <CostInput label="Boarding/Pet Sitting" name="boarding" value={annualCosts.boarding} onChange={handleAnnualChange} />
                </div>
            </div>

            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>
            <div className="space-y-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator helps prospective and current dog owners budget for the financial responsibilities of their furry friends. The first year of owning a dog is often the most expensive due to one-time costs. [3]</p>
                        <p>Annual expenses for a dog can range from approximately $1,500 to over $9,000, depending on the dog's size, breed, age, and health needs. [3] Costs include food, routine veterinary care, preventative medications, grooming, and other essentials. [3, 6] Unexpected emergencies can significantly increase costs, making an emergency fund or pet insurance a vital consideration. [6, 13]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCosts} className="btn btn-primary w-full btn-lg">
                 Calculate Total Cost
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Adjust values and click the button to see the cost breakdown.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Cost Summary</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-xl">
                      <span className="text-base-content/70">Total First Year Cost:</span>
                      <span className="font-bold text-primary">${totals.firstYearTotal.toLocaleString()}</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">One-Time Initial Costs:</span>
                      <span className="font-semibold">${totals.totalInitial.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Ongoing Annual Cost (after first year):</span>
                      <span className="font-semibold">${totals.totalAnnual.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">First Year vs. Subsequent Years</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis unit="$" />
                        <Tooltip formatter={(value) => `$${(value as number).toLocaleString()}`} />
                        <Legend />
                        <Bar dataKey="cost" name="Estimated Cost">
                          <Cell fill="#8884d8" />
                          <Cell fill="#82ca9d" />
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

// Sub-component for a consistent input field style
const CostInput = ({ label, name, value, onChange }) => (
    <div className="form-control">
        <label className="label label-text text-sm">
            <span>{label}</span>
        </label>
        <div className="input-group">
            <span>$</span>
            <input 
                type="number"
                name={name}
                value={value}
                onChange={onChange}
                className="input input-bordered w-full"
                placeholder="0"
            />
        </div>
    </div>
);