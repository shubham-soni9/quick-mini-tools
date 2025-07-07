export const npvCalculatorFAQs = [
  {
    question: "What is NPV (Net Present Value)?",
    answer: "NPV is a financial metric that calculates the present value of all future cash flows from an investment, minus the initial investment cost. It helps determine whether an investment is profitable by considering the time value of money. A positive NPV indicates the investment is expected to generate value, while a negative NPV suggests it may not meet the required return threshold."
  },
  {
    question: "How is NPV calculated?",
    answer: "NPV is calculated using the formula: NPV = -Initial Investment + Σ(Cash Flow / (1 + Discount Rate)^n) where n is the time period. The calculator discounts all future cash flows to their present value using the specified discount rate, then subtracts the initial investment. This accounts for the time value of money, recognizing that a dollar today is worth more than a dollar in the future."
  },
  {
    question: "What is the discount rate and how do I choose it?",
    answer: "The discount rate represents the required rate of return or cost of capital for the investment. Common approaches include using the company's weighted average cost of capital (WACC), risk-adjusted rates for specific projects, or market-based rates. The discount rate should reflect the opportunity cost of investing in this project versus alternative investments, accounting for risk and inflation."
  },
  {
    question: "What does a positive NPV mean?",
    answer: "A positive NPV indicates that the investment is expected to create value and generate returns above the cost of capital. The investment is generally considered acceptable, with higher positive NPV values indicating better investment opportunities. Positive NPV provides a margin of safety for estimation errors and suggests the project should be pursued."
  },
  {
    question: "What does a negative NPV mean?",
    answer: "A negative NPV suggests that the investment is expected to destroy value and generate returns below the cost of capital. The project should generally be rejected, though it may indicate the need for restructuring or exploring alternative investment options. Negative NPV means the investment doesn't meet the required return threshold."
  },
  {
    question: "How does NPV compare to other investment metrics?",
    answer: "NPV provides an absolute measure of value creation in currency terms, unlike IRR (percentage return) or payback period (time to recover investment). NPV considers all cash flows over the project's life and the time value of money, making it more comprehensive than payback period. NPV is generally preferred for mutually exclusive projects, while IRR is useful for ranking independent projects."
  },
  {
    question: "What is the Internal Rate of Return (IRR)?",
    answer: "IRR is the discount rate that makes the NPV equal to zero. It represents the annualized rate of return expected from the investment. While NPV measures absolute value creation, IRR measures relative return as a percentage. IRR is useful for comparing projects of different sizes, but NPV is often preferred for decision-making due to its direct interpretation in currency terms."
  },
  {
    question: "What is the Payback Period?",
    answer: "Payback period is the time required for the cumulative cash flows to equal the initial investment. It measures how quickly the investment will be recovered. While simple to understand, payback period doesn't consider the time value of money or cash flows beyond the payback period. NPV provides a more comprehensive evaluation by considering all cash flows and their timing."
  },
  {
    question: "What is the Profitability Index?",
    answer: "Profitability Index (PI) is the ratio of the present value of future cash flows to the initial investment. It measures relative value creation per dollar invested. PI = (NPV + Initial Investment) / Initial Investment. A PI greater than 1 indicates a positive NPV, while PI less than 1 indicates a negative NPV. PI is useful for ranking projects when capital is limited."
  },
  {
    question: "How accurate are NPV calculations?",
    answer: "NPV accuracy depends on the quality of cash flow estimates and the appropriateness of the discount rate. The calculation itself is mathematically precise, but the inputs (future cash flows, discount rate) involve uncertainty and estimation. Sensitivity analysis helps assess how changes in key assumptions affect NPV results, providing insight into the robustness of the investment decision."
  },
  {
    question: "What are the limitations of NPV analysis?",
    answer: "NPV limitations include: reliance on accurate cash flow projections, difficulty in estimating appropriate discount rates, assumption of perfect capital markets, and potential for manipulation through optimistic projections. NPV also doesn't consider strategic value, flexibility options, or qualitative factors that may affect investment decisions. It should be used alongside other analysis methods."
  },
  {
    question: "How do I handle inflation in NPV calculations?",
    answer: "Inflation can be handled in two ways: 1) Use nominal cash flows with nominal discount rates, or 2) Use real cash flows (adjusted for inflation) with real discount rates. The key is consistency - if cash flows include inflation, the discount rate should also include inflation expectations. Real analysis (excluding inflation) is often preferred for long-term projects as it's easier to estimate real growth rates."
  },
  {
    question: "What is sensitivity analysis in NPV?",
    answer: "Sensitivity analysis tests how changes in key variables (discount rate, cash flows, project duration) affect NPV results. It helps identify critical assumptions and assess investment risk. By varying one variable at a time while holding others constant, you can see which factors most significantly impact NPV and understand the investment's vulnerability to estimation errors."
  },
  {
    question: "How do I calculate NPV for projects with different durations?",
    answer: "When comparing projects with different durations, you can use equivalent annual NPV or extend shorter projects to match longer ones using replacement assumptions. Alternatively, use the NPV directly if the projects are independent, or consider the project with the higher NPV if they're mutually exclusive. The key is ensuring consistent time horizons for comparison."
  },
  {
    question: "What is terminal value in NPV calculations?",
    answer: "Terminal value represents the value of cash flows beyond the explicit forecast period. It can be calculated using perpetuity growth models, exit multiples, or salvage value approaches. Terminal value is important for long-term projects as it can represent a significant portion of total NPV. The calculation should reflect realistic assumptions about long-term growth and market conditions."
  },
  {
    question: "How do I account for risk in NPV analysis?",
    answer: "Risk can be incorporated through: 1) Risk-adjusted discount rates that reflect project-specific risk, 2) Scenario analysis with different cash flow projections, 3) Monte Carlo simulation for probabilistic analysis, 4) Sensitivity analysis to identify critical variables, and 5) Real options analysis for projects with flexibility. The approach depends on the project's complexity and available data."
  }
]; 