import React from "react";

const CDCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Certificate of Deposit (CD)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A Certificate of Deposit (CD) is a time-bound savings product offered by banks and credit unions that typically offers higher interest rates than regular savings accounts in exchange for keeping your money deposited for a fixed term. When you purchase a CD, you agree to leave your funds untouched for the term length (from 1 month to 5 years or more), and in return, the financial institution guarantees a fixed interest rate. CDs are considered one of the safest investments because they are FDIC-insured up to $250,000 per depositor, per institution.
            </p>

            <h4 className="text-xl font-semibold mb-3">How CDs Work</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Term Lengths</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Short-term: 1-12 months</li>
                  <li>• Medium-term: 1-3 years</li>
                  <li>• Long-term: 3-10 years</li>
                  <li>• Typically mature at specific intervals (3mo, 6mo, 1yr, etc.)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Interest Payment Options</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Compounded and paid at maturity</li>
                  <li>• Monthly/quarterly interest payouts</li>
                  <li>• Added to principal (compound CDs)</li>
                  <li>• Some offer interest rate bonuses for automatic renewal</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Types of CDs</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Traditional CDs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Fixed interest rate</li>
                  <li>• Fixed term length</li>
                  <li>• Early withdrawal penalties</li>
                  <li>• Most common type</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Bump-Up CDs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Option to increase rate once during term</li>
                  <li>• Typically start with lower initial rate</li>
                  <li>• Useful in rising rate environments</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Liquid CDs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Allow withdrawals without penalty</li>
                  <li>• Lower interest rates than traditional CDs</li>
                  <li>• May limit withdrawal amounts</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Jumbo CDs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Require large minimum deposits ($100,000+)</li>
                  <li>• Offer higher interest rates</li>
                  <li>• Popular with institutional investors</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step-Up CDs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Automatically increase rates at set intervals</li>
                  <li>• Predictable rate increases</li>
                  <li>• No action required from depositor</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Brokered CDs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Sold through brokerage firms</li>
                  <li>• Can be traded on secondary market</li>
                  <li>• May offer higher rates</li>
                  <li>• Different insurance considerations</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">CD Rate Determinants</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Economic Factors</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Federal Reserve interest rate policy</li>
                    <li>• Inflation expectations</li>
                    <li>• Economic growth forecasts</li>
                    <li>• Bank liquidity needs</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">CD-Specific Factors</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Term length (longer usually higher)</li>
                    <li>• Deposit amount (jumbo CDs pay more)</li>
                    <li>• Early withdrawal provisions</li>
                    <li>• Special promotions</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">CD Laddering Strategy</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              CD laddering is a strategy where you divide your investment across multiple CDs with different maturity dates. This approach provides regular access to portions of your money while taking advantage of higher long-term rates. For example, instead of investing $15,000 in a single 3-year CD, you could invest $5,000 each in 1-year, 2-year, and 3-year CDs. As each CD matures, you reinvest it in a new long-term CD, maintaining the ladder.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Benefits</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Regular access to funds</li>
                  <li>• Higher average yield</li>
                  <li>• Reduced interest rate risk</li>
                  <li>• Flexibility to adjust to rate changes</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Common Ladder Terms</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• 1-year ladder (3mo, 6mo, 9mo, 1yr)</li>
                  <li>• 3-year ladder (1yr, 2yr, 3yr)</li>
                  <li>• 5-year ladder (1yr, 2yr, 3yr, 4yr, 5yr)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Considerations</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Minimum deposit requirements</li>
                  <li>• Reinvestment timing</li>
                  <li>• Changing rate environment</li>
                  <li>• FDIC insurance limits</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Early Withdrawal Penalties</h4>
            <div className="overflow-x-auto mb-4">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>CD Term</th>
                    <th>Typical Penalty</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>≤ 6 months</td>
                    <td>90 days interest</td>
                    <td>$1,000 CD at 2%: ~$4.93 penalty</td>
                  </tr>
                  <tr>
                    <td>6-12 months</td>
                    <td>180 days interest</td>
                    <td>$5,000 CD at 2.5%: ~$61.64 penalty</td>
                  </tr>
                  <tr>
                    <td>1-5 years</td>
                    <td>1 year interest</td>
                    <td>$10,000 CD at 3%: ~$300 penalty</td>
                  </tr>
                  <tr>
                    <td>5+ years</td>
                    <td>1-2 years interest</td>
                    <td>$25,000 CD at 3.5%: ~$875 penalty</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tax Implications of CDs</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Interest Taxation</h5>
                <p className="text-sm text-base-content/70">
                  CD interest is considered taxable income in the year it's earned, even if you don't withdraw it. For CDs that compound interest until maturity, you'll owe taxes annually on the accrued interest despite not receiving it in cash.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tax-Advantaged Options</h5>
                <p className="text-sm text-base-content/70">
                  Consider holding CDs in tax-advantaged accounts like IRAs or 401(k)s to defer or eliminate taxes on interest. Some institutions also offer tax-free municipal CDs, though these typically offer lower yields.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our CD Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our CD calculator helps you project the growth of your certificate of deposit investment. Enter your initial deposit amount, term length, and interest rate to see your maturity value, total interest earned, and annual percentage yield (APY). You can compare different CD terms and rates to find the best option for your financial goals, and even model CD laddering strategies.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              The calculator accounts for different compounding frequencies (daily, monthly, quarterly, or annually) and can show you how small differences in rates can significantly impact your earnings over time. Use it to plan your savings strategy and make informed decisions about CD investments.
            </p>

            <h4 className="text-xl font-semibold mb-3">Current CD Rate Trends</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">National Averages (2023)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1-year CD: 4.00%-5.00% APY</li>
                    <li>• 3-year CD: 3.75%-4.50% APY</li>
                    <li>• 5-year CD: 3.50%-4.25% APY</li>
                    <li>• Online banks typically offer 0.50%-1.00% higher</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Historical Context</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 2020 lows: 0.10%-0.50% APY</li>
                    <li>• Pre-2008: Often 5.00%+ APY</li>
                    <li>• 1980s peak: 15.00%+ APY</li>
                    <li>• Long-term average: 2.00%-4.00% APY</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">CD Alternatives to Consider</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Higher Yield Options</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• High-yield savings accounts</li>
                    <li>• Money market accounts</li>
                    <li>• Treasury bills/notes</li>
                    <li>• Corporate bonds</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">More Flexible Options</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Liquid CDs</li>
                    <li>• No-penalty CDs</li>
                    <li>• Savings account with check writing</li>
                    <li>• Short-term bond funds</li>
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

export default CDCalculatorAbout;