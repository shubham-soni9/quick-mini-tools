import React from "react";

const ProtectedAreaCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">About the Protected Area Calculator</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Introduction to Protected Area Planning</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Protected areas are essential components of global conservation strategies, safeguarding biodiversity, maintaining ecosystem services, and preserving cultural heritage. The Protected Area Calculator is a sophisticated tool designed to help conservationists, land managers, and policymakers determine optimal protected area sizes and configurations to achieve specific ecological goals.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                With increasing pressures from habitat loss, climate change, and human development, scientific approaches to protected area design have never been more critical. Our calculator incorporates decades of ecological research and conservation biology principles to provide data-driven recommendations for effective conservation planning.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Key Features and Capabilities</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Species-Area Relationship Calculations:</strong> Determine minimum area requirements based on target species populations and habitat needs
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Edge Effect Analysis:</strong> Account for edge effects in habitat fragmentation scenarios
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Connectivity Modeling:</strong> Evaluate corridor requirements between protected zones
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Climate Resilience Scoring:</strong> Assess how proposed configurations will fare under climate change scenarios
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Economic Trade-off Analysis:</strong> Balance conservation goals with land use requirements
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                The calculator integrates these features through a user-friendly interface that makes complex ecological modeling accessible to both technical and non-technical users.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Scientific Foundations</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The Protected Area Calculator is built upon several well-established ecological principles:
              </p>
              
              <h3 className="text-xl font-medium mb-2">Island Biogeography Theory</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                MacArthur and Wilson's theory (1967) forms the backbone of our area requirements calculations. The calculator accounts for the relationship between area size and species diversity, helping users understand how different protected area sizes will affect long-term biodiversity preservation.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Minimum Viable Population (MVP)</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Incorporating Shaffer's work (1981) on population viability analysis, the tool helps determine the smallest isolated population having a 99% chance of remaining extant for 1000 years despite environmental stochasticity.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Landscape Ecology Principles</h3>
              <p className="text-base-content/80 leading-relaxed">
                The calculator applies concepts of patch size, connectivity, and matrix quality from Forman and Godron's landscape ecology framework to evaluate how proposed protected areas function within broader ecological contexts.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Applications in Conservation Planning</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The Protected Area Calculator serves multiple critical functions in conservation work:
              </p>
              
              <h3 className="text-xl font-medium mb-2">National Park Design</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Park planners can use the tool to determine optimal boundaries that maximize biodiversity protection while minimizing conflicts with existing land uses. The calculator helps answer questions about core zones, buffer areas, and transitional regions.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Marine Protected Area (MPA) Delineation</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                For marine environments, the tool incorporates oceanographic data, species movement patterns, and larval dispersal distances to recommend MPA configurations that effectively protect marine biodiversity.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Climate Change Adaptation</h3>
              <p className="text-base-content/80 leading-relaxed">
                The calculator includes modules for projecting species range shifts and identifying areas that will remain climatically suitable over time, helping create protected area networks resilient to climate change.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Methodology Overview</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator employs a multi-step analytical process:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Input Assessment:</strong> Users provide data on target species, habitat types, and conservation goals
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Ecological Threshold Analysis:</strong> The system identifies minimum area requirements for ecological processes
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Spatial Optimization:</strong> Algorithms determine configurations that meet biological needs within spatial constraints
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Scenario Comparison:</strong> Users can evaluate multiple protected area designs against conservation targets
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  <strong>Implementation Guidance:</strong> The tool provides recommendations for zoning, management approaches, and monitoring needs
                </li>
              </ol>
              <p className="text-base-content/80 leading-relaxed">
                Advanced users can access additional parameters for fine-tuning calculations based on specific ecological models or local conditions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Guidance</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                To get the most from the Protected Area Calculator:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Begin with clear conservation objectives (species protection, ecosystem services, etc.)
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Gather available data on species distributions, habitat maps, and threat assessments
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Start with simple scenarios before exploring complex configurations
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Use the sensitivity analysis features to understand which parameters most affect outcomes
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Consult with local experts to validate calculator recommendations
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                The tool includes tutorial modules and example datasets to help new users become familiar with its capabilities.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Limitations and Considerations</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                While powerful, the Protected Area Calculator has certain limitations:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Results depend on input data quality - garbage in, garbage out applies
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Ecological surprises and non-linear responses may not be captured
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Social and political constraints often require modifying ideal configurations
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Climate change projections contain inherent uncertainties
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                The calculator should be used as part of a comprehensive conservation planning process that includes stakeholder engagement and field validation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Future Developments</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Planned enhancements to the Protected Area Calculator include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li className="text-base-content/80 leading-relaxed">
                  Integration with global biodiversity databases for automated data input
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Machine learning algorithms to improve configuration recommendations
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Expanded social and economic impact assessment modules
                </li>
                <li className="text-base-content/80 leading-relaxed">
                  Mobile interface for field data collection and validation
                </li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                We welcome feedback from users to guide future development priorities and ensure the tool remains at the forefront of conservation planning technology.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProtectedAreaCalculatorAbout;