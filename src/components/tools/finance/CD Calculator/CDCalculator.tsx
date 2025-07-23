"use client";

import { useState, useEffect } from 'react';

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface CDDetails {
  principal: number;
  interestRate: number;
  term: number;
  compounding: 'annually' | 'semiannually' | 'quarterly' | 'monthly' | 'daily';
  maturityAmount: number;
  totalInterest: number;
}

interface YearBreakdown {
  year: number;
  balance: number;
  interest: number;
}

const compoundingMap = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  daily: 365,
};

export default function CDCalculator() {
  const [details, setDetails] = useState<CDDetails>({
    principal: 10000,
    interestRate: 6.5,
    term: 5,
    compounding: 'quarterly',
    maturityAmount: 0,
    totalInterest: 0,
  });
  const [breakdown, setBreakdown] = useState<YearBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown'>('growth');
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [chartData, setChartData] = useState<{
    growth: Array<{ year: string; Balance: number; Interest: number }>;
    breakdown: Array<{ year: string; Balance: number; Interest: number }>;
  }>({
    growth: [],
    breakdown: []
  });

  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  };

  // Prepare chart data in background
  const prepareChartData = async (breakdown: YearBreakdown[]) => {
    return new Promise<{
      growth: Array<{ year: string; Balance: number; Interest: number }>;
      breakdown: Array<{ year: string; Balance: number; Interest: number }>;
    }>((resolve) => {
      // Use setTimeout to move to next tick and avoid blocking UI
      setTimeout(() => {
        const growthData = breakdown.map(item => ({
          year: `Year ${item.year}`,
          Balance: item.balance,
          Interest: item.interest,
        }));

        const breakdownData = breakdown.map(item => ({
          year: `Year ${item.year}`,
          Balance: item.balance,
          Interest: item.interest,
        }));

        resolve({
          growth: growthData,
          breakdown: breakdownData
        });
      }, 0);
    });
  };

  const calculateCD = async () => {
    const { principal, interestRate, term, compounding } = details;
    const n = compoundingMap[compounding];
    const r = interestRate / 100;
    const maturityAmount = principal * Math.pow(1 + r / n, n * term);
    const totalInterest = maturityAmount - principal;

    // Yearly breakdown
    const yearly: YearBreakdown[] = [];
    for (let year = 1; year <= term; year++) {
      const balance = principal * Math.pow(1 + r / n, n * year);
      yearly.push({
        year,
        balance,
        interest: balance - principal,
      });
    }
    setDetails(prev => ({ ...prev, maturityAmount, totalInterest }));
    setBreakdown(yearly);

    // Prepare chart data in background
    setIsChartLoading(true);
    try {
      const data = await prepareChartData(yearly);
      setChartData(data);
    } catch (error) {
      console.error('Error preparing chart data:', error);
    } finally {
      setIsChartLoading(false);
    }
  };

  useEffect(() => {
    calculateCD();
  }, [details.principal, details.interestRate, details.term, details.compounding]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Handle chart switching with background processing
  const handleChartSwitch = async (chartType: 'growth' | 'breakdown') => {
    if (activeChart === chartType) return;
    
    setIsChartLoading(true);
    setActiveChart(chartType);
    
    // Simulate processing time for chart data preparation
    setTimeout(() => {
      setIsChartLoading(false);
    }, 300);
  };

  // Removed unused variable: tool

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                CD Calculator (Certificate of Deposit)
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `CD Maturity\nPrincipal: ₹${formatNumber(details.principal)}\nRate: ${details.interestRate}%\nTerm: ${details.term} years\nMaturity: ₹${formatNumber(details.maturityAmount)}\nInterest: ₹${formatNumber(details.totalInterest)}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate the final amount and interest from a fixed-term certificate of deposit
            </p>
            {/* Principal */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Principal (₹)</span>
              </label>
              <input
                type="number"
                value={details.principal}
                onChange={e => setDetails({ ...details, principal: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1000"
                step="1000"
              />
            </div>
            {/* Interest Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Rate (% p.a.)</span>
              </label>
              <input
                type="number"
                value={details.interestRate}
                onChange={e => setDetails({ ...details, interestRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="15"
                step="0.1"
              />
            </div>
            {/* Term */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Term (Years)</span>
              </label>
              <input
                type="number"
                value={details.term}
                onChange={e => setDetails({ ...details, term: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="20"
                step="1"
              />
            </div>
            {/* Compounding Frequency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Compounding Frequency</span>
              </label>
              <select
                value={details.compounding}
                onChange={e => setDetails({ ...details, compounding: e.target.value as CDDetails['compounding'] })}
                className="select select-bordered w-full"
              >
                <option value="annually">Annually</option>
                <option value="semiannually">Semiannually</option>
                <option value="quarterly">Quarterly</option>
                <option value="monthly">Monthly</option>
                <option value="daily">Daily</option>
              </select>
            </div>
          </div>
        </div>
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Maturity Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Principal:</span>
                    <span className="font-mono">₹{formatNumber(details.principal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Interest Rate:</span>
                    <span className="font-mono">{details.interestRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Term:</span>
                    <span className="font-mono">{details.term} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Compounding:</span>
                    <span className="font-mono capitalize">{details.compounding}</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Maturity Amount:</span>
                    <span className="font-mono font-bold">₹{formatNumber(details.maturityAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Interest:</span>
                    <span className="font-mono text-success">₹{formatNumber(details.totalInterest)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Growth Chart</h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleChartSwitch('growth')}
                    className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                    disabled={isChartLoading}
                  >
                    Growth
                  </button>
                  <button
                    onClick={() => handleChartSwitch('breakdown')}
                    className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    disabled={isChartLoading}
                  >
                    Breakdown
                  </button>
                </div>
              </div>
              <div className="h-64">
                {isChartLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="loading loading-spinner loading-lg text-primary mb-2"></div>
                      <p className="text-sm text-base-content/60">Preparing chart...</p>
                    </div>
                  </div>
                ) : (
                  <>
                    {activeChart === 'growth' && chartData.growth.length > 0 && (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData.growth}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                          <Legend />
                          <Line type="monotone" dataKey="Balance" stroke="#8884d8" activeDot={{ r: 8 }} />
                          <Line type="monotone" dataKey="Interest" stroke="#10b981" activeDot={{ r: 8 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                    {activeChart === 'breakdown' && chartData.breakdown.length > 0 && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData.breakdown}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                          <Legend />
                          <Bar dataKey="Balance" fill="#8884d8" />
                          <Bar dataKey="Interest" fill="#10b981" />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Yearly Breakdown Table */}
      {breakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Yearly Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  breakdown.map(item => `Year ${item.year}: ₹${formatNumber(item.balance)} (Interest: ₹${formatNumber(item.interest)})`).join('\n'),
                  'breakdown'
                )}
                className="btn btn-outline btn-sm"
              >
                {copied === "breakdown" ? "Copied!" : "Copy Breakdown"}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Balance</th>
                    <th>Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{formatNumber(item.balance)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.interest)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Certificate of Deposit (CD)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A Certificate of Deposit (CD) is a fixed-term deposit offered by banks and financial institutions. It provides a guaranteed return at a fixed interest rate for a specified period. CDs are considered low-risk investments and are ideal for conservative investors seeking predictable returns.
            </p>
            <ul className="space-y-1 text-xs">
              <li>• Higher rates than regular savings accounts</li>
              <li>• Early withdrawal may incur penalties</li>
              <li>• FDIC/Deposit insurance up to limits</li>
              <li>• Choose compounding frequency for best returns</li>
            </ul>
          </div>
        </div>
      </div>
      {/* FAQ Section */}</div>
  );
} 
