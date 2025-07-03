import React from "react";

const PersonalLoanCalculatorAbout = () => {
  return (
    <div className="card bg-base-100 shadow-xs">
      <div className="card-body">
        <h3 className="card-title text-base">
          About Personal Loans
        </h3>
        <div className="space-y-3 text-sm">
          <p className="text-base-content/80 leading-relaxed">
            Personal loans are unsecured loans that can be used for various purposes like debt consolidation, 
            home renovation, medical expenses, or any personal need. They typically have higher interest rates 
            than secured loans due to the lack of collateral.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Key Features:</h4>
              <ul className="space-y-1 text-xs">
                <li>• No collateral required</li>
                <li>• Quick disbursal (1-7 days)</li>
                <li>• Flexible end-use</li>
                <li>• Fixed interest rates</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Considerations:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Higher interest rates</li>
                <li>• Processing fees apply</li>
                <li>• Credit score dependent</li>
                <li>• Prepayment charges may apply</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalLoanCalculatorAbout; 