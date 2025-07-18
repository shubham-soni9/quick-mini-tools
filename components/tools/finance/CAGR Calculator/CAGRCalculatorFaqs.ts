export const cagrCalculatorFAQs = [
    {
      question: "What is CAGR?",
      answer: "CAGR (Compound Annual Growth Rate) is the mean annual growth rate of an investment over a specified time period longer than one year. It represents a smoothed annualized return that eliminates the volatility of periodic returns."
    },
    {
      question: "How is CAGR calculated?",
      answer: "CAGR = (Ending Value / Beginning Value)^(1/n) - 1, where n is the number of years. Example: $10,000 growing to $16,000 over 3 years has CAGR = (16,000/10,000)^(1/3)-1 = 16.96%."
    },
    {
      question: "Why use CAGR instead of average returns?",
      answer: "CAGR accounts for compounding effects while simple averages don't. It shows the consistent annual growth rate needed to go from beginning to ending value, making it better for comparing investments."
    },
    {
      question: "What's the difference between CAGR and annualized return?",
      answer: "They're essentially the same. Both measure geometric average growth accounting for compounding. CAGR specifically refers to the calculation over multi-year periods."
    },
    {
      question: "Can CAGR be negative?",
      answer: "Yes, negative CAGR indicates an investment lost value over the period. For example, $10,000 dropping to $7,000 over 2 years has CAGR = -16.33%."
    },
    {
      question: "How does the calculator handle partial years?",
      answer: "Convert partial years to decimals (e.g., 3 years 6 months = 3.5). The formula remains the same: CAGR = (EV/BV)^(1/n)-1 where n is in years (can be fractional)."
    },
    {
      question: "What are the limitations of CAGR?",
      answer: "CAGR doesn't show volatility - two investments with same CAGR may have very different risk. It also assumes smooth growth and ignores cash flows during the period."
    },
    {
      question: "How is CAGR different from absolute return?",
      answer: "Absolute return shows total percentage change (e.g., +60%), while CAGR shows annualized growth rate (e.g., 16.96% annually). CAGR is better for comparing different time periods."
    },
    {
      question: "What's a good CAGR for investments?",
      answer: "Historically, 7-10% CAGR is good for stocks long-term. 15%+ is exceptional. Context matters - compare to relevant benchmarks (S&P 500 averages ~10% CAGR since 1926)."
    },
    {
      question: "How do I calculate CAGR for monthly data?",
      answer: "First convert months to years (n = total months ÷ 12). Then use standard CAGR formula. Example: 18 months = 1.5 years; $5,000 to $6,500 gives CAGR = (6,500/5,000)^(1/1.5)-1 = 18.56%."
    },
    {
      question: "Can I use CAGR for declining values?",
      answer: "Yes, CAGR works for depreciation too. Example: A car's value dropping from $30,000 to $18,000 over 4 years has CAGR = -13.40%, showing its annual depreciation rate."
    },
    {
      question: "How does the calculator handle multiple cash flows?",
      answer: "For multiple investments/withdrawals, use XIRR (extended internal rate of return) instead. Our calculator has a separate XIRR mode for irregular cash flows."
    },
    {
      question: "What's the Rule of 72 in relation to CAGR?",
      answer: "Rule of 72 estimates doubling time: 72 ÷ CAGR ≈ years to double. At 8% CAGR, money doubles in ~9 years (72 ÷ 8 = 9). Works for quick mental estimates."
    },
    {
      question: "How is CAGR used in business?",
      answer: "Businesses use CAGR to analyze: revenue growth, customer acquisition rates, market expansion, profit margin improvement, and other KPI growth over time."
    },
    {
      question: "What's the difference between CAGR and rolling returns?",
      answer: "CAGR gives one growth rate for the entire period. Rolling returns show CAGRs for all possible sub-periods within that timeframe, better revealing volatility."
    },
    {
      question: "How accurate is CAGR?",
      answer: "CAGR is mathematically precise for the given inputs, but doesn't reflect actual year-to-year fluctuations. It's an idealized growth rate assuming steady compounding."
    },
    {
      question: "Can CAGR exceed 100%?",
      answer: "Yes, for extremely high growth. Example: $1,000 to $15,000 in 3 years has CAGR = 146.97%. This means the investment more than doubles every year on average."
    },
    {
      question: "How do I calculate future value using CAGR?",
      answer: "Future Value = Present Value × (1 + CAGR)^n. Example: $10,000 at 7% CAGR for 5 years = $10,000 × (1.07)^5 = $14,025.52."
    },
    {
      question: "What's the difference between CAGR and IRR?",
      answer: "CAGR assumes single initial investment, no additions/withdrawals. IRR (Internal Rate of Return) handles multiple cash flows. For single investments, CAGR = IRR."
    },
    {
      question: "How does inflation affect CAGR?",
      answer: "Nominal CAGR includes inflation. For real CAGR: [(1+nominal CAGR)/(1+inflation rate)]-1. Example: 8% CAGR with 2% inflation = real CAGR of 5.88%."
    },
    {
      question: "What's the CAGR formula in Excel?",
      answer: "= (EV/BV)^(1/n)-1 or use RRI function: =RRI(n,BV,EV). Our calculator replicates these Excel functions with additional visualization tools."
    },
    {
      question: "How is CAGR used in mutual fund analysis?",
      answer: "Funds advertise CAGR for 3/5/10-year periods to show long-term performance. Compare funds with similar objectives using same-period CAGRs."
    },
    {
      question: "What's the difference between forward and trailing CAGR?",
      answer: "Trailing CAGR looks backward at historical growth. Forward CAGR projects future growth based on assumptions. Our calculator can model both scenarios."
    },
    {
      question: "How do dividends affect CAGR?",
      answer: "For total return CAGR, include reinvested dividends in Ending Value. Price-only CAGR ignores dividends. Always specify which you're calculating for accurate comparisons."
    },
    {
      question: "What's a good CAGR for startups?",
      answer: "Successful startups often show 100-200%+ CAGR in early years, slowing to 30-50% as they mature. Compare to industry benchmarks - SaaS companies average ~30% CAGR."
    },
    {
      question: "How does the calculator handle stock splits?",
      answer: "Adjust all historical prices for splits before calculating CAGR. Our calculator has a split-adjustment tool to maintain accurate basis calculations."
    },
    {
      question: "What's the difference between CAGR and annualized volatility?",
      answer: "CAGR shows average growth, while volatility measures how much returns fluctuate around that average. Both are important - high CAGR with high volatility may be risky."
    },
    {
      question: "How is CAGR used in real estate?",
      answer: "Real estate investors use CAGR to compare: property appreciation rates, rental income growth, REIT performance, and portfolio growth across different markets."
    },
    {
      question: "What's the difference between geometric and arithmetic mean?",
      answer: "CAGR is geometric mean (accounts for compounding). Arithmetic mean sums returns ÷ years (overstates growth). For volatile investments, arithmetic mean > geometric mean."
    },
    {
      question: "How do I annualize quarterly growth rates?",
      answer: "Convert quarterly to CAGR: [(1+q1)×(1+q2)×(1+q3)×(1+q4)]^(1/4)-1. Our calculator can convert between periodic and annualized growth rates automatically."
    },
    {
      question: "What's the CAGR of the S&P 500?",
      answer: "Historically, S&P 500 CAGR is ~10% (1926-present). Recent 20-year CAGR (2003-2023) is ~9.5%. These figures include reinvested dividends."
    },
    {
      question: "How does the calculator handle currency effects?",
      answer: "For foreign investments, first convert all values to one currency using historical exchange rates, then calculate CAGR. Our tool can model currency impacts separately."
    },
    {
      question: "What's the difference between CAGR and ROI?",
      answer: "ROI shows total return (e.g., +150%), while CAGR shows annualized growth rate (e.g., 20% per year). ROI is better for single periods, CAGR for multi-year comparisons."
    },
    {
      question: "How is CAGR used in marketing analytics?",
      answer: "Marketers track CAGR for: customer base growth, revenue per user, campaign ROI, market share gains, and other KPIs to measure strategy effectiveness over time."
    },
    {
      question: "What's a good CAGR for a portfolio?",
      answer: "A well-diversified portfolio might target 7-10% CAGR long-term. Compare to your benchmarks - the 60/40 stock/bond portfolio has averaged ~8.5% CAGR historically."
    },
    {
      question: "How does the calculator handle negative starting/ending values?",
      answer: "CAGR can't be calculated for negative values. Our calculator flags this error and suggests alternative metrics like absolute return for such cases."
    },
    {
      question: "What's the difference between CAGR and total return?",
      answer: "Total return shows cumulative gain (e.g., +250%). CAGR expresses this as annualized rate (e.g., 12% per year). Both useful - total return for magnitude, CAGR for comparison."
    },
    {
      question: "How is CAGR used in economic indicators?",
      answer: "Economists calculate CAGR for: GDP growth, industry expansion, inflation rates, demographic changes, and other macroeconomic trends over multi-year periods."
    },
    {
      question: "What's the CAGR formula for monthly returns?",
      answer: "Convert monthly to annual CAGR: (End Value/Beg Value)^(12/n)-1, where n is total months. Example: $1,000 to $1,200 in 15 months: (1200/1000)^(12/15)-1 = 15.83%."
    },
    {
      question: "How does the calculator handle missing data points?",
      answer: "CAGR requires beginning and ending values only. For missing interim data, our calculator can estimate periodic returns or show range-based CAGRs with confidence intervals."
    },
    {
      question: "What's the difference between CAGR and logarithmic returns?",
      answer: "Both measure compound growth. Logarithmic returns are additive across periods while CAGR is geometric. For small returns, they're similar; diverge for large fluctuations."
    },
    {
      question: "How is CAGR used in personal finance?",
      answer: "Individuals use CAGR to track: investment portfolio growth, retirement account performance, wealth accumulation, debt payoff progress, and savings goal achievement."
    },
    {
      question: "What's a good CAGR for cryptocurrency?",
      answer: "Cryptos have shown extreme CAGRs (Bitcoin ~200% since 2010) but with high volatility. More established coins may settle to 20-50% CAGRs long-term, still above traditional assets."
    },
    {
      question: "How does the calculator handle dividend reinvestment?",
      answer: "Include reinvested dividends in Ending Value for total return CAGR. Our calculator has a DRIP mode that automatically compounds dividends at payment dates."
    },
    {
      question: "What's the difference between CAGR and Sharpe ratio?",
      answer: "CAGR measures growth, Sharpe ratio measures risk-adjusted return (CAGR minus risk-free rate, divided by volatility). Both useful - CAGR for growth, Sharpe for efficiency."
    },
    {
      question: "How is CAGR used in private equity?",
      answer: "PE firms use CAGR to evaluate: portfolio company growth, fund performance, exit multiples, and compare deals. Strong PE funds target 20-30%+ CAGRs."
    },
    {
      question: "What's the CAGR of gold as an investment?",
      answer: "Gold's 50-year CAGR (1973-2023) is ~7.5%. Recent 20-year CAGR is ~8.3%. Unlike stocks, gold's CAGR comes entirely from price appreciation (no dividends)."
    },
    {
      question: "How does the calculator handle fees and expenses?",
      answer: "Subtract all fees from Ending Value before calculating CAGR. Our tool has an expense adjustment feature that accounts for management fees, transaction costs, etc."
    },
    {
      question: "What's the difference between CAGR and maximum drawdown?",
      answer: "CAGR shows average growth, max drawdown shows worst peak-to-trough decline. Together they indicate both return potential and risk - high CAGR with low drawdown is ideal."
    },
    {
      question: "How is CAGR used in venture capital?",
      answer: "VCs use CAGR to evaluate: startup revenue growth, portfolio company valuations, fund returns, and compare investment stages (seed vs late-stage typically have different CAGRs)."
    },
    {
      question: "What's the best way to use this CAGR calculator?",
      answer: "1) Input beginning/ending values and period 2) Compare multiple investments 3) Model future growth 4) Adjust for inflation/fees 5) Benchmark against alternatives 6) Track progress over time."
    }
  ];