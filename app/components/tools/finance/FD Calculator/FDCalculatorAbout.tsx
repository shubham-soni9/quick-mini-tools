import React from "react";

const FDCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Fixed Deposit (FD)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A Fixed Deposit (FD) is a financial instrument offered by banks and financial institutions that allows investors to deposit a lump sum amount for a predetermined period at a fixed interest rate. Unlike savings accounts, FDs offer higher interest rates in exchange for locking in the money for a specified tenure. This makes them one of the most popular and reliable investment options for conservative investors seeking stable returns with minimal risk.
            </p>

            <h4 className="text-xl font-semibold mb-3">How Fixed Deposits Work</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Fixed Deposits operate on a simple principle: you invest a specific amount of money for a fixed period, and the bank pays you interest at a predetermined rate. The interest can be paid out at regular intervals (monthly, quarterly, half-yearly, or yearly) or reinvested to earn compound interest. At maturity, you receive your principal amount plus the accumulated interest. The key advantage is that the interest rate remains constant throughout the deposit period, providing predictable returns regardless of market fluctuations.
            </p>

            <h4 className="text-xl font-semibold mb-3">Types of Fixed Deposits</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Regular Fixed Deposits</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Traditional FDs where you deposit money for a fixed period and earn interest at a predetermined rate. These are the most common type and offer guaranteed returns with minimal risk.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tax-Saving Fixed Deposits</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Special FDs that offer tax benefits under Section 80C of the Income Tax Act. These have a lock-in period of 5 years and allow you to claim deductions up to ₹1.5 lakh annually.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Senior Citizen Fixed Deposits</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  FDs specifically designed for senior citizens (usually 60 years and above) that offer higher interest rates compared to regular FDs, providing better returns for retirees.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Flexible Fixed Deposits</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Modern FDs that allow partial withdrawals or premature closure with reduced penalties, offering more liquidity while maintaining the benefits of fixed deposits.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Corporate Fixed Deposits</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  FDs offered by non-banking financial companies (NBFCs) and corporations that typically offer higher interest rates than bank FDs but come with slightly higher risk.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Foreign Currency Fixed Deposits</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  FDs denominated in foreign currencies like USD, EUR, or GBP that allow investors to benefit from currency appreciation while earning interest on their deposits.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Advantages of Fixed Deposits</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Guaranteed Returns</h5>
                <p className="text-sm text-base-content/70">
                  FDs offer assured returns at a fixed interest rate, providing certainty about your investment outcome regardless of market conditions. This makes them ideal for risk-averse investors who prioritize capital preservation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Higher Interest Rates</h5>
                <p className="text-sm text-base-content/70">
                  FDs typically offer higher interest rates compared to savings accounts, making them an attractive option for parking surplus funds and earning better returns on idle money.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Flexible Tenure Options</h5>
                <p className="text-sm text-base-content/70">
                  Banks offer FDs with tenures ranging from 7 days to 10 years, allowing investors to choose periods that align with their financial goals and liquidity requirements.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Multiple Interest Payout Options</h5>
                <p className="text-sm text-base-content/70">
                  Investors can choose between regular interest payouts (monthly, quarterly, half-yearly) or cumulative interest where interest is reinvested to earn compound returns.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Loan Against FD</h5>
                <p className="text-sm text-base-content/70">
                  Most banks allow you to take loans against your FD up to 90-95% of the deposit amount, providing liquidity without breaking the deposit and losing interest.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting FD Interest Rates</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Tenure of Deposit</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Longer tenures generally offer higher rates</li>
                  <li>• Short-term FDs (1-3 years) have lower rates</li>
                  <li>• Medium-term FDs (3-5 years) offer balanced rates</li>
                  <li>• Long-term FDs (5+ years) provide highest rates</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Deposit Amount</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Higher amounts may qualify for premium rates</li>
                  <li>• Bulk deposits often get better rates</li>
                  <li>• Minimum amounts vary by bank</li>
                  <li>• Maximum amounts depend on bank policies</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Bank Policies</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Different banks offer varying rates</li>
                  <li>• Private banks may offer higher rates</li>
                  <li>• Public sector banks are more conservative</li>
                  <li>• Small finance banks often have competitive rates</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Market Conditions</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• RBI repo rate influences FD rates</li>
                  <li>• Inflation expectations affect rates</li>
                  <li>• Economic growth impacts rate decisions</li>
                  <li>• Global economic conditions matter</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding Compound Interest in FDs</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Compound interest is the interest earned on both the principal amount and the accumulated interest from previous periods. This creates a snowball effect where your money grows faster over time.
              </p>
              <div>
                <h5 className="font-medium mb-2">Compound Interest Formula</h5>
                <p className="text-sm text-base-content/70">
                  The formula for compound interest is: A = P(1 + r/n)^(nt), where A is the final amount, P is the principal, r is the annual interest rate, n is the number of times interest is compounded per year, and t is the time in years.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Compounding Frequencies</h5>
                <p className="text-sm text-base-content/70">
                  Interest can be compounded monthly (12 times per year), quarterly (4 times per year), half-yearly (2 times per year), or annually (once per year). More frequent compounding results in higher effective returns.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Effective Annual Rate (EAR)</h5>
                <p className="text-sm text-base-content/70">
                  The effective annual rate shows the true annual return when compounding is considered. It's always higher than the nominal rate and helps compare FDs with different compounding frequencies.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tax Implications of Fixed Deposits</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Interest Income Taxation</h5>
                <p className="text-sm text-base-content/70">
                  Interest earned on FDs is fully taxable as "Income from Other Sources" and is added to your total income for tax calculation. The tax rate depends on your income slab, ranging from 5% to 30% plus applicable surcharge and cess.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">TDS (Tax Deducted at Source)</h5>
                <p className="text-sm text-base-content/70">
                  Banks deduct TDS at 10% on interest income exceeding ₹40,000 (₹50,000 for senior citizens) in a financial year. If you don't provide PAN, TDS is deducted at 20%. You can submit Form 15G/15H to avoid TDS if your total income is below the taxable limit.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tax-Saving FDs</h5>
                <p className="text-sm text-base-content/70">
                  Tax-saving FDs under Section 80C allow deductions up to ₹1.5 lakh annually, but the interest earned is still taxable. These FDs have a mandatory 5-year lock-in period and cannot be pledged or used as collateral.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Choose the Right Fixed Deposit</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Assess Your Financial Goals</h5>
                <p className="text-sm text-base-content/70">
                  Determine whether you need regular income, capital appreciation, or tax savings. This will help you choose between regular payouts and cumulative FDs, and decide on the appropriate tenure.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Evaluate Liquidity Requirements</h5>
                <p className="text-sm text-base-content/70">
                  Consider how soon you might need the money. If you require frequent access to funds, consider shorter tenures or FDs with flexible withdrawal options, even if they offer slightly lower rates.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Compare Interest Rates</h5>
                <p className="text-sm text-base-content/70">
                  Research rates offered by different banks and financial institutions. Don't just look at the nominal rate; calculate the effective annual rate to get the true picture of returns.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Consider Tax Implications</h5>
                <p className="text-sm text-base-content/70">
                  Factor in the tax impact on your returns. Higher-income individuals may find that post-tax returns are significantly lower than the advertised rates, making other investment options more attractive.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 5: Check Bank Credibility</h5>
                <p className="text-sm text-base-content/70">
                  Ensure the bank or financial institution is credible and has a good track record. While FDs up to ₹5 lakh are insured by DICGC, it's still important to choose a reliable institution.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Strategies for Maximizing FD Returns</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While FDs are relatively straightforward investments, there are several strategies you can employ to maximize your returns and optimize your investment portfolio.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Laddering Strategy</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Invest in multiple FDs with different tenures</li>
                    <li>• Ensures regular liquidity and higher average returns</li>
                    <li>• Reduces reinvestment risk</li>
                    <li>• Provides flexibility to adjust to changing rates</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Rate Shopping</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Compare rates across different banks</li>
                    <li>• Consider small finance banks for higher rates</li>
                    <li>• Negotiate rates for large deposits</li>
                    <li>• Monitor rate changes regularly</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Risks Associated with Fixed Deposits</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While FDs are considered one of the safest investment options, they are not entirely risk-free. Understanding these risks helps you make informed investment decisions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Inflation Risk</h5>
                  <p className="text-sm text-base-content/70">
                    FD returns may not keep pace with inflation, especially during high-inflation periods. This can erode the real value of your money over time, making it important to consider inflation-adjusted returns.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Interest Rate Risk</h5>
                  <p className="text-sm text-base-content/70">
                    If interest rates rise after you've locked in an FD, you might miss out on higher returns. Conversely, if rates fall, your locked-in rate becomes more attractive.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Liquidity Risk</h5>
                  <p className="text-sm text-base-content/70">
                    Early withdrawal from FDs typically incurs penalties, reducing your effective returns. This lack of liquidity can be problematic if you need funds urgently.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Credit Risk</h5>
                  <p className="text-sm text-base-content/70">
                    While rare, there's a risk that the bank might default. However, FDs up to ₹5 lakh are insured by DICGC, providing protection against bank failures.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Alternatives to Fixed Deposits</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While FDs are excellent for capital preservation and guaranteed returns, other investment options might offer better returns or tax benefits depending on your financial situation and risk tolerance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Mutual Funds</h5>
                  <p className="text-sm text-base-content/70">
                    Debt mutual funds can offer better post-tax returns than FDs for investors in higher tax brackets. They also provide better liquidity and professional fund management.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Government Securities</h5>
                  <p className="text-sm text-base-content/70">
                    Government bonds and treasury bills offer sovereign guarantee and competitive returns. They're particularly attractive for conservative investors seeking safety.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Corporate Bonds</h5>
                  <p className="text-sm text-base-content/70">
                    High-quality corporate bonds can offer higher yields than FDs with moderate risk. They're suitable for investors willing to take slightly more risk for better returns.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Post Office Schemes</h5>
                  <p className="text-sm text-base-content/70">
                    Various post office schemes like NSC, KVP, and post office FDs offer competitive rates with government backing, making them attractive alternatives to bank FDs.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our FD Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive FD calculator helps you make informed investment decisions by providing detailed calculations of your returns. Simply enter your principal amount, interest rate, tenure, and compounding frequency to see your maturity amount, total interest earned, and effective annual rate. The calculator also shows the impact of taxes on your returns, helping you understand the real value of your investment.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're planning for short-term goals, building an emergency fund, or creating a retirement corpus, understanding the potential returns from your FD investment is crucial for effective financial planning. Use our calculator to compare different FD options, understand the power of compound interest, and make the most of your fixed deposit investments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FDCalculatorAbout;
