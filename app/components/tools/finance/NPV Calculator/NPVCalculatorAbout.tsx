import React from "react";

const NPVCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is NPV Calculator?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              NPV (Net Present Value) Calculator is a sophisticated financial analysis tool that helps investors, business professionals, and financial analysts evaluate the profitability and viability of investment projects, business ventures, and capital expenditure decisions. This comprehensive tool calculates the present value of future cash flows, accounting for the time value of money and providing critical insights for investment decision-making. Our NPV Calculator offers advanced features including detailed cash flow analysis, sensitivity testing, and comprehensive financial metrics to support informed investment decisions and strategic planning.
            </p>

            <h4 className="text-xl font-semibold mb-3">How NPV Calculation Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              NPV calculation operates on the fundamental principle of the time value of money, which recognizes that a dollar received today is worth more than a dollar received in the future due to its earning potential. The NPV formula discounts all future cash flows (both inflows and outflows) to their present value using a specified discount rate, then sums these present values to determine the net value of the investment. A positive NPV indicates that the investment is expected to generate value above the cost of capital, while a negative NPV suggests the investment may not meet the required return threshold.
            </p>

            <h4 className="text-xl font-semibold mb-3">Key Features and Capabilities</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Comprehensive Cash Flow Analysis</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Our NPV Calculator provides detailed analysis of cash flows over time, allowing you to input multiple periods of cash inflows and outflows. The tool automatically calculates present values and provides year-by-year breakdowns for thorough investment evaluation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Advanced Financial Metrics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Beyond NPV, the calculator provides additional financial metrics including Internal Rate of Return (IRR), Payback Period, Profitability Index, and comprehensive cash flow summaries. These metrics provide multiple perspectives for investment evaluation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Sensitivity Analysis</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The tool includes sensitivity analysis capabilities, allowing you to test how changes in discount rates, cash flows, or project duration affect the NPV. This helps identify key risk factors and understand investment sensitivity to various parameters.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Professional Reporting</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Generate comprehensive investment reports with detailed breakdowns, charts, and analysis summaries. The tool provides professional-quality output suitable for presentations, business plans, and investment proposals.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding NPV Components</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Initial Investment</h5>
                <p className="text-sm text-base-content/70">
                  The initial investment represents the upfront cost required to start the project. This typically includes capital expenditures, working capital requirements, and any other initial costs. The initial investment is usually a negative cash flow at time zero.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Future Cash Flows</h5>
                <p className="text-sm text-base-content/70">
                  Future cash flows include all expected inflows and outflows over the project's life. Positive cash flows typically come from revenues, cost savings, or asset sales, while negative cash flows include operating costs, maintenance, and taxes.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Discount Rate</h5>
                <p className="text-sm text-base-content/70">
                  The discount rate represents the required rate of return or cost of capital. It reflects the opportunity cost of investing in this project versus alternative investments. The discount rate accounts for risk, inflation, and the time value of money.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Project Duration</h5>
                <p className="text-sm text-base-content/70">
                  Project duration defines the time period over which cash flows are analyzed. This should cover the entire economic life of the investment, from initial investment through final cash flows, including any terminal value or salvage value.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">NPV Interpretation and Decision Making</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Positive NPV</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Investment is expected to create value</li>
                  <li>• Projected returns exceed cost of capital</li>
                  <li>• Generally indicates project should be accepted</li>
                  <li>• Higher positive NPV indicates better investment</li>
                  <li>• Provides margin of safety for estimation errors</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Negative NPV</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Investment is expected to destroy value</li>
                  <li>• Projected returns below cost of capital</li>
                  <li>• Generally indicates project should be rejected</li>
                  <li>• May indicate need for project restructuring</li>
                  <li>• Could suggest alternative investment options</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Applications of NPV Analysis</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Capital Budgeting</h5>
                <p className="text-sm text-base-content/70">
                  NPV is widely used in capital budgeting to evaluate major investment projects such as new equipment purchases, facility expansions, technology implementations, and research and development initiatives. It helps organizations allocate capital efficiently among competing projects.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Real Estate Investment</h5>
                <p className="text-sm text-base-content/70">
                  Real estate investors use NPV analysis to evaluate property acquisitions, development projects, and renovation investments. The analysis includes rental income, operating expenses, property appreciation, and eventual sale proceeds over the investment horizon.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Business Valuation</h5>
                <p className="text-sm text-base-content/70">
                  NPV analysis is fundamental to business valuation, particularly in discounted cash flow (DCF) models. It helps determine the present value of a business based on its expected future cash flows, supporting mergers, acquisitions, and investment decisions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Project Management</h5>
                <p className="text-sm text-base-content/70">
                  Project managers use NPV analysis to evaluate project alternatives, assess risk-adjusted returns, and make go/no-go decisions. The analysis helps prioritize projects and allocate resources to maximize organizational value creation.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting NPV Calculations</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cash Flow Estimation</h5>
                <p className="text-sm text-base-content/70">
                  Accurate cash flow estimation is critical for reliable NPV analysis. This includes realistic revenue projections, cost estimates, timing of cash flows, and consideration of market conditions, competition, and economic factors that may affect project performance.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Discount Rate Selection</h5>
                <p className="text-sm text-base-content/70">
                  The choice of discount rate significantly impacts NPV results. Common approaches include using the company's weighted average cost of capital (WACC), risk-adjusted rates for specific projects, or market-based rates reflecting similar investment opportunities.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Project Risk Assessment</h5>
                <p className="text-sm text-base-content/70">
                  Risk assessment involves evaluating the uncertainty of cash flow projections and adjusting the analysis accordingly. This may include scenario analysis, sensitivity testing, and incorporating risk premiums into the discount rate or cash flow estimates.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Economic and Market Conditions</h5>
                <p className="text-sm text-base-content/70">
                  External factors such as inflation, interest rates, economic cycles, and market conditions can significantly impact NPV calculations. These factors should be considered in cash flow projections and discount rate selection for accurate analysis.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">NPV vs Other Investment Metrics</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">NPV vs IRR</h5>
                <p className="text-sm text-base-content/70">
                  NPV provides an absolute measure of value creation in currency terms, while IRR provides a relative measure as a percentage return. NPV is generally preferred for mutually exclusive projects, while IRR is useful for ranking independent projects. NPV handles multiple discount rates better than IRR.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">NPV vs Payback Period</h5>
                <p className="text-sm text-base-content/70">
                  NPV considers the time value of money and all cash flows over the project's life, while payback period only considers the time to recover the initial investment. NPV provides a more comprehensive evaluation, while payback period offers a simple liquidity measure.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">NPV vs Profitability Index</h5>
                <p className="text-sm text-base-content/70">
                  NPV measures absolute value creation, while Profitability Index measures relative value creation per dollar invested. Both consider the time value of money, but NPV is more commonly used for decision-making due to its direct interpretation in currency terms.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Best Practices for NPV Analysis</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cash Flow Estimation</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Use realistic, conservative estimates</li>
                  <li>• Consider all relevant costs and benefits</li>
                  <li>• Account for timing of cash flows</li>
                  <li>• Include working capital requirements</li>
                  <li>• Consider terminal value or salvage value</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Risk Management</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Perform sensitivity analysis</li>
                  <li>• Use scenario planning</li>
                  <li>• Consider multiple discount rates</li>
                  <li>• Account for project-specific risks</li>
                  <li>• Include contingency planning</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common NPV Analysis Mistakes</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Overly Optimistic Projections</h5>
                <p className="text-sm text-base-content/70">
                  One of the most common mistakes is using overly optimistic cash flow projections. This can lead to positive NPV calculations that don't materialize in reality. It's important to use conservative estimates and consider worst-case scenarios in the analysis.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Incorrect Discount Rate</h5>
                <p className="text-sm text-base-content/70">
                  Using an inappropriate discount rate can significantly distort NPV results. The discount rate should reflect the project's risk profile, the company's cost of capital, and alternative investment opportunities. Riskier projects should use higher discount rates.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ignoring Inflation</h5>
                <p className="text-sm text-base-content/70">
                  Failing to account for inflation can lead to inaccurate NPV calculations. Cash flows should be projected in real terms or nominal terms consistently, and the discount rate should be adjusted accordingly to maintain consistency in the analysis.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Incomplete Cash Flow Analysis</h5>
                <p className="text-sm text-base-content/70">
                  Missing important cash flows such as working capital requirements, maintenance costs, or terminal values can lead to incomplete NPV analysis. All relevant cash inflows and outflows should be included for accurate evaluation.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Advanced NPV Analysis Techniques</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Sensitivity Analysis</h5>
                <p className="text-sm text-base-content/70">
                  Sensitivity analysis examines how changes in key variables (discount rate, cash flows, project duration) affect NPV results. This helps identify critical factors and understand the range of possible outcomes, supporting better risk assessment and decision-making.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Scenario Analysis</h5>
                <p className="text-sm text-base-content/70">
                  Scenario analysis evaluates NPV under different future scenarios (optimistic, pessimistic, most likely). This provides a range of possible outcomes and helps assess project viability under various market and economic conditions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Monte Carlo Simulation</h5>
                <p className="text-sm text-base-content/70">
                  Monte Carlo simulation uses probability distributions for input variables to generate thousands of possible NPV outcomes. This provides a comprehensive view of project risk and the probability of achieving different NPV levels.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our NPV Calculator Tool</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our NPV Calculator provides an intuitive, web-based interface for comprehensive investment analysis. Simply enter your initial investment, specify future cash flows for each period, set your discount rate, and click calculate to begin the analysis. The tool will automatically compute NPV, IRR, payback period, and other key financial metrics, providing detailed breakdowns and professional-quality reports for your investment evaluation.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're evaluating capital projects, analyzing real estate investments, assessing business opportunities, or making strategic investment decisions, our NPV Calculator provides the analytical tools you need to make informed financial decisions. The comprehensive analysis and user-friendly interface make it easy to understand investment viability, compare alternatives, and support your financial planning with professional-grade calculations and insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NPVCalculatorAbout; 