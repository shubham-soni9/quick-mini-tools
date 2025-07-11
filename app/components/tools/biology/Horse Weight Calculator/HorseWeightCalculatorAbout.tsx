import React from "react";

const HorseWeightCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Horse Weight Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The horse weight calculator uses four measurements: the horse's height, length, neck circumference, and girth to find an estimate of its actual weight and ideal weight, all based on scientific formulas.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform horse weight calculator calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorseWeightCalculatorAbout;