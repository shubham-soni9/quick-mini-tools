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
        answer: "A Personal Loan Calculator helps you estimate monthly EMI, total interest payable, and repayment schedule for personal loans using principal amount, interest rate, and loan tenure."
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
    link: "/auto-loan-calculator"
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
    link: "/reverse-mortgage-calculator"
  },
  {
    id: "property-tax-calculator-online",
    name: "Property Tax Calculator",
    description: "Estimate annual property tax based on home value and local tax rates.",
    icon: "🏛️",
    category: "finance",
    link: "/property-tax-calculator"
  },

  // Finance Tools - Investments & Wealth
  {
    id: "investment-calculator-online",
    name: "Investment Calculator",
    description: "Project future investment value based on returns, time period, and compound interest.",
    icon: "📈",
    category: "finance",
    link: "/investment-calculator"
  },
  {
    id: "sip-calculator-systematic-investment-plan",
    name: "SIP Calculator (Systematic Investment Plan)",
    description: "Calculate returns from periodic mutual fund investments with compound growth.",
    icon: "📊",
    category: "finance",
    link: "/sip-calculator"
  },
  {
    id: "fd-calculator-fixed-deposit-online",
    name: "FD Calculator (Fixed Deposit)",
    description: "Determine maturity amount and interest earned on fixed deposits with different tenures.",
    icon: "🏦",
    category: "finance",
    link: "/fd-calculator"
  },
  {
    id: "rd-calculator-recurring-deposit",
    name: "RD Calculator (Recurring Deposit)",
    description: "Compute returns on monthly recurring deposits with compound interest calculation.",
    icon: "💰",
    category: "finance",
    link: "/rd-calculator"
  },
  {
    id: "ppf-calculator-public-provident-fund",
    name: "PPF Calculator (Public Provident Fund)",
    description: "Estimate maturity amount and tax-free returns of PPF investment over 15 years.",
    icon: "🏛️",
    category: "finance",
    link: "/ppf-calculator"
  },
  {
    id: "mutual-fund-calculator-online",
    name: "Mutual Fund Calculator",
    description: "Calculate fund value growth via lump sum or SIP investments with expense ratio.",
    icon: "📊",
    category: "finance",
    link: "/mutual-fund-calculator"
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
    link: "/capital-gains-tax-calculator"
  },
  {
    id: "self-employment-tax-calculator",
    name: "Self-Employment Tax Calculator",
    description: "Estimate tax liabilities for freelancers or self-employed individuals.",
    icon: "👨‍💼",
    category: "finance",
    link: "/self-employment-tax-calculator"
  },
  {
    id: "gratuity-calculator-online",
    name: "Gratuity Calculator",
    description: "Compute gratuity benefits based on tenure and last drawn salary.",
    icon: "🎁",
    category: "finance",
    link: "/gratuity-calculator"
  },
  {
    id: "vat-calculator-online",
    name: "VAT Calculator",
    description: "Add or remove Value-Added Tax from product prices with different tax rates.",
    icon: "🧮",
    category: "finance",
    link: "/vat-calculator"
  },
  {
    id: "depreciation-calculator-straight-line-declining-balance",
    name: "Depreciation Calculator",
    description: "Estimate depreciation on business assets using straight-line or declining balance methods.",
    icon: "📉",
    category: "finance",
    link: "/depreciation-calculator"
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
    link: "/crypto-profit-calculator"
  },
  {
    id: "forex-trading-calculator",
    name: "Forex Trading Calculator",
    description: "Determine pip values, profit/loss, and margins for forex trades.",
    icon: "💱",
    category: "finance",
    link: "/forex-trading-calculator"
  },

  // Finance Tools - Retirement & Savings
  {
    id: "retirement-savings-calculator",
    name: "Retirement Savings Calculator",
    description: "Estimate how much you need to save for retirement goals and lifestyle.",
    icon: "👴",
    category: "finance",
    link: "/retirement-savings-calculator"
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
    link: "/emi-calculator"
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