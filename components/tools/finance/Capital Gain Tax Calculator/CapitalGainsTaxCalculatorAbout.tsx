import React from "react";

const CapitalGainsTaxCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Capital Gains Tax?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Capital gains tax is a levy on the profit earned from selling an asset that has increased in value. These assets can include stocks, bonds, real estate, precious metals, and other investments. The tax applies only to the gain (profit) - the difference between what you paid for the asset (cost basis) and what you sold it for. In most countries, capital gains are taxed at different rates than ordinary income, often with preferential rates for long-term holdings.
            </p>

            <h4 className="text-xl font-semibold mb-3">Types of Capital Gains</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Short-Term Capital Gains</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Assets held for 1 year or less</li>
                  <li>• Taxed as ordinary income</li>
                  <li>• Rates range from 10% to 37% (U.S.)</li>
                  <li>• No preferential tax treatment</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Long-Term Capital Gains</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Assets held for more than 1 year</li>
                  <li>• Eligible for preferential tax rates</li>
                  <li>• Rates range from 0% to 20% (U.S.)</li>
                  <li>• May qualify for additional exemptions</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Current U.S. Capital Gains Tax Rates (2023)</h4>
            <div className="overflow-x-auto mb-4">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Filing Status</th>
                    <th>0% Rate</th>
                    <th>15% Rate</th>
                    <th>20% Rate</th>
                    <th>Additional 3.8% Net Investment Income Tax</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Single</td>
                    <td>Up to $44,625</td>
                    <td>$44,626-$492,300</td>
                    <td>Over $492,300</td>
                    <td>Over $200,000</td>
                  </tr>
                  <tr>
                    <td>Married Filing Jointly</td>
                    <td>Up to $89,250</td>
                    <td>$89,251-$553,850</td>
                    <td>Over $553,850</td>
                    <td>Over $250,000</td>
                  </tr>
                  <tr>
                    <td>Head of Household</td>
                    <td>Up to $59,750</td>
                    <td>$59,751-$523,050</td>
                    <td>Over $523,050</td>
                    <td>Over $200,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-semibold mb-3">Key Concepts in Capital Gains Taxation</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cost Basis</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Original purchase price of asset</li>
                  <li>• Plus any commissions/fees</li>
                  <li>• Adjusted for stock splits/dividends</li>
                  <li>• Can be increased by improvements (real estate)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Realized vs. Unrealized Gains</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Unrealized: Paper gains (asset not sold)</li>
                  <li>• Realized: Actual profit from sale</li>
                  <li>• Only realized gains are taxable</li>
                  <li>• Step-up basis at inheritance</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Wash Sale Rule</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Prohibits claiming loss if same security repurchased within 30 days</li>
                  <li>• Applies to stocks, bonds, ETFs, options</li>
                  <li>• Doesn't apply to gains</li>
                  <li>• Designed to prevent artificial losses</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special Capital Gains Rules</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Real Estate Exclusions</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Primary residence: $250,000 single/$500,000 married exclusion</li>
                  <li>• Must own and live in home 2 of last 5 years</li>
                  <li>• Can only claim once every 2 years</li>
                  <li>• 1031 exchanges defer taxes on investment properties</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Collectibles & Small Business Stock</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Collectibles taxed at 28% maximum rate</li>
                  <li>• Qualified small business stock may have 50% exclusion</li>
                  <li>• Section 1202 exclusion for certain startup investments</li>
                  <li>• Art, coins, precious metals have special rules</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Capital Losses and Tax Harvesting</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Offsetting Gains with Losses</h5>
                <p className="text-sm text-base-content/70">
                  Capital losses can be used to offset capital gains dollar-for-dollar. If your losses exceed your gains, you can deduct up to $3,000 against ordinary income annually ($1,500 if married filing separately), carrying forward any remaining losses indefinitely.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tax-Loss Harvesting Strategies</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Selling losing positions to offset gains</li>
                  <li>• Rebalancing portfolio while minimizing taxes</li>
                  <li>• Avoiding wash sale rules when repurchasing</li>
                  <li>• Using losses to offset ordinary income</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">State Capital Gains Taxes</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                In addition to federal taxes, many states impose their own capital gains taxes:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Highest Tax States</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• California: 13.3% top rate</li>
                    <li>• New York: 10.9% top rate</li>
                    <li>• New Jersey: 10.75% top rate</li>
                    <li>• Oregon: 9.9% top rate</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">No Income Tax States</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Alaska</li>
                    <li>• Florida</li>
                    <li>• Nevada</li>
                    <li>• South Dakota</li>
                    <li>• Texas</li>
                    <li>• Washington</li>
                    <li>• Wyoming</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">International Considerations</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Foreign Assets</h5>
                <p className="text-sm text-base-content/70">
                  U.S. taxpayers must report worldwide capital gains. Foreign tax credits may be available for taxes paid to other countries. Special reporting applies to foreign financial accounts (FBAR, Form 8938).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Nonresident Aliens</h5>
                <p className="text-sm text-base-content/70">
                  Nonresident aliens are generally subject to a flat 30% tax on U.S.-sourced capital gains (or lower treaty rate). However, gains from the sale of U.S. real property interests are taxed differently under FIRPTA.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Capital Gains Tax Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator helps you estimate your capital gains tax liability by accounting for your filing status, income level, holding period, and state of residence. Simply enter your cost basis, sale price, holding period, and other relevant details to see your estimated tax obligation. The calculator can handle:
            </p>
            <ul className="space-y-1 text-sm text-base-content/70 mb-4">
              <li>• Short-term vs. long-term gains</li>
              <li>• Multiple asset sales in one year</li>
              <li>• Capital loss carryforwards</li>
              <li>• State tax calculations</li>
              <li>• Net Investment Income Tax (NIIT)</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              Use the calculator to plan asset sales, evaluate investment strategies, and minimize your tax burden through proper timing and loss harvesting.
            </p>

            <h4 className="text-xl font-semibold mb-3">Tax Planning Strategies</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Timing Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Holding assets over 1 year for lower rates</li>
                    <li>• Spreading gains across multiple years</li>
                    <li>• Realizing gains in low-income years</li>
                    <li>• Matching gains with available losses</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Investment Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Tax-efficient fund placement</li>
                    <li>• Donating appreciated securities to charity</li>
                    <li>• Qualified Opportunity Zone investments</li>
                    <li>• Retirement account contributions</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Recent Changes in Capital Gains Tax Law</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Recent Updates</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Inflation adjustments to tax brackets</li>
                    <li>• Changes to NIIT thresholds</li>
                    <li>• CARES Act NOL carryback rules</li>
                    <li>• SECURE Act 2.0 provisions</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Pending Legislation</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Proposed increases to top rates</li>
                    <li>• Possible changes to step-up basis</li>
                    <li>• Discussion of wealth taxes</li>
                    <li>• Potential reduction in exclusion amounts</li>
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

export default CapitalGainsTaxCalculatorAbout;