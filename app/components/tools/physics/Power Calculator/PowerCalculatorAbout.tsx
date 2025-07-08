import React from "react";

const PowerCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Power Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Calculate electrical power from voltage and current
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform power calculator calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PowerCalculatorAbout;