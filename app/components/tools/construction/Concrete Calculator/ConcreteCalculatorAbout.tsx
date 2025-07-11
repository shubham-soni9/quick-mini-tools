import React from "react";

const ConcreteCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Concrete Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Calculate the amount of concrete needed for your project.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform concrete calculator calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConcreteCalculatorAbout;