import React from "react";

const DebtToIncomeCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Debt-to-Income (DTI) Ratio?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A Debt-to-Income (DTI) ratio is a crucial financial metric that lenders use to evaluate your ability to manage monthly debt payments relative to your gross monthly income. This ratio is expressed as a percentage and serves as a key indicator of your financial health and borrowing capacity. The DTI ratio helps lenders assess the risk associated with lending you money and determines whether you qualify for various types of loans, including mortgages, personal loans, auto loans, and credit cards.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding the Two Types of DTI Ratios</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              There are two primary types of DTI ratios that lenders consider when evaluating loan applications: the front-end ratio and the back-end ratio. Understanding the difference between these two ratios is essential for financial planning and loan applications.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Front-End DTI Ratio</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The front-end ratio, also known as the housing ratio, focuses specifically on housing-related expenses. It calculates the percentage of your gross monthly income that goes toward housing costs, including mortgage principal and interest, property taxes, homeowners insurance, and, in some cases, homeowners association (HOA) fees. This ratio is particularly important for mortgage applications and helps lenders determine if you can afford the housing costs associated with a particular property.
                </p>
                <p className="text-sm text-base-content/70">
                  <strong>Formula:</strong> (Monthly Housing Expenses ÷ Gross Monthly Income) × 100
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Back-End DTI Ratio</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The back-end ratio, also known as the total debt ratio, provides a more comprehensive view of your debt obligations. It includes all your monthly debt payments divided by your gross monthly income. This ratio encompasses housing expenses plus all other recurring debt payments such as car loans, credit card payments, student loans, personal loans, and any other installment debts.
                </p>
                <p className="text-sm text-base-content/70">
                  <strong>Formula:</strong> (Total Monthly Debt Payments ÷ Gross Monthly Income) × 100
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Why DTI Ratios Matter in Financial Planning</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              DTI ratios play a fundamental role in financial planning and loan approval processes. They serve as objective measures that help both borrowers and lenders assess financial capacity and risk. For borrowers, understanding your DTI ratio helps you make informed decisions about taking on additional debt and provides insight into your overall financial health. For lenders, DTI ratios help determine loan eligibility, interest rates, and loan amounts.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Loan Approval and Eligibility</h5>
                <p className="text-sm text-base-content/70">
                  Most lenders have specific DTI ratio requirements that borrowers must meet to qualify for loans. These requirements vary by loan type, lender, and other factors such as credit score and down payment amount. Generally, lower DTI ratios indicate lower risk and increase your chances of loan approval.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Interest Rate Determination</h5>
                <p className="text-sm text-base-content/70">
                  Your DTI ratio can significantly impact the interest rates you receive on loans. Borrowers with lower DTI ratios typically qualify for more favorable interest rates because they represent lower risk to lenders. Higher DTI ratios may result in higher interest rates or even loan denial.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Loan Amount Limits</h5>
                <p className="text-sm text-base-content/70">
                  Lenders use DTI ratios to determine the maximum loan amount you can borrow. Even if you have a high income, a high DTI ratio may limit your borrowing capacity because lenders want to ensure you have sufficient income remaining after debt payments to cover living expenses and emergencies.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Standard DTI Ratio Guidelines</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While specific requirements vary by lender and loan type, there are generally accepted guidelines for DTI ratios that can help you understand where you stand and what you need to improve.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Front-End DTI Guidelines</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Excellent: 28% or less</li>
                  <li>• Good: 29% - 32%</li>
                  <li>• Acceptable: 33% - 36%</li>
                  <li>• High Risk: 37% or more</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Back-End DTI Guidelines</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Excellent: 36% or less</li>
                  <li>• Good: 37% - 43%</li>
                  <li>• Acceptable: 44% - 50%</li>
                  <li>• High Risk: 51% or more</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">What Income Sources Are Included in DTI Calculations?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              When calculating your DTI ratio, it's important to understand which income sources are typically included and which may be excluded by lenders. The goal is to provide a comprehensive picture of your stable, recurring income.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Included Income Sources</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Base salary and wages</li>
                  <li>• Overtime pay (if consistent)</li>
                  <li>• Bonuses and commissions</li>
                  <li>• Rental income (with documentation)</li>
                  <li>• Investment income</li>
                  <li>• Social Security benefits</li>
                  <li>• Disability income</li>
                  <li>• Alimony and child support</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Excluded or Limited Income</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Irregular overtime</li>
                  <li>• Seasonal income</li>
                  <li>• Unemployment benefits</li>
                  <li>• Temporary income</li>
                  <li>• Income from side gigs (unstable)</li>
                  <li>• Cash income (undocumented)</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">What Debts Are Included in DTI Calculations?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding which debts are included in DTI calculations is crucial for accurate assessment. Lenders typically include all recurring debt obligations that appear on your credit report and require regular monthly payments.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Included Debts</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Mortgage or rent payments</li>
                  <li>• Auto loan payments</li>
                  <li>• Student loan payments</li>
                  <li>• Personal loan payments</li>
                  <li>• Credit card minimum payments</li>
                  <li>• Home equity loan payments</li>
                  <li>• Business loan payments (if personally guaranteed)</li>
                  <li>• Alimony and child support payments</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Excluded Debts</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Utility bills and insurance premiums</li>
                  <li>• Groceries and living expenses</li>
                  <li>• Medical bills (unless in collections)</li>
                  <li>• Tax obligations (unless payment plan)</li>
                  <li>• Debts that will be paid off within 10 months</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Calculate Your DTI Ratio</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Calculating your DTI ratio involves gathering information about your income and debt obligations, then applying the appropriate formulas. Our DTI calculator simplifies this process, but understanding the manual calculation helps you verify results and make informed financial decisions.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Calculate Your Gross Monthly Income</h5>
                <p className="text-sm text-base-content/70">
                  Start by determining your total gross monthly income from all sources. Include your base salary, regular overtime, bonuses, commissions, rental income, investment income, and any other stable income sources. If you receive income on a different schedule (weekly, bi-weekly, annually), convert it to a monthly amount.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Calculate Your Monthly Debt Payments</h5>
                <p className="text-sm text-base-content/70">
                  Next, add up all your monthly debt payments. Include mortgage or rent payments, car loans, student loans, personal loans, credit card minimum payments, and any other recurring debt obligations. Be sure to use the actual payment amounts, not the outstanding balances.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Calculate Front-End DTI Ratio</h5>
                <p className="text-sm text-base-content/70">
                  For the front-end ratio, divide your monthly housing expenses by your gross monthly income, then multiply by 100. Housing expenses include mortgage principal and interest, property taxes, homeowners insurance, and HOA fees if applicable.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Calculate Back-End DTI Ratio</h5>
                <p className="text-sm text-base-content/70">
                  For the back-end ratio, divide your total monthly debt payments by your gross monthly income, then multiply by 100. This includes all debt payments, not just housing-related expenses.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Strategies to Improve Your DTI Ratio</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              If your DTI ratio is higher than desired, there are several strategies you can implement to improve it. These strategies focus on either increasing your income or reducing your debt obligations, or both.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Income Enhancement Strategies</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Seek salary increases or promotions</li>
                  <li>• Take on additional part-time work</li>
                  <li>• Start a side business or freelance work</li>
                  <li>• Rent out a room or property</li>
                  <li>• Invest in income-generating assets</li>
                  <li>• Pursue additional education for career advancement</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Debt Reduction Strategies</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Pay off high-interest debts first</li>
                  <li>• Consolidate multiple debts into one lower-rate loan</li>
                  <li>• Negotiate lower interest rates with creditors</li>
                  <li>• Refinance existing loans at better terms</li>
                  <li>• Avoid taking on new debt</li>
                  <li>• Use windfalls (bonuses, tax refunds) to pay debt</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">DTI Ratios for Different Loan Types</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Different types of loans have varying DTI ratio requirements based on the level of risk associated with each loan type. Understanding these requirements can help you determine which loans you're most likely to qualify for.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Conventional Mortgages</h5>
                <p className="text-sm text-base-content/70">
                  Conventional mortgages typically require a back-end DTI ratio of 36% or less, though some lenders may approve ratios up to 43% for borrowers with excellent credit scores and substantial down payments. Front-end ratios are usually capped at 28%.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">FHA Loans</h5>
                <p className="text-sm text-base-content/70">
                  FHA loans are more flexible with DTI requirements, allowing back-end ratios up to 43% and front-end ratios up to 31%. However, borrowers with higher DTI ratios may need to meet additional requirements such as larger down payments or higher credit scores.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">VA Loans</h5>
                <p className="text-sm text-base-content/70">
                  VA loans generally require a back-end DTI ratio of 41% or less, though exceptions may be made for borrowers with significant residual income. The VA uses a residual income test in addition to DTI ratios to assess loan eligibility.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Personal Loans</h5>
                <p className="text-sm text-base-content/70">
                  Personal loan DTI requirements vary widely by lender, typically ranging from 35% to 50%. Online lenders may be more flexible with DTI ratios but often charge higher interest rates to compensate for the increased risk.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Auto Loans</h5>
                <p className="text-sm text-base-content/70">
                  Auto loan DTI requirements are generally more flexible, with many lenders approving borrowers with DTI ratios up to 50% or higher. However, higher DTI ratios typically result in higher interest rates and shorter loan terms.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common DTI Ratio Mistakes to Avoid</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              When calculating your DTI ratio, it's easy to make mistakes that can lead to inaccurate assessments. Being aware of these common pitfalls can help you calculate your ratio correctly and make better financial decisions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Income Calculation Errors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Including irregular or temporary income</li>
                  <li>• Using net income instead of gross income</li>
                  <li>• Including income that won't continue</li>
                  <li>• Failing to convert non-monthly income</li>
                  <li>• Including income from co-borrowers incorrectly</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Debt Calculation Errors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Using outstanding balances instead of payments</li>
                  <li>• Including debts that will be paid off soon</li>
                  <li>• Excluding debts that appear on credit reports</li>
                  <li>• Using minimum payments for credit cards</li>
                  <li>• Including non-debt expenses</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our DTI Calculator Effectively</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive DTI calculator is designed to help you accurately assess your debt-to-income ratio and understand its implications for your financial health and borrowing capacity. The calculator provides real-time calculations, visual representations, and personalized recommendations based on your financial situation.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Input Accuracy</h5>
                <p className="text-sm text-base-content/70">
                  To get the most accurate results, ensure that all income and debt information entered into the calculator is current and complete. Use actual payment amounts rather than estimates, and include all sources of income and debt obligations as specified in the calculator guidelines.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Understanding Results</h5>
                <p className="text-sm text-base-content/70">
                  The calculator provides both front-end and back-end DTI ratios, along with color-coded status indicators and detailed explanations of what each ratio means for your financial situation. Pay attention to the recommendations provided, as they can help you improve your financial position.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Scenario Planning</h5>
                <p className="text-sm text-base-content/70">
                  Use the calculator to explore different scenarios, such as how taking on additional debt or increasing your income would affect your DTI ratio. This can help you make informed decisions about major financial moves like buying a home or taking out a loan.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Impact of DTI Ratios on Financial Health</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Your DTI ratio is more than just a number used by lenders—it's a comprehensive indicator of your overall financial health and stability. Understanding how this ratio affects various aspects of your financial life can help you make better decisions and improve your financial well-being.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Emergency Fund Adequacy</h5>
                <p className="text-sm text-base-content/70">
                  A high DTI ratio often indicates limited ability to save for emergencies. When a large portion of your income goes toward debt payments, you may struggle to build and maintain an adequate emergency fund, leaving you vulnerable to financial shocks.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Investment and Savings Capacity</h5>
                <p className="text-sm text-base-content/70">
                  High debt obligations can significantly reduce your ability to save for retirement, invest in assets, or pursue other financial goals. A lower DTI ratio typically means more disposable income available for wealth-building activities.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Financial Flexibility</h5>
                <p className="text-sm text-base-content/70">
                  A lower DTI ratio provides greater financial flexibility, allowing you to handle unexpected expenses, take advantage of opportunities, or make lifestyle changes without financial stress. This flexibility is crucial for long-term financial security.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring and Maintaining Healthy DTI Ratios</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Maintaining a healthy DTI ratio requires ongoing monitoring and proactive financial management. Regular assessment of your ratio can help you identify trends, catch potential problems early, and make adjustments before they become serious financial issues.
            </p>

            <p className="text-base-content/80 leading-relaxed">
              By understanding and actively managing your debt-to-income ratio, you can improve your financial health, increase your borrowing capacity, and achieve greater financial stability. Use our DTI calculator regularly to track your progress and make informed decisions about your financial future. Remember that while DTI ratios are important, they're just one component of overall financial health—consider them alongside other factors like credit scores, savings rates, and financial goals when making major financial decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebtToIncomeCalculatorAbout;
