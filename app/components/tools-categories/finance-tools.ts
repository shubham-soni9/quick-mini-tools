import { Tool } from '@/app/components/constants';

export const financeTools: Tool[] = [
  // Finance Tools - Loans & Debt
  {
    id: "personal-loan-calculator",
    name: "Personal Loan Calculator",
    description: "Estimate EMIs, total interest, and repayment schedule for personal loans with detailed breakdown.",
    icon: "💳",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "auto-loan-calculator",
    name: "Auto Loan Calculator",
    description: "Calculate monthly car loan payments, total interest, and complete amortization schedule.",
    icon: "🚗",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "student-loan-calculator",
    name: "Student Loan Calculator",
    description: "Plan repayment strategies and explore refinancing options for education loans.",
    icon: "🎓",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "debt-snowball-avalanche-calculator",
    name: "Debt Snowball vs. Avalanche Calculator",
    description: "Compare debt payoff strategies to find the most efficient way to eliminate debt.",
    icon: "📊",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "payday-loan-calculator",
    name: "Payday Loan Calculator",
    description: "Determine the true cost and repayment schedule for high-interest payday loans.",
    icon: "⚠️",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "loan-comparison-calculator",
    name: "Loan Comparison Calculator",
    description: "Compare costs, interest rates, and terms between multiple loan options side by side.",
    icon: "⚖️",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "credit-card-payoff-calculator",
    name: "Credit Card Payoff Calculator",
    description: "Calculate how long it will take to repay credit card debt and find optimal payment strategies.",
    icon: "💳",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "business-loan-calculator",
    name: "Business Loan Calculator",
    description: "Compute repayment schedule and total interest for business loans and financing.",
    icon: "🏢",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "debt-to-income-calculator",
    name: "Debt-to-Income Ratio Calculator",
    description: "Assess your financial health based on monthly income and debt payments.",
    icon: "📈",
    category: "finance",
    subcategory: "loans-debt",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },

  // Finance Tools - Mortgage & Real Estate
  {
    id: "mortgage-calculator",
    name: "Mortgage Calculator",
    description: "Calculate monthly mortgage payments with principal, interest, taxes, and insurance (PITI).",
    icon: "🏠",
    category: "finance",
    subcategory: "mortgage-real-estate",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "home-affordability-calculator",
    name: "Home Affordability Calculator",
    description: "Find out how much house you can afford based on your income, expenses, and down payment.",
    icon: "💰",
    category: "finance",
    subcategory: "mortgage-real-estate",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "rent-vs-buy-calculator",
    name: "Rent vs. Buy Calculator",
    description: "Compare the long-term cost of renting vs. buying a home with detailed financial analysis.",
    icon: "🏘️",
    category: "finance",
    subcategory: "mortgage-real-estate",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "refinance-calculator",
    name: "Refinance Calculator",
    description: "Estimate your savings when refinancing a mortgage and calculate break-even point.",
    icon: "🔄",
    category: "finance",
    subcategory: "mortgage-real-estate",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "reverse-mortgage-calculator",
    name: "Reverse Mortgage Calculator",
    description: "Calculate how much money seniors can receive from a reverse mortgage.",
    icon: "👴",
    category: "finance",
    subcategory: "mortgage-real-estate",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "property-tax-calculator",
    name: "Property Tax Calculator",
    description: "Estimate annual property tax based on home value and local tax rates.",
    icon: "🏛️",
    category: "finance",
    subcategory: "mortgage-real-estate",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },

  // Finance Tools - Investments & Wealth
  {
    id: "investment-calculator",
    name: "Investment Calculator",
    description: "Project future investment value based on returns, time period, and compound interest.",
    icon: "📈",
    category: "finance",
    subcategory: "investments-wealth",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "sip-calculator",
    name: "SIP Calculator (Systematic Investment Plan)",
    description: "Calculate returns from periodic mutual fund investments with compound growth.",
    icon: "📊",
    category: "finance",
    subcategory: "investments-wealth",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  { 
    id: "fd-calculator",
    name: "FD Calculator (Fixed Deposit)",
    description: "Determine maturity amount and interest earned on fixed deposits with different tenures.",
    icon: "🏦",
    category: "finance",
    subcategory: "investments-wealth",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "rd-calculator",
    name: "RD Calculator (Recurring Deposit)",
    description: "Compute returns on monthly recurring deposits with compound interest calculation.",
    icon: "💰",
    category: "finance",
    subcategory: "investments-wealth",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ppf-calculator",
    name: "PPF Calculator (Public Provident Fund)",
    description: "Estimate maturity amount and tax-free returns of PPF investment over 15 years.",
    icon: "🏛️",
    category: "finance",
    subcategory: "investments-wealth",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "mutual-fund-calculator",
    name: "Mutual Fund Calculator",
    description: "Calculate fund value growth via lump sum or SIP investments with expense ratio.",
    icon: "📊",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "lumpsum-vs-sip-calculator",
    name: "Lumpsum vs. SIP Calculator",
    description: "Compare investment growth between lump sum and systematic investment plan strategies.",
    icon: "⚖️",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "stock-return-calculator",
    name: "Stock Return Calculator",
    description: "Calculate growth of stock investments based on past or expected returns.",
    icon: "📈",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "cagr-calculator-compound-annual-growth-rate",
    name: "CAGR Calculator (Compound Annual Growth Rate)",
    description: "Determine the annual growth rate of investments over a specific time period.",
    icon: "📊",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "dividend-reinvestment-calculator-drip",
    name: "Dividend Reinvestment Calculator (DRIP)",
    description: "Estimate value of investments with reinvested dividends and compound growth.",
    icon: "🔄",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "irr-calculator-internal-rate-of-return",
    name: "IRR Calculator (Internal Rate of Return)",
    description: "Calculate the internal rate of return for investment projects and cash flows.",
    icon: "📊",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "npv-calculator",
    name: "NPV Calculator (Net Present Value)",
    description: "Calculate the net present value of investment projects with detailed cash flow analysis and financial metrics.",
    icon: "💰",
    category: "finance",
    subcategory: "investments-wealth",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "forex-trading-calculator",
    name: "Forex Trading Calculator",
    description: "Calculate pip values, position sizes, and risk management for forex trading.",
    icon: "💱",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "crypto-profit-calculator",
    name: "Crypto Profit Calculator",
    description: "Calculate profits, losses, and returns from cryptocurrency investments and trading.",
    icon: "₿",
    category: "finance",
    subcategory: "investments-wealth",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Finance Tools - Taxes & Accounting
  {
    id: "capital-gains-tax-calculator",
    name: "Capital Gains Tax Calculator",
    description: "Calculate tax on capital gains from investments, property, and asset sales.",
    icon: "🧾",
    category: "finance",
    subcategory: "taxes-accounting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "gst-calculator-tax-add-remove",
    name: "GST Calculator",
    description: "Add or remove GST (Goods and Services Tax) from prices with different tax rates.",
    icon: "🧾",
    category: "finance",
    subcategory: "taxes-accounting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "discount-calculator-percentage-off",
    name: "Discount Calculator",
    description: "Calculate discounts, final prices, and savings from original price and percentage off.",
    icon: "🏷️",
    category: "finance",
    subcategory: "taxes-accounting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "currency-converter",
    name: "Currency Converter",
    description: "Convert between global currencies using real-time or sample exchange rates.",
    icon: "💱",   
    category: "finance",
    subcategory: "taxes-accounting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "inflation-adjusted-return-calculator",
    name: "Inflation Adjusted Return Calculator",
    description: "Calculate real returns by adjusting for inflation and purchasing power changes.",
    icon: "📊",
    category: "finance",
    subcategory: "taxes-accounting",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Finance Tools - Retirement & Savings
  {
    id: "retirement-calculator",
    name: "Retirement Calculator",
    description: "Plan your retirement savings and estimate required monthly contributions.",
    icon: "👴",
    category: "finance",
    subcategory: "retirement-savings",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "emergency-fund-calculator",
    name: "Emergency Fund Calculator",
    description: "Calculate how much emergency savings you need based on monthly expenses.",
    icon: "🆘",
    category: "finance",
    subcategory: "retirement-savings",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "pension-calculator",
    name: "Pension Calculator",
    description: "Estimate pension benefits and retirement income from various pension plans.",
    icon: "🏛️",
    category: "finance",
    subcategory: "retirement-savings",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "gratuity-calculator",
    name: "Gratuity Calculator",
    description: "Calculate gratuity amount based on salary, years of service, and employment terms.",
    icon: "💰",
    category: "finance",
    subcategory: "retirement-savings",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "depreciation-calculator",
    name: "Depreciation Calculator",
    description: "Calculate asset depreciation using different methods for accounting and tax purposes.",
    icon: "📉",
    category: "finance",
    subcategory: "retirement-savings",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Finance Tools - Currency & Crypto
  {
    id: "balance-transfer-calculator",
    name: "Balance Transfer Calculator",
    description: "Calculate savings from transferring credit card balances to lower interest cards.",
    icon: "💳",
    category: "finance",
    subcategory: "currency-crypto",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "afr-calculator-applicable-federal-rate",
    name: "AFR Calculator (Applicable Federal Rate)",
    description: "Calculate applicable federal rates for loans and interest calculations.",
    icon: "🏛️",
    category: "finance",
    subcategory: "currency-crypto",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "apy-calculator-annual-percentage-yield",
    name: "APY Calculator (Annual Percentage Yield)",
    description: "Calculate annual percentage yield for savings accounts and investments.",
    icon: "📊",
    category: "finance",
    subcategory: "currency-crypto",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "cd-calculator-certificate-of-deposit",
    name: "CD Calculator (Certificate of Deposit)",
    description: "Calculate returns on certificate of deposit investments with different terms.",
    icon: "🏦",
    category: "finance",
    subcategory: "currency-crypto",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "credit-score-simulator",
    name: "Credit Score Simulator",
    description: "Simulate how different financial actions affect your credit score.",
    icon: "📊",
    category: "finance",
    subcategory: "currency-crypto",
    ready: false,
    updatedAt: new Date("2025-04-07")
  }
]; 
