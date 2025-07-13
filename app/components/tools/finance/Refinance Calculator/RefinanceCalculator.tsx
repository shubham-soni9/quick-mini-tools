"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import AmountInWords from "@/app/components/AmountInWords";
import CurrencySelector from "@/app/components/CurrencySelector";
import { getCurrencySymbol } from "@/app/components/utils/currencyUtils";

interface LoanDetails {
  principal: number;
  interestRate: number;
  tenure: number;
  tenureType: "years" | "months";
  emi: number;
  totalInterest: number;
  totalAmount: number;
  processingFee: number;
  processingFeeType: "percentage" | "fixed";
  processingFeeAmount: number;
}

interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  remainingBalance: number;
}

export default function RefinanceCalculator() {
  // Original loan state
  const [originalLoan, setOriginalLoan] = useState<LoanDetails>({
    principal: 2000000,
    interestRate: 9,
    tenure: 20,
    tenureType: "years",
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    processingFee: 0,
    processingFeeType: "percentage",
    processingFeeAmount: 0,
  });
  // New loan state
  const [newLoan, setNewLoan] = useState<LoanDetails>({
    principal: 1800000,
    interestRate: 7.5,
    tenure: 15,
    tenureType: "years",
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    processingFee: 0,
    processingFeeType: "percentage",
    processingFeeAmount: 0,
  });
  // Other states
  const [isCalculated, setIsCalculated] = useState(false);
  const [amortizationOriginal, setAmortizationOriginal] = useState<AmortizationRow[]>([]);
  const [amortizationNew, setAmortizationNew] = useState<AmortizationRow[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState("INR");
  const [activeChart, setActiveChart] = useState<"breakdown" | "payment" | "balance">("breakdown");

  // EMI calculation
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    if (monthlyRate === 0) return principal / tenure;
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenure) /
      (Math.pow(1 + monthlyRate, tenure) - 1);
    return Math.round(emi * 100) / 100;
  };

  // Amortization schedule
  const calculateAmortizationSchedule = (principal: number, rate: number, tenure: number): AmortizationRow[] => {
    const monthlyRate = rate / 12 / 100;
    const emi = calculateEMI(principal, rate, tenure);
    const schedule: AmortizationRow[] = [];
    let remainingBalance = principal;
    for (let month = 1; month <= tenure; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPaid = emi - interest;
      remainingBalance = remainingBalance - principalPaid;
      schedule.push({
        month,
        emi: Math.round(emi * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        remainingBalance: Math.max(0, Math.round(remainingBalance * 100) / 100)
      });
    }
    return schedule;
  };

  // Calculate both loans
  const calculateRefinance = () => {
    // Original
    const tenureOrig = originalLoan.tenureType === "years" ? originalLoan.tenure * 12 : originalLoan.tenure;
    const emiOrig = calculateEMI(originalLoan.principal, originalLoan.interestRate, tenureOrig);
    const totalAmountOrig = emiOrig * tenureOrig;
    const totalInterestOrig = totalAmountOrig - originalLoan.principal;
    const processingFeeAmountOrig = originalLoan.processingFeeType === "percentage"
      ? (originalLoan.principal * originalLoan.processingFee / 100)
      : originalLoan.processingFee;
    // New
    const tenureNew = newLoan.tenureType === "years" ? newLoan.tenure * 12 : newLoan.tenure;
    const emiNew = calculateEMI(newLoan.principal, newLoan.interestRate, tenureNew);
    const totalAmountNew = emiNew * tenureNew;
    const totalInterestNew = totalAmountNew - newLoan.principal;
    const processingFeeAmountNew = newLoan.processingFeeType === "percentage"
      ? (newLoan.principal * newLoan.processingFee / 100)
      : newLoan.processingFee;
    // Set state
    setOriginalLoan(prev => ({ ...prev, emi: emiOrig, totalInterest: totalInterestOrig, totalAmount: totalAmountOrig, processingFeeAmount: processingFeeAmountOrig }));
    setNewLoan(prev => ({ ...prev, emi: emiNew, totalInterest: totalInterestNew, totalAmount: totalAmountNew, processingFeeAmount: processingFeeAmountNew }));
    setAmortizationOriginal(calculateAmortizationSchedule(originalLoan.principal, originalLoan.interestRate, tenureOrig));
    setAmortizationNew(calculateAmortizationSchedule(newLoan.principal, newLoan.interestRate, tenureNew));
    setIsCalculated(true);
  };

  // Savings calculation
  const totalSavings = (originalLoan.totalInterest + originalLoan.processingFeeAmount) - (newLoan.totalInterest + newLoan.processingFeeAmount);

  // Chart data
  const breakdownData = [
    { name: "Original Interest", value: originalLoan.totalInterest },
    { name: "New Interest", value: newLoan.totalInterest },
    { name: "Original Fee", value: originalLoan.processingFeeAmount },
    { name: "New Fee", value: newLoan.processingFeeAmount }
  ];
  const COLORS = ["#FF8042", "#0088FE", "#FFBB28", "#00C49F"];

  // Payment composition
  const paymentDataOrig = amortizationOriginal.map(row => ({ month: row.month, principal: row.principal, interest: row.interest }));
  const paymentDataNew = amortizationNew.map(row => ({ month: row.month, principal: row.principal, interest: row.interest }));
  // Balance
  const balanceDataOrig = amortizationOriginal.map(row => ({ month: row.month, balance: row.remainingBalance }));
  const balanceDataNew = amortizationNew.map(row => ({ month: row.month, balance: row.remainingBalance }));

  return (
    <div className="space-y-3">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 h-fit w-full lg:w-1/2">
          <div className="card-body space-y-4">
            <h3 className="card-title">Original Loan</h3>
            <div className="form-control">
              <label className="label"><span className="label-text">Principal</span></label>
              <input type="number" className="input input-bordered" value={originalLoan.principal} min={0} step={1000}
                onChange={e => setOriginalLoan({ ...originalLoan, principal: Number(e.target.value) })} />
              <AmountInWords amount={originalLoan.principal} currency={selectedCurrency} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Interest Rate (%)</span></label>
              <input type="number" className="input input-bordered" value={originalLoan.interestRate} min={0} max={50} step={0.01}
                onChange={e => setOriginalLoan({ ...originalLoan, interestRate: Number(e.target.value) })} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Tenure</span></label>
              <div className="flex gap-2">
                <input type="number" className="input input-bordered flex-1" value={originalLoan.tenure} min={1}
                  onChange={e => setOriginalLoan({ ...originalLoan, tenure: Number(e.target.value) })} />
                <select className="select select-bordered" value={originalLoan.tenureType}
                  onChange={e => setOriginalLoan({ ...originalLoan, tenureType: e.target.value as "years" | "months" })}>
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Processing Fee</span></label>
              <div className="flex gap-2">
                <input type="number" className="input input-bordered flex-1" value={originalLoan.processingFee} min={0} step={0.01}
                  onChange={e => setOriginalLoan({ ...originalLoan, processingFee: Number(e.target.value) })} />
                <select className="select select-bordered" value={originalLoan.processingFeeType}
                  onChange={e => setOriginalLoan({ ...originalLoan, processingFeeType: e.target.value as "percentage" | "fixed" })}>
                  <option value="percentage">%</option>
                  <option value="fixed">₹</option>
                </select>
              </div>
            </div>
            <CurrencySelector selectedCurrency={selectedCurrency} onCurrencyChange={setSelectedCurrency} />
          </div>
        </div>
        <div className="card bg-base-100 h-fit w-full lg:w-1/2">
          <div className="card-body space-y-4">
            <h3 className="card-title">New (Refinanced) Loan</h3>
            <div className="form-control">
              <label className="label"><span className="label-text">Principal</span></label>
              <input type="number" className="input input-bordered" value={newLoan.principal} min={0} step={1000}
                onChange={e => setNewLoan({ ...newLoan, principal: Number(e.target.value) })} />
              <AmountInWords amount={newLoan.principal} currency={selectedCurrency} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Interest Rate (%)</span></label>
              <input type="number" className="input input-bordered" value={newLoan.interestRate} min={0} max={50} step={0.01}
                onChange={e => setNewLoan({ ...newLoan, interestRate: Number(e.target.value) })} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Tenure</span></label>
              <div className="flex gap-2">
                <input type="number" className="input input-bordered flex-1" value={newLoan.tenure} min={1}
                  onChange={e => setNewLoan({ ...newLoan, tenure: Number(e.target.value) })} />
                <select className="select select-bordered" value={newLoan.tenureType}
                  onChange={e => setNewLoan({ ...newLoan, tenureType: e.target.value as "years" | "months" })}>
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Processing Fee</span></label>
              <div className="flex gap-2">
                <input type="number" className="input input-bordered flex-1" value={newLoan.processingFee} min={0} step={0.01}
                  onChange={e => setNewLoan({ ...newLoan, processingFee: Number(e.target.value) })} />
                <select className="select select-bordered" value={newLoan.processingFeeType}
                  onChange={e => setNewLoan({ ...newLoan, processingFeeType: e.target.value as "percentage" | "fixed" })}>
                  <option value="percentage">%</option>
                  <option value="fixed">₹</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Calculate Button */}
      <div className="card bg-base-100">
        <div className="card-body">
          <button className="btn btn-primary w-full btn-lg" onClick={calculateRefinance}>
            Calculate Refinance
          </button>
        </div>
      </div>
      {/* Results */}
      {isCalculated && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between"><span>Original EMI:</span><span className="font-bold">{getCurrencySymbol(selectedCurrency)}{originalLoan.emi.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>New EMI:</span><span className="font-bold text-primary">{getCurrencySymbol(selectedCurrency)}{newLoan.emi.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Original Total Interest:</span><span>{getCurrencySymbol(selectedCurrency)}{originalLoan.totalInterest.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>New Total Interest:</span><span>{getCurrencySymbol(selectedCurrency)}{newLoan.totalInterest.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Original Processing Fee:</span><span>{getCurrencySymbol(selectedCurrency)}{originalLoan.processingFeeAmount.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>New Processing Fee:</span><span>{getCurrencySymbol(selectedCurrency)}{newLoan.processingFeeAmount.toLocaleString()}</span></div>
                <div className="divider"></div>
                <div className="flex justify-between"><span className="font-semibold">Total Savings:</span><span className="font-bold text-success">{getCurrencySymbol(selectedCurrency)}{totalSavings.toLocaleString()}</span></div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex gap-2 mb-2">
                <button onClick={() => setActiveChart("breakdown")} className={`btn btn-xs ${activeChart === "breakdown" ? "btn-primary" : "btn-ghost"}`}>Breakdown</button>
                <button onClick={() => setActiveChart("payment")} className={`btn btn-xs ${activeChart === "payment" ? "btn-primary" : "btn-ghost"}`}>Payments</button>
                <button onClick={() => setActiveChart("balance")} className={`btn btn-xs ${activeChart === "balance" ? "btn-primary" : "btn-ghost"}`}>Balance</button>
              </div>
              <div className="h-64">
                {activeChart === "breakdown" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={breakdownData} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}>
                        {breakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={value => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, ""]} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
                {activeChart === "payment" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={paymentDataOrig} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis tickFormatter={value => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`} />
                      <Tooltip />
                      <Area type="monotone" dataKey="principal" stackId="1" stroke="#0088FE" fill="#0088FE" name="Original Principal" />
                      <Area type="monotone" dataKey="interest" stackId="1" stroke="#FF8042" fill="#FF8042" name="Original Interest" />
                      <Legend />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
                {activeChart === "balance" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={balanceDataOrig} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis tickFormatter={value => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`} />
                      <Tooltip />
                      <Line type="monotone" dataKey="balance" stroke="#8884d8" strokeWidth={2} dot={false} />
                      <Legend />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
