export const capitalGainsTaxCalculatorFAQs = [
  {
    question: "What is capital gains tax?",
    answer: "Capital gains tax is a levy on profits from selling assets that increased in value. It applies to investments like stocks, bonds, real estate (not your primary home), and collectibles. You only pay tax on the gain (sale price minus purchase price and expenses)."
  },
  {
    question: "How are capital gains calculated?",
    answer: "Capital Gain = Sale Price - (Purchase Price + Improvement Costs + Selling Expenses). For investments, use the sale proceeds minus your cost basis (purchase price plus adjustments like reinvested dividends)."
  },
  {
    question: "What's the difference between short-term and long-term capital gains?",
    answer: "Short-term gains apply to assets held ≤1 year and are taxed as ordinary income (10%-37%). Long-term gains apply to assets held >1 year with preferential rates (0%, 15%, or 20% based on income)."
  },
  {
    question: "What are the 2023 capital gains tax rates?",
    answer: "Long-term rates: 0% ($0-$44,625 single), 15% ($44,626-$492,300), 20% ($492,301+). Short-term gains use ordinary income brackets. High earners may pay an additional 3.8% Net Investment Income Tax."
  },
  {
    question: "How does the calculator determine my tax rate?",
    answer: "The calculator uses your filing status, taxable income (including the gain), and holding period to apply the correct rates. It accounts for the progressive tax brackets and the NIIT if applicable."
  },
  {
    question: "What is cost basis?",
    answer: "Cost basis is your original investment including purchase price, commissions, and improvements (for property). It's subtracted from sale price to determine gain. Missing records? You may need to reconstruct or use default basis methods."
  },
  {
    question: "How are reinvested dividends handled?",
    answer: "Reinvested dividends increase your cost basis in the investment. Each reinvestment is treated as a new purchase at that day's price, reducing your eventual capital gain."
  },
  {
    question: "What is the wash sale rule?",
    answer: "If you sell a security at a loss and buy substantially identical securities within 30 days before/after the sale, the loss is disallowed. The calculator flags potential wash sales to prevent incorrect loss claims."
  },
  {
    question: "How does the calculator handle multiple lots?",
    answer: "When you specify multiple purchase dates/prices, the calculator can use FIFO (First-In-First-Out), LIFO, or specific identification methods to determine which shares were sold and their corresponding gains."
  },
  {
    question: "What is the primary home exclusion?",
    answer: "Single filers can exclude $250,000 ($500,000 married) of capital gains on primary home sales if you owned and lived in it 2 of last 5 years. The calculator automatically applies this when you mark a property as your primary residence."
  },
  {
    question: "How are capital losses treated?",
    answer: "Losses first offset gains dollar-for-dollar. If losses exceed gains, you can deduct $3,000 annually ($1,500 if married filing separately) against ordinary income, carrying forward remaining losses indefinitely."
  },
  {
    question: "What's the difference between realized and unrealized gains?",
    answer: "Realized gains occur when you actually sell an asset and are taxable. Unrealized gains are paper profits on unsold assets and aren't taxed. The calculator only considers realized gains from actual sales."
  },
  {
    question: "How does the calculator handle state taxes?",
    answer: "When you select your state, the calculator adds applicable state capital gains taxes. Rates vary (e.g., 0% in TX/FL, up to 13.3% in CA). Some states don't differentiate between short/long-term gains."
  },
  {
    question: "What is the Net Investment Income Tax (NIIT)?",
    answer: "A 3.8% surtax on investment income (including capital gains) for high earners (>$200k single/$250k married). The calculator automatically applies NIIT when your modified AGI exceeds these thresholds."
  },
  {
    question: "How are collectibles taxed?",
    answer: "Gains on collectibles (art, coins, metals) are taxed at a maximum 28% rate, even if held long-term. The calculator applies this special rate when you classify an asset as a collectible."
  },
  {
    question: "What is the step-up in basis at death?",
    answer: "Heirs receive assets with basis equal to fair market value at date of death, eliminating unrealized gains. The calculator can model inheritance scenarios using stepped-up basis when this option is selected."
  },
  {
    question: "How does the calculator handle 1031 exchanges?",
    answer: "For real estate investors, the calculator can defer taxes on like-kind exchanges by rolling the original basis into the new property. You must identify the replacement property within 45 days and complete the exchange within 180 days."
  },
  {
    question: "What are capital gain distributions from mutual funds?",
    answer: "Year-end distributions of fund's internal gains that are taxable to you even if you didn't sell shares. The calculator treats these as long-term gains and adds them to your total taxable amount."
  },
  {
    question: "How does the calculator handle employee stock options?",
    answer: "For ISOs, the calculator tracks bargain element (difference between exercise price and FMV) for AMT. For NSOs, it includes the spread at exercise as ordinary income before tracking subsequent gains."
  },
  {
    question: "What is the Medicare surtax on capital gains?",
    answer: "High earners (>$200k single/$250k married) pay an additional 3.8% NIIT on capital gains. The calculator automatically includes this when your modified AGI exceeds the thresholds."
  },
  {
    question: "How are capital gains taxed in retirement accounts?",
    answer: "No capital gains tax applies within traditional IRAs/401(k)s - withdrawals are taxed as ordinary income. Roth accounts are tax-free if rules are followed. The calculator excludes retirement account transactions unless withdrawn."
  },
  {
    question: "What is the difference between capital gains and ordinary income?",
    answer: "Capital gains come from asset sales and have preferential rates. Ordinary income (wages, interest) uses higher regular brackets. The calculator separates these for accurate tax calculations."
  },
  {
    question: "How does the calculator handle cryptocurrency?",
    answer: "Crypto is treated as property - sales trigger capital gains. The calculator tracks purchase price (basis), sale price, and holding period. It can handle complex scenarios like mining income or forks."
  },
  {
    question: "What is the qualified small business stock exclusion?",
    answer: "Section 1202 allows excluding 50%-100% of gains from certain small business stock held >5 years. The calculator applies this exclusion when you specify QSBS eligibility."
  },
  {
    question: "How are capital gains taxed for trusts?",
    answer: "Trusts reach the top 20% long-term rate at just $14,650 of taxable income (2023). The calculator has a separate mode for trust taxation with these compressed brackets."
  },
  {
    question: "What is the kiddie tax?",
    answer: "Unearned income (including capital gains) over $2,500 for children under 19 (or 24 if students) is taxed at trust rates. The calculator applies these special rules when you indicate the taxpayer is subject to kiddie tax."
  },
  {
    question: "How does the calculator handle installment sales?",
    answer: "For property sales where payments are received over multiple years, the calculator spreads the gain proportionally each year. It tracks remaining basis and recalculates each year's taxable portion."
  },
  {
    question: "What is the difference between federal and state capital gains taxes?",
    answer: "Federal taxes have preferential long-term rates and the NIIT. Some states tax all gains as ordinary income, some have their own rates, and some have no income tax. The calculator accounts for all scenarios."
  },
  {
    question: "How are capital gains taxed for non-resident aliens?",
    answer: "NRAs generally pay a flat 30% (or treaty rate) on US-sourced capital gains, except for real property taxed under FIRPTA. The calculator has a NRA mode with these special rules."
  },
  {
    question: "What is the Medicare surtax on capital gains?",
    answer: "High earners (>$200k single/$250k married) pay an additional 3.8% NIIT on capital gains. The calculator automatically includes this when your modified AGI exceeds the thresholds."
  },
  {
    question: "How does the calculator handle capital loss carryforwards?",
    answer: "You can input prior-year unused losses, which the calculator applies to offset current gains before using the $3,000 ordinary income deduction. It tracks remaining carryforwards for future years."
  },
  {
    question: "What is the difference between Section 1256 contracts and other investments?",
    answer: "Futures, broad-based options, and Section 1256 contracts get 60% long-term/40% short-term treatment regardless of holding period. The calculator automatically applies this blended rate when these assets are selected."
  },
  {
    question: "How does the calculator handle REIT investments?",
    answer: "REIT dividends are often non-qualified (taxed as ordinary income), while capital gains from REIT sales follow standard rules. The calculator separates these components for accurate taxation."
  },
  {
    question: "What is the qualified dividend tax rate?",
    answer: "Qualified dividends receive the same 0%/15%/20% rates as long-term capital gains. The calculator checks holding period requirements (61+ days for common stock) to determine qualification."
  },
  {
    question: "How does the calculator handle foreign tax credits?",
    answer: "When you pay foreign capital gains taxes, the calculator applies FTCs to avoid double taxation. It limits credits to the lesser of foreign taxes paid or the US tax on that income."
  },
  {
    question: "What is the difference between direct and indirect real estate investments?",
    answer: "Direct property sales can use 1031 exchanges or primary residence exclusions. REIT/real estate fund investments are treated as securities. The calculator has separate modes for each type."
  },
  {
    question: "How does the calculator handle AMT (Alternative Minimum Tax)?",
    answer: "For incentive stock options or large capital gains, the calculator runs parallel AMT calculations and shows whether you'll owe AMT (which disallows some deductions and has its own rates)."
  },
  {
    question: "What is the capital gains treatment for precious metals?",
    answer: "Gold, silver, etc. are collectibles taxed at maximum 28% long-term rate. The calculator applies this rate when you classify the asset as precious metals."
  },
  {
    question: "How does the calculator handle inherited assets?",
    answer: "When you select 'inherited', the calculator uses stepped-up basis (FMV at death). For inherited IRAs, it tracks taxable distributions separately from capital gains."
  },
  {
    question: "What is the difference between short-against-the-box and outright sales?",
    answer: "Short sales are taxed when positions close, not when opened. The calculator tracks the holding period from acquisition to closing for proper rate determination."
  },
  {
    question: "How does the calculator handle partnership interests?",
    answer: "Partnership capital gains flow through to partners. The calculator can allocate gains based on ownership percentage and track each partner's basis adjustments over time."
  },
  {
    question: "What is the capital gains treatment for cryptocurrency staking rewards?",
    answer: "Staking rewards are ordinary income when received. When later sold, they're capital gains based on FMV at receipt vs sale price. The calculator tracks both events separately."
  },
  {
    question: "How does the calculator handle tax-loss harvesting?",
    answer: "You can model selling losers to offset gains. The calculator shows the net tax impact and warns about wash sales. It optimizes which lots to sell for maximum benefit."
  },
  {
    question: "What is the difference between covered and non-covered securities?",
    answer: "Brokers report cost basis for covered securities (acquired after 2011-2014). For non-covered, you must track basis yourself. The calculator helps reconstruct basis for older investments."
  },
  {
    question: "How does the calculator handle margin interest?",
    answer: "Margin interest may be deductible against investment income. The calculator factors this in when you enter interest expenses, subject to the investment interest expense limitations."
  },
  {
    question: "What is the capital gains treatment for Opportunity Zone investments?",
    answer: "OZ investments can defer and reduce capital gains if held long enough. The calculator models the 5/7/10-year benefits when you specify OZ investment details."
  },
  {
    question: "How does the calculator handle ESPP (Employee Stock Purchase Plan) sales?",
    answer: "ESPPs have bargain elements taxed as ordinary income and subsequent gains as capital gains. The calculator separates these components and tracks qualifying dispositions for preferential treatment."
  },
  {
    question: "What is the capital gains treatment for home office depreciation?",
    answer: "Depreciation recapture (up to 25% rate) applies when selling a home where you claimed home office deductions. The calculator tracks this separately from the primary residence exclusion."
  },
  {
    question: "How does the calculator handle Roth conversions?",
    answer: "Roth conversions are taxable as ordinary income in the conversion year. The calculator shows the tax impact and helps determine optimal conversion amounts considering capital gains."
  }
];