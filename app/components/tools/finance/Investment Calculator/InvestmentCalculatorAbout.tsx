import React from "react";

const InvestmentCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Investment Planning?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Investment planning is a systematic approach to building wealth over time through strategic allocation of financial resources. It involves setting clear financial goals, understanding risk tolerance, and creating a structured plan to achieve long-term financial objectives. Unlike simple saving, investment planning focuses on growing your money through various investment vehicles that offer the potential for higher returns, albeit with varying levels of risk.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Power of Compound Interest</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Compound interest is often referred to as the "eighth wonder of the world" by financial experts, and for good reason. It's the process where your investment earnings generate additional earnings over time, creating a snowball effect that can significantly multiply your wealth. The key to maximizing compound interest is starting early and maintaining consistent contributions, as time is the most crucial factor in wealth accumulation.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Investment Returns</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Nominal vs. Real Returns</h5>
                <p className="text-sm text-base-content/70">
                  Nominal returns represent the absolute percentage gain on your investment, while real returns account for inflation. For example, if your investment earns 8% annually but inflation is 3%, your real return is only 5%. Understanding this distinction is crucial for long-term financial planning, as inflation erodes purchasing power over time.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Risk and Return Relationship</h5>
                <p className="text-sm text-base-content/70">
                  Generally, higher potential returns come with higher risk. Conservative investments like government bonds offer lower returns but greater stability, while stocks offer higher potential returns but with increased volatility. Finding the right balance between risk and return is essential for your investment strategy.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Market Volatility</h5>
                <p className="text-sm text-base-content/70">
                  Investment markets experience natural fluctuations over time. Short-term volatility is normal and should not deter long-term investors. Historical data shows that markets tend to recover from downturns and continue growing over extended periods, making time in the market more important than timing the market.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Types of Investment Vehicles</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Stocks and Equities</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Stocks represent ownership in companies and offer the highest potential returns over the long term. They provide capital appreciation and potential dividend income. However, they also carry the highest risk due to market volatility and company-specific factors.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Bonds and Fixed Income</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Bonds are debt securities that pay regular interest and return principal at maturity. They offer more stable returns than stocks but typically lower long-term growth potential. Government bonds are considered safer than corporate bonds.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Mutual Funds</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Mutual funds pool money from multiple investors to invest in a diversified portfolio of stocks, bonds, or other securities. They offer professional management and diversification benefits, making them suitable for investors who prefer not to select individual securities.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Exchange-Traded Funds (ETFs)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  ETFs are similar to mutual funds but trade on stock exchanges like individual stocks. They typically have lower expense ratios and offer broad market exposure. ETFs are popular for passive investing strategies.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Real Estate Investments</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Real estate investments can provide both income through rent and appreciation through property value increases. They offer diversification benefits and can serve as a hedge against inflation, though they require significant capital and management.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Retirement Accounts</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Retirement accounts like 401(k)s, IRAs, and pension plans offer tax advantages for long-term investing. They encourage consistent saving and provide tax-deferred or tax-free growth, making them essential components of retirement planning.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Investment Strategies and Approaches</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Successful investing requires a well-defined strategy that aligns with your financial goals, time horizon, and risk tolerance. Different approaches work for different investors, and understanding these strategies can help you develop a personalized investment plan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Dollar-Cost Averaging</h5>
                  <p className="text-sm text-base-content/70">
                    This strategy involves investing a fixed amount regularly, regardless of market conditions. It reduces the impact of market volatility and can lower the average cost per share over time. This approach is particularly effective for long-term investors.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Value Investing</h5>
                  <p className="text-sm text-base-content/70">
                    Value investors seek stocks that appear undervalued relative to their intrinsic worth. They look for companies with strong fundamentals trading below their perceived value, focusing on long-term growth potential rather than short-term market movements.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Growth Investing</h5>
                  <p className="text-sm text-base-content/70">
                    Growth investors focus on companies with above-average growth potential, even if their current valuations seem high. They prioritize revenue and earnings growth over current profitability, accepting higher risk for potentially higher returns.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Index Investing</h5>
                  <p className="text-sm text-base-content/70">
                    Index investing involves buying funds that track market indices like the S&P 500. This passive approach offers broad diversification, low costs, and typically outperforms most actively managed funds over the long term.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Risk Management in Investment Planning</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Effective risk management is crucial for long-term investment success. Understanding and managing various types of investment risks can help protect your portfolio and improve your chances of achieving your financial goals.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Diversification</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Spread investments across different asset classes</li>
                    <li>• Include various sectors and geographic regions</li>
                    <li>• Balance between stocks, bonds, and other assets</li>
                    <li>• Reduce concentration risk in single investments</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Asset Allocation</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Determine appropriate mix of stocks and bonds</li>
                    <li>• Adjust allocation based on age and risk tolerance</li>
                    <li>• Rebalance portfolio periodically</li>
                    <li>• Consider life stage and financial goals</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tax Considerations in Investment Planning</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Tax implications significantly impact investment returns and should be carefully considered in your investment strategy. Understanding different tax treatments can help you maximize after-tax returns and minimize tax liabilities.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Tax-Advantaged Accounts</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 401(k) and employer-sponsored plans</li>
                    <li>• Traditional and Roth IRAs</li>
                    <li>• Health Savings Accounts (HSAs)</li>
                    <li>• 529 college savings plans</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Tax-Efficient Investing</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Hold investments for long-term capital gains</li>
                    <li>• Use tax-loss harvesting strategies</li>
                    <li>• Consider municipal bonds for tax-free income</li>
                    <li>• Optimize asset location across accounts</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Investment Planning for Different Life Stages</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Investment strategies should evolve as you progress through different life stages. Your financial goals, risk tolerance, and time horizon change over time, requiring adjustments to your investment approach.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Early Career (20s-30s)</h5>
                  <p className="text-sm text-base-content/70">
                    Focus on growth-oriented investments with higher equity allocation. Take advantage of compound interest by starting early. Build emergency funds and pay off high-interest debt before aggressive investing.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Mid-Career (40s-50s)</h5>
                  <p className="text-sm text-base-content/70">
                    Balance growth with stability, gradually increasing bond allocation. Maximize retirement account contributions. Consider college funding for children and long-term care insurance.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Pre-Retirement (50s-60s)</h5>
                  <p className="text-sm text-base-content/70">
                    Shift toward more conservative investments to preserve capital. Focus on income-generating investments. Review and update estate planning documents and retirement income strategies.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Retirement (60s+)</h5>
                  <p className="text-sm text-base-content/70">
                    Prioritize income generation and capital preservation. Maintain some growth investments to combat inflation. Consider annuities for guaranteed income and healthcare cost planning.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Investment Mistakes to Avoid</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Even experienced investors can fall prey to common mistakes that can significantly impact their long-term returns. Being aware of these pitfalls can help you make better investment decisions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Emotional Decision Making</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Avoid panic selling during market downturns</li>
                    <li>• Don't chase hot investment trends</li>
                    <li>• Stick to your long-term investment plan</li>
                    <li>• Focus on fundamentals over market noise</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Lack of Diversification</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Don't put all eggs in one basket</li>
                    <li>• Avoid over-concentration in single stocks</li>
                    <li>• Spread risk across different sectors</li>
                    <li>• Include international investments</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Timing the Market</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Market timing rarely works consistently</li>
                    <li>• Focus on time in market, not timing</li>
                    <li>• Maintain consistent investment schedule</li>
                    <li>• Avoid trying to predict market movements</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Ignoring Fees and Costs</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• High fees can significantly reduce returns</li>
                    <li>• Compare expense ratios across funds</li>
                    <li>• Consider low-cost index funds</li>
                    <li>• Factor in all investment-related costs</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring and Rebalancing Your Portfolio</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Regular portfolio monitoring and rebalancing are essential for maintaining your desired risk level and investment strategy. These activities help ensure your portfolio remains aligned with your financial goals and market conditions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Portfolio Monitoring</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Review portfolio performance quarterly</li>
                    <li>• Track asset allocation changes</li>
                    <li>• Monitor individual investment performance</li>
                    <li>• Assess progress toward financial goals</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Rebalancing Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Rebalance when allocations drift 5-10%</li>
                    <li>• Use new contributions to rebalance</li>
                    <li>• Consider tax implications of selling</li>
                    <li>• Maintain target risk levels</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Investment Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive investment calculator helps you understand the power of compound interest and plan your investment strategy effectively. By entering your initial investment, monthly contributions, expected return rate, and investment period, you can visualize how your money will grow over time. The calculator also accounts for inflation to show you the real purchasing power of your future wealth.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator provides detailed breakdowns including future value, total contributions, interest earned, and inflation-adjusted values. You can explore different scenarios by adjusting variables like contribution amounts, return rates, and investment periods to find the strategy that best fits your financial goals and risk tolerance.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're planning for retirement, saving for a major purchase, or building wealth for future generations, understanding the mathematics of investment growth is crucial for making informed financial decisions. Use our calculator to explore various investment scenarios and develop a strategy that aligns with your long-term financial objectives.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentCalculatorAbout;
