import React from "react";

const CAGRCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Compound Annual Growth Rate (CAGR)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Compound Annual Growth Rate (CAGR) is a financial metric that represents the mean annual growth rate of an investment over a specified time period longer than one year. It provides a smoothed annualized return that eliminates the volatility of periodic returns, giving you a clear picture of how an investment has grown over time. Unlike simple averages, CAGR accounts for the compounding effect of investment returns, making it the most accurate way to calculate and compare returns for investments, business metrics, or economic data over multiple periods.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why CAGR Matters in Investing</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Performance Measurement</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  CAGR helps investors compare the historical performance of different investments (stocks, mutual funds, ETFs) over the same time period, regardless of their volatility or growth patterns.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Investment Planning</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  By understanding past CAGR, investors can make more informed projections about future growth potential and set realistic financial goals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Business Analysis</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Companies use CAGR to analyze revenue growth, customer acquisition rates, market expansion, and other key business metrics over time.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Portfolio Management</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Financial advisors use CAGR to assess portfolio performance and make asset allocation decisions based on long-term growth trends.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How CAGR Differs from Other Growth Metrics</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">CAGR</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Smooths growth over entire period</li>
                  <li>• Accounts for compounding</li>
                  <li>• Ignores volatility</li>
                  <li>• Single growth rate for entire period</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Average Annual Return</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Simple average of yearly returns</li>
                  <li>• Doesn't account for compounding</li>
                  <li>• Can be misleading for volatile investments</li>
                  <li>• Often higher than CAGR</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Absolute Return</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Total return over entire period</li>
                  <li>• Doesn't annualize the return</li>
                  <li>• Doesn't show year-over-year growth</li>
                  <li>• Hard to compare different time periods</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The CAGR Formula</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                The mathematical formula for CAGR is:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-3">
                <code className="text-sm font-mono">
                  CAGR = (Ending Value / Beginning Value)<sup>(1/n)</sup> - 1
                </code>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Variables Explained</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• <strong>Ending Value</strong> = Final value of investment</li>
                    <li>• <strong>Beginning Value</strong> = Initial investment amount</li>
                    <li>• <strong>n</strong> = Number of years in investment period</li>
                    <li>• Result is expressed as a decimal (multiply by 100 for %)</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Example Calculation</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Initial investment: $10,000</li>
                    <li>• Value after 5 years: $16,105</li>
                    <li>• (16,105 / 10,000)<sup>(1/5)</sup> - 1 = 0.10</li>
                    <li>• CAGR = 10%</li>
                    <li>• Shows consistent 10% annual growth</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Uses of CAGR</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Investment Analysis</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Comparing stock performance</li>
                  <li>• Evaluating mutual fund returns</li>
                  <li>• Assessing real estate appreciation</li>
                  <li>• Analyzing retirement account growth</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Business Metrics</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Revenue growth tracking</li>
                  <li>• Customer base expansion</li>
                  <li>• Market share development</li>
                  <li>• Profit margin improvement</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Economic Indicators</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• GDP growth rates</li>
                  <li>• Industry sector growth</li>
                  <li>• Inflation rate comparisons</li>
                  <li>• Demographic changes</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Personal Finance</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Retirement planning</li>
                  <li>• Education savings growth</li>
                  <li>• Wealth accumulation tracking</li>
                  <li>• Debt repayment progress</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations of CAGR</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While CAGR is a valuable metric, it has important limitations to consider:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Volatility Masking</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Doesn't show year-to-year fluctuations</li>
                    <li>• Two investments with same CAGR may have very different risk profiles</li>
                    <li>• Doesn't account for sequence of returns risk</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Assumption Limitations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Assumes smooth, consistent growth</li>
                    <li>• Doesn't reflect cash flows during period</li>
                    <li>• Past CAGR doesn't guarantee future returns</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">CAGR vs. IRR: Key Differences</h4>
            <div className="overflow-x-auto mb-4">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>CAGR</th>
                    <th>IRR (Internal Rate of Return)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cash Flows</td>
                    <td>Only beginning and ending values</td>
                    <td>Accounts for multiple cash flows</td>
                  </tr>
                  <tr>
                    <td>Compounding</td>
                    <td>Assumes reinvestment at same rate</td>
                    <td>Calculates actual rate based on cash flows</td>
                  </tr>
                  <tr>
                    <td>Complexity</td>
                    <td>Simple calculation</td>
                    <td>More complex calculation</td>
                  </tr>
                  <tr>
                    <td>Best For</td>
                    <td>Single lump-sum investments</td>
                    <td>Investments with multiple contributions/withdrawals</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-semibold mb-3">Real-World CAGR Examples</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Stock Market Returns</h5>
                <p className="text-sm text-base-content/70">
                  The S&P 500 has delivered a CAGR of approximately 10% before inflation over the past 100 years (1926-2023), though with significant volatility in shorter periods.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tech Company Growth</h5>
                <p className="text-sm text-base-content/70">
                  Amazon achieved a remarkable 38% CAGR in revenue from 1995-2020, growing from $0.5 million to $386 billion, demonstrating the power of sustained high growth rates.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Emerging Markets</h5>
                <p className="text-sm text-base-content/70">
                  China's GDP grew at a 9% CAGR from 1980-2020, transforming from a primarily agricultural economy to the world's second-largest economy during this period.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our CAGR Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our CAGR calculator simplifies the process of determining your investment's annualized growth rate. Simply enter your initial investment value, final value, and the number of years to instantly calculate your CAGR. The calculator can also project future values based on historical CAGR, helping you set realistic financial goals and compare different investment opportunities.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              For more complex scenarios with multiple cash flows, consider using our IRR calculator. However, for straightforward growth analysis of lump-sum investments, CAGR provides the clearest picture of annualized performance.
            </p>

            <h4 className="text-xl font-semibold mb-3">Tips for Interpreting CAGR</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Context Matters</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always consider the time period</li>
                    <li>• Compare to relevant benchmarks</li>
                    <li>• Look at economic conditions during period</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Supplement with Other Metrics</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Review standard deviation of returns</li>
                    <li>• Examine maximum drawdown</li>
                    <li>• Consider Sharpe ratio for risk-adjusted returns</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Historical CAGR Benchmarks</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Asset Class CAGRs (1928-2023)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Large Cap Stocks: 10.2%</li>
                    <li>• Small Cap Stocks: 12.1%</li>
                    <li>• Long-Term Government Bonds: 5.4%</li>
                    <li>• Treasury Bills: 3.3%</li>
                    <li>• Inflation: 3.0%</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Sector CAGRs (20 Years)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Technology: 11.5%</li>
                    <li>• Healthcare: 9.8%</li>
                    <li>• Consumer Discretionary: 9.2%</li>
                    <li>• Utilities: 6.5%</li>
                    <li>• Energy: 5.9%</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CAGRCalculatorAbout;