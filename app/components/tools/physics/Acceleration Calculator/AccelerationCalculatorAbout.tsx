import React from "react";

const AccelerationCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Acceleration Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Estimate acceleration using velocity difference, distance over time, or force vs mass
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform acceleration calculator calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccelerationCalculatorAbout;