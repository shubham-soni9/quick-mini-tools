import React from "react";

const WaterStressCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Water Stress Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Water Stress Calculator is a vital tool designed to help individuals, communities, businesses, and policymakers understand and quantify the level of water stress in a given region or system. Water stress occurs when the demand for water exceeds the available renewable water resources, or when poor water quality restricts its use. It is a growing global challenge with profound environmental, social, and economic implications. This calculator provides a simplified yet insightful approach to assessing water stress and per capita water availability.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Water Stress and Scarcity</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Water stress is a multifaceted concept that goes beyond mere physical scarcity. It encompasses issues of water quality, accessibility, and the environmental impact of water use. While often used interchangeably, water scarcity and water stress have distinct meanings:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Water Scarcity:</strong> Refers to the physical lack of sufficient available freshwater resources to meet demand. It can be absolute (physical scarcity) or economic (lack of infrastructure to access water).</li>
              <li><strong>Water Stress:</strong> A broader concept that includes water scarcity but also considers the difficulties in accessing water due to quality issues, infrastructure limitations, or competition among users. A region can have abundant water but still experience water stress if the water is polluted, inaccessible, or poorly managed.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The United Nations defines water stress as occurring when annual water supplies drop below 1,700 cubic meters per person. Below 1,000 cubic meters, it is considered water scarcity, and below 500 cubic meters, absolute water scarcity.
            </p>

            <h4 className="text-xl font-semibold mb-3">Causes of Water Stress</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Water stress is driven by a complex interplay of natural and anthropogenic factors:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Population Growth</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A growing global population directly increases the demand for water for domestic use, agriculture, and industry, putting immense pressure on finite freshwater resources.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Climate Change</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Altered precipitation patterns, increased frequency and intensity of droughts, melting glaciers, and rising temperatures all impact water availability and exacerbate water stress in many regions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Increased Water Demand</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Economic development, industrialization, and changing lifestyles lead to higher per capita water consumption. Agriculture, in particular, is a major water consumer, accounting for about 70% of global freshwater withdrawals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Water Pollution</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Contamination from industrial discharge, agricultural runoff, and untreated sewage renders freshwater unusable, effectively reducing the available supply and increasing water stress.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Inefficient Water Use</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Outdated irrigation techniques, leaky infrastructure, and lack of water-saving technologies contribute to significant water waste, intensifying stress on resources.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Poor Water Management</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Inadequate governance, lack of integrated water resource management plans, and insufficient investment in water infrastructure can lead to inefficient allocation and distribution of water.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Impacts of Water Stress</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The consequences of water stress are far-reaching and affect various aspects of life and the environment:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Environmental Degradation</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Depletion of rivers, lakes, and aquifers</li>
                  <li>• Loss of wetlands and aquatic ecosystems</li>
                  <li>• Increased pollution concentration</li>
                  <li>• Desertification and land degradation</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Food Insecurity</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Reduced agricultural yields due to water shortages</li>
                  <li>• Increased food prices and import dependency</li>
                  <li>• Impact on livestock and fisheries</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Health Risks</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Lack of access to safe drinking water</li>
                  <li>• Increased prevalence of water-borne diseases</li>
                  <li>• Poor sanitation and hygiene</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Economic Impacts</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Reduced industrial output and energy production</li>
                  <li>• Hindered economic growth and development</li>
                  <li>• Increased costs for water treatment and supply</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Social and Political Instability</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Water conflicts between regions or nations</li>
                  <li>• Forced migration and displacement</li>
                  <li>• Social unrest and inequality</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How Our Water Stress Calculator Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Water Stress Calculator provides a straightforward method to assess water stress based on two key indicators: the Water Stress Index and Per Capita Water Availability. It simplifies complex hydrological and socio-economic realities to offer a quick, indicative assessment.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Input Parameters:</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li><strong>Total Water Withdrawal (m³/year):</strong> This represents the total volume of freshwater extracted from surface or groundwater sources for all human uses within a specific region or system over a year. This includes water for agriculture, industry, domestic consumption, and energy production.</li>
                  <li><strong>Available Renewable Water (m³/year):</strong> This refers to the total annual volume of freshwater resources that are naturally renewed within a region, primarily through precipitation and inflow from upstream areas. It represents the sustainable supply of water.</li>
                  <li><strong>Population:</strong> The total number of people residing in the region or area under consideration. This is crucial for calculating per capita water availability.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Calculation Logic:</h5>
                <p className="text-sm text-base-content/70">
                  The calculator uses two primary formulas to derive its results:
                </p>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Water Stress Index (%) = (Total Water Withdrawal / Available Renewable Water) * 100
                </p>
                <p className="text-sm text-base-content/70 mt-2">
                  This index expresses water withdrawal as a percentage of available renewable water. A higher percentage indicates greater water stress. Generally, an index above 20% suggests water stress, above 40% indicates high stress, and above 60% indicates extreme stress.
                </p>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Per Capita Water Availability (m³/person/year) = Available Renewable Water / Population
                </p>
                <p className="text-sm text-base-content/70 mt-2">
                  This metric indicates the amount of renewable freshwater available per person per year. It is a widely used indicator for assessing water scarcity. Values below 1,700 m³/person/year suggest water stress, below 1,000 m³/person/year indicate water scarcity, and below 500 m³/person/year indicate absolute water scarcity.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Interpreting the Results</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator provides a clear indication of the water stress level:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Low Stress:</strong> Water Stress Index &lt; 20%</li>
              <li><strong>Moderate Stress:</strong> Water Stress Index 20% - 40%</li>
              <li><strong>High Stress:</strong> Water Stress Index 40% - 60%</li>
              <li><strong>Extreme Stress:</strong> Water Stress Index &gt; 60%</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              These thresholds are general guidelines. The actual experience of water stress can vary based on local conditions, infrastructure, and management practices.
            </p>

            <h4 className="text-xl font-semibold mb-3">Strategies for Addressing Water Stress</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Mitigating water stress requires a multi-pronged approach involving technological, policy, and behavioral changes:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Water Conservation and Efficiency</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Implementing water-saving technologies in agriculture (e.g., drip irrigation) and industry.</li>
                  <li>• Promoting domestic water conservation (e.g., low-flow fixtures, rainwater harvesting).</li>
                  <li>• Reducing water losses in distribution networks.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Sustainable Water Resource Management</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Integrated river basin management.</li>
                  <li>• Protecting and restoring natural water infrastructure (wetlands, forests).</li>
                  <li>• Regulating groundwater abstraction.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Alternative Water Sources</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Desalination of seawater (energy-intensive).</li>
                  <li>• Wastewater treatment and reuse for non-potable purposes.</li>
                  <li>• Stormwater harvesting.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Policy and Governance</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Implementing water pricing mechanisms that encourage efficient use.</li>
                  <li>• Strengthening water governance and regulatory frameworks.</li>
                  <li>• International cooperation for transboundary water resources.</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations and Considerations of This Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While useful, this calculator provides a simplified overview and has several limitations:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Simplified Metrics:</strong> It uses broad indicators and does not account for seasonal variations, spatial distribution of water, or specific water quality issues.</li>
              <li><strong>Data Dependency:</strong> The accuracy of results relies entirely on the accuracy and representativeness of the input data for water withdrawal, availability, and population.</li>
              <li><strong>No Socio-economic Factors:</strong> Does not incorporate socio-economic factors like water access infrastructure, water pricing, or political stability, which significantly influence actual water stress experienced by communities.</li>
              <li><strong>Not for Detailed Analysis:</strong> This tool is not intended for detailed hydrological modeling, policy formulation, or investment decisions.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              For comprehensive water resource planning and management, it is essential to consult with hydrologists, water resource engineers, environmental economists, and local authorities who can conduct detailed assessments and apply advanced modeling techniques.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed">
              The Water Stress Calculator serves as an accessible and educational tool to highlight the critical issue of water stress. By providing a quick assessment based on key parameters, it helps raise awareness about the balance between water demand and supply. Understanding these dynamics is the first step towards promoting sustainable water management practices, fostering conservation efforts, and ensuring water security for future generations. Use this tool to gain a foundational understanding and encourage informed discussions about one of the most pressing environmental challenges of our time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterStressCalculatorAbout;