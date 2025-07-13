import React from 'react';

export default function MutualFundCalculatorAbout() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">About Mutual Fund Calculator</h3>
        <p className="text-gray-600 mb-4">
          Our Mutual Fund Calculator is a comprehensive tool designed to help investors understand the potential returns 
          and costs associated with mutual fund investments. Whether you're planning a lump sum investment or systematic 
          investment plan (SIP), this calculator provides detailed projections and analysis.
        </p>
      </div>

      <div>
        <h4 className="text-md font-semibold text-gray-800 mb-3">Key Features</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li><strong>Lump Sum & SIP Calculations:</strong> Calculate returns for both one-time investments and regular SIP contributions</li>
          <li><strong>Multiple Fund Types:</strong> Support for equity, debt, hybrid, index, and sectoral funds</li>
          <li><strong>Expense Ratio Impact:</strong> See how fund expenses affect your net returns</li>
          <li><strong>Inflation Adjustment:</strong> View real returns after accounting for inflation</li>
          <li><strong>Year-wise Breakdown:</strong> Detailed annual projections of your investment growth</li>
          <li><strong>Tax Considerations:</strong> Understand the tax implications of your mutual fund investments</li>
        </ul>
      </div>

      <div>
        <h4 className="text-md font-semibold text-gray-800 mb-3">How It Works</h4>
        <div className="space-y-3 text-gray-600">
          <p>
            <strong>1. Investment Type Selection:</strong> Choose between lump sum investment or systematic investment plan (SIP)
          </p>
          <p>
            <strong>2. Fund Type:</strong> Select the appropriate fund category based on your risk tolerance and investment goals
          </p>
          <p>
            <strong>3. Investment Details:</strong> Enter your investment amount, expected return rate, and investment period
          </p>
          <p>
            <strong>4. Expense Analysis:</strong> Include the fund's expense ratio to see its impact on net returns
          </p>
          <p>
            <strong>5. Results:</strong> Get comprehensive projections including total investment, total value, gains, and annualized returns
          </p>
        </div>
      </div>

      <div>
        <h4 className="text-md font-semibold text-gray-800 mb-3">Fund Types Explained</h4>
        <div className="space-y-3 text-gray-600">
          <div>
            <strong className="text-gray-800">Equity Funds:</strong> Invest primarily in stocks, offering higher potential returns with higher risk
          </div>
          <div>
            <strong className="text-gray-800">Debt Funds:</strong> Invest in fixed-income securities, providing stable returns with lower risk
          </div>
          <div>
            <strong className="text-gray-800">Hybrid Funds:</strong> Balance between equity and debt instruments for moderate risk-return profile
          </div>
          <div>
            <strong className="text-gray-800">Index Funds:</strong> Track market indices, offering broad market exposure at low costs
          </div>
          <div>
            <strong className="text-gray-800">Sectoral Funds:</strong> Focus on specific sectors, offering targeted exposure with higher concentration risk
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-md font-semibold text-gray-800 mb-3">Important Considerations</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>Past performance doesn't guarantee future returns</li>
          <li>Consider your risk tolerance and investment horizon</li>
          <li>Diversify across different fund types and asset classes</li>
          <li>Regular review and rebalancing of your portfolio is recommended</li>
          <li>Consult with a financial advisor for personalized investment advice</li>
          <li>Understand the tax implications of mutual fund investments</li>
        </ul>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="text-md font-semibold text-blue-800 mb-2">Disclaimer</h4>
        <p className="text-blue-700 text-sm">
          This calculator provides estimates based on the information you provide. Actual returns may vary due to market 
          conditions, fund performance, and other factors. This tool is for educational purposes only and should not be 
          considered as investment advice. Always consult with a qualified financial advisor before making investment decisions.
        </p>
      </div>
    </div>
  );
}
