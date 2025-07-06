import React from "react";

const PPFCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Public Provident Fund (PPF)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Public Provident Fund (PPF) is a long-term savings and investment scheme introduced by the Government of India in 1968. It is one of the most popular and secure investment options available to Indian citizens, offering guaranteed returns backed by the sovereign guarantee of the Government of India. PPF accounts can be opened at designated banks and post offices across the country, making it easily accessible to investors from all walks of life.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              PPF is designed as a retirement planning tool that encourages regular savings while providing tax benefits under Section 80C of the Income Tax Act. The scheme has a lock-in period of 15 years, which can be extended in blocks of 5 years, making it an ideal long-term investment vehicle for building a substantial corpus for retirement or other long-term financial goals.
            </p>

            <h4 className="text-xl font-semibold mb-3">Key Features of PPF Investment</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Government Backing</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  PPF is backed by the sovereign guarantee of the Government of India, making it one of the safest investment options available. The government ensures that your principal amount and interest are completely secure, regardless of market conditions or economic fluctuations.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tax Benefits</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  PPF offers triple tax benefits under Section 80C: contributions are tax-deductible up to ₹1.5 lakh annually, interest earned is completely tax-free, and the maturity amount is also exempt from income tax, making it an excellent tax-saving instrument.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Flexible Contributions</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Investors can contribute a minimum of ₹500 and a maximum of ₹1.5 lakh per financial year. Contributions can be made in lump sum or in installments throughout the year, providing flexibility in investment planning.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Long-term Investment</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  PPF has a mandatory lock-in period of 15 years, which can be extended in blocks of 5 years. This long-term nature helps in wealth accumulation and provides compound interest benefits over an extended period.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">PPF Eligibility and Account Opening</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              PPF accounts are available to Indian residents who are 18 years or older. Minors can also open PPF accounts through their guardians, and the account can be operated independently once they turn 18. Non-resident Indians (NRIs) are not eligible to open new PPF accounts, but existing accounts can be maintained until maturity.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Required Documents</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Identity proof (Aadhaar card, PAN card, passport, driving license)</li>
                  <li>• Address proof (utility bills, bank statements, rental agreement)</li>
                  <li>• Passport-size photographs</li>
                  <li>• Initial deposit (minimum ₹500)</li>
                  <li>• PPF account opening form</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Where to Open PPF Account</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Designated branches of nationalized banks</li>
                  <li>• Post offices across India</li>
                  <li>• Private sector banks (selected branches)</li>
                  <li>• Online platforms (for existing customers)</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">PPF Contribution Rules and Limits</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Annual Contribution Limits</h5>
                <p className="text-sm text-base-content/70">
                  The minimum annual contribution to PPF is ₹500, while the maximum is ₹1.5 lakh per financial year. This limit applies to all PPF accounts held by an individual, including accounts opened for minors. Contributions can be made in multiple installments throughout the year, providing flexibility in investment planning.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Contribution Frequency</h5>
                <p className="text-sm text-base-content/70">
                  While there's no restriction on the number of contributions per year, it's advisable to contribute regularly to maximize the benefits of compound interest. Monthly contributions of ₹12,500 would help reach the maximum annual limit of ₹1.5 lakh efficiently.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Penalty for Non-contribution</h5>
                <p className="text-sm text-base-content/70">
                  If you don't contribute the minimum amount of ₹500 in a financial year, your account becomes inactive. To reactivate it, you need to pay a penalty of ₹50 for each year of default, along with the minimum contribution for each defaulted year.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">PPF Interest Rate and Calculation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The PPF interest rate is determined by the Government of India and is typically announced quarterly. The current rate is 7.1% per annum, which is compounded annually. Interest is calculated on the lowest balance between the 5th and last day of each month, making it important to contribute before the 5th of each month to maximize interest earnings.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Interest Calculation Method</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Interest is calculated monthly</li>
                  <li>• Credited to account at the end of financial year</li>
                  <li>• Based on lowest balance between 5th and last day</li>
                  <li>• Compounded annually for maximum benefit</li>
                  <li>• Tax-free interest income</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Factors Affecting Returns</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Regular contributions before 5th of month</li>
                  <li>• Higher contribution amounts</li>
                  <li>• Longer investment tenure</li>
                  <li>• Power of compound interest</li>
                  <li>• Government-set interest rates</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">PPF Maturity and Extension Options</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Initial Maturity Period</h5>
                <p className="text-sm text-base-content/70">
                  PPF accounts have a mandatory lock-in period of 15 years from the end of the financial year in which the account was opened. For example, if you open a PPF account in March 2024, the maturity date would be March 2039. During this period, premature withdrawals are limited and subject to specific conditions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Extension Options</h5>
                <p className="text-sm text-base-content/70">
                  After the initial 15-year period, you can extend your PPF account in blocks of 5 years indefinitely. You can choose to extend with or without making further contributions. If you extend with contributions, you can continue to invest up to ₹1.5 lakh annually and enjoy the same tax benefits.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Maturity Benefits</h5>
                <p className="text-sm text-base-content/70">
                  At maturity, you receive the entire accumulated amount, including all contributions and interest earned. The maturity amount is completely tax-free, making PPF an excellent tool for building a substantial retirement corpus or achieving other long-term financial goals.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">PPF Withdrawal Rules and Premature Closure</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While PPF is designed as a long-term investment, the scheme does provide some flexibility for withdrawals under specific circumstances. Understanding these rules is crucial for effective financial planning.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Partial Withdrawals</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Available from 7th financial year</li>
                    <li>• Maximum 50% of balance at end of 4th year</li>
                    <li>• Limited to one withdrawal per financial year</li>
                    <li>• Subject to account being active for 5 years</li>
                    <li>• Withdrawal amount is tax-free</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Premature Closure</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Allowed after 5 years in specific cases</li>
                    <li>• Medical emergencies or higher education</li>
                    <li>• Interest rate reduced by 1%</li>
                    <li>• Requires supporting documents</li>
                    <li>• Not recommended unless absolutely necessary</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tax Benefits of PPF Investment</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                PPF is one of the most tax-efficient investment options available in India, offering triple tax benefits that make it an attractive choice for tax planning and wealth creation.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Tax Deduction (E-E-E)</h5>
                  <p className="text-sm text-base-content/70">
                    Contributions up to ₹1.5 lakh annually are eligible for deduction under Section 80C of the Income Tax Act, reducing your taxable income and resulting in significant tax savings.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Tax-Free Interest</h5>
                  <p className="text-sm text-base-content/70">
                    All interest earned on PPF investments is completely tax-free under Section 10(11) of the Income Tax Act, making it an excellent source of tax-free income during the investment period.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Tax-Free Maturity</h5>
                  <p className="text-sm text-base-content/70">
                    The entire maturity amount, including principal and accumulated interest, is completely tax-free, providing a substantial tax-free corpus for retirement or other financial goals.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">PPF vs Other Investment Options</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Understanding how PPF compares to other investment options helps in making informed decisions about your investment portfolio and financial planning strategy.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">PPF vs Fixed Deposits</h5>
                  <p className="text-sm text-base-content/70">
                    PPF offers tax-free returns and government backing, while FDs provide higher interest rates but are taxable. PPF has a longer lock-in period but better tax efficiency, making it ideal for long-term goals.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">PPF vs Mutual Funds</h5>
                  <p className="text-sm text-base-content/70">
                    PPF provides guaranteed returns and capital protection, while mutual funds offer higher potential returns but come with market risks. PPF is better for conservative investors seeking safety and tax benefits.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">PPF vs National Pension System</h5>
                  <p className="text-sm text-base-content/70">
                    Both offer tax benefits, but PPF provides more flexibility in withdrawals and doesn't require annuity purchase at maturity. PPF is better for those seeking complete control over their retirement corpus.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">PPF vs Sukanya Samriddhi Yojana</h5>
                  <p className="text-sm text-base-content/70">
                    SSY offers higher interest rates but is limited to girl children. PPF is available to all and provides similar tax benefits, making it a more universal investment option.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Strategies for Maximizing PPF Returns</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While PPF offers guaranteed returns, there are several strategies you can employ to maximize your investment benefits and optimize your returns over the long term.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Optimal Contribution Timing</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Contribute before 5th of each month</li>
                    <li>• Make lump sum contributions early in year</li>
                    <li>• Avoid last-minute contributions</li>
                    <li>• Maintain regular contribution schedule</li>
                    <li>• Maximize annual limit of ₹1.5 lakh</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Long-term Investment Approach</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Extend account beyond 15 years</li>
                    <li>• Continue contributions after maturity</li>
                    <li>• Leverage compound interest benefits</li>
                    <li>• Avoid premature withdrawals</li>
                    <li>• Plan for retirement goals</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Mistakes to Avoid in PPF Investment</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Being aware of common pitfalls helps in making the most of your PPF investment and avoiding costly mistakes that could impact your long-term financial goals.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Contribution Mistakes</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Contributing after 5th of month</li>
                    <li>• Exceeding annual limit of ₹1.5 lakh</li>
                    <li>• Missing minimum contribution</li>
                    <li>• Irregular contribution patterns</li>
                    <li>• Not utilizing full tax benefit</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Planning Mistakes</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Not considering liquidity needs</li>
                    <li>• Ignoring extension options</li>
                    <li>• Premature withdrawals without necessity</li>
                    <li>• Not diversifying investment portfolio</li>
                    <li>• Overlooking other tax-saving options</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our PPF Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive PPF calculator helps you understand the potential returns on your investment and plan your contributions effectively. Simply enter your monthly contribution amount, expected interest rate, and investment tenure to see detailed projections of your maturity amount, total interest earned, and yearly breakdown.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator provides multiple visualization options including growth charts, contribution analysis, interest breakdown, and yearly projections. This helps you understand how your investment grows over time and make informed decisions about your contribution strategy.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're planning for retirement, building an emergency fund, or saving for your child's education, understanding the power of compound interest in PPF can help you achieve your financial goals more effectively. Use our calculator to explore different contribution scenarios and find the optimal strategy for your financial situation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PPFCalculatorAbout;
