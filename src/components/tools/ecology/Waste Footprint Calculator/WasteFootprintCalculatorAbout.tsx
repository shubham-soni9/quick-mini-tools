import React from "react";

const WasteFootprintCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">About the Waste Footprint Calculator</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">The Global Waste Challenge</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                With global waste generation expected to rise to 3.4 billion tons annually by 2050, understanding and reducing waste footprints has become critical for environmental sustainability. Our Waste Footprint Calculator is an advanced tool designed to quantify the complete environmental impact of waste streams, helping businesses, municipalities, and individuals make data-driven decisions toward zero-waste goals.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                This comprehensive calculator evaluates not just the volume of waste produced, but its full lifecycle impacts - from resource extraction to end-of-life disposal. By incorporating carbon emissions, water usage, and ecological toxicity metrics, it provides a multidimensional view of waste's true environmental cost.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Comprehensive Impact Assessment:</strong> Measures carbon footprint, water footprint, and ecological toxicity of waste streams
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Material-Specific Analysis:</strong> Detailed breakdowns for organic, plastic, paper, metal, and hazardous wastes
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Disposal Method Comparison:</strong> Evaluates landfill, incineration, recycling, and composting impacts
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Upstream Resource Accounting:</strong> Calculates embedded energy and materials in wasted products
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Circular Economy Metrics:</strong> Assesses potential for material recovery and reuse
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Scenario Modeling:</strong> Tests how waste reduction strategies affect overall footprint
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Benchmarking:</strong> Compares performance against industry standards and sustainability targets
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Scientific Foundations</h2>
              
              <h3 className="text-xl font-medium mb-2">Life Cycle Assessment (LCA) Methodology</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator employs ISO 14040-compliant life cycle assessment to evaluate waste impacts from cradle-to-grave. Our implementation uses the ReCiPe 2016 impact assessment method, which translates inventory data into 18 midpoint environmental impact categories including climate change, freshwater eutrophication, and human toxicity.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Waste Input-Output Model</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                We integrate waste-specific input-output analysis to capture the full economic and environmental ramifications of waste generation. This approach, based on research from the WIO-MFA (Waste Input-Output Material Flow Analysis) framework, accounts for indirect impacts throughout supply chains.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Carbon Accounting Protocols</h3>
              <p className="text-base-content/80 leading-relaxed">
                The tool implements the IPCC Waste Model for greenhouse gas emissions from waste disposal, including methane generation from landfills and avoided emissions from recycling. Emission factors are regularly updated to reflect the latest scientific consensus and regional waste composition data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Practical Applications</h2>
              
              <h3 className="text-xl font-medium mb-2">Corporate Sustainability Reporting</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Businesses can quantify Scope 3 emissions from waste generation and disposal, supporting ESG disclosures and science-based targets. The calculator helps identify hotspots in product lifecycles where waste reduction would yield the greatest environmental benefits.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Municipal Waste Planning</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Cities can model the climate impacts of different waste management strategies, optimizing collection systems and processing infrastructure. The tool helps justify investments in organics processing or advanced recycling facilities by quantifying their long-term footprint reductions.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Product Design Decisions</h3>
              <p className="text-base-content/80 leading-relaxed">
                Manufacturers can compare packaging alternatives based on their end-of-life impacts, supporting design for recyclability and circularity. The calculator reveals how material choices and product longevity affect eventual waste stream characteristics.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Calculation Methodology</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The tool processes waste data through a rigorous analytical framework:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Waste Characterization:</strong> Detailed breakdown of waste composition by material type
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Disposal Pathway Mapping:</strong> Tracking of how each material fraction is managed
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Impact Factor Application:</strong> Using region-specific emission factors and LCA databases
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Upstream Allocation:</strong> Accounting for resource inputs in wasted products
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Alternative Scenario Testing:</strong> Modeling improved sorting, recycling, or prevention
                </li>
              </ol>
              <p className="text-base-content/80 leading-relaxed">
                Advanced users can access granular controls for waste composition assumptions, regional grid mixes, and transportation distances to tailor calculations to specific contexts.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Guidance</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                For accurate footprint calculations:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Conduct waste audits to establish baseline composition data
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Track waste flows through all management pathways (landfill, recycling, etc.)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Gather product-level data when possible for more precise upstream accounting
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Update regional factors annually to reflect changes in waste management infrastructure
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Validate results against similar operations or peer-reviewed studies
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                The calculator includes templates for data collection and case examples demonstrating effective waste footprint reduction strategies across industries.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Limitations and Considerations</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Important factors to recognize:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Informal recycling sectors may not be fully captured in data
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Long-term landfill emissions have significant uncertainty ranges
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Technological improvements in recycling may change impact factors over time
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Behavioral aspects of waste generation are challenging to quantify
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                Regular data validation and sensitivity analysis are recommended when making strategic decisions based on calculator outputs.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Global Waste Context</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator addresses critical planetary boundaries:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Climate Impacts:</strong> Waste sector contributes ~5% of global GHG emissions
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Resource Depletion:</strong> 90% of biodiversity loss is linked to resource extraction
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Ocean Pollution:</strong> 11 million metric tons of plastic enter oceans annually
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Economic Costs:</strong> Global waste management costs exceed $200 billion yearly
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                By quantifying these relationships, the calculator supports progress toward multiple UN Sustainable Development Goals, particularly SDG 12 (Responsible Consumption and Production) and SDG 13 (Climate Action).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Future Developments</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Planned enhancements include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  AI-powered waste recognition from facility images
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Integration with digital product passports for enhanced upstream tracking
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Expanded modules for construction and demolition waste
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Real-time data links to smart waste bins and processing facilities
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Social impact metrics for informal waste sector inclusion
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                We collaborate with global waste management initiatives to ensure the calculator remains at the forefront of sustainable materials management science and practice.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteFootprintCalculatorAbout;