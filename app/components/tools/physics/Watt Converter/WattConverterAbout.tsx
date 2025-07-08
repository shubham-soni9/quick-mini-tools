import React from "react";

const WattConverterAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Watt Converter</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Convert between watts and any other power unit
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform watt converter calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WattConverterAbout;