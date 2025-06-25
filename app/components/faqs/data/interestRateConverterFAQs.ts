export const interestRateConverterFAQs = [
  {
    question: "What is an interest rate converter?",
    answer: "An interest rate converter is a tool that converts between different interest rate formats like nominal rates, effective annual rates (EAR), periodic rates, and continuous compounding rates. It helps in financial planning, loan comparisons, and investment analysis."
  },
  {
    question: "What's the difference between nominal and effective interest rates?",
    answer: "Nominal rate is the stated annual rate (like 12% APR). Effective rate accounts for compounding frequency - the actual rate you earn or pay. For example, 12% APR compounded monthly = 12.68% effective annual rate. The effective rate is always higher than the nominal rate when compounding occurs more than once per year."
  },
  {
    question: "How do I convert nominal rate to effective annual rate?",
    answer: "Use the formula: EAR = (1 + r/n)^n - 1, where r = nominal rate (as decimal), n = compounding periods per year. For example, 12% APR compounded monthly: EAR = (1 + 0.12/12)^12 - 1 = 12.68%. This shows the true annual cost or return."
  },
  {
    question: "How do I convert effective annual rate to nominal rate?",
    answer: "Use the formula: Nominal Rate = n × [(1 + EAR)^(1/n) - 1], where n = compounding periods per year. For example, 12.68% EAR with monthly compounding: Nominal = 12 × [(1 + 0.1268)^(1/12) - 1] = 12%."
  },
  {
    question: "What is continuous compounding?",
    answer: "Continuous compounding assumes interest is compounded infinitely often. Formula: EAR = e^r - 1, where e ≈ 2.71828 and r = nominal rate. For example, 10% nominal rate with continuous compounding: EAR = e^0.10 - 1 = 10.52%. This is the theoretical maximum effective rate."
  },
  {
    question: "How do I convert between different compounding frequencies?",
    answer: "First convert to effective annual rate, then to the new frequency. For example, 8% quarterly to monthly: 1) EAR = (1 + 0.08/4)^4 - 1 = 8.24%, 2) Monthly rate = (1 + 0.0824)^(1/12) - 1 = 0.66%, 3) Nominal monthly = 0.66% × 12 = 7.92%."
  },
  {
    question: "What are common compounding frequencies?",
    answer: "Common frequencies: Annual (1x/year), Semi-annual (2x/year), Quarterly (4x/year), Monthly (12x/year), Weekly (52x/year), Daily (365x/year), Continuous (infinite). More frequent compounding means higher effective rates."
  },
  {
    question: "How do I compare loans with different compounding?",
    answer: "Convert all rates to effective annual rates (EAR) for fair comparison. For example, 10% APR compounded monthly vs 10.5% APR compounded annually: 10% monthly = 10.47% EAR, 10.5% annual = 10.5% EAR. The annual rate is slightly better."
  },
  {
    question: "What is the annual percentage rate (APR)?",
    answer: "APR is the nominal annual rate that includes some fees but not all costs. It's required by law for consumer loans and credit cards. APR doesn't account for compounding frequency, so effective rates may differ significantly from APR."
  },
  {
    question: "What is the annual percentage yield (APY)?",
    answer: "APY is the effective annual rate that accounts for compounding. It shows the actual return on savings accounts and investments. APY is always equal to or greater than the nominal rate, depending on compounding frequency."
  },
  {
    question: "How do I convert simple interest to compound interest?",
    answer: "Simple interest doesn't compound, so it's already an effective rate. To compare with compound interest, calculate the equivalent compound rate. For example, 10% simple interest = 10% effective annual rate (no compounding)."
  },
  {
    question: "What are periodic rates?",
    answer: "Periodic rates are rates for specific time periods (monthly, quarterly, etc.). To convert nominal annual rate to periodic: Periodic Rate = Nominal Rate ÷ Number of periods. For example, 12% APR to monthly: 12% ÷ 12 = 1% per month."
  },
  {
    question: "How do I calculate equivalent rates for different time periods?",
    answer: "Use the formula: (1 + r1)^n1 = (1 + r2)^n2, where r1, r2 are rates and n1, n2 are time periods. For example, 1% monthly to quarterly: (1 + 0.01)^3 = (1 + r)^1, so r = 3.03% quarterly."
  },
  {
    question: "What are some common interest rate conversion shortcuts?",
    answer: "Quick approximations: Monthly to annual: multiply by 12 (nominal), Daily to annual: multiply by 365 (nominal). For effective rates, use the exact formulas. Rule of 72: divide 72 by rate to estimate doubling time."
  },
  {
    question: "How do I convert rates for international comparisons?",
    answer: "Convert all rates to effective annual rates in the same currency. Consider exchange rate risk and inflation differences. For example, 5% USD vs 3% EUR: convert both to effective rates, then consider currency appreciation/depreciation."
  },
  {
    question: "What are the limitations of interest rate conversions?",
    answer: "Conversions assume constant rates, ignore fees and charges, don't account for inflation, and may not reflect actual market conditions. Always read loan terms carefully and consider total cost, not just the interest rate."
  }
]; 