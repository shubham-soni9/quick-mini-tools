import React from "react";

const StudentLoanCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Student Loan?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A student loan is a type of financial aid designed to help students pay for post-secondary education and associated fees, such as tuition, books, supplies, and living expenses. Unlike scholarships or grants, student loans must be repaid with interest. They are a crucial resource for millions of students worldwide, enabling access to higher education that might otherwise be unaffordable. Student loans can be offered by governments, private financial institutions, or educational institutions themselves, each with unique terms, interest rates, and repayment options.
            </p>

            <h4 className="text-xl font-semibold mb-3">Types of Student Loans</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Federal Student Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  These are loans funded by the government and typically offer lower interest rates and more flexible repayment options than private loans. Examples include Direct Subsidized Loans, Direct Unsubsidized Loans, and PLUS Loans. Federal loans often come with benefits such as income-driven repayment plans, deferment, forbearance, and loan forgiveness programs.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Private Student Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Offered by banks, credit unions, and other private lenders, these loans usually require a credit check and may have higher interest rates. Repayment terms are less flexible, and benefits like deferment or forgiveness are rare. Private loans can help bridge the gap when federal aid is insufficient.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Institutional Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Some colleges and universities offer their own loan programs to students. These may have unique eligibility criteria and terms, often tailored to the institution's student body.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">State Loans</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Certain states provide loan programs for residents attending in-state schools. These loans may offer competitive rates and terms compared to private options.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How Student Loans Work</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Student loans are typically disbursed directly to your school to cover tuition and fees, with any remaining funds provided to you for other educational expenses. Interest may begin accruing immediately (unsubsidized loans) or after graduation (subsidized loans). Repayment usually starts after you leave school or drop below half-time enrollment, though some loans offer grace periods.
            </p>

            <h4 className="text-xl font-semibold mb-3">Eligibility Criteria for Student Loans</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Federal Loans</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• U.S. citizenship or eligible non-citizen status</li>
                  <li>• Valid Social Security number</li>
                  <li>• Enrollment in an eligible degree or certificate program</li>
                  <li>• Satisfactory academic progress</li>
                  <li>• No default on existing federal loans</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Private Loans</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Good credit history (or a creditworthy cosigner)</li>
                  <li>• Proof of income or employment</li>
                  <li>• Enrollment in an eligible institution</li>
                  <li>• Sometimes minimum age or residency requirements</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Interest Rates and Fees</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Fixed vs. Variable Rates</h5>
                <p className="text-sm text-base-content/70">
                  Federal student loans have fixed interest rates set by Congress, remaining the same throughout the life of the loan. Private loans may offer fixed or variable rates, with variable rates fluctuating based on market conditions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Origination and Other Fees</h5>
                <p className="text-sm text-base-content/70">
                  Federal loans may charge a small origination fee, deducted from the disbursed amount. Private loans may have application, origination, or late payment fees. Always review the fee structure before borrowing.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Repayment Options</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Standard Repayment</h5>
                <p className="text-sm text-base-content/70">
                  Fixed monthly payments over 10 years. This plan minimizes total interest paid.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Graduated Repayment</h5>
                <p className="text-sm text-base-content/70">
                  Payments start lower and increase every two years, ideal for borrowers expecting income growth.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Extended Repayment</h5>
                <p className="text-sm text-base-content/70">
                  Extends repayment up to 25 years, reducing monthly payments but increasing total interest.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Income-Driven Repayment</h5>
                <p className="text-sm text-base-content/70">
                  Payments are based on your income and family size, with possible loan forgiveness after 20-25 years. Plans include IBR, PAYE, REPAYE, and ICR.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Deferment and Forbearance</h5>
                <p className="text-sm text-base-content/70">
                  Temporary postponement or reduction of payments during financial hardship, unemployment, or further study. Interest may continue to accrue.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Loan Forgiveness and Discharge</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Public Service Loan Forgiveness (PSLF)</h5>
                <p className="text-sm text-base-content/70">
                  Forgives remaining federal loan balance after 120 qualifying payments while working full-time for a qualifying employer (government or nonprofit).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Teacher Loan Forgiveness</h5>
                <p className="text-sm text-base-content/70">
                  Up to $17,500 in federal loans may be forgiven for teachers in low-income schools.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Income-Driven Repayment Forgiveness</h5>
                <p className="text-sm text-base-content/70">
                  Any remaining balance after 20-25 years of qualifying payments under income-driven plans may be forgiven, though the forgiven amount may be taxable.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Discharge Due to Death or Disability</h5>
                <p className="text-sm text-base-content/70">
                  Federal loans may be discharged if the borrower dies or becomes totally and permanently disabled. Private loan discharge policies vary.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tips for Managing Student Loans Responsibly</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Borrow Only What You Need</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Calculate your actual educational expenses</li>
                  <li>• Consider part-time work or scholarships to reduce borrowing</li>
                  <li>• Avoid using loan funds for non-essential expenses</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Understand Your Repayment Terms</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Know your interest rate, monthly payment, and due date</li>
                  <li>• Set up automatic payments to avoid missed payments</li>
                  <li>• Contact your servicer if you have trouble making payments</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Make Payments During School</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Even small payments can reduce interest accrual</li>
                  <li>• Pay off interest before it capitalizes</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Explore Forgiveness and Assistance Programs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Research eligibility for PSLF, Teacher Forgiveness, and state programs</li>
                  <li>• Stay informed about policy changes</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Alternatives to Student Loans</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Scholarships and Grants</h5>
                <p className="text-sm text-base-content/70">
                  Free money for college that does not need to be repaid. Apply for as many as possible, including institutional, state, and private scholarships.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Work-Study Programs</h5>
                <p className="text-sm text-base-content/70">
                  Federal and institutional work-study programs provide part-time jobs for students with financial need, helping cover educational expenses.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Family Contributions</h5>
                <p className="text-sm text-base-content/70">
                  Some families can help cover costs through savings, 529 plans, or other resources. Open communication about finances is key.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Employer Tuition Assistance</h5>
                <p className="text-sm text-base-content/70">
                  Some employers offer tuition reimbursement or assistance programs for employees pursuing further education.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use the Student Loan Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Student Loan Calculator is designed to help you estimate your monthly payments, total interest, and repayment schedule based on your loan amount, interest rate, and repayment term. Simply enter your details, and the calculator will provide a detailed breakdown, including an amortization schedule and visual charts. Use this tool to compare different loan scenarios, plan your budget, and make informed borrowing decisions.
            </p>

            <h4 className="text-xl font-semibold mb-3">Frequently Asked Questions</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For more information, see our comprehensive FAQ section below, covering topics such as loan eligibility, interest rates, repayment options, forgiveness programs, and tips for managing student debt.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Student loans are a powerful tool for accessing higher education, but they come with long-term financial responsibilities. By understanding your options, borrowing wisely, and planning for repayment, you can minimize debt and maximize the value of your education. Use our Student Loan Calculator to take control of your financial future and make the best decisions for your academic and professional goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLoanCalculatorAbout;
