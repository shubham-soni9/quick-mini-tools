import React from "react";

const AFRCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What Are Applicable Federal Rates (AFR)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Applicable Federal Rates (AFR) are minimum interest rates set monthly by the U.S. Internal Revenue Service (IRS) for private loans, gift loans, and other below-market transactions. These rates represent the minimum interest that must be charged on loans between related parties to avoid potential tax implications. The AFR system was established to prevent taxpayers from using interest-free or low-interest loans as a method to avoid taxes through income shifting or gift tax avoidance.
            </p>

            <h4 className="text-xl font-semibold mb-3">How AFR Rates Are Determined</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The IRS sets AFRs based on the average market yields of U.S. government securities with similar maturities. These rates are published monthly in the IRS Revenue Rulings and are categorized into three term lengths: short-term (up to 3 years), mid-term (3-9 years), and long-term (over 9 years). The rates vary depending on the compounding period (annual, semi-annual, quarterly, or monthly) and are typically lower than commercial lending rates.
            </p>

            <h4 className="text-xl font-semibold mb-3">Common Uses of AFR Rates</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Intra-Family Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  AFRs are commonly used for loans between family members, such as parents lending money to children for home purchases or education. Using the AFR ensures the loan won't be treated as a taxable gift by the IRS.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Seller Financing</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  When property sellers provide financing to buyers, they must charge at least the AFR to avoid imputed interest rules. This is common in real estate transactions and business sales.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Corporate Shareholder Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Loans from corporations to shareholders must use AFR rates to avoid being treated as taxable dividends. This applies to both C-corporations and S-corporations.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Estate Planning</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  AFRs are used in sophisticated estate planning strategies like Grantor Retained Annuity Trusts (GRATs), Intra-Family Loans, and Charitable Lead Annuity Trusts (CLATs) to transfer wealth tax-efficiently.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Employee Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  When employers provide loans to employees, they must charge at least the AFR to avoid the loan being treated as taxable compensation to the employee.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Deferred Payment Arrangements</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Any agreement where payment is deferred (like installment sales) may need to account for AFRs to properly calculate imputed interest for tax purposes.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">AFR Rate Categories and Terms</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The IRS publishes several categories of AFRs each month, each serving different purposes in tax law. Understanding these categories is essential for proper application in financial transactions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Short-Term AFR</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Applies to loans up to 3 years</li>
                  <li>• Based on average yield of 3-year Treasury securities</li>
                  <li>• Typically the lowest of the three rates</li>
                  <li>• Common for bridge loans and short-term financing</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Mid-Term AFR</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Applies to loans from 3-9 years</li>
                  <li>• Based on average yield of Treasury securities with 3-9 year maturities</li>
                  <li>• Used for most intra-family loans</li>
                  <li>• Common for auto loans and equipment financing</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Long-Term AFR</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Applies to loans over 9 years</li>
                  <li>• Based on average yield of Treasury securities over 9 years</li>
                  <li>• Used for long-term real estate financing</li>
                  <li>• Common for estate planning strategies</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special AFR Categories</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Section 1274(d) AFR</h5>
                <p className="text-sm text-base-content/70">
                  These are the standard AFR rates used for most private loans and debt instruments. They're published monthly and apply to loans where the interest isn't otherwise clearly stated or is below market.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Section 382 AFR</h5>
                <p className="text-sm text-base-content/70">
                  Special rates used in corporate tax law, particularly for loss corporations undergoing ownership changes. These rates are generally higher than standard AFRs.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Section 7872 AFR</h5>
                <p className="text-sm text-base-content/70">
                  Rates applied to below-market loans between related parties. These are the same as the standard AFRs but have specific rules about imputed interest and gift tax consequences.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tax Implications of AFR Loans</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">For Lenders</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Must report interest income on tax returns</li>
                  <li>• May need to impute additional interest if rate is below AFR</li>
                  <li>• Could trigger gift tax consequences for interest-free loans</li>
                  <li>• May need to file Form 709 for gift tax reporting</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">For Borrowers</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• May be able to deduct interest if loan is for business or investment</li>
                  <li>• Mortgage interest may be deductible if secured by home</li>
                  <li>• Student loan interest may qualify for special deduction</li>
                  <li>• Personal interest generally not deductible</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Structure an AFR Loan Properly</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Determine the Correct AFR Rate</h5>
                <p className="text-sm text-base-content/70">
                  Use the IRS-published rates for the month the loan originates. Choose the appropriate term (short, mid, or long) based on the loan's repayment schedule. Consider whether simple or compound interest applies.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Create a Formal Loan Agreement</h5>
                <p className="text-sm text-base-content/70">
                  Document all loan terms including principal amount, interest rate (must meet or exceed AFR), repayment schedule, maturity date, and consequences of default. Both parties should sign and date the agreement.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Establish a Repayment Plan</h5>
                <p className="text-sm text-base-content/70">
                  Set up a realistic repayment schedule with regular payments (monthly, quarterly, etc.). Consider using amortization tables to calculate principal and interest portions of each payment.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Execute the Loan Properly</h5>
                <p className="text-sm text-base-content/70">
                  Transfer funds from lender to borrower with documentation. For real estate or large loans, consider using escrow services or recording deeds/mortgages as appropriate.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 5: Maintain Proper Records</h5>
                <p className="text-sm text-base-content/70">
                  Keep copies of all loan documents, payment records, and correspondence. Both parties should maintain separate records. Track interest payments for tax reporting purposes.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Mistakes to Avoid with AFR Loans</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While AFR loans can be powerful financial tools, they come with potential pitfalls. Avoiding these common mistakes can prevent unexpected tax consequences:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Documentation Errors</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Failing to create a written loan agreement</li>
                    <li>• Not specifying repayment terms clearly</li>
                    <li>• Omitting important details like maturity date</li>
                    <li>• Not documenting actual fund transfers</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Rate Selection Mistakes</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Using the wrong term category (short vs. long)</li>
                    <li>• Not using the rate for the correct month</li>
                    <li>• Forgetting to adjust for compounding frequency</li>
                    <li>• Not updating variable rate loans properly</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Recent Trends in AFR Rates</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                AFR rates have experienced significant fluctuations in recent years due to changing economic conditions and Federal Reserve monetary policy:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Historical Context</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 2020-2021: Record low rates during pandemic</li>
                    <li>• 2022-2023: Rapid increases with Fed rate hikes</li>
                    <li>• 2024: Stabilization at higher levels</li>
                    <li>• Long-term average: 4-6% for mid-term rates</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Current Environment</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Rates remain elevated compared to 2020 lows</li>
                    <li>• Short-term rates most sensitive to Fed policy</li>
                    <li>• Long-term rates reflect inflation expectations</li>
                    <li>• Monthly volatility has increased</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our AFR Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our AFR calculator helps you determine the appropriate interest rate for private loans and calculate payment schedules that comply with IRS requirements. Simply select the loan type, term length, and origination date to get the correct AFR rate. The calculator can also generate amortization schedules and compare different loan scenarios.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're setting up an intra-family loan, seller financing arrangement, or corporate shareholder loan, our calculator ensures you use the proper AFR rate for your specific situation. This helps avoid unintended tax consequences while providing clear documentation of your loan terms.
            </p>

            <h4 className="text-xl font-semibold mb-3">When to Consult a Tax Professional</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While our AFR calculator provides valuable guidance, certain situations warrant professional tax advice:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Complex Transactions</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Loans over $100,000</li>
                    <li>• Loans with forgiveness provisions</li>
                    <li>• Loans involving trusts or estates</li>
                    <li>• Cross-border lending arrangements</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Special Circumstances</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Suspected IRS scrutiny or audits</li>
                    <li>• Loans with equity conversion features</li>
                    <li>• Loans involving minors or incapacitated persons</li>
                    <li>• Situations with potential gift tax implications</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Additional Resources</h4>
            <div className="space-y-3">
              <p className="text-base-content/80 leading-relaxed">
                For more information about AFRs and related tax rules, consult these official resources:
              </p>
              <ul className="space-y-1 text-sm text-base-content/70">
                <li>• IRS Revenue Rulings (monthly AFR publications)</li>
                <li>• IRS Publication 550 (Investment Income and Expenses)</li>
                <li>• IRS Publication 535 (Business Expenses)</li>
                <li>• Internal Revenue Code Sections 1274, 7872</li>
                <li>• Treasury Regulations Section 1.1274-4</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AFRCalculatorAbout;