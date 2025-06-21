export interface Category {
  name: string;
  slug: string;
  icon?: string;
  lightColor?: string; // Light background color for the category
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  link: string;
  hidden?: boolean;
  comingSoon?: boolean;
  featured?: boolean;
  faqs?: { question: string; answer: string }[];
}

export const categories: Category[] = [
  { name: "All", slug: "all", icon: "🧰", lightColor: "bg-gray-50 dark:bg-gray-800" },
  { name: "Development", slug: "development", icon: "💻", lightColor: "bg-blue-50 dark:bg-blue-900/20" },
  { name: "Finance", slug: "finance", icon: "💰", lightColor: "bg-green-50 dark:bg-green-900/20" },
  // { name: "AI Tools", slug: "ai-tools", icon: "🤖", lightColor: "bg-purple-50 dark:bg-purple-900/20" },
  // { name: "Text Tools", slug: "text-tools", icon: "📝", lightColor: "bg-orange-50 dark:bg-orange-900/20" },
  // { name: "Image Tools", slug: "image-tools", icon: "🖼️", lightColor: "bg-pink-50 dark:bg-pink-900/20" },
  // { name: "Data Tools", slug: "data-tools", icon: "📊", lightColor: "bg-indigo-50 dark:bg-indigo-900/20" },
  // { name: "Network Tools", slug: "network-tools", icon: "🌐", lightColor: "bg-cyan-50 dark:bg-cyan-900/20" },
];

export const tools: Tool[] = [
  // Development Tools
  {
    id: "base64-encoder-decoder-online",
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings.",
    icon: "💻",
    category: "development",
    link: "/base64",
    featured: true
  },
  {
    id: "jwt-debugger-online",
    name: "JWT Debugger",
    description: "Inspect and debug JWT tokens.",
    icon: "💻",
    category: "development",
    link: "/jwt-debugger"
  },
  {
    id: "text-diff-checker-online-tool",
    name: "Text Diff Checker",
    description: "Compare and find differences between two text files or strings with highlighted changes.",
    icon: "📝",
    category: "development",
    link: "/text-diff-checker"
  },
  {
    id: "uuid-generator-online-tool",
    name: "UUID Generator",
    description: "Generate unique identifiers (UUIDs) in various formats for database records and API endpoints.",
    icon: "🆔",
    category: "development",
    link: "/uuid-generator"
  },
  {
    id: "color-converter-hex-rgb-hsl-online",
    name: "Color Converter",
    description: "Convert colors between HEX, RGB, and HSL formats with real-time preview and color picker.",
    icon: "🎨",
    category: "development",
    link: "/color-converter"
  },
  {
    id: "json-formatter-validator-online-tool",
    name: "JSON Formatter & Validator",
    description: "Format, validate, and beautify JSON data with syntax highlighting and error detection.",
    icon: "📋",
    category: "development",
    link: "/json-formatter"
  },
  {
    id: "url-encoder-decoder-online-tool",
    name: "URL Encoder/Decoder",
    description: "Encode and decode URLs, handle special characters, and convert between URL-safe formats.",
    icon: "🔗",
    category: "development",
    link: "/url-encoder"
  },
  {
    id: "hash-generator-md5-sha1-sha256-online",
    name: "Hash Generator",
    description: "Generate cryptographic hashes (MD5, SHA-1, SHA-256, SHA-512) for data integrity and security.",
    icon: "🔐",
    category: "development",
    link: "/hash-generator"
  },

  // Finance Tools - Loans & Debt
  {
    id: "personal-loan-calculator-online",
    name: "Personal Loan Calculator",
    description: "Estimate EMIs, total interest, and repayment schedule for personal loans with detailed breakdown.",
    icon: "💳",
    category: "finance",
    link: "/personal-loan-calculator"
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
    link: "/student-loan-calculator"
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
  },

  // More tools can be added following the same pattern
];

// Helper function to get tool by ID
export function getToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id);
}

// Helper function to get all tool IDs for static generation
export function getAllToolIds(): string[] {
  return tools.filter(tool => !tool.comingSoon).map(tool => tool.id);
}