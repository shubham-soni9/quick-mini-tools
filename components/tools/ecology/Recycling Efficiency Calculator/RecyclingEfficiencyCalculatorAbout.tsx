import React from "react";

const RecyclingEfficiencyCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">About the Recycling Efficiency Calculator</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">The Circular Economy Imperative</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                In an era of finite resources and growing environmental concerns, recycling efficiency has become a critical metric for sustainable development. Our Recycling Efficiency Calculator is a comprehensive tool designed to help businesses, municipalities, and environmental professionals quantify and optimize their material recovery processes. With global waste generation projected to increase by 70% by 2050, understanding and improving recycling systems has never been more urgent.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                This advanced calculator incorporates material flow analysis, contamination metrics, and economic factors to provide a holistic view of recycling system performance. Whether you're managing a municipal recycling program, operating a materials recovery facility (MRF), or developing corporate sustainability goals, this tool delivers actionable insights to enhance your circular economy initiatives.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Material-Specific Recovery Rates:</strong> Calculate capture rates for paper, plastics, metals, glass, and organics
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Contamination Analysis:</strong> Quantify purity levels and their impact on recyclable value
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Diversion Rate Calculations:</strong> Measure landfill avoidance effectiveness
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Economic Valuation:</strong> Assess the financial impact of recycling versus disposal
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Carbon Footprint Assessment:</strong> Compare emissions from recycling versus virgin material production
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Scenario Modeling:</strong> Test how program changes would affect overall efficiency
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Benchmarking:</strong> Compare your performance against regional and industry standards
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Scientific Foundations</h2>
              
              <h3 className="text-xl font-medium mb-2">Material Flow Analysis (MFA)</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator employs rigorous material flow accounting methodologies to track inputs, outputs, and losses throughout the recycling chain. Based on principles developed by the International Resource Panel, our MFA approach quantifies stocks and flows at each process stage - from collection to sorting to final reprocessing.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Capture Rate Methodology</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                We implement the EPA's standardized capture rate formula: (Quantity of material X recycled)/(Quantity of material X in waste stream). This reveals how effectively specific materials are being diverted from disposal streams, with adjustments for seasonal variations and demographic factors.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Quality Assessment Protocols</h3>
              <p className="text-base-content/80 leading-relaxed">
                The tool incorporates ASTM International standards for measuring contamination levels, including visual inspection protocols and statistical sampling methods. Quality loss factors are calculated based on residue rates at MRFs and reject rates at end markets.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Practical Applications</h2>
              
              <h3 className="text-xl font-medium mb-2">Municipal Waste Management</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Cities can optimize collection routes, evaluate single-stream versus multi-stream systems, and measure progress toward zero waste goals. The calculator helps identify which materials offer the greatest opportunities for improved recovery and which contamination sources require targeted education campaigns.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Corporate Sustainability</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Businesses conducting packaging audits or implementing take-back programs can quantify their recycling performance against industry benchmarks. The tool calculates Scope 3 emissions reductions achieved through recycling initiatives, supporting ESG reporting requirements.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Policy Development</h3>
              <p className="text-base-content/80 leading-relaxed">
                Policymakers can model the potential impacts of extended producer responsibility (EPR) schemes, deposit return systems, or mandatory recycling ordinances. The calculator projects how policy changes might affect overall recycling rates, processing costs, and environmental outcomes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Calculation Methodology</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The tool processes recycling data through multiple analytical stages:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Waste Characterization:</strong> Composition studies identify material percentages in the waste stream
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Collection Data Input:</strong> Tonnages by material type from haulers and processors
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Contamination Adjustment:</strong> Downward adjustment for non-recyclable materials in streams
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Market Value Calculation:</strong> Current commodity prices applied to clean material flows
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Efficiency Scoring:</strong> Composite metrics combining quantity and quality factors
                </li>
              </ol>
              <p className="text-base-content/80 leading-relaxed">
                Advanced modules allow for time-series analysis, marginal improvement costing, and lifecycle impact comparisons between different waste management scenarios.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Guidance</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                For accurate results:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Conduct waste audits to establish baseline composition data
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Track material flows at each transfer point in your system
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Document contamination incidents and their sources
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Update commodity price assumptions quarterly
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Compare results against similar communities or operations
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                The calculator includes templates for data collection and case studies demonstrating best practices from high-performing recycling programs worldwide.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Limitations and Considerations</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Important factors to consider:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Informal recycling sectors may not be fully captured in data
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Rapid changes in end markets can affect recyclability assumptions
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Small sample sizes may reduce statistical confidence
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Behavioral factors can cause discrepancies between potential and actual recovery
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                Regular data validation and adjustment for local conditions are recommended when making significant decisions based on calculator outputs.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Global Recycling Context</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator addresses critical worldwide challenges:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Resource Conservation:</strong> Recycling aluminum saves 95% of the energy needed for primary production
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Climate Impacts:</strong> Effective recycling could reduce global GHG emissions by 5-10%
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Economic Value:</strong> The global recycling market is projected to reach $66 billion by 2028
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Plastics Crisis:</strong> Only 9% of all plastic ever produced has been recycled
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                By quantifying these relationships, the calculator supports progress toward multiple UN Sustainable Development Goals, particularly SDG 12 (Responsible Consumption and Production).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Future Developments</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Planned enhancements include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  AI-powered waste composition analysis using image recognition
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Blockchain integration for material traceability
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Expanded chemical recycling and advanced reprocessing modules
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Real-time data integration from smart bins and sorting facilities
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Social equity metrics for informal sector inclusion
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                We collaborate with circular economy initiatives globally to ensure the calculator remains at the forefront of recycling innovation and best practices.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecyclingEfficiencyCalculatorAbout;