import { Tool } from '../constants';

export const financeTools: Tool[] = [
  // Finance Tools - Loans & Debt
  {
    id: "personal-loan-calculator-online",
    name: "Personal Loan Calculator",
    description: "Estimate EMIs, total interest, and repayment schedule for personal loans with detailed breakdown.",
    icon: "💳",
    category: "finance",
    link: "/personal-loan-calculator",
    faqs: [
      {
        question: "What is a Personal Loan Calculator?",
        answer: "A Personal Loan Calculator helps you estimate monthly EMI, total interest, and repayment schedule for personal loans using principal amount, interest rate, and loan tenure."
      },
      {
        question: "How is EMI calculated for personal loans?",
        answer: "EMI is calculated using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is principal, r is monthly interest rate, and n is total months. This ensures each payment includes both principal and interest."
      },
      {
        question: "What is an amortization schedule?",
        answer: "An amortization schedule shows the breakdown of each EMI payment into principal and interest components, along with remaining loan balance after each payment. It helps understand how your loan balance decreases over time."
      },
      {
        question: "What is the effective interest rate?",
        answer: "The effective interest rate includes all costs like processing fees and gives you the true cost of borrowing. It's higher than the nominal rate because it accounts for additional charges."
      },
      {
        question: "How do processing fees affect my loan?",
        answer: "Processing fees are one-time charges that increase total loan cost and affect effective interest rate. They can be fixed amounts or percentages of the loan amount."
      }
    ]
  },
  {
    id: "auto-loan-calculator-online",
    name: "Auto Loan Calculator",
    description: "Calculate monthly car loan payments, total interest, and complete amortization schedule.",
    icon: "🚗",
    category: "finance",
    link: "/auto-loan-calculator",
    faqs: [
      {
        question: "What is an Auto Loan Calculator?",
        answer: "An Auto Loan Calculator helps you estimate monthly car loan payments, total interest, and complete repayment schedule. It considers factors like car price, down payment, trade-in value, interest rate, and loan tenure to provide accurate calculations for vehicle financing."
      },
      {
        question: "How do auto loans differ from other types of loans?",
        answer: "Auto loans are secured loans where the vehicle serves as collateral, typically resulting in lower interest rates than unsecured personal loans. They have shorter terms (3-7 years), require down payments, and may include trade-in value considerations. The vehicle can be repossessed if payments are missed."
      },
      {
        question: "What is a down payment and how much should I put down?",
        answer: "A down payment is the initial amount you pay upfront for the vehicle. It reduces your loan amount and monthly payments. Typically, lenders require 10-20% down payment, but putting more down (20-30%) can get you better rates and lower overall costs. A larger down payment also helps avoid being 'upside down' on your loan."
      },
      {
        question: "How does trade-in value affect my auto loan?",
        answer: "Trade-in value reduces your loan amount by the value of your current vehicle. For example, if you're buying a ₹15 lakh car and trading in a ₹3 lakh vehicle, you only need to finance ₹12 lakh. This lowers your monthly payments and total interest. However, you might get less for your trade-in than selling privately."
      },
      {
        question: "What factors affect auto loan interest rates?",
        answer: "Auto loan rates depend on your credit score, loan term, down payment amount, vehicle age/type, and lender. Higher credit scores get lower rates. Shorter terms typically have lower rates. New cars often have better rates than used cars. Banks, credit unions, and dealerships may offer different rates."
      },
      {
        question: "What is the difference between dealer financing and bank loans?",
        answer: "Dealer financing is arranged through the dealership, often with manufacturer incentives and promotional rates. Bank loans are arranged directly with financial institutions, potentially offering more competitive rates and better terms. Credit unions often provide the lowest rates. Compare all options before choosing."
      },
      {
        question: "What are the typical auto loan terms?",
        answer: "Auto loan terms typically range from 36 to 84 months (3-7 years). Shorter terms have higher monthly payments but lower total interest. Longer terms have lower monthly payments but higher total interest. Consider your budget and how long you plan to keep the vehicle when choosing terms."
      },
      {
        question: "What fees are associated with auto loans?",
        answer: "Common auto loan fees include processing fees (0.5-2% of loan amount), documentation fees, title fees, and registration fees. Some lenders charge prepayment penalties for paying off the loan early. Always read the fine print and ask about all fees before signing."
      },
      {
        question: "Should I pay off my auto loan early?",
        answer: "Paying off your auto loan early can save significant interest, especially if you have a high rate. However, check for prepayment penalties first. If there are no penalties, making extra payments or paying off early is usually beneficial. Consider your other financial priorities and debt interest rates."
      },
      {
        question: "What happens if I can't make my auto loan payments?",
        answer: "Missing payments can result in late fees, damage to your credit score, and eventually repossession of the vehicle. Contact your lender immediately if you're having trouble. Many lenders offer payment deferment or restructuring options. Repossession can make it difficult to get future auto loans."
      },
      {
        question: "How does depreciation affect my auto loan?",
        answer: "Vehicles depreciate quickly, especially in the first few years. This can lead to being 'upside down' on your loan (owing more than the car is worth). A larger down payment and shorter loan terms help avoid this. Gap insurance can protect you if your car is totaled while upside down."
      },
      {
        question: "What is gap insurance and do I need it?",
        answer: "Gap insurance covers the difference between what you owe on your loan and what your car is worth if it's totaled or stolen. It's useful if you have a small down payment, long loan term, or drive a vehicle that depreciates quickly. Check if it's included in your auto insurance or loan."
      }
    ]
  },
  {
    id: "student-loan-calculator-online",
    name: "Student Loan Calculator",
    description: "Plan repayment strategies and explore refinancing options for education loans.",
    icon: "🎓",
    category: "finance",
    link: "/student-loan-calculator",
    faqs: [
      {
        question: "What is a Student Loan Calculator?",
        answer: "A Student Loan Calculator helps you estimate monthly payments, total interest, and repayment schedule for education loans. It considers factors like principal amount, interest rate, loan tenure, and grace periods to provide accurate calculations."
      },
      {
        question: "How do student loans differ from other loans?",
        answer: "Student loans often have grace periods (no payments during studies), different repayment plans (income-based, graduated), and may offer deferment options. They typically have lower interest rates than personal loans but longer repayment terms."
      },
      {
        question: "What is a grace period in student loans?",
        answer: "A grace period is a time after graduation or leaving school when you don't have to make payments. Interest may still accrue during this period, but it gives you time to find employment before starting repayment."
      },
      {
        question: "What are the different student loan repayment plans?",
        answer: "Common repayment plans include Standard (fixed payments), Graduated (payments increase over time), Income-Based (payments based on income), and Extended (longer term with lower payments). Each has different benefits and considerations."
      },
      {
        question: "How does student loan refinancing work?",
        answer: "Student loan refinancing involves taking a new loan with a private lender to pay off existing student loans. This can lower your interest rate and monthly payment, but you may lose federal loan benefits like income-based repayment and loan forgiveness."
      },
      {
        question: "What is the difference between subsidized and unsubsidized loans?",
        answer: "Subsidized loans don't accrue interest while you're in school or during grace periods, while unsubsidized loans start accruing interest immediately. Subsidized loans are need-based and have lower limits."
      },
      {
        question: "How can I reduce my student loan payments?",
        answer: "You can reduce payments by choosing income-based repayment plans, consolidating multiple loans, refinancing for better rates, making extra payments when possible, or exploring loan forgiveness programs if eligible."
      },
      {
        question: "What is student loan forgiveness?",
        answer: "Loan forgiveness programs cancel remaining debt after meeting specific requirements. Common programs include Public Service Loan Forgiveness (PSLF), Teacher Loan Forgiveness, and income-driven repayment forgiveness after 20-25 years of payments."
      },
      {
        question: "Should I pay off student loans early?",
        answer: "It depends on your financial situation. Consider factors like interest rates, other debt, emergency savings, and investment opportunities. High-interest student loans should typically be prioritized over low-interest ones."
      },
      {
        question: "How do I calculate the total cost of my student loan?",
        answer: "Use this calculator to determine total interest paid over the loan term, add it to the principal amount, and include any fees. Consider refinancing options if you can get a lower rate to reduce total cost."
      }
    ]
  },
  {
    id: "debt-snowball-avalanche-calculator",
    name: "Debt Snowball vs. Avalanche Calculator",
    description: "Compare debt payoff strategies to find the most efficient way to eliminate debt.",
    icon: "📊",
    category: "finance",
    link: "/debt-payoff-calculator"
  },
  {
    id: "payday-loan-calculator-online",
    name: "Payday Loan Calculator",
    description: "Determine the true cost and repayment schedule for high-interest payday loans.",
    icon: "⚠️",
    category: "finance",
    link: "/payday-loan-calculator"
  },
  {
    id: "loan-comparison-calculator-online",
    name: "Loan Comparison Calculator",
    description: "Compare costs, interest rates, and terms between multiple loan options side by side.",
    icon: "⚖️",
    category: "finance",
    link: "/loan-comparison-calculator"
  },
  {
    id: "credit-card-payoff-calculator",
    name: "Credit Card Payoff Calculator",
    description: "Calculate how long it will take to repay credit card debt and find optimal payment strategies.",
    icon: "💳",
    category: "finance",
    link: "/credit-card-payoff-calculator"
  },
  {
    id: "business-loan-calculator-online",
    name: "Business Loan Calculator",
    description: "Compute repayment schedule and total interest for business loans and financing.",
    icon: "🏢",
    category: "finance",
    link: "/business-loan-calculator"
  },
  {
    id: "debt-to-income-ratio-calculator",
    name: "Debt-to-Income Ratio Calculator",
    description: "Assess your financial health based on monthly income and debt payments.",
    icon: "📈",
    category: "finance",
    link: "/debt-to-income-calculator"
  },

  // Finance Tools - Mortgage & Real Estate
  {
    id: "mortgage-calculator-online",
    name: "Mortgage Calculator",
    description: "Calculate monthly mortgage payments with principal, interest, taxes, and insurance (PITI).",
    icon: "🏠",
    category: "finance",
    link: "/mortgage-calculator"
  },
  {
    id: "home-affordability-calculator",
    name: "Home Affordability Calculator",
    description: "Find out how much house you can afford based on your income, expenses, and down payment.",
    icon: "💰",
    category: "finance",
    link: "/home-affordability-calculator"
  },
  {
    id: "rent-vs-buy-calculator-online",
    name: "Rent vs. Buy Calculator",
    description: "Compare the long-term cost of renting vs. buying a home with detailed financial analysis.",
    icon: "🏘️",
    category: "finance",
    link: "/rent-vs-buy-calculator"
  },
  {
    id: "refinance-calculator-online",
    name: "Refinance Calculator",
    description: "Estimate your savings when refinancing a mortgage and calculate break-even point.",
    icon: "🔄",
    category: "finance",
    link: "/refinance-calculator"
  },
  {
    id: "reverse-mortgage-calculator",
    name: "Reverse Mortgage Calculator",
    description: "Calculate how much money seniors can receive from a reverse mortgage.",
    icon: "👴",
    category: "finance",
    link: "/reverse-mortgage-calculator",
    faqs: [
      {
        question: "What is a reverse mortgage?",
        answer: "A reverse mortgage is a loan available to homeowners aged 62 and older that allows them to borrow against their home equity without making monthly payments. The loan is repaid when the borrower moves out, sells the home, or passes away. It's designed to provide income for seniors while allowing them to stay in their home."
      },
      {
        question: "Who qualifies for a reverse mortgage?",
        answer: "To qualify for a reverse mortgage, you must be at least 62 years old, own your home outright or have significant equity, live in the home as your primary residence, and be able to maintain the property and pay property taxes and insurance. The home must be a single-family home, 2-4 unit property, or approved condominium."
      },
      {
        question: "What are the different types of reverse mortgage payments?",
        answer: "There are four main payment options: 1) Lump Sum - one-time payment of the full loan amount, 2) Monthly Payment - regular monthly payments for life, 3) Line of Credit - draw money as needed, and 4) Tenure - fixed monthly payments for life. You can also combine these options."
      },
      {
        question: "How much can I borrow with a reverse mortgage?",
        answer: "The amount you can borrow depends on your age (older borrowers can borrow more), your home's value, current interest rates, and the type of reverse mortgage. Generally, you can borrow 50-60% of your home's value, with older borrowers qualifying for higher amounts."
      },
      {
        question: "What is the principal limit factor?",
        answer: "The principal limit factor is a percentage that determines how much of your home's value you can borrow. It's based on your age (youngest borrower if there are co-borrowers), current interest rates, and the expected appreciation of your home. The factor increases with age and decreases with higher interest rates."
      },
      {
        question: "Do I have to make monthly payments on a reverse mortgage?",
        answer: "No, you don't have to make monthly payments on a reverse mortgage. The lender pays you instead. However, you must continue to pay property taxes, homeowners insurance, and maintain the property. If you don't, the loan could become due."
      },
      {
        question: "What happens to my heirs when I pass away?",
        answer: "When you pass away, your heirs have several options: 1) Pay off the loan and keep the home, 2) Sell the home and keep any remaining equity, 3) Deed the home to the lender if the loan balance exceeds the home's value. They typically have 6-12 months to decide."
      },
      {
        question: "Can I lose my home with a reverse mortgage?",
        answer: "You can lose your home if you don't meet the loan requirements, such as failing to pay property taxes or insurance, not maintaining the property, or moving out for more than 12 consecutive months. The loan also becomes due if you pass away or sell the home."
      },
      {
        question: "What are the costs of a reverse mortgage?",
        answer: "Reverse mortgage costs include origination fees (up to 2% of the first $200,000, 1% of the remaining amount), mortgage insurance premiums (2% upfront, 0.5% annually), appraisal fees, title insurance, and closing costs. These can total $10,000-$20,000 or more."
      },
      {
        question: "Is a reverse mortgage right for me?",
        answer: "A reverse mortgage may be right if you're 62+, have significant home equity, need additional income, and plan to stay in your home. Consider alternatives like downsizing, home equity loans, or selling and renting. Consult with a financial advisor and reverse mortgage counselor before deciding."
      }
    ]
  },
  {
    id: "property-tax-calculator-online",
    name: "Property Tax Calculator",
    description: "Estimate annual property tax based on home value and local tax rates.",
    icon: "🏛️",
    category: "finance",
    link: "/property-tax-calculator",
    faqs: [
      {
        question: "What is property tax?",
        answer: "Property tax is an annual tax levied by local governments (county, city, school district) based on the assessed value of real estate. It's a primary source of revenue for funding essential services like schools, roads, police, fire protection, libraries, and local government operations."
      },
      {
        question: "How is property tax calculated?",
        answer: "Property tax is calculated by: 1) Determining the property's market value, 2) Applying an assessment ratio (typically 70-90% of market value), 3) Subtracting any applicable exemptions (like homestead exemption), 4) Multiplying the taxable value by the combined tax rates from all taxing jurisdictions."
      },
      {
        question: "What is the assessment ratio?",
        answer: "The assessment ratio is the percentage of a property's market value that is used for tax purposes. For example, if your home is worth ₹10 lakh and the assessment ratio is 80%, your assessed value would be ₹8 lakh. Assessment ratios vary by location and are set by local governments."
      },
      {
        question: "What is a homestead exemption?",
        answer: "A homestead exemption reduces the taxable value of your primary residence, lowering your property tax bill. It can be a fixed amount (e.g., ₹50,000) or a percentage of the assessed value. Eligibility requirements vary by location but typically require the property to be your primary residence."
      },
      {
        question: "What are the different types of property tax rates?",
        answer: "Property tax rates typically include: County tax (funds county government), City tax (funds municipal services), School tax (funds public education), and Special tax (funds specific projects like roads, parks, or economic development). Each jurisdiction sets its own rate."
      },
      {
        question: "How often are property taxes assessed?",
        answer: "Property assessments are typically conducted annually, but the frequency varies by location. Some areas reassess every year, while others may do so every 2-5 years. Major renovations or changes in ownership may trigger additional assessments."
      },
      {
        question: "Can I appeal my property tax assessment?",
        answer: "Yes, most jurisdictions allow property owners to appeal their tax assessment if they believe it's incorrect. The appeal process usually involves providing evidence of comparable property sales or assessments. Deadlines and procedures vary by location."
      },
      {
        question: "What is the effective tax rate?",
        answer: "The effective tax rate is the total property tax paid divided by the property's market value, expressed as a percentage. It shows the true cost of property taxes relative to your home's value and is useful for comparing tax burdens across different areas."
      },
      {
        question: "How do property taxes affect homeownership costs?",
        answer: "Property taxes are a significant ongoing cost of homeownership. They're typically paid monthly (as part of your mortgage payment) or annually. High property taxes can significantly impact affordability, especially in areas with expensive homes or high tax rates."
      },
      {
        question: "Are property taxes deductible?",
        answer: "Property taxes on your primary residence are generally deductible on your income tax return, subject to certain limitations. However, tax laws change, so it's important to consult with a tax professional about current deductibility rules in your jurisdiction."
      }
    ]
  },

  // Finance Tools - Investments & Wealth
  {
    id: "investment-calculator-online",
    name: "Investment Calculator",
    description: "Project future investment value based on returns, time period, and compound interest.",
    icon: "📈",
    category: "finance",
    link: "/investment-calculator",
    faqs: [
      {
        question: "What is an Investment Calculator?",
        answer: "An Investment Calculator helps you project how your money will grow over time through compound interest. It considers your initial investment, regular contributions, expected returns, time horizon, and factors like inflation and taxes to show you the potential future value of your investments."
      },
      {
        question: "How does compound interest work?",
        answer: "Compound interest is when you earn interest not only on your original investment but also on the accumulated interest from previous periods. This creates exponential growth over time. For example, if you invest ₹10,000 at 8% annually, after one year you'll have ₹10,800, and after two years you'll earn interest on ₹10,800, not just the original ₹10,000."
      },
      {
        question: "What is the difference between simple and compound interest?",
        answer: "Simple interest is calculated only on the principal amount, while compound interest is calculated on both the principal and the accumulated interest. Compound interest grows faster because you're earning 'interest on interest.' Over long periods, compound interest can significantly outperform simple interest."
      },
      {
        question: "How does compound frequency affect returns?",
        answer: "The more frequently interest is compounded, the higher your returns will be. For example, ₹10,000 at 8% for 10 years: Annually = ₹21,589, Semi-annually = ₹21,911, Quarterly = ₹22,080, Monthly = ₹22,196, Daily = ₹22,253. More frequent compounding means faster growth."
      },
      {
        question: "What is the real return?",
        answer: "Real return is your investment return after accounting for inflation. If your investment earns 8% but inflation is 3%, your real return is approximately 5%. This shows the actual purchasing power growth of your money, which is more important than nominal returns for long-term planning."
      },
      {
        question: "How do taxes affect investment returns?",
        answer: "Taxes reduce your actual returns. For example, if you earn ₹10,000 in interest and pay 15% tax, you keep only ₹8,500. The calculator accounts for taxes to show your after-tax returns, which is what you actually get to keep and reinvest."
      },
      {
        question: "What is dollar-cost averaging?",
        answer: "Dollar-cost averaging is investing a fixed amount regularly (like monthly) regardless of market conditions. This strategy reduces the impact of market volatility and can lower your average purchase price over time. It's a disciplined approach to building wealth."
      },
      {
        question: "How important is the time horizon for investments?",
        answer: "Time is one of the most powerful factors in investing. The longer you invest, the more time compound interest has to work. Starting early allows you to invest less money to reach the same goal, or reach a much larger goal with the same investment amount."
      },
      {
        question: "What is a reasonable expected return rate?",
        answer: "Expected returns depend on your investment mix. Historically: Stocks 7-10%, Bonds 3-5%, Cash 1-2%. A balanced portfolio might expect 6-8%. Be conservative in your estimates - it's better to be pleasantly surprised than disappointed. Consider your risk tolerance and investment goals."
      },
      {
        question: "How do I use this calculator for retirement planning?",
        answer: "Use the calculator to estimate how much you need to save monthly to reach your retirement goal. Start with your target retirement amount, work backwards to find required monthly contributions, or adjust your time horizon and return assumptions to see different scenarios. Remember to account for inflation and taxes in your planning."
      }
    ]
  },
  {
    id: "sip-calculator-systematic-investment-plan",
    name: "SIP Calculator (Systematic Investment Plan)",
    description: "Calculate returns from periodic mutual fund investments with compound growth.",
    icon: "📊",
    category: "finance",
    link: "/sip-calculator",
    faqs: [
      {
        question: "What is SIP (Systematic Investment Plan)?",
        answer: "SIP is an investment strategy where you invest a fixed amount regularly (usually monthly) in mutual funds. Instead of investing a large lump sum, you invest smaller amounts periodically, which helps in rupee-cost averaging and reduces the impact of market volatility on your investments."
      },
      {
        question: "How does SIP work?",
        answer: "In SIP, you authorize your bank to automatically debit a fixed amount from your account on a specified date each month. This amount is used to purchase units of a mutual fund at the prevailing Net Asset Value (NAV). Over time, you accumulate more units, and the power of compound interest helps your investment grow significantly."
      },
      {
        question: "What is rupee-cost averaging?",
        answer: "Rupee-cost averaging is the benefit of SIP where you buy more units when the market is down (lower NAV) and fewer units when the market is up (higher NAV). This averages out your purchase cost over time and reduces the risk of investing at market peaks."
      },
      {
        question: "What is Step-Up SIP?",
        answer: "Step-Up SIP allows you to increase your monthly investment amount periodically (monthly, quarterly, or yearly). This is useful when your income increases over time. For example, you can start with ₹5,000 per month and increase it by ₹500 every year, helping you save more as your earning capacity grows."
      },
      {
        question: "How is SIP return calculated?",
        answer: "SIP returns are calculated using the compound interest formula: FV = P × (((1 + r)^n - 1) / r) × (1 + r), where P is the monthly investment, r is the monthly return rate, and n is the total number of months. The calculator also accounts for expense ratios and shows both gross and net returns."
      },
      {
        question: "What is the expense ratio?",
        answer: "The expense ratio is the annual fee charged by mutual funds to manage your investments. It's expressed as a percentage of your total investment. For example, a 1.5% expense ratio means ₹1.50 is deducted for every ₹100 invested. Lower expense ratios generally mean higher net returns."
      },
      {
        question: "What is the difference between absolute return and annualized return?",
        answer: "Absolute return is the total percentage gain over the entire investment period, while annualized return is the average yearly return. For example, if you invest for 10 years and get 100% absolute return, your annualized return would be approximately 7.2% (using compound annual growth rate)."
      },
      {
        question: "When should I start SIP?",
        answer: "The best time to start SIP is now. SIP works best over long periods (5+ years), so starting early gives you more time for compound interest to work. Even small amounts like ₹1,000 per month can grow into significant wealth over 15-20 years with consistent investing."
      },
      {
        question: "Can I stop or modify my SIP?",
        answer: "Yes, you can stop, pause, or modify your SIP at any time. You can increase/decrease the amount, change the frequency, or switch to a different fund. However, it's recommended to stay invested for the long term to benefit from compound growth and rupee-cost averaging."
      },
      {
        question: "What are the tax implications of SIP?",
        answer: "SIP investments in equity mutual funds are subject to capital gains tax. Short-term gains (held < 1 year) are taxed at 15%, while long-term gains (held ≥ 1 year) up to ₹1 lakh are tax-free, and gains above ₹1 lakh are taxed at 10%. For debt funds, gains are taxed as per your income tax slab."
      }
    ]
  },
  {
    id: "fd-calculator-fixed-deposit-online",
    name: "FD Calculator (Fixed Deposit)",
    description: "Determine maturity amount and interest earned on fixed deposits with different tenures.",
    icon: "🏦",
    category: "finance",
    link: "/fd-calculator",
    faqs: [
      {
        question: "What is a Fixed Deposit (FD)?",
        answer: "A Fixed Deposit is a financial instrument offered by banks and financial institutions where you deposit a lump sum amount for a fixed period at a predetermined interest rate. FDs offer guaranteed returns and are considered one of the safest investment options with minimal risk."
      },
      {
        question: "How is FD interest calculated?",
        answer: "FD interest is calculated using the formula: Interest = (Principal × Rate × Time) / (365 × 100). For compound interest (when interest is paid periodically), the formula becomes: A = P(1 + r/n)^(nt), where A is the maturity amount, P is principal, r is annual rate, n is compounding frequency, and t is time in years."
      },
      {
        question: "What are the different interest payout options?",
        answer: "FDs offer various interest payout frequencies: 1) At Maturity - interest paid at the end of the term, 2) Monthly - interest paid every month, 3) Quarterly - interest paid every 3 months, 4) Half-Yearly - interest paid every 6 months, 5) Yearly - interest paid annually. The payout frequency affects the effective returns due to compounding."
      },
      {
        question: "What is the difference between simple and compound interest in FDs?",
        answer: "Simple interest is calculated only on the principal amount throughout the tenure. Compound interest is calculated on both the principal and the accumulated interest. When you choose periodic interest payouts (monthly, quarterly, etc.), the interest gets reinvested, leading to compound growth and higher effective returns."
      },
      {
        question: "Do senior citizens get higher FD rates?",
        answer: "Yes, most banks offer 0.25% to 0.75% higher interest rates for senior citizens (typically 60+ years). This is to provide better returns for retirees who often rely on fixed income investments. The exact rate varies by bank and tenure."
      },
      {
        question: "What is TDS on FD interest?",
        answer: "TDS (Tax Deducted at Source) is automatically deducted from FD interest at 10% if the total interest exceeds ₹40,000 in a financial year (₹50,000 for senior citizens). You can submit Form 15G/15H to avoid TDS if your total income is below the taxable limit."
      },
      {
        question: "Can I withdraw my FD before maturity?",
        answer: "Yes, you can withdraw your FD before maturity, but this is called premature withdrawal. Banks usually charge a penalty of 0.5% to 1% on the interest rate. The penalty reduces your effective returns, so it's better to choose the right tenure initially."
      },
      {
        question: "What is the minimum and maximum FD amount?",
        answer: "The minimum FD amount varies by bank, typically ranging from ₹1,000 to ₹10,000. There's usually no maximum limit, but very large amounts may require special approval. Most banks offer preferential rates for deposits above certain thresholds (like ₹1 lakh or ₹10 lakh)."
      },
      {
        question: "Are FDs taxable?",
        answer: "Yes, FD interest is fully taxable as 'Income from Other Sources' and is added to your total income. The interest is taxed according to your income tax slab. However, you can claim deductions under Section 80C for tax-saving FDs (5-year lock-in period)."
      },
      {
        question: "What is the effective rate of return?",
        answer: "The effective rate of return is the actual return you earn after considering factors like TDS, premature withdrawal penalties, and inflation. It's calculated as: ((Net Amount Received - Principal) / Principal) × 100. This gives you the true picture of your investment performance."
      }
    ]
  },
  {
    id: "rd-calculator-recurring-deposit",
    name: "RD Calculator (Recurring Deposit)",
    description: "Compute returns on monthly recurring deposits with compound interest calculation.",
    icon: "💰",
    category: "finance",
    link: "/rd-calculator",
    faqs: [
      {
        question: "What is a Recurring Deposit (RD)?",
        answer: "A Recurring Deposit is a savings scheme where you deposit a fixed amount every month for a fixed tenure at a predetermined interest rate. RDs are ideal for building a lump sum for future goals and offer guaranteed returns with low risk."
      },
      {
        question: "How is RD interest calculated?",
        answer: "RD interest is compounded (usually quarterly) and calculated on each monthly deposit for the remaining period. The formula is: M = P × n + P × n(n+1) × r / (2×12×100), where M is maturity, P is monthly deposit, n is number of months, r is annual rate. For compounding, iterative calculation is used."
      },
      {
        question: "What are the compounding options for RD?",
        answer: "Most banks compound RD interest quarterly, but some offer monthly or yearly compounding. The more frequent the compounding, the higher your effective returns."
      },
      {
        question: "Do senior citizens get higher RD rates?",
        answer: "Yes, most banks offer 0.25% to 0.75% higher interest rates for senior citizens (typically 60+ years). This helps retirees earn better returns on their savings."
      },
      {
        question: "What is TDS on RD interest?",
        answer: "TDS (Tax Deducted at Source) is deducted at 10% if the total interest exceeds ₹40,000 in a financial year (₹50,000 for senior citizens). You can submit Form 15G/15H to avoid TDS if your total income is below the taxable limit."
      },
      {
        question: "Can I withdraw my RD before maturity?",
        answer: "Yes, you can withdraw your RD before maturity, but banks usually charge a penalty on the interest rate. The penalty reduces your effective returns."
      },
      {
        question: "Are RDs taxable?",
        answer: "Yes, RD interest is fully taxable as 'Income from Other Sources' and is added to your total income. The interest is taxed according to your income tax slab."
      },
      {
        question: "What is the minimum and maximum RD amount?",
        answer: "The minimum RD amount varies by bank, typically starting from ₹100 or ₹500 per month. There's usually no maximum limit, but very large amounts may require special approval."
      },
      {
        question: "What happens if I miss an RD installment?",
        answer: "If you miss an RD installment, banks may charge a penalty or reduce the interest rate. Repeated defaults can lead to account closure. Always check your bank's policy."
      },
      {
        question: "What is the effective rate of return?",
        answer: "The effective rate of return is the actual return you earn after considering TDS, penalties, and compounding. It's calculated as: ((Net Amount Received - Total Deposit) / Total Deposit) × 100."
      }
    ]
  },
  {
    id: "ppf-calculator-public-provident-fund",
    name: "PPF Calculator (Public Provident Fund)",
    description: "Estimate maturity amount and tax-free returns of PPF investment over 15 years.",
    icon: "🏛️",
    category: "finance",
    link: "/ppf-calculator",
    faqs: [
      {
        question: "What is PPF (Public Provident Fund)?",
        answer: "PPF is a government-backed long-term savings scheme with a 15-year lock-in period. It offers tax-free returns and is considered one of the safest investment options. PPF accounts can be opened at post offices and authorized banks."
      },
      {
        question: "What are the PPF contribution limits?",
        answer: "The minimum contribution is ₹500 per year, and the maximum is ₹1.5 lakh per year. You can contribute in multiple installments throughout the year, but the total should not exceed ₹1.5 lakh."
      },
      {
        question: "What is the PPF interest rate?",
        answer: "The PPF interest rate is set by the government and is currently 7.1% per annum (as of 2024). The rate is reviewed quarterly and is compounded yearly. Interest is credited to the account at the end of each financial year."
      },
      {
        question: "What is the lock-in period for PPF?",
        answer: "PPF has a lock-in period of 15 years from the date of opening the account. After 15 years, you can either withdraw the entire amount or extend the account in blocks of 5 years with or without contributions."
      },
      {
        question: "Can I withdraw money from PPF before maturity?",
        answer: "Yes, partial withdrawals are allowed from the 7th financial year onwards. You can withdraw up to 50% of the balance at the end of the 4th year or 50% of the balance at the end of the preceding year, whichever is lower. Only one withdrawal is allowed per financial year."
      },
      {
        question: "What are the tax benefits of PPF?",
        answer: "PPF offers triple tax benefits: 1) Tax deduction under Section 80C up to ₹1.5 lakh, 2) Tax-free interest earned, 3) Tax-free maturity amount. This makes it an EET (Exempt-Exempt-Exempt) investment."
      },
      {
        question: "Can I extend my PPF account beyond 15 years?",
        answer: "Yes, you can extend your PPF account beyond 15 years in blocks of 5 years. You can choose to extend with or without making further contributions. The extension can be done indefinitely."
      },
      {
        question: "What happens if I don't contribute to PPF?",
        answer: "If you don't contribute for a year, your account becomes inactive. To reactivate it, you need to pay a penalty of ₹50 for each year of default and contribute ₹500 for each defaulted year."
      },
      {
        question: "Can I take a loan against my PPF?",
        answer: "Yes, you can take a loan against your PPF balance from the 3rd financial year onwards. The loan amount can be up to 25% of the balance at the end of the 2nd year. The loan must be repaid within 36 months."
      },
      {
        question: "How is PPF different from other fixed deposits?",
        answer: "PPF offers tax-free returns, government guarantee, and longer lock-in period (15 years vs 1-10 years for FDs). PPF interest is compounded yearly, while FD interest can be compounded monthly, quarterly, or yearly. PPF has contribution limits, while FDs don't."
      }
    ]
  },
  {
    id: "mutual-fund-calculator-online",
    name: "Mutual Fund Calculator",
    description: "Calculate fund value growth via lump sum or SIP investments with expense ratio.",
    icon: "📊",
    category: "finance",
    link: "/mutual-fund-calculator",
    faqs: [
      {
        question: "What is a Mutual Fund Calculator?",
        answer: "A Mutual Fund Calculator helps you estimate the future value of your mutual fund investments, whether through lump sum or SIP (Systematic Investment Plan). It considers factors like expected returns, expense ratios, investment period, and inflation to provide accurate projections of your investment growth."
      },
      {
        question: "What is the difference between lump sum and SIP investments?",
        answer: "Lump sum investment is a one-time investment of a large amount, while SIP (Systematic Investment Plan) involves investing smaller amounts regularly (monthly, quarterly, or yearly). SIP helps in rupee-cost averaging and reduces the impact of market volatility, making it suitable for investors with regular income."
      },
      {
        question: "How do expense ratios affect my returns?",
        answer: "Expense ratio is the annual fee charged by mutual funds to manage your investments. It's deducted from the fund's returns, so a higher expense ratio means lower net returns. For example, if a fund earns 12% but has a 1.5% expense ratio, your net return is 10.5%. Lower expense ratios generally mean higher net returns."
      },
      {
        question: "What are the different types of mutual funds?",
        answer: "Common types include: Equity funds (invest in stocks, higher risk-return), Debt funds (invest in bonds, lower risk), Hybrid funds (mix of equity and debt), Index funds (track market indices, low expense), and Sectoral funds (focus on specific sectors). Each has different risk-return profiles and expense ratios."
      },
      {
        question: "How is the expected return calculated?",
        answer: "Expected return is based on historical performance of similar funds and market conditions. Equity funds typically expect 10-15% returns, debt funds 6-8%, and hybrid funds 8-12%. However, past performance doesn't guarantee future returns, so it's important to be conservative in your estimates."
      },
      {
        question: "What is rupee-cost averaging in SIP?",
        answer: "Rupee-cost averaging is the benefit of SIP where you buy more units when the market is down (lower NAV) and fewer units when the market is up (higher NAV). This averages out your purchase cost over time and reduces the risk of investing at market peaks."
      },
      {
        question: "How do I choose between different fund types?",
        answer: "Choose based on your risk tolerance, investment horizon, and financial goals. Equity funds for long-term growth (5+ years), debt funds for short-term stability, hybrid funds for balanced approach, index funds for low-cost passive investing, and sectoral funds for specific sector exposure."
      },
      {
        question: "What is the impact of inflation on mutual fund returns?",
        answer: "Inflation reduces the purchasing power of your returns. If your fund earns 12% but inflation is 6%, your real return is only 6%. The calculator shows both nominal returns and inflation-adjusted (real) returns to help you understand the actual value of your investment."
      },
      {
        question: "Should I invest in high expense ratio funds?",
        answer: "Generally, lower expense ratios are better as they leave more money for you. However, some actively managed funds with higher expense ratios may justify their costs through superior performance. Compare net returns (after expenses) rather than just expense ratios when choosing funds."
      },
      {
        question: "How often should I review my mutual fund investments?",
        answer: "Review your mutual fund portfolio at least annually. Check if the fund's performance aligns with your expectations, if the fund's strategy has changed, and if your investment goals or risk tolerance have evolved. Consider rebalancing if your asset allocation has drifted significantly."
      }
    ]
  },
  {
    id: "lumpsum-vs-sip-calculator",
    name: "Lumpsum vs. SIP Calculator",
    description: "Compare investment growth between lump sum and systematic investment plan strategies.",
    icon: "⚖️",
    category: "finance",
    link: "/lumpsum-vs-sip-calculator"
  },
  {
    id: "stock-return-calculator-online",
    name: "Stock Return Calculator",
    description: "Calculate growth of stock investments based on past or expected returns.",
    icon: "📈",
    category: "finance",
    link: "/stock-return-calculator"
  },
  {
    id: "cagr-calculator-compound-annual-growth-rate",
    name: "CAGR Calculator (Compound Annual Growth Rate)",
    description: "Determine the annual growth rate of investments over a specific time period.",
    icon: "📊",
    category: "finance",
    link: "/cagr-calculator"
  },
  {
    id: "dividend-reinvestment-calculator-drip",
    name: "Dividend Reinvestment Calculator (DRIP)",
    description: "Estimate value of investments with reinvested dividends and compound growth.",
    icon: "🔄",
    category: "finance",
    link: "/dividend-reinvestment-calculator"
  },
  {
    id: "npv-calculator-net-present-value",
    name: "NPV Calculator (Net Present Value)",
    description: "Evaluate investment profitability based on future cash flows and discount rate.",
    icon: "💼",
    category: "finance",
    link: "/npv-calculator"
  },
  {
    id: "irr-calculator-internal-rate-of-return",
    name: "IRR Calculator (Internal Rate of Return)",
    description: "Calculate annual return rate that sets net present value to zero.",
    icon: "📊",
    category: "finance",
    link: "/irr-calculator"
  },
  {
    id: "roi-calculator-return-on-investment",
    name: "ROI Calculator (Return on Investment)",
    description: "Measure return percentage relative to investment cost with time period analysis.",
    icon: "📈",
    category: "finance",
    link: "/roi-calculator"
  },
  {
    id: "inflation-adjusted-return-calculator",
    name: "Inflation-Adjusted Return Calculator",
    description: "Find real return on investment after adjusting for inflation and purchasing power.",
    icon: "💰",
    category: "finance",
    link: "/inflation-adjusted-return-calculator"
  },

  // Finance Tools - Credit & Banking
  {
    id: "interest-calculator-simple-compound",
    name: "Interest Calculator (Simple & Compound)",
    description: "Compute accrued interest over time using simple or compound interest formulas.",
    icon: "🏦",
    category: "finance",
    link: "/interest-calculator"
  },
  {
    id: "credit-score-simulator-online",
    name: "Credit Score Simulator",
    description: "Simulate how different financial actions affect your credit score.",
    icon: "📊",
    category: "finance",
    link: "/credit-score-simulator"
  },
  {
    id: "balance-transfer-calculator",
    name: "Balance Transfer Calculator",
    description: "Determine savings from moving debt to a lower-interest credit card.",
    icon: "💳",
    category: "finance",
    link: "/balance-transfer-calculator"
  },
  {
    id: "apy-calculator-annual-percentage-yield",
    name: "APY Calculator (Annual Percentage Yield)",
    description: "Compare savings or deposit account returns considering compound interest.",
    icon: "🏦",
    category: "finance",
    link: "/apy-calculator"
  },
  {
    id: "cd-calculator-certificate-of-deposit",
    name: "CD Calculator (Certificate of Deposit)",
    description: "Estimate the final amount and interest from a fixed-term certificate of deposit.",
    icon: "📜",
    category: "finance",
    link: "/cd-calculator"
  },

  // Finance Tools - Business & Taxes
  {
    id: "tax-calculator-income-tax-online",
    name: "Tax Calculator (Income Tax)",
    description: "Estimate your annual income tax based on salary, deductions, and tax slabs.",
    icon: "🧾",
    category: "finance",
    link: "/tax-calculator"
  },
  {
    id: "capital-gains-tax-calculator",
    name: "Capital Gains Tax Calculator",
    description: "Calculate taxes on gains from stocks, crypto, or property investments.",
    icon: "📈",
    category: "finance",
    link: "/capital-gains-tax-calculator",
    faqs: [
      {
        question: "What is capital gains tax?",
        answer: "Capital gains tax is levied on profits earned from the sale of capital assets like stocks, property, mutual funds, bonds, gold, and cryptocurrencies. It's calculated as the difference between the sale price and purchase price of the asset."
      },
      {
        question: "What is the difference between short-term and long-term capital gains?",
        answer: "Short-term capital gains (STCG) occur when assets are held for less than the specified period: stocks/mutual funds (1 year), property/bonds/gold (3 years), crypto (3 years). Long-term capital gains (LTCG) occur when assets are held beyond these periods. Tax rates differ significantly between STCG and LTCG."
      },
      {
        question: "What are the tax rates for different assets?",
        answer: "For long-term gains: Stocks/Mutual Funds (10% without indexation), Property/Bonds/Gold (20% with indexation), Crypto (30% without indexation). For short-term gains: All assets are taxed as per your income tax slab rates."
      },
      {
        question: "What is indexation and when is it applicable?",
        answer: "Indexation adjusts the purchase price for inflation using Cost Inflation Index (CII). It's available for long-term gains on property, bonds, and gold. Indexation reduces the taxable gain by increasing the cost basis, thereby reducing tax liability."
      },
      {
        question: "How is indexation calculated?",
        answer: "Indexed Cost = Original Cost × (CII of sale year / CII of purchase year). For example, if you bought property for ₹10 lakh in 2010 and sold in 2024, the indexed cost would be ₹10 lakh × (363/148) = ₹24.5 lakh, reducing your taxable gain."
      },
      {
        question: "Are there any exemptions for capital gains?",
        answer: "Yes, several exemptions exist: 1) Sale of residential property (reinvest in another property), 2) Sale of agricultural land (reinvest in agricultural land), 3) Sale of long-term assets (reinvest in specified bonds), 4) Gains up to ₹1 lakh on equity shares/mutual funds (LTCG)."
      },
      {
        question: "How do I calculate capital gains on multiple transactions?",
        answer: "For the same asset, you can use FIFO (First In, First Out) or weighted average method. Add all gains and losses from different assets to arrive at net capital gains. Short-term and long-term gains are calculated separately."
      },
      {
        question: "What is the tax treatment for cryptocurrency gains?",
        answer: "Cryptocurrency gains are treated as capital gains. Short-term gains (held < 3 years) are taxed as per income tax slabs. Long-term gains (held ≥ 3 years) are taxed at 30% without indexation benefit. No loss can be set off against other income."
      },
      {
        question: "Can I set off capital losses against other income?",
        answer: "Short-term capital losses can be set off against any capital gains (short-term or long-term) and other income. Long-term capital losses can only be set off against long-term capital gains. Unabsorbed losses can be carried forward for 8 years."
      },
      {
        question: "When do I need to pay capital gains tax?",
        answer: "Capital gains tax is typically paid when you file your income tax return. However, if you have significant gains, you may need to pay advance tax. For property sales, TDS may be deducted by the buyer if the sale consideration exceeds ₹50 lakh."
      }
    ]
  },
  {
    id: "self-employment-tax-calculator",
    name: "Self-Employment Tax Calculator",
    description: "Estimate tax liabilities for freelancers or self-employed individuals.",
    icon: "👨‍💼",
    category: "finance",
    link: "/self-employment-tax-calculator",
    faqs: [
      {
        question: "What is self-employment tax?",
        answer: "Self-employment tax consists of Social Security and Medicare taxes for individuals who work for themselves. Unlike employees who have these taxes withheld by their employers, self-employed individuals must pay both the employee and employer portions, totaling 15.3% of net earnings."
      },
      {
        question: "How is self-employment tax calculated?",
        answer: "Self-employment tax is calculated as 15.3% of your net earnings from self-employment. This includes 12.4% for Social Security (up to the annual limit of $168,600 in 2024) and 2.9% for Medicare (no income limit). You can deduct 50% of the self-employment tax from your income for income tax purposes."
      },
      {
        question: "What is the difference between self-employment tax and income tax?",
        answer: "Self-employment tax is specifically for Social Security and Medicare contributions, while income tax is based on your total taxable income after deductions. Self-employed individuals must pay both, and the self-employment tax is calculated on net earnings before income tax deductions."
      },
      {
        question: "When do I need to pay estimated taxes?",
        answer: "If you expect to owe $1,000 or more in taxes for the year, you must make quarterly estimated tax payments. These are due on April 15, June 17, September 16, and January 15 of the following year. Failure to pay can result in penalties and interest."
      },
      {
        question: "How much should I set aside for taxes?",
        answer: "As a general rule, self-employed individuals should set aside 25-30% of their net earnings for taxes. This includes self-employment tax (15.3%), federal income tax, and state/local taxes. The exact percentage depends on your income level and deductions."
      },
      {
        question: "What deductions can I take as a self-employed person?",
        answer: "Common deductions include business expenses (office supplies, equipment, travel), health insurance premiums, retirement contributions (SEP-IRA, Solo 401(k)), home office expenses, and vehicle expenses for business use. Keep detailed records of all business-related expenses."
      },
      {
        question: "What is the Social Security earnings limit?",
        answer: "In 2024, Social Security tax applies only to the first $168,600 of net earnings. Any earnings above this amount are not subject to the 12.4% Social Security tax, but the 2.9% Medicare tax continues to apply to all earnings."
      },
      {
        question: "Can I reduce my self-employment tax?",
        answer: "You can reduce your self-employment tax by maximizing legitimate business deductions, which lower your net earnings. Additionally, contributing to retirement plans like SEP-IRA or Solo 401(k) can reduce your taxable income and overall tax burden."
      },
      {
        question: "What happens if I don't pay estimated taxes?",
        answer: "If you don't pay estimated taxes when required, you may face penalties and interest charges. The IRS can also require you to pay taxes in larger installments in the future. It's important to stay current with your tax obligations."
      },
      {
        question: "How do I file self-employment taxes?",
        answer: "Self-employed individuals file Schedule C (Profit or Loss From Business) with their Form 1040, and Schedule SE (Self-Employment Tax). You may also need to file quarterly estimated tax payments using Form 1040-ES. Consider using tax software or consulting a tax professional."
      }
    ]
  },
  {
    id: "gratuity-calculator-online",
    name: "Gratuity Calculator",
    description: "Compute gratuity benefits based on tenure and last drawn salary.",
    icon: "🎁",
    category: "finance",
    link: "/gratuity-calculator",
    faqs: [
      {
        question: "What is gratuity?",
        answer: "Gratuity is a statutory benefit paid by employers to employees who have completed at least 5 years of continuous service. It's a form of retirement benefit that rewards long-term employment and is calculated based on the last drawn salary and years of service."
      },
      {
        question: "How is gratuity calculated?",
        answer: "Gratuity is calculated differently for government and private sector employees. Government employees: (Basic + DA) ÷ 30 × 7 × years of service. Private/Public sector: (Basic + DA) ÷ 26 × 15 × years of service. The maximum limit is ₹20 lakhs for private/public sector employees."
      },
      {
        question: "What is the minimum service requirement for gratuity?",
        answer: "Employees must complete at least 5 years of continuous service with the same employer to be eligible for gratuity. This includes regular employment, not including breaks or temporary assignments."
      },
      {
        question: "What is the maximum gratuity limit?",
        answer: "For private and public sector employees, the maximum gratuity amount is ₹20 lakhs (₹2,000,000). Government employees have no upper limit on gratuity amount. Any amount above ₹20 lakhs is not payable as gratuity."
      },
      {
        question: "Is gratuity taxable?",
        answer: "Government employees receive gratuity that is fully tax-exempt. For private/public sector employees, gratuity up to ₹20 lakhs is tax-exempt. Any amount above ₹20 lakhs is taxable as 'Income from Salary'."
      },
      {
        question: "What is Dearness Allowance (DA)?",
        answer: "Dearness Allowance is a cost-of-living adjustment allowance paid to employees to offset the impact of inflation. It's calculated as a percentage of basic salary and is included in gratuity calculations along with basic salary."
      },
      {
        question: "When is gratuity paid?",
        answer: "Gratuity is typically paid when an employee: 1) Retires from service, 2) Resigns after 5+ years, 3) Dies while in service, 4) Becomes disabled due to accident/disease, 5) Completes 5 years of service and leaves."
      },
      {
        question: "Can gratuity be forfeited?",
        answer: "Yes, gratuity can be forfeited if an employee is terminated for misconduct, fraud, or violent behavior. However, the employer must prove the misconduct and follow proper procedures. Gratuity cannot be forfeited for simple resignation."
      },
      {
        question: "How does gratuity differ from other benefits?",
        answer: "Gratuity is distinct from other benefits like provident fund, pension, or leave encashment. It's specifically a retirement benefit for long-term service, calculated based on salary and tenure, and has statutory protection under the Payment of Gratuity Act."
      },
      {
        question: "What if I change jobs before 5 years?",
        answer: "If you change jobs before completing 5 years with any single employer, you won't be eligible for gratuity from that employer. However, if you complete 5+ years with a subsequent employer, you'll be eligible for gratuity from them."
      }
    ]
  },
  {
    id: "vat-calculator-online",
    name: "VAT Calculator",
    description: "Add or remove Value-Added Tax from product prices with different tax rates.",
    icon: "🧮",
    category: "finance",
    link: "/vat-calculator",
    faqs: [
      {
        question: "What is VAT?",
        answer: "VAT (Value Added Tax) is a consumption tax levied on goods and services at each stage of the supply chain. It's calculated as a percentage of the selling price and is ultimately borne by the end consumer. In India, GST has largely replaced VAT, but the concept remains important for business calculations."
      },
      {
        question: "How do I add VAT to a price?",
        answer: "To add VAT to a net price, multiply the price by (1 + VAT rate/100). For example, to add 18% VAT to ₹1000: ₹1000 × (1 + 18/100) = ₹1000 × 1.18 = ₹1180. The VAT amount would be ₹180."
      },
      {
        question: "How do I remove VAT from a price?",
        answer: "To remove VAT from a gross price, divide the price by (1 + VAT rate/100). For example, to remove 18% VAT from ₹1180: ₹1180 ÷ (1 + 18/100) = ₹1180 ÷ 1.18 = ₹1000. The VAT amount removed would be ₹180."
      },
      {
        question: "What are the common VAT rates in India?",
        answer: "Common VAT rates include: 0% (essential goods, exports), 5% (basic necessities), 12% (standard rate for some goods), 18% (standard rate for most goods), and 28% (luxury items, demerit goods). However, GST has largely replaced VAT in India."
      },
      {
        question: "What's the difference between net price and gross price?",
        answer: "Net price is the price excluding VAT, while gross price is the price including VAT. When adding VAT, you start with net price and calculate gross price. When removing VAT, you start with gross price and calculate net price."
      },
      {
        question: "How do I calculate VAT amount?",
        answer: "VAT amount = Price × VAT rate. When adding VAT: VAT = Net price × (VAT rate/100). When removing VAT: VAT = Gross price × (VAT rate/(100 + VAT rate))."
      },
      {
        question: "Is VAT the same as sales tax?",
        answer: "No, VAT and sales tax are different. Sales tax is levied only at the final sale to the consumer, while VAT is levied at each stage of the supply chain. VAT allows for input tax credit, making it more efficient and reducing tax cascading."
      },
      {
        question: "When should I use VAT calculations?",
        answer: "Use VAT calculations when: pricing products for sale, preparing invoices, calculating tax liabilities, comparing prices across different tax jurisdictions, or when working with international transactions where VAT applies."
      },
      {
        question: "How do I handle multiple VAT rates in one transaction?",
        answer: "Calculate VAT separately for each item based on its applicable rate, then sum the total. For example, if you have items with 5%, 12%, and 18% VAT, calculate each separately and add them together for the total VAT amount."
      },
      {
        question: "What if I need to calculate VAT for a different currency?",
        answer: "The VAT calculation formulas remain the same regardless of currency. Simply apply the same percentage calculations to your price in the local currency. The calculator works with any currency - just replace the ₹ symbol with your currency symbol."
      }
    ]
  },
  {
    id: "depreciation-calculator-straight-line-declining-balance",
    name: "Depreciation Calculator",
    description: "Estimate depreciation on business assets using straight-line or declining balance methods.",
    icon: "📉",
    category: "finance",
    link: "/depreciation-calculator",
    faqs: [
      {
        question: "What is depreciation?",
        answer: "Depreciation is the systematic allocation of an asset's cost over its useful life. It reflects the wear and tear, obsolescence, or decline in value of business assets over time. It's an accounting method that allows businesses to spread the cost of an asset over multiple years."
      },
      {
        question: "What is the straight-line depreciation method?",
        answer: "Straight-line depreciation allocates an equal amount of depreciation expense each year over the asset's useful life. The formula is: (Asset Cost - Salvage Value) ÷ Useful Life. This method is simple, predictable, and most commonly used for financial reporting."
      },
      {
        question: "What is the declining balance depreciation method?",
        answer: "Declining balance depreciation applies a higher depreciation rate in the early years of an asset's life, with decreasing amounts in later years. This method reflects the reality that many assets lose value more quickly in their early years. Common rates include 150%, 200% (double declining), and 250%."
      },
      {
        question: "What is salvage value?",
        answer: "Salvage value (also called residual value) is the estimated amount an asset will be worth at the end of its useful life. It's the amount you expect to receive when you sell or dispose of the asset. This value is subtracted from the asset cost to determine the depreciable amount."
      },
      {
        question: "What is useful life?",
        answer: "Useful life is the estimated period over which an asset is expected to be useful for the business. It's the time during which the asset will generate economic benefits. Useful life can be based on physical wear and tear, technological obsolescence, or legal/contractual limits."
      },
      {
        question: "When should I use straight-line vs declining balance?",
        answer: "Use straight-line when you want consistent, predictable expenses and the asset loses value evenly over time. Use declining balance when the asset loses value more quickly in early years (like technology equipment) or when you want higher tax deductions in early years."
      },
      {
        question: "What is accumulated depreciation?",
        answer: "Accumulated depreciation is the total amount of depreciation expense that has been recorded for an asset since it was acquired. It's a contra-asset account that reduces the book value of the asset on the balance sheet."
      },
      {
        question: "What is book value?",
        answer: "Book value (also called carrying value) is the asset's original cost minus accumulated depreciation. It represents the remaining value of the asset on the company's books. Book value may differ significantly from market value."
      },
      {
        question: "How does depreciation affect taxes?",
        answer: "Depreciation reduces taxable income by allowing businesses to deduct a portion of the asset's cost each year. This can provide significant tax benefits, especially with accelerated depreciation methods that allow larger deductions in early years."
      },
      {
        question: "What are first-year conventions?",
        answer: "First-year conventions determine how much depreciation to claim in the year an asset is placed in service. Full-year assumes the asset was used for the entire year. Half-year assumes 6 months of use. Mid-month assumes the asset was placed in service in the middle of the month."
      }
    ]
  },

  // Finance Tools - Currency & Crypto
  {
    id: "currency-converter-online",
    name: "Currency Converter",
    description: "Convert amounts between global currencies using real-time exchange rates.",
    icon: "🌍",
    category: "finance",
    link: "/currency-converter"
  },
  {
    id: "crypto-profit-calculator-online",
    name: "Crypto Profit Calculator",
    description: "Calculate ROI for buying/selling cryptocurrencies with transaction fees.",
    icon: "₿",
    category: "finance",
    link: "/crypto-profit-calculator",
    faqs: [
      {
        question: "What is a Crypto Profit Calculator?",
        answer: "A Crypto Profit Calculator helps you calculate the profit or loss from cryptocurrency trades, including fees, ROI, and annualized returns. It's essential for understanding the true cost and potential gains of crypto investments."
      },
      {
        question: "How do I calculate crypto profit?",
        answer: "Crypto profit is calculated as: (Sell Price - Buy Price) × Amount - Total Fees. The calculator accounts for both buy and sell fees, which can significantly impact your actual returns."
      },
      {
        question: "What are crypto trading fees?",
        answer: "Crypto trading fees include exchange fees (usually 0.1-0.5%), network fees (gas fees for Ethereum), and withdrawal fees. These fees can be percentage-based or fixed amounts and vary by exchange and cryptocurrency."
      },
      {
        question: "How do I calculate ROI in crypto?",
        answer: "ROI (Return on Investment) is calculated as: ((Current Value - Initial Investment) / Initial Investment) × 100. The calculator shows both simple ROI and annualized ROI for better comparison."
      },
      {
        question: "What is annualized ROI?",
        answer: "Annualized ROI converts your return to an annual rate, making it easier to compare investments held for different time periods. It's calculated using compound interest formulas."
      },
      {
        question: "What is a breakeven price?",
        answer: "The breakeven price is the price at which you neither profit nor lose money after accounting for all fees. You need to sell above this price to make a profit."
      },
      {
        question: "How do fees affect my profits?",
        answer: "Fees reduce your effective buy price and increase your effective sell price. For example, a 0.1% fee on a $1,000 purchase adds $1 to your cost, and the same fee on a $1,200 sale reduces proceeds by $1.20."
      },
      {
        question: "Should I include gas fees?",
        answer: "Yes, include all transaction costs including gas fees, especially for Ethereum-based tokens. Gas fees can vary significantly and should be factored into your profit calculations."
      },
      {
        question: "What is dollar-cost averaging?",
        answer: "Dollar-cost averaging involves buying a fixed dollar amount of crypto regularly, regardless of price. This strategy reduces the impact of volatility and can lower your average purchase price over time."
      },
      {
        question: "How do I manage crypto taxes?",
        answer: "Crypto gains are typically taxable. Keep detailed records of all transactions including dates, amounts, and prices. Consider using crypto tax software to track your cost basis and calculate gains/losses accurately."
      }
    ]
  },
  {
    id: "forex-trading-calculator",
    name: "Forex Trading Calculator",
    description: "Determine pip values, profit/loss, and margins for forex trades.",
    icon: "💱",
    category: "finance",
    link: "/forex-trading-calculator",
    faqs: [
      {
        question: "What is a Forex Trading Calculator?",
        answer: "A Forex Trading Calculator helps you calculate position sizes, risk management parameters, profit/loss scenarios, and margin requirements for forex trades. It's essential for proper risk management and trade planning."
      },
      {
        question: "What is a pip in forex trading?",
        answer: "A pip (percentage in point) is the smallest price movement in forex trading. For most currency pairs, a pip is 0.0001, except for JPY pairs where it's 0.01. Pips are used to measure price changes and calculate profits/losses."
      },
      {
        question: "How do I calculate position size?",
        answer: "Position size is calculated based on your risk tolerance and stop loss. The formula is: Position Size = Risk Amount / (Stop Loss Pips × Pip Value). This ensures you only risk a predetermined percentage of your account on each trade."
      },
      {
        question: "What is leverage in forex trading?",
        answer: "Leverage allows you to control a larger position with a smaller amount of capital. For example, 100:1 leverage means you can control $100,000 with $1,000. While leverage amplifies profits, it also amplifies losses, so use it carefully."
      },
      {
        question: "What is margin in forex trading?",
        answer: "Margin is the amount of money required to open and maintain a leveraged position. It's calculated as: Margin = (Position Size × Contract Size × Price) / Leverage. Higher leverage requires less margin but increases risk."
      },
      {
        question: "How do I calculate risk-reward ratio?",
        answer: "Risk-reward ratio is calculated by dividing potential profit by potential loss. For example, if you risk $100 to make $200, your ratio is 2:1. A ratio of 2:1 or higher is generally recommended for profitable trading."
      },
      {
        question: "What is the 1% risk rule?",
        answer: "The 1% risk rule states that you should never risk more than 1% of your account balance on a single trade. This helps protect your capital and allows you to survive losing streaks while maintaining your trading account."
      },
      {
        question: "How do spreads affect my trades?",
        answer: "Spreads are the difference between buy and sell prices. They represent a cost that must be overcome before you can profit. Tighter spreads are better for traders as they reduce the breakeven point and increase potential profits."
      },
      {
        question: "What is breakeven analysis?",
        answer: "Breakeven analysis calculates how many pips you need to move in your favor to cover trading costs (spread + commission). This helps you understand the minimum movement needed to be profitable on a trade."
      },
      {
        question: "How do I manage risk in forex trading?",
        answer: "Risk management includes: 1) Never risking more than 1-2% per trade, 2) Using stop losses, 3) Maintaining proper risk-reward ratios, 4) Diversifying across currency pairs, 5) Avoiding over-leveraging, and 6) Keeping detailed trading records."
      }
    ]
  },

  // Finance Tools - Retirement & Savings
  {
    id: "retirement-savings-calculator",
    name: "Retirement Savings Calculator",
    description: "Estimate how much you need to save for retirement goals and lifestyle.",
    icon: "👴",
    category: "finance",
    link: "/retirement-savings-calculator",
    faqs: [
      {
        question: "What is a Retirement Savings Calculator?",
        answer: "A Retirement Savings Calculator helps you estimate how much money you need to save to maintain your desired lifestyle after retirement. It considers factors like current age, retirement age, life expectancy, income needs, inflation, and expected investment returns."
      },
      {
        question: "How much should I save for retirement?",
        answer: "A common rule of thumb is to save 10-15% of your income, but the exact amount depends on your age, desired retirement lifestyle, and other factors. This calculator helps you determine the specific amount needed based on your unique situation."
      },
      {
        question: "What is the 4% rule?",
        answer: "The 4% rule suggests you can safely withdraw 4% of your retirement savings annually without running out of money. This is based on historical market returns and is used to estimate how much you need to save for retirement."
      },
      {
        question: "How does inflation affect retirement planning?",
        answer: "Inflation reduces the purchasing power of money over time. A 2-3% annual inflation rate means your retirement income needs will be significantly higher than your current income needs. The calculator accounts for this by inflating your desired retirement income."
      },
      {
        question: "What is a replacement ratio?",
        answer: "The replacement ratio is the percentage of your pre-retirement income you'll need in retirement. Most people need 70-80% of their pre-retirement income, as some expenses (like work-related costs) decrease while others (like healthcare) may increase."
      },
      {
        question: "How do I account for Social Security?",
        answer: "Social Security provides a base income in retirement. You can estimate your benefits using the Social Security Administration's calculator. Include this amount in the calculator to reduce the amount you need to save from other sources."
      },
      {
        question: "What if I start saving late?",
        answer: "Starting late means you'll need to save more aggressively or adjust your retirement goals. The calculator shows the monthly savings needed, which may be higher for late starters. Consider working longer or reducing retirement expenses."
      },
      {
        question: "How do investment returns affect my savings needs?",
        answer: "Higher expected returns mean you need to save less, but they also come with more risk. Conservative estimates (5-7%) are safer for planning. The calculator uses your expected return to project how your savings will grow over time."
      },
      {
        question: "What is a savings gap?",
        answer: "The savings gap is the difference between what you need to save and what your current savings will grow to by retirement. A positive gap means you need to save more; a negative gap means you're on track or ahead of schedule."
      },
      {
        question: "Should I include other income sources?",
        answer: "Yes, include all expected income sources like pensions, rental income, part-time work, or other investments. This reduces the amount you need to save and provides a more accurate retirement plan."
      }
    ]
  },
  {
    id: "401k-calculator-online",
    name: "401(k) Calculator",
    description: "Project the growth of your 401(k) with employer contributions and matching.",
    icon: "🏦",
    category: "finance",
    link: "/401k-calculator"
  },
  {
    id: "pension-calculator-online",
    name: "Pension Calculator",
    description: "Estimate pension payouts based on service years and final average salary.",
    icon: "📊",
    category: "finance",
    link: "/pension-calculator"
  },

  // Finance Tools - General Utilities
  {
    id: "emi-calculator-equated-monthly-installment",
    name: "EMI Calculator",
    description: "Compute monthly repayment for any type of loan with interest and principal breakdown.",
    icon: "💰",
    category: "finance",
    link: "/emi-calculator",
    faqs: [
      {
        question: "What is EMI?",
        answer: "EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. It includes both principal and interest components, ensuring the loan is fully repaid over the agreed tenure."
      },
      {
        question: "How is EMI calculated?",
        answer: "EMI is calculated using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the principal amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the total number of months."
      },
      {
        question: "What is the difference between principal and interest in EMI?",
        answer: "In early EMI payments, a larger portion goes towards interest and a smaller portion towards principal. As the loan progresses, the interest component decreases and the principal component increases, but the total EMI amount remains the same."
      },
      {
        question: "How does loan tenure affect EMI?",
        answer: "Longer loan tenure results in lower monthly EMI but higher total interest paid. Shorter tenure means higher monthly EMI but lower total interest. Choose based on your monthly budget and total cost preference."
      },
      {
        question: "What is the effective interest rate?",
        answer: "The effective interest rate includes all costs like processing fees and gives you the true cost of borrowing. It's higher than the nominal rate because it accounts for additional charges."
      },
      {
        question: "Can I prepay my loan?",
        answer: "Yes, most loans allow prepayment, but there may be prepayment charges. Early prepayment can save significant interest, especially in the later years when more of your EMI goes towards principal."
      },
      {
        question: "What is an amortization schedule?",
        answer: "An amortization schedule shows the breakdown of each EMI payment into principal and interest components, along with the remaining loan balance after each payment. It helps understand how your loan balance decreases over time."
      },
      {
        question: "How do processing fees affect my loan?",
        answer: "Processing fees are one-time charges that increase the total loan cost and affect the effective interest rate. They can be fixed amounts or percentages of the loan amount."
      }
    ]
  },
  {
    id: "simple-budget-calculator-online",
    name: "Simple Budget Calculator",
    description: "Create and manage monthly income and expense tracking with categories.",
    icon: "📊",
    category: "finance",
    link: "/budget-calculator"
  },
  {
    id: "emergency-fund-calculator",
    name: "Emergency Fund Calculator",
    description: "Find out how much to save for unexpected financial setbacks and emergencies.",
    icon: "🆘",
    category: "finance",
    link: "/emergency-fund-calculator"
  },
  {
    id: "savings-goal-calculator-online",
    name: "Savings Goal Calculator",
    description: "Plan how long it takes to reach a savings goal with regular contributions.",
    icon: "🎯",
    category: "finance",
    link: "/savings-goal-calculator"
  }
]; 