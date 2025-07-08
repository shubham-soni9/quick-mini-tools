import React from "react";

const PressureCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Pressure Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Find the pressure exerted by a force on a specific area
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform pressure calculator calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PressureCalculatorAbout;