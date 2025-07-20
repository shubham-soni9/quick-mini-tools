import React from "react";

const WetlandFunctionCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Wetland Function Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Wetland Function Calculator is an essential tool designed to help environmental professionals, researchers, students, and policymakers assess the ecological functions and ecosystem services provided by wetlands. Wetlands are among the most productive ecosystems on Earth, offering a myriad of benefits that are crucial for both natural environments and human well-being. This calculator provides a simplified yet insightful approach to understanding the complex roles wetlands play in our environment.
            </p>

            <h4 className="text-xl font-semibold mb-3">What are Wetlands?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Wetlands are areas where water covers the soil, or is present either at or near the surface of the soil all year or for varying periods of time during the year, including during the growing season. They are characterized by unique vegetation—hydrophytes—that are adapted to living in saturated soil conditions, and by hydric soils, which are soils that formed under conditions of saturation, flooding, or ponding long enough during the growing season to develop anaerobic conditions in the upper part.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Examples of wetlands include marshes, swamps, bogs, fens, and estuaries. Each type has distinct characteristics based on its hydrology, vegetation, and soil composition. Despite their diversity, all wetlands share the common feature of being saturated with water, which dictates their ecological processes and the functions they perform.
            </p>

            <h4 className="text-xl font-semibold mb-3">Key Functions of Wetlands</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Wetlands perform a wide array of critical ecological functions that contribute significantly to environmental health and human welfare. Understanding these functions is vital for their conservation and management.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Water Quality Improvement</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Wetlands act as natural filters, removing pollutants such as excess nutrients (nitrogen and phosphorus), sediments, and toxic chemicals from water. The dense vegetation slows down water flow, allowing suspended particles to settle, while microbial processes in the anaerobic soils break down contaminants. This natural purification process is crucial for maintaining the health of rivers, lakes, and coastal waters.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Flood Control and Attenuation</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Wetlands serve as natural sponges, absorbing and storing large amounts of floodwater. This reduces the velocity and volume of water downstream, thereby mitigating flood damage to communities and infrastructure. By slowing down water, wetlands also help replenish groundwater supplies.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Biodiversity Support</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Wetlands are incredibly biodiverse ecosystems, providing habitat for a vast array of plant and animal species. They are critical breeding grounds, nurseries, and feeding areas for fish, birds, amphibians, reptiles, and numerous invertebrates. Many endangered and threatened species rely on wetlands for their survival.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Shoreline Stabilization and Erosion Control</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Coastal wetlands, such as salt marshes and mangrove forests, protect shorelines from erosion caused by waves, currents, and storms. Their extensive root systems bind the soil, preventing sediment loss and maintaining the integrity of coastal areas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Groundwater Recharge</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Many wetlands play a vital role in recharging groundwater aquifers. As water slowly infiltrates through wetland soils, it replenishes underground water reserves, which are essential sources of drinking water and irrigation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Climate Change Mitigation</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Wetlands, particularly peatlands and mangroves, are significant carbon sinks, storing vast amounts of carbon in their soils and vegetation. This helps to mitigate climate change by removing carbon dioxide from the atmosphere.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Ecosystem Services Provided by Wetlands</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Beyond their ecological functions, wetlands provide numerous "ecosystem services"—benefits that humans derive from ecosystems. These services have significant economic, social, and cultural value.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Provisioning Services</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Food (fish, shellfish, wild rice)</li>
                  <li>• Fresh water</li>
                  <li>• Timber and other plant products</li>
                  <li>• Genetic resources</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Regulating Services</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Water purification and waste treatment</li>
                  <li>• Flood and storm protection</li>
                  <li>• Disease regulation</li>
                  <li>• Climate regulation (carbon sequestration)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cultural Services</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Recreational opportunities (fishing, hunting, birdwatching)</li>
                  <li>• Aesthetic beauty and inspiration</li>
                  <li>• Spiritual and religious values</li>
                  <li>• Educational and research opportunities</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Supporting Services</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Nutrient cycling</li>
                  <li>• Soil formation</li>
                  <li>• Primary production</li>
                  <li>• Habitat provision</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How Our Wetland Function Calculator Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Wetland Function Calculator provides a simplified model to estimate the functional capacity and potential ecosystem service value of a wetland based on key input parameters. While not a substitute for detailed scientific assessment, it offers a valuable preliminary insight and educational tool.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Input Parameters:</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li><strong>Wetland Area (acres):</strong> The physical size of the wetland. Larger wetlands generally have a greater capacity to perform functions and provide services.</li>
                  <li><strong>Water Quality Index (0-100):</strong> A score reflecting the overall health of the water within the wetland. Higher scores indicate better water quality, suggesting more effective filtration and purification functions.</li>
                  <li><strong>Biodiversity Index (0-1):</strong> A quantitative measure of the variety of life within the wetland (e.g., Shannon or Simpson index). Higher biodiversity often correlates with a more resilient and functionally diverse ecosystem.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Calculation Logic (Simplified):</h5>
                <p className="text-sm text-base-content/70">
                  The calculator uses a weighted formula to derive a "Function Score" and a "Hypothetical Ecosystem Services Value." These formulas are illustrative and designed to demonstrate the principles of wetland valuation.
                </p>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Function Score (Simplified) = (Wetland Area * 0.5) + (Water Quality Index * 0.2) + (Biodiversity Index * 100 * 0.3)
                </p>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Ecosystem Services Value (Hypothetical) = Function Score * Wetland Area * 100
                </p>
                <p className="text-sm text-base-content/70 mt-2">
                  The Function Score aggregates the influence of size, water health, and species diversity. The Ecosystem Services Value then extrapolates this score into a hypothetical monetary value, emphasizing the economic benefits wetlands provide.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Why Use a Wetland Function Calculator?</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                This calculator serves several important purposes:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70">
                <li><strong>Educational Tool:</strong> Helps users understand the interconnectedness of wetland characteristics and their functional outputs.</li>
                <li><strong>Preliminary Assessment:</strong> Provides a quick, initial estimate of a wetland's ecological value, useful for early-stage planning or screening.</li>
                <li><strong>Advocacy and Awareness:</strong> Quantifying wetland functions and services can highlight their importance, supporting conservation efforts and policy decisions.</li>
                <li><strong>Comparative Analysis:</strong> Allows for a basic comparison between different wetland areas based on the input parameters.</li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations and Considerations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              It is crucial to acknowledge that this calculator provides a simplified model. Real-world wetland ecosystems are incredibly complex, influenced by a multitude of factors including hydrology, soil chemistry, climate, surrounding land use, and specific species interactions.
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Simplified Formulas:</strong> The formulas used are illustrative and do not capture the full complexity of ecological processes.</li>
              <li><strong>Data Accuracy:</strong> The accuracy of the results depends entirely on the accuracy and representativeness of the input data.</li>
              <li><strong>Context Specificity:</strong> Wetland functions can vary significantly based on geographic location, wetland type, and specific environmental conditions.</li>
              <li><strong>Not for Regulatory Use:</strong> This calculator is not intended for regulatory compliance, permitting, or detailed ecological impact assessments. Such applications require rigorous scientific methodologies and expert evaluation.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              For precise and comprehensive assessments, consult with wetland ecologists, hydrologists, and environmental scientists who can conduct on-site evaluations and apply advanced modeling techniques.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed">
              The Wetland Function Calculator is a valuable resource for gaining a foundational understanding of wetland ecology and the immense benefits these vital ecosystems provide. By inputting key parameters, users can quickly grasp the potential functional capacity and economic value of wetlands, fostering greater appreciation and supporting informed decisions for their protection and restoration. Use this tool as a starting point to explore the fascinating world of wetlands and their indispensable role in a healthy planet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WetlandFunctionCalculatorAbout;