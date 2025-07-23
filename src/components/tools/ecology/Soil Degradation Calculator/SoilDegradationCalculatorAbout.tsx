import React from "react";

const SoilDegradationCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">About the Soil Degradation Calculator</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">The Global Soil Crisis</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Soil degradation represents one of the most critical environmental challenges of our time, with approximately 33% of the world's soils already degraded according to the FAO. Our Soil Degradation Calculator is a sophisticated tool designed to quantify degradation processes, assess restoration potential, and guide sustainable land management decisions for farmers, conservationists, and policymakers.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                This calculator integrates decades of pedological research with modern modeling approaches to provide accurate assessments of soil health, erosion risks, and regeneration timelines across different ecosystems and management regimes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Erosion Rate Modeling:</strong> Water, wind, and tillage erosion calculations using RUSLE and WEPS methodologies
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Chemical Degradation Analysis:</strong> Salinization, acidification, and nutrient depletion tracking
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Organic Matter Assessment:</strong> SOC loss projections and sequestration potential
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Compaction Evaluation:</strong> Bulk density changes under different land use scenarios
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Restoration Pathways:</strong> Customized regeneration strategies based on degradation type and severity
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Economic Impact Analysis:</strong> Productivity loss calculations and restoration cost-benefit projections
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Scientific Foundations</h2>
              
              <h3 className="text-xl font-medium mb-2">Universal Soil Loss Equation (USLE/RUSLE)</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator employs the Revised Universal Soil Loss Equation (RUSLE) which computes annual soil loss as a product of rainfall erosivity (R), soil erodibility (K), slope length and steepness (LS), cover management (C), and support practices (P). Our implementation incorporates regional databases for these factors across global agroecological zones.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Soil Organic Carbon Dynamics</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Using the RothC and CENTURY models, we simulate organic matter decomposition under varying climate conditions and management practices. The calculator accounts for different carbon pools (DPM, RPM, BIO, HUM) and their turnover rates to predict long-term soil carbon trajectories.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Salinization Models</h3>
              <p className="text-base-content/80 leading-relaxed">
                For irrigated lands, we implement the WATSUIT model to predict salt accumulation based on water quality, irrigation efficiency, and drainage characteristics. The calculator identifies thresholds where salinity begins impacting crop yields and suggests remediation approaches.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Practical Applications</h2>
              
              <h3 className="text-xl font-medium mb-2">Agricultural Management</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Farmers can determine optimal crop rotations, tillage practices, and cover cropping strategies to minimize degradation. The calculator helps quantify how conservation agriculture practices can reduce erosion by 50-90% compared to conventional methods.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Land Use Planning</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Planners assess development impacts on soil resources, identifying marginal lands unsuitable for intensive use. The tool helps implement the "land degradation neutrality" framework by calculating offset requirements for unavoidable degradation.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Carbon Farming Initiatives</h3>
              <p className="text-base-content/80 leading-relaxed">
                The calculator quantifies carbon sequestration potential for regenerative practices, supporting carbon credit calculations and climate-smart agriculture programs with verifiable soil carbon stock changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Calculation Methodology</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The tool processes soil data through multiple analytical stages:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Input Collection:</strong> Soil type, climate data, land use history, and management practices
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Baseline Assessment:</strong> Current soil health indicators (organic matter, bulk density, etc.)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Stress Analysis:</strong> Identification of dominant degradation processes (erosion, compaction, etc.)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Projection Modeling:</strong> Future state simulations under current vs. improved management
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Solution Mapping:</strong> Recommended interventions with expected outcomes and timelines
                </li>
              </ol>
              <p className="text-base-content/80 leading-relaxed">
                Advanced users can adjust model parameters, incorporate local soil test results, and compare multiple remediation scenarios.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Guidance</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                For optimal results:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Collect representative soil samples from different management zones
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Provide accurate historical land use data (at least 5-10 years when possible)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Specify current management practices in detail (tillage depth, fertilizer types, etc.)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Run sensitivity analyses to identify which factors most influence degradation rates
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Validate predictions with periodic soil testing (recommended every 2-3 years)
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                The calculator includes tutorial modules demonstrating applications for croplands, rangelands, and reforestation projects.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Limitations and Considerations</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Important constraints to recognize:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Models may not capture extreme erosion events from unprecedented rainfall
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Biological soil crusts and microbiome effects are simplified in current versions
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Subsurface compaction requires specialized equipment to measure accurately
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Urban soils and mine reclamation sites may need custom parameters
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                Field verification remains essential, particularly when making major management decisions based on calculator outputs.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Global Soil Health Context</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator addresses critical global challenges:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Productivity Loss:</strong> 24 billion tons of fertile soil lost annually worldwide
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Carbon Emissions:</strong> Soil degradation contributes 5-10% of anthropogenic GHG emissions
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Water Impacts:</strong> Each centimeter of topsoil can store 200,000 liters of water per hectare
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Biodiversity:</strong> A single gram of healthy soil contains up to 10 billion organisms
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                By quantifying these relationships, the calculator supports the UN Sustainable Development Goals (SDG 15.3) for land degradation neutrality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Future Developments</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Planned enhancements include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Integration with remote sensing data for real-time soil health monitoring
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Machine learning algorithms that improve predictions with user-contributed data
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Expanded contaminant modules for heavy metals and pesticides
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Mobile app with augmented reality for field assessments
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Policy scenario modeling for regional soil conservation planning
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                We collaborate with soil health initiatives worldwide to ensure the calculator remains at the forefront of sustainable land management science and practice.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoilDegradationCalculatorAbout;