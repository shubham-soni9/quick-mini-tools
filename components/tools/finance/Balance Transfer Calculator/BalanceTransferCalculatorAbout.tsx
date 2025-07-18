import React from "react";

const BalanceTransferCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Balance Transfer?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A balance transfer involves moving existing credit card debt from one or more accounts to a new credit card, typically with a low or 0% introductory APR period. This financial strategy can help you save hundreds or even thousands of dollars in interest charges, allowing you to pay down your principal balance faster. When used correctly, balance transfers can be a powerful tool for debt repayment and financial recovery.
            </p>

            <h4 className="text-xl font-semibold mb-3">How Balance Transfers Work</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Balance transfers operate by shifting your debt to a new credit card that offers a promotional period with reduced or no interest charges. During this introductory period (typically 12-21 months), more of your payment goes toward reducing the principal balance rather than paying interest. However, most cards charge a balance transfer fee (usually 3-5% of the transferred amount), and the interest rate typically increases significantly after the promotional period ends.
            </p>

            <h4 className="text-xl font-semibold mb-3">Key Benefits of Balance Transfers</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Interest Savings</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The primary advantage is reducing or eliminating interest payments during the introductory period. On a $10,000 balance at 18% APR, transferring to a 0% card could save approximately $1,500 in interest over 12 months.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Debt Consolidation</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Combining multiple high-interest balances into one account simplifies payments and may reduce your total monthly payment obligation while accelerating debt payoff.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Faster Payoff</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  With little or no interest accruing, more of each payment goes toward reducing your principal balance, potentially cutting months or years off your repayment timeline.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Credit Score Improvement</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  When used strategically, balance transfers can lower your credit utilization ratio (a key credit scoring factor) and demonstrate responsible credit management.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding Balance Transfer Costs</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Transfer Fees</h5>
                <p className="text-sm text-base-content/70">
                  Most cards charge 3-5% of each transferred balance as a one-time fee. Some offers cap this fee (e.g., "5% with $5 minimum, $200 maximum"), while others have no cap. Our calculator helps you determine when the fee outweighs the interest savings.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Post-Introductory Rates</h5>
                <p className="text-sm text-base-content/70">
                  After the promotional period ends, the remaining balance typically reverts to the card's standard purchase APR (often 15-25%). The calculator shows the impact if you can't pay off the full balance during the intro period.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Potential Credit Impact</h5>
                <p className="text-sm text-base-content/70">
                  Opening a new credit card results in a hard inquiry (which may temporarily lower your score by a few points) and reduces your average account age. However, lowering your credit utilization ratio can help offset these effects.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Balance Transfer Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive calculator helps you evaluate whether a balance transfer makes financial sense for your situation. Simply enter your current credit card balances, interest rates, and monthly payments to compare multiple scenarios:
            </p>
            <ul className="space-y-1 text-sm text-base-content/70 mb-4">
              <li>• Projected interest savings with different transfer offers</li>
              <li>• Break-even analysis showing when savings outweigh fees</li>
              <li>• Recommended monthly payments to maximize savings</li>
              <li>• Side-by-side comparisons of multiple transfer cards</li>
              <li>• Impact of making additional purchases on the new card</li>
              <li>• What-if scenarios if you can't pay off during the intro period</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              The calculator accounts for all key factors including transfer fees, introductory periods, post-intro APRs, and your current repayment strategy to provide personalized recommendations.
            </p>

            <h4 className="text-xl font-semibold mb-3">Balance Transfer Strategies</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">The Snowball Method</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Transfer highest-interest balances first</li>
                  <li>• Pay minimum on transferred balances during 0% period</li>
                  <li>• Focus extra payments on non-transferred debts</li>
                  <li>• Roll payments to next debt as each is paid off</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">The Stacked Transfer Approach</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Open multiple transfer cards over time</li>
                  <li>• Move remaining balances as intro periods expire</li>
                  <li>• Requires excellent credit and careful timing</li>
                  <li>• Our calculator helps plan optimal transfer sequencing</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Balance Transfer Mistakes to Avoid</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Payment Allocation Errors</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Making new purchases on transfer cards (payments often apply to lowest APR balances first)</li>
                    <li>• Paying only the minimum during intro periods</li>
                    <li>• Missing payment deadlines that void promotional rates</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Timing Miscalculations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Underestimating time needed to pay off</li>
                    <li>• Transferring too close to intro period expiration</li>
                    <li>• Applying for multiple cards simultaneously hurting credit</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Alternative Debt Solutions</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While balance transfers can be effective, they're not always the best solution. Our calculator helps you compare alternatives:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Debt Consolidation Loans</h5>
                  <p className="text-sm text-base-content/70">
                    Personal loans with fixed terms and rates may be better for larger debts or those needing longer repayment periods (3-7 years). Typically have lower rates than credit cards after intro periods expire.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Credit Counseling</h5>
                  <p className="text-sm text-base-content/70">
                    Nonprofit agencies can negotiate with creditors for lower interest rates without requiring balance transfers. May involve debt management plans with fixed monthly payments.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Balance Transfer Cards vs. Personal Loans</h5>
                  <p className="text-sm text-base-content/70">
                    Cards work best for debts you can pay in 12-21 months. Loans better for larger amounts needing longer terms. Calculator shows crossover points where each becomes preferable.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Current Balance Transfer Market Trends</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Best Offers Available</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 0% APR for 15-21 months (up from 12-18 months pre-pandemic)</li>
                    <li>• Transfer fees averaging 3-5% (some cards offer limited-time 0% fee promotions)</li>
                    <li>• More cards offering $0 annual fees with balance transfer options</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Approval Requirements</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Minimum credit scores: 670+ for best offers, 740+ for longest intro periods</li>
                    <li>• Debt-to-income ratios below 40% preferred</li>
                    <li>• Some issuers limiting transfer amounts to 80-90% of new card's credit limit</li>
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

export default BalanceTransferCalculatorAbout;