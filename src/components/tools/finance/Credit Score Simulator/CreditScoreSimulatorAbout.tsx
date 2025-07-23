import React from "react";

const CreditScoreSimulatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Credit Score Simulator?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A credit score simulator is a powerful financial tool that predicts how different financial actions might impact your credit score. By modeling various scenarios—like paying down debt, opening new accounts, or missing payments—you can see potential credit score changes before they happen. This helps you make informed decisions to build, maintain, or repair your credit health without risking actual damage to your credit profile.
            </p>

            <h4 className="text-xl font-semibold mb-3">How Credit Scores Are Calculated</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">FICO Score Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Payment History (35%): Your track record of on-time payments</li>
                  <li>• Credit Utilization (30%): Debt-to-credit ratio</li>
                  <li>• Credit Age (15%): Length of credit history</li>
                  <li>• Credit Mix (10%): Variety of account types</li>
                  <li>• New Credit (10%): Recent applications and accounts</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">VantageScore Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Payment History (40%): Most influential factor</li>
                  <li>• Age & Type of Credit (21%): Credit longevity and diversity</li>
                  <li>• Credit Utilization (20%): Revolving credit balances</li>
                  <li>• Balances (11%): Total debt across all accounts</li>
                  <li>• Recent Credit (5%): New applications and accounts</li>
                  <li>• Available Credit (3%): Total credit accessible</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Credit Score Ranges and Ratings</h4>
            <div className="overflow-x-auto mb-4">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Score Range</th>
                    <th>FICO Rating</th>
                    <th>VantageScore Rating</th>
                    <th>Approval Odds</th>
                    <th>Interest Rates</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>800-850</td>
                    <td>Exceptional</td>
                    <td>Superprime</td>
                    <td>Excellent</td>
                    <td>Lowest available</td>
                  </tr>
                  <tr>
                    <td>740-799</td>
                    <td>Very Good</td>
                    <td>Prime Plus</td>
                    <td>Very High</td>
                    <td>Very competitive</td>
                  </tr>
                  <tr>
                    <td>670-739</td>
                    <td>Good</td>
                    <td>Prime</td>
                    <td>Good</td>
                    <td>Average market rates</td>
                  </tr>
                  <tr>
                    <td>580-669</td>
                    <td>Fair</td>
                    <td>Near Prime</td>
                    <td>Fair</td>
                    <td>Higher than average</td>
                  </tr>
                  <tr>
                    <td>300-579</td>
                    <td>Poor</td>
                    <td>Subprime</td>
                    <td>Low</td>
                    <td>Highest rates or denials</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-semibold mb-3">What the Simulator Can Model</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Payment Scenarios</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Effect of late/missed payments</li>
                  <li>• Impact of paying on time</li>
                  <li>• Settlements vs. full payments</li>
                  <li>• Charge-offs and collections</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Debt Management</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Paying down credit card balances</li>
                  <li>• Paying off installment loans</li>
                  <li>• Debt consolidation effects</li>
                  <li>• Balance transfer impacts</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Credit Applications</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Opening new credit cards</li>
                  <li>• Applying for personal loans</li>
                  <li>• Mortgage applications</li>
                  <li>• Auto loan inquiries</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Account Changes</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Closing old accounts</li>
                  <li>• Increasing credit limits</li>
                  <li>• Becoming authorized user</li>
                  <li>• Removing negative items</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Credit Mix</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Adding installment loans</li>
                  <li>• Diversifying credit types</li>
                  <li>• Effects of only having credit cards</li>
                  <li>• Impact of mortgage accounts</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Time-Based Changes</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Aging of negative items</li>
                  <li>• Building credit history length</li>
                  <li>• Hard inquiry impacts over time</li>
                  <li>• Seasoning of new accounts</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations of Credit Score Simulators</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Accuracy Considerations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Estimates based on general models</li>
                    <li>• Your actual results may vary</li>
                    <li>• Doesn't account for all scoring nuances</li>
                    <li>• Different bureaus may react differently</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Unmodeled Factors</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Lender-specific scoring models</li>
                    <li>• Income and employment factors</li>
                    <li>• Banking relationship impacts</li>
                    <li>• Rapid rescoring exceptions</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Improving Your Credit Score</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Quick Wins (30-90 Days)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Reduce credit card balances below 30% (ideally 10%)</li>
                    <li>• Dispute inaccurate negative items</li>
                    <li>• Become authorized user on old account</li>
                    <li>• Request credit limit increases</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Long-Term Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Maintain perfect payment history</li>
                    <li>• Keep old accounts open</li>
                    <li>• Diversify credit mix over time</li>
                    <li>• Space out credit applications</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Credit Score Simulator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our simulator provides personalized estimates based on your current credit profile and the changes you're considering. To get the most accurate simulations:
            </p>
            <ol className="space-y-1 text-sm text-base-content/70 mb-4">
              <li>1. Input your current credit score range</li>
              <li>2. Select the actions you're considering (payments, applications, etc.)</li>
              <li>3. Adjust amounts and timing parameters</li>
              <li>4. View projected score changes across different scenarios</li>
              <li>5. Compare multiple approaches side-by-side</li>
            </ol>
            <p className="text-base-content/80 leading-relaxed">
              The simulator helps you answer questions like: "How much will my score drop if I apply for a new credit card?" or "How many points could I gain by paying down $2,000 in credit card debt?" Use it to plan major financial moves with confidence.
            </p>

            <h4 className="text-xl font-semibold mb-3">Special Credit Situations</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Rebuilding Credit</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Secured credit card strategies</li>
                    <li>• Credit-builder loan impacts</li>
                    <li>• Removing collections</li>
                    <li>• Bankruptcy recovery timelines</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Building from Scratch</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Establishing first credit accounts</li>
                    <li>• Student credit card options</li>
                    <li>• Alternative credit data</li>
                    <li>• Authorized user benefits</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring Your Credit</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Free Monitoring Options</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• AnnualCreditReport.com (free weekly reports)</li>
                    <li>• Credit card score benefits</li>
                    <li>• Credit Karma/Credit Sesame</li>
                    <li>• Bank-provided FICO scores</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Paid Services</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Three-bureau monitoring</li>
                    <li>• Identity theft protection</li>
                    <li>• FICO score tracking</li>
                    <li>• Credit report alerts</li>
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

export default CreditScoreSimulatorAbout;