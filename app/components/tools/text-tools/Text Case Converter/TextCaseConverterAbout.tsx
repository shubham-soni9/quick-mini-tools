import React from "react";

const TextCaseConverterAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About Text Case Converter</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Convert text between different cases: UPPERCASE, lowercase, Title Case, and more.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform text case converter calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextCaseConverterAbout;