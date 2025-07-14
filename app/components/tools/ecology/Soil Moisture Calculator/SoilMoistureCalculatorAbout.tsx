import React from "react";

const SoilMoistureCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Soil Moisture Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Soil Moisture Calculator is an essential tool for farmers, gardeners, hydrologists, and environmental scientists to accurately determine the water content in soil. Understanding soil moisture is fundamental for efficient irrigation scheduling, optimizing crop yields, managing water resources, and predicting hydrological processes like runoff and infiltration. This calculator helps translate raw measurements into meaningful insights about the soil's water status and its capacity to hold water for plants.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Soil Moisture</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Soil moisture refers to the amount of water held in the spaces between soil particles. It is a critical component of the soil ecosystem, influencing plant growth, nutrient transport, microbial activity, and heat transfer. Soil moisture can be expressed in several ways, with the most common being gravimetric and volumetric content.
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Gravimetric Soil Moisture Content (θg):</strong> This is the mass of water per unit mass of dry soil, typically expressed as a percentage. It is determined by weighing a soil sample before and after oven-drying.</li>
              <li><strong>Volumetric Soil Moisture Content (θv):</strong> This is the volume of water per unit volume of bulk soil, also expressed as a percentage. It is often more useful for irrigation and hydrological modeling as it directly relates to the amount of water available in a given soil volume.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Key Water Holding Capacities</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Not all water in the soil is equally available to plants. The concept of water holding capacity defines the range of soil moisture that is beneficial for plant growth:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Field Capacity (FC)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Field capacity is the amount of soil moisture or water content held in the soil after excess water has drained away and the rate of downward movement has materially decreased, which usually takes place within 2–3 days after a rain or irrigation. At field capacity, water is held tightly enough by soil particles against the force of gravity but is still readily available to plants.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Wilting Point (WP)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The wilting point is the minimum amount of water in the soil that the plant requires not to wilt. At this point, the water is held so tightly by soil particles that plant roots cannot extract it, leading to permanent wilting and eventual death of the plant.
                </p>
              </div>
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The difference between Field Capacity and Wilting Point defines the Plant Available Water (PAW).
            </p>

            <h4 className="text-xl font-semibold mb-3">Plant Available Water (PAW)</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Plant Available Water (PAW), also known as available water capacity (AWC), is the amount of water that a soil can store and release for plant use. It is the water held in the soil between field capacity and the permanent wilting point. PAW is a crucial metric for irrigation management, as it indicates how much water can be stored in the root zone and used by crops before irrigation is needed.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              PAW is typically expressed in units of depth (e.g., millimeters or inches) for a given soil depth, allowing for direct comparison with rainfall or irrigation amounts.
            </p>

            <h4 className="text-xl font-semibold mb-3">How Our Soil Moisture Calculator Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator provides a practical way to determine current soil moisture and estimate plant available water based on laboratory or field measurements. It simplifies the calculations, making it accessible for various applications.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Input Parameters:</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li><strong>Wet Soil Weight (g):</strong> The weight of your soil sample immediately after collection, before any drying.</li>
                  <li><strong>Dry Soil Weight (g):</strong> The weight of the same soil sample after it has been oven-dried to a constant mass (typically at 105°C for 24-48 hours).</li>
                  <li><strong>Bulk Density (g/cm³):</strong> The mass of dry soil per unit volume, including pore space. This can be measured or estimated based on soil type.</li>
                  <li><strong>Field Capacity (gravimetric %):</strong> The gravimetric moisture content of your soil at field capacity. This is typically determined through laboratory analysis or estimated based on soil texture.</li>
                  <li><strong>Wilting Point (gravimetric %):</strong> The gravimetric moisture content of your soil at the permanent wilting point. Also determined through laboratory analysis or estimation.</li>
                  <li><strong>Soil Depth (cm):</strong> The depth of the soil layer (e.g., root zone depth) for which you want to calculate Plant Available Water.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Calculation Logic:</h5>
                <p className="text-sm text-base-content/70">
                  The calculator performs the following steps:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-sm text-base-content/70 mb-4">
                  <li><strong>Gravimetric Soil Moisture Content:</strong> Calculated from the wet and dry weights of the soil sample.</li>
                  <li><strong>Volumetric Soil Moisture Content:</strong> Converted from gravimetric moisture using the bulk density. This is often more practical for irrigation planning.</li>
                  <li><strong>Plant Available Water (PAW):</strong> Calculated based on the difference between field capacity and wilting point, bulk density, and the specified soil depth. This gives you the total amount of water available to plants in that soil layer.</li>
                </ol>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Gravimetric Moisture (%) = ((Wet Soil Weight - Dry Soil Weight) / Dry Soil Weight) * 100
                </p>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Volumetric Moisture (%) = (Gravimetric Moisture / 100) * Bulk Density * 100
                </p>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Plant Available Water (mm) = ((Field Capacity - Wilting Point) / 100) * Bulk Density * Soil Depth * 10 (conversion from cm to mm)
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Applications of Soil Moisture Data</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Accurate soil moisture information is critical for various applications:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Agriculture and Irrigation Management</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Optimizing irrigation schedules to prevent over or under-watering.</li>
                  <li>• Maximizing water use efficiency and reducing water waste.</li>
                  <li>• Predicting crop water stress and yield potential.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Hydrology and Water Resources</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Estimating runoff and infiltration rates for flood forecasting.</li>
                  <li>• Modeling groundwater recharge.</li>
                  <li>• Assessing regional water balances.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Environmental Science and Ecology</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Understanding ecosystem functioning and plant water uptake.</li>
                  <li>• Monitoring drought conditions and their impact on vegetation.</li>
                  <li>• Assessing soil health and its resilience to climate change.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Construction and Engineering</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Determining soil stability for construction projects.</li>
                  <li>• Designing foundations and drainage systems.</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations and Considerations of This Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While this calculator is a useful tool, it's important to be aware of its limitations:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Assumptions:</strong> Assumes water density of 1 g/cm³ for volumetric calculations, which is generally accurate for practical purposes.</li>
              <li><strong>Input Accuracy:</strong> The accuracy of the results is highly dependent on the precision of your input measurements (wet/dry weights, bulk density, field capacity, wilting point).</li>
              <li><strong>Field Capacity and Wilting Point Variability:</strong> These values are not constant and can vary with soil texture, organic matter content, and compaction. Laboratory determination or reliable estimates for your specific soil type are crucial.</li>
              <li><strong>Spatial and Temporal Variability:</strong> Soil moisture can vary significantly across a field and over time. A single measurement may not represent the entire area or long-term conditions.</li>
              <li><strong>Does Not Account for Salinity:</strong> High soil salinity can affect water availability to plants, which is not factored into this basic calculation.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              For critical applications or detailed research, consider using advanced soil moisture sensors (e.g., TDR, capacitance probes) for continuous monitoring and consulting with soil scientists or irrigation specialists.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed">
              The Soil Moisture Calculator provides a practical and accessible way to quantify soil water content and plant available water. By understanding these fundamental soil properties, users can make more informed decisions regarding irrigation, crop management, and overall soil health. Efficient water management is key to sustainable agriculture and environmental stewardship, and this tool serves as a valuable step towards achieving those goals. Use it to gain deeper insights into your soil's water dynamics and optimize your water use practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoilMoistureCalculatorAbout;