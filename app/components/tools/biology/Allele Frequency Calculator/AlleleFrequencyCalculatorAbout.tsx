import React from "react";

const AlleleFrequencyCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Allele Frequency Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The allele frequency calculator checks how often a gene occurs in the population, based on the prevalence of the disease it causes, using the Hardy-Weinberg equation.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform allele frequency calculator calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlleleFrequencyCalculatorAbout;