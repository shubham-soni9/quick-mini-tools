import React from "react";

const MortgageCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Mortgage?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A mortgage is a long-term loan specifically designed to help individuals purchase real estate, typically a home. Unlike other types of loans, mortgages are secured by the property itself, meaning the lender can take possession of the home if the borrower fails to make payments. This security allows lenders to offer larger loan amounts and longer repayment terms, making homeownership accessible to millions of people who might not otherwise be able to afford to buy property outright.
            </p>

            <h4 className="text-xl font-semibold mb-3">How Mortgages Work</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Mortgages operate on the principle of borrowing a large sum of money to purchase property and repaying it over an extended period, usually 15 to 30 years. The borrower makes regular monthly payments that include both principal (the original loan amount) and interest (the cost of borrowing). Early payments are primarily interest, while later payments are mostly principal. This amortization schedule ensures that the loan is fully paid off by the end of the term, and the borrower owns the property free and clear.
            </p>

            <h4 className="text-xl font-semibold mb-3">Types of Mortgages</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Fixed-Rate Mortgages</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The most common type of mortgage, where the interest rate remains constant throughout the entire loan term. This provides predictable monthly payments and protection against rising interest rates, making it ideal for long-term homeowners who plan to stay in their home for many years.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Adjustable-Rate Mortgages (ARMs)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Mortgages with interest rates that can change periodically based on market conditions. ARMs typically start with lower rates than fixed-rate mortgages but can increase over time, potentially leading to higher monthly payments. They're suitable for borrowers who plan to sell or refinance before the rate adjusts.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">FHA Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Government-backed loans insured by the Federal Housing Administration, designed for first-time homebuyers and those with lower credit scores. FHA loans require smaller down payments (as low as 3.5%) and have more flexible credit requirements than conventional loans.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">VA Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Loans guaranteed by the Department of Veterans Affairs for eligible veterans, active-duty service members, and surviving spouses. VA loans often require no down payment and have competitive interest rates, making them an excellent option for military families.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">USDA Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Loans backed by the U.S. Department of Agriculture for rural and suburban homebuyers with low to moderate incomes. USDA loans offer 100% financing (no down payment required) and competitive interest rates for eligible properties and borrowers.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Jumbo Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Mortgages that exceed the conforming loan limits set by Fannie Mae and Freddie Mac. Jumbo loans typically require larger down payments, higher credit scores, and have slightly higher interest rates due to the increased risk to lenders.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Mortgage Eligibility Requirements</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Lenders evaluate multiple factors when determining mortgage eligibility and terms. Understanding these requirements can help you prepare for the application process and improve your chances of approval with favorable terms.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Credit Score Requirements</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Excellent credit (760+): Best rates and terms</li>
                  <li>• Good credit (700-759): Competitive rates</li>
                  <li>• Fair credit (650-699): Higher rates, limited options</li>
                  <li>• Poor credit (below 650): May need FHA or VA loans</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Income and Employment</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Stable employment history (2+ years preferred)</li>
                  <li>• Sufficient income to cover mortgage payments</li>
                  <li>• Debt-to-income ratio below 43% (28% for housing)</li>
                  <li>• Proof of income (pay stubs, tax returns, W-2s)</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding Mortgage Terms and Components</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Principal</h5>
                <p className="text-sm text-base-content/70">
                  The original amount borrowed to purchase the home. Each monthly payment reduces the principal balance, building equity in the property. In the early years of the mortgage, most of your payment goes toward interest, with only a small portion reducing the principal.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Interest</h5>
                <p className="text-sm text-base-content/70">
                  The cost of borrowing money, expressed as a percentage of the principal. Interest rates can be fixed (remaining constant) or adjustable (changing periodically). Your interest rate significantly impacts your monthly payment and total loan cost over time.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Property Taxes</h5>
                <p className="text-sm text-base-content/70">
                  Annual taxes levied by local governments based on the assessed value of your property. These are typically included in your monthly mortgage payment and held in escrow by the lender, who pays them on your behalf when due.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Homeowners Insurance</h5>
                <p className="text-sm text-base-content/70">
                  Insurance that protects your home and personal property against damage from fire, theft, natural disasters, and other covered events. Like property taxes, insurance premiums are often included in monthly payments and held in escrow.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Private Mortgage Insurance (PMI)</h5>
                <p className="text-sm text-base-content/70">
                  Insurance required by lenders when the down payment is less than 20% of the home's value. PMI protects the lender if you default on the loan and can be removed once you reach 20% equity in the home.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Down Payment Requirements and Options</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Conventional Loans</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Minimum 3% down payment</li>
                  <li>• 20% down avoids PMI</li>
                  <li>• Higher down payments = better rates</li>
                  <li>• Can use gift funds from family</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Government-Backed Loans</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• FHA: 3.5% minimum down payment</li>
                  <li>• VA: 0% down payment required</li>
                  <li>• USDA: 0% down payment required</li>
                  <li>• May have additional fees</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Mortgage Fees and Closing Costs</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Common Closing Costs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Loan origination fees (0.5-1% of loan)</li>
                  <li>• Appraisal fees ($300-$500)</li>
                  <li>• Title search and insurance ($500-$1,500)</li>
                  <li>• Escrow account funding</li>
                  <li>• Recording fees and transfer taxes</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Additional Costs to Consider</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Home inspection ($300-$500)</li>
                  <li>• Survey fees ($200-$500)</li>
                  <li>• Credit report fees ($30-$50)</li>
                  <li>• Prepaid interest and insurance</li>
                  <li>• Attorney fees (if required)</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Mortgage Application Process</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Pre-Approval</h5>
                <p className="text-sm text-base-content/70">
                  Get pre-approved for a mortgage before house hunting. This involves submitting financial documents to a lender who will evaluate your credit, income, and assets to determine how much you can borrow and at what rate.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Find Your Home</h5>
                <p className="text-sm text-base-content/70">
                  Work with a real estate agent to find a home within your budget. Having a pre-approval letter shows sellers you're a serious buyer and can help your offer stand out in competitive markets.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Make an Offer</h5>
                <p className="text-sm text-base-content/70">
                  Submit a purchase offer with earnest money (typically 1-3% of purchase price) to show your commitment. The offer should include contingencies for financing, inspection, and appraisal.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Complete Application</h5>
                <p className="text-sm text-base-content/70">
                  Once your offer is accepted, complete the full mortgage application. Provide all required documentation including pay stubs, tax returns, bank statements, and employment verification.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 5: Underwriting and Closing</h5>
                <p className="text-sm text-base-content/70">
                  The lender's underwriting team reviews your application and may request additional documentation. Once approved, you'll attend closing to sign final documents and receive the keys to your new home.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tips for Getting the Best Mortgage Rates</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Securing the most favorable mortgage terms requires careful preparation and strategic planning. Here are proven strategies to help you get the best possible rates and terms:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Improve Your Credit Score</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Pay all bills on time</li>
                    <li>• Reduce credit card balances</li>
                    <li>• Avoid opening new credit accounts</li>
                    <li>• Check for and dispute credit report errors</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Save for a Larger Down Payment</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 20% down payment eliminates PMI</li>
                    <li>• Larger down payments = lower rates</li>
                    <li>• Reduces total loan amount</li>
                    <li>• Provides equity cushion</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Mortgage Refinancing Considerations</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Refinancing your mortgage can be a smart financial move in certain situations, but it's important to understand when it makes sense and what costs are involved:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">When to Consider Refinancing</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Interest rates have dropped significantly</li>
                    <li>• Your credit score has improved</li>
                    <li>• You want to shorten the loan term</li>
                    <li>• You need to tap home equity</li>
                    <li>• You want to remove PMI</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Refinancing Costs</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Closing costs (2-5% of loan amount)</li>
                    <li>• Appraisal fees</li>
                    <li>• Title search and insurance</li>
                    <li>• Prepayment penalties (if applicable)</li>
                    <li>• Break-even analysis needed</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Managing Your Mortgage Responsibly</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Once you have a mortgage, responsible management is crucial for building equity, maintaining good credit, and achieving long-term financial goals. Here are essential strategies for successful mortgage management:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Payment Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Set up automatic payments</li>
                    <li>• Make extra principal payments</li>
                    <li>• Consider bi-weekly payments</li>
                    <li>• Pay one extra payment annually</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Financial Planning</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Maintain emergency fund</li>
                    <li>• Keep property taxes current</li>
                    <li>• Maintain adequate insurance</li>
                    <li>• Monitor home value changes</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Mortgage Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive mortgage calculator helps you make informed decisions about home financing. Simply enter your desired loan amount, interest rate, down payment, and loan term to see your estimated monthly payment, total interest costs, and amortization schedule. You can also compare different scenarios to find the most affordable option for your financial situation.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're a first-time homebuyer exploring your options, a current homeowner considering refinancing, or simply want to understand the true cost of homeownership, our mortgage calculator provides the tools you need to make confident financial decisions. Use it to explore different loan scenarios, understand how down payments affect your payments, and plan for your future as a homeowner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MortgageCalculatorAbout;
