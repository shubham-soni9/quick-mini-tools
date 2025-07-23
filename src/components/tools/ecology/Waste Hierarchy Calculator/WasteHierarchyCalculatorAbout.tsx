import React from "react";

const WasteHierarchyCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">Waste Hierarchy Calculator: Optimizing Your Waste Management Strategy</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Understanding the Waste Hierarchy</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The Waste Hierarchy Calculator is a comprehensive tool designed to help businesses, municipalities, and environmental professionals implement the internationally recognized waste hierarchy framework. This powerful calculator evaluates your current waste management practices against the five-tiered waste hierarchy established by the European Union's Waste Framework Directive and adopted globally as best practice.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                With global waste generation projected to increase by 70% by 2050 according to World Bank estimates, proper waste management has never been more critical. Our calculator provides data-driven insights to help you minimize environmental impact while maximizing resource recovery and cost savings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">The Five Levels of Waste Hierarchy</h2>
              
              <div className="bg-base-200 p-6 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-4 text-center">Waste Hierarchy Pyramid</h3>
                <div className="space-y-2">
                  <div className="flex items-center bg-success/20 p-3 rounded">
                    <div className="w-8 h-8 bg-success text-white flex items-center justify-center rounded-full mr-3">1</div>
                    <div>
                      <h4 className="font-medium text-success">Prevention</h4>
                      <p className="text-sm">Most preferred option - reducing waste at source through better design, lean manufacturing, and conscious consumption</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center bg-info/20 p-3 rounded">
                    <div className="w-8 h-8 bg-info text-white flex items-center justify-center rounded-full mr-3">2</div>
                    <div>
                      <h4 className="font-medium text-info">Reuse</h4>
                      <p className="text-sm">Extending product life through repair, refurbishment, or alternative uses</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center bg-warning/20 p-3 rounded">
                    <div className="w-8 h-8 bg-warning text-white flex items-center justify-center rounded-full mr-3">3</div>
                    <div>
                      <h4 className="font-medium text-warning">Recycling</h4>
                      <p className="text-sm">Processing waste materials into new products, conserving raw materials</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center bg-error/20 p-3 rounded">
                    <div className="w-8 h-8 bg-error text-white flex items-center justify-center rounded-full mr-3">4</div>
                    <div>
                      <h4 className="font-medium text-error">Recovery</h4>
                      <p className="text-sm">Energy recovery through incineration or anaerobic digestion</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center bg-neutral/20 p-3 rounded">
                    <div className="w-8 h-8 bg-neutral text-white flex items-center justify-center rounded-full mr-3">5</div>
                    <div>
                      <h4 className="font-medium text-neutral">Disposal</h4>
                      <p className="text-sm">Least preferred option - landfill or incineration without energy recovery</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-base-content/80 leading-relaxed">
                The calculator evaluates your current waste streams against this hierarchy, identifying opportunities to move waste management up the pyramid for greater environmental and economic benefits.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Key Features of the Calculator</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-base-200 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Comprehensive Waste Analysis</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Detailed breakdown of waste streams by material type</li>
                    <li>Quantification of waste diverted from landfill</li>
                    <li>Measurement of progress toward zero waste goals</li>
                    <li>Identification of problematic waste streams</li>
                    <li>Tracking of hazardous versus non-hazardous waste</li>
                  </ul>
                </div>
                
                <div className="bg-base-200 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Financial Impact Assessment</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Cost savings from waste prevention and reuse</li>
                    <li>Revenue potential from recycled materials</li>
                    <li>Avoided disposal costs</li>
                    <li>Return on investment for waste reduction initiatives</li>
                    <li>Comparison of different waste management scenarios</li>
                  </ul>
                </div>
                
                <div className="bg-base-200 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Environmental Impact Metrics</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Carbon footprint reduction calculations</li>
                    <li>Water savings from reduced production needs</li>
                    <li>Energy savings from material recovery</li>
                    <li>Biodiversity impact assessments</li>
                    <li>Alignment with SDG 12 (Responsible Consumption)</li>
                  </ul>
                </div>
                
                <div className="bg-base-200 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Performance Benchmarking</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Comparison against industry standards</li>
                    <li>Progress tracking over time</li>
                    <li>Geographic comparisons</li>
                    <li>Best practice identification</li>
                    <li>Gap analysis for compliance requirements</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Scientific Foundations</h2>
              
              <h3 className="text-xl font-medium mb-3">Life Cycle Assessment Methodology</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator employs ISO 14040-compliant life cycle assessment to evaluate the environmental impacts of different waste management options. This cradle-to-grave approach considers:
              </p>
              <ul className="list-disc list-inside mb-6 space-y-2">
                <li>Raw material extraction impacts</li>
                <li>Manufacturing energy requirements</li>
                <li>Transportation emissions</li>
                <li>Use phase considerations</li>
                <li>End-of-life treatment consequences</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3">Circular Economy Principles</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The tool incorporates Ellen MacArthur Foundation's circular economy framework, emphasizing:
              </p>
              <ul className="list-disc list-inside mb-6 space-y-2">
                <li>Designing out waste and pollution</li>
                <li>Keeping products and materials in use</li>
                <li>Regenerating natural systems</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3">Material Flow Analysis</h3>
              <p className="text-base-content/80 leading-relaxed">
                Using input-output modeling adapted from the EU's Economy-Wide Material Flow Accounts, the calculator tracks:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Mass balances across your operations</li>
                <li>Hidden material losses</li>
                <li>System leakage points</li>
                <li>Opportunities for closed-loop systems</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Practical Applications</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-medium mb-3">For Businesses</h3>
                  <ul className="list-disc list-inside space-y-2 mb-4">
                    <li>ESG reporting and sustainability disclosures</li>
                    <li>Identifying cost-saving opportunities</li>
                    <li>Meeting extended producer responsibility requirements</li>
                    <li>Improving green certifications (LEED, B Corp, etc.)</li>
                    <li>Enhancing brand reputation</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">For Municipalities</h3>
                  <ul className="list-disc list-inside space-y-2 mb-4">
                    <li>Waste management planning</li>
                    <li>Infrastructure investment decisions</li>
                    <li>Public education program development</li>
                    <li>Policy impact assessment</li>
                    <li>Progress toward zero waste commitments</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">For Facilities</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Campus-wide waste assessments</li>
                    <li>Operational efficiency improvements</li>
                    <li>Waste vendor performance evaluation</li>
                    <li>Employee engagement programs</li>
                    <li>Waste reduction target setting</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">For Consultants</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Client waste audits</li>
                    <li>Sustainability strategy development</li>
                    <li>Regulatory compliance assessments</li>
                    <li>Best practice recommendations</li>
                    <li>Performance measurement frameworks</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8 hidden lg:block">
              <h2 className="text-2xl font-semibold mb-4">How It Works: Step-by-Step</h2>
              
              <div className="steps steps-horizontal mb-6">
                <div className="step step-primary">
                  <div className="step-circle">1</div>
                  <div className="step-content">
                    <h3 className="font-medium text-base">Input Waste Data</h3>
                    <p className="text-sm text-base-content/80">Enter quantities for each waste stream and management method</p>
                  </div>
                </div>
                
                <div className="step step-primary">
                  <div className="step-circle">2</div>
                  <div className="step-content">
                    <h3 className="font-medium text-base">Set Parameters</h3>
                    <p className="text-sm text-base-content/80">Configure regional factors, costs, and environmental metrics</p>
                  </div>
                </div>
                
                <div className="step step-primary">
                  <div className="step-circle">3</div>
                  <div className="step-content">
                    <h3 className="font-medium text-base">Run Analysis</h3>
                    <p className="text-sm text-base-content/80">The calculator processes data through multiple assessment models</p>
                  </div>
                </div>
                
                <div className="step step-primary">
                  <div className="step-circle">4</div>
                  <div className="step-content">
                    <h3 className="font-medium text-base">Review Results</h3>
                    <p className="text-sm text-base-content/80">Visual dashboards show performance across all hierarchy levels</p>
                  </div>
                </div>
                
                <div className="step step-primary">
                  <div className="step-circle">5</div>
                  <div className="step-content">
                    <h3 className="font-medium text-base">Get Recommendations</h3>
                    <p className="text-sm text-base-content/80">Personalized suggestions for improving your waste management</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Benefits of Proper Waste Hierarchy Implementation</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-success/10 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 text-success">Environmental Benefits</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Reduced greenhouse gas emissions (up to 70% for organic waste diverted from landfill)</li>
                    <li>Conservation of natural resources and habitats</li>
                    <li>Decreased pollution and toxicity</li>
                    <li>Improved water quality and conservation</li>
                    <li>Enhanced biodiversity protection</li>
                  </ul>
                </div>
                
                <div className="bg-info/10 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 text-info">Economic Benefits</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Cost savings from reduced disposal needs (landfill costs increasing 5-10% annually)</li>
                    <li>Revenue generation from recyclable materials</li>
                    <li>Job creation in recycling and reuse sectors</li>
                    <li>Reduced raw material procurement costs</li>
                    <li>Improved operational efficiency</li>
                  </ul>
                </div>
                
                <div className="bg-warning/10 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 text-warning">Social Benefits</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Community health improvements</li>
                    <li>Educational opportunities</li>
                    <li>Stakeholder engagement</li>
                    <li>Corporate social responsibility enhancement</li>
                    <li>Resilience against resource scarcity</li>
                  </ul>
                </div>
                
                <div className="bg-error/10 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 text-error">Regulatory Benefits</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Compliance with increasing waste regulations</li>
                    <li>Preparation for future policy changes</li>
                    <li>Reduced risk of fines and penalties</li>
                    <li>Easier permitting processes</li>
                    <li>Better positioning for government incentives</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
              
              <div className="join join-vertical w-full">
                <div className="collapse collapse-arrow join-item border border-base-300">
                  <input type="radio" name="faq" defaultChecked /> 
                  <div className="collapse-title text-lg font-medium">
                    How accurate are the calculator's results?
                  </div>
                  <div className="collapse-content"> 
                    <p>The calculator uses industry-standard emission factors and conversion rates from authoritative sources including the EPA, DEFRA, and IPCC. Accuracy depends on the quality of input data - we recommend conducting waste audits for precise measurements rather than relying on estimates.</p>
                  </div>
                </div>
                
                <div className="collapse collapse-arrow join-item border border-base-300">
                  <input type="radio" name="faq" /> 
                  <div className="collapse-title text-lg font-medium">
                    Can the calculator help with reporting requirements?
                  </div>
                  <div className="collapse-content"> 
                    <p>Yes, the tool generates reports suitable for GRI, CDP, SASB, and other major sustainability reporting frameworks. It specifically helps with Scope 3 waste-related emissions reporting under the GHG Protocol.</p>
                  </div>
                </div>
                
                <div className="collapse collapse-arrow join-item border border-base-300">
                  <input type="radio" name="faq" /> 
                  <div className="collapse-title text-lg font-medium">
                    How often should we use the calculator?
                  </div>
                  <div className="collapse-content"> 
                    <p>We recommend quarterly assessments to track progress and identify seasonal variations. Annual comprehensive analyses are sufficient for reporting purposes, but more frequent checks help maintain focus on waste reduction goals.</p>
                  </div>
                </div>
                
                <div className="collapse collapse-arrow join-item border border-base-300">
                  <input type="radio" name="faq" /> 
                  <div className="collapse-title text-lg font-medium">
                    What's the difference between this and a basic waste calculator?
                  </div>
                  <div className="collapse-content"> 
                    <p>Unlike simple waste calculators that only track volumes, our tool evaluates your waste management performance against the complete hierarchy, identifies specific improvement opportunities, and quantifies both financial and environmental impacts across all hierarchy levels.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
              
              <div className="alert alert-success">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="font-bold">Ready to optimize your waste management?</h3>
                  <div className="text-sm">
                    <p>Follow these steps to begin:</p>
                    <ol className="list-decimal list-inside mt-2 space-y-1">
                      <li>Gather recent waste audit data or hauler reports</li>
                      <li>Identify all waste streams and current disposal methods</li>
                      <li>Note any existing recycling or recovery programs</li>
                      <li>Have utility bills available for energy cost calculations</li>
                      <li>Set up a free account to save your progress</li>
                    </ol>
                  </div>
                </div>
              </div>
              
              <p className="text-base-content/80 leading-relaxed mt-4">
                The Waste Hierarchy Calculator is designed to be user-friendly while providing professional-grade analysis. Even without complete data, you can begin exploring scenarios and identifying improvement opportunities. Our help center provides guidance for organizations at every stage of their waste reduction journey.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Future Developments</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-base-200 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Upcoming Features</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>AI-powered waste stream identification from images</li>
                    <li>Integration with smart bin sensor data</li>
                    <li>Enhanced material-specific recycling guidance</li>
                    <li>Local policy and regulation database</li>
                    <li>Collaboration tools for multi-site organizations</li>
                  </ul>
                </div>
                
                <div className="bg-base-200 p-5 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Research Partnerships</h3>
                  <p className="mb-2">We're collaborating with leading institutions to:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Refine impact factors for emerging waste technologies</li>
                    <li>Develop sector-specific benchmarks</li>
                    <li>Create predictive models for waste generation</li>
                    <li>Advance circular economy metrics</li>
                  </ul>
                </div>
              </div>
              
              <p className="text-base-content/80 leading-relaxed mt-6">
                The Waste Hierarchy Calculator will continue evolving to incorporate the latest scientific research, technological advancements, and user feedback. Our goal is to make sophisticated waste management analysis accessible to all organizations committed to sustainability.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteHierarchyCalculatorAbout;