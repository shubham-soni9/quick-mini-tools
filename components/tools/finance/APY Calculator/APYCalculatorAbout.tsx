import React from "react";

const APYCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Annual Percentage Yield (APY)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Annual Percentage Yield (APY) is the real rate of return earned on an investment or paid on a deposit account when compounding interest is taken into account. Unlike simple interest rates, APY reflects the actual amount you'll earn or pay over a year because it considers how often interest is applied to your balance. This standardized calculation allows consumers to accurately compare different financial products like savings accounts, CDs, and investment options.
            </p>

            <h4 className="text-xl font-semibold mb-3">How APY Differs from APR</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">APY (Annual Percentage Yield)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Includes compound interest effects</li>
                  <li>• Shows actual annual earnings</li>
                  <li>• Higher than nominal rate when compounding</li>
                  <li>• Used for savings and investments</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">APR (Annual Percentage Rate)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Does not include compounding</li>
                  <li>• Shows simple annual interest rate</li>
                  <li>• Typically lower than APY for same rate</li>
                  <li>• Used for loans and credit costs</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Power of Compounding Interest</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Compounding is what makes APY such an important concept. It means you earn interest on both your original principal and on the interest that principal has already earned. The more frequently interest compounds, the greater your returns will be. For example, $10,000 invested at 5% APY would grow to $16,470 in 10 years with annual compounding, but $16,533 with monthly compounding - a difference of $63 just from more frequent compounding.
            </p>

            <h4 className="text-xl font-semibold mb-3">Common Financial Products Using APY</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Savings Accounts</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Traditional savings accounts</li>
                  <li>• High-yield savings accounts</li>
                  <li>• Money market accounts</li>
                  <li>• Typically compound daily</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Certificates of Deposit (CDs)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Short-term CDs (3-12 months)</li>
                  <li>• Long-term CDs (1-5 years)</li>
                  <li>• Jumbo CDs ($100,000+)</li>
                  <li>• Usually compound daily or monthly</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Investment Products</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Bonds and bond funds</li>
                  <li>• Dividend reinvestment plans</li>
                  <li>• Some annuities</li>
                  <li>• Compound interest accounts</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How APY is Calculated</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                The mathematical formula for APY is:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-3">
                <code className="text-sm font-mono">
                  APY = (1 + r/n)<sup>n</sup> - 1
                </code>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Variables Explained</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• <strong>r</strong> = annual interest rate (as decimal)</li>
                    <li>• <strong>n</strong> = number of compounding periods per year</li>
                    <li>• Daily compounding: n = 365</li>
                    <li>• Monthly compounding: n = 12</li>
                    <li>• Quarterly compounding: n = 4</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Example Calculation</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 5% interest rate (0.05)</li>
                    <li>• Monthly compounding (n=12)</li>
                    <li>• (1 + 0.05/12)<sup>12</sup> - 1 = 0.05116</li>
                    <li>• APY = 5.116%</li>
                    <li>• $10,000 grows to $10,511.62 in one year</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors That Affect APY</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Financial Institution Policies</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Base interest rate offered</li>
                  <li>• Frequency of compounding</li>
                  <li>• Minimum balance requirements</li>
                  <li>• Tiered interest rates</li>
                  <li>• Introductory vs. ongoing rates</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Economic Conditions</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Federal Reserve interest rate policy</li>
                  <li>• Inflation rates</li>
                  <li>• Economic growth indicators</li>
                  <li>• Bank competition for deposits</li>
                  <li>• Market demand for loans</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Maximizing Your Returns with APY</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most from APY-based accounts, consider these strategies:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Account Selection</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Compare APYs, not just nominal rates</li>
                    <li>• Look for accounts with more frequent compounding</li>
                    <li>• Consider online banks (often higher APYs)</li>
                    <li>• Watch for minimum balance requirements</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Deposit Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Make regular additional deposits</li>
                    <li>• Use CD ladders for flexibility</li>
                    <li>• Automate transfers to savings</li>
                    <li>• Avoid withdrawals to maximize compounding</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">APY in Different Compounding Scenarios</h4>
            <div className="overflow-x-auto mb-4">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Nominal Rate</th>
                    <th>Annual Compounding</th>
                    <th>Monthly Compounding</th>
                    <th>Daily Compounding</th>
                    <th>Continuous Compounding</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1.00%</td>
                    <td>1.000%</td>
                    <td>1.005%</td>
                    <td>1.005%</td>
                    <td>1.005%</td>
                  </tr>
                  <tr>
                    <td>2.00%</td>
                    <td>2.000%</td>
                    <td>2.018%</td>
                    <td>2.020%</td>
                    <td>2.020%</td>
                  </tr>
                  <tr>
                    <td>3.00%</td>
                    <td>3.000%</td>
                    <td>3.042%</td>
                    <td>3.045%</td>
                    <td>3.045%</td>
                  </tr>
                  <tr>
                    <td>5.00%</td>
                    <td>5.000%</td>
                    <td>5.116%</td>
                    <td>5.127%</td>
                    <td>5.127%</td>
                  </tr>
                  <tr>
                    <td>10.00%</td>
                    <td>10.000%</td>
                    <td>10.471%</td>
                    <td>10.516%</td>
                    <td>10.517%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special APY Considerations</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Introductory APYs</h5>
                <p className="text-sm text-base-content/70">
                  Some institutions offer higher promotional APYs for a limited time (typically 3-12 months). Always check what the rate drops to after the promotional period ends and calculate your actual expected earnings.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tiered APYs</h5>
                <p className="text-sm text-base-content/70">
                  Many accounts offer different APYs based on your balance. For example: 0.50% APY on balances under $10,000, 1.00% on $10,000-$50,000, and 1.25% on balances over $50,000. Understand how your balance affects your actual return.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">APY vs. Actual Returns</h5>
                <p className="text-sm text-base-content/70">
                  APY assumes you leave all interest in the account to compound. If you withdraw interest payments, your actual returns will be lower. Similarly, adding deposits will increase actual returns beyond the stated APY.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our APY Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our APY calculator helps you compare different savings and investment options by showing how compounding frequency affects your returns. Enter your initial deposit, interest rate, compounding frequency, and time period to see your projected balance growth. You can also compare multiple scenarios side-by-side to find the best option for your financial goals.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're planning for short-term savings or long-term wealth accumulation, understanding APY helps you make informed decisions about where to keep your money. Use our calculator to see how small differences in APY can lead to significant differences in your account balance over time.
            </p>

            <h4 className="text-xl font-semibold mb-3">Historical APY Trends</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                APY rates have fluctuated significantly over the past decades:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">High-Yield Savings Accounts</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 2007: ~5.00% APY</li>
                    <li>• 2012: ~1.00% APY</li>
                    <li>• 2020: ~0.50% APY</li>
                    <li>• 2023: ~4.00% APY</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">5-Year CDs</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 2000: ~6.50% APY</li>
                    <li>• 2010: ~2.50% APY</li>
                    <li>• 2020: ~1.50% APY</li>
                    <li>• 2023: ~4.25% APY</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Regulations and Disclosures</h4>
            <div className="space-y-3">
              <p className="text-base-content/80 leading-relaxed">
                Financial institutions must follow specific rules when advertising APYs:
              </p>
              <ul className="space-y-1 text-sm text-base-content/70">
                <li>• Truth in Savings Act (Regulation DD) requires clear APY disclosure</li>
                <li>• APY must be prominently displayed for deposit accounts</li>
                <li>• Institutions must disclose compounding frequency</li>
                <li>• Any fees that reduce earnings must be disclosed</li>
                <li>• Conditions for earning advertised APY must be clear</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APYCalculatorAbout;