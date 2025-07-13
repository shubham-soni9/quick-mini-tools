import React from "react";

const WaterQualityIndexCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Water Quality Index (WQI) Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Water Quality Index (WQI) Calculator is an indispensable tool for assessing and communicating the overall health of aquatic ecosystems. Water quality is a critical environmental concern, directly impacting human health, biodiversity, and the sustainability of natural resources. However, water quality data often involves numerous parameters (e.g., pH, dissolved oxygen, nitrates, turbidity), making it complex to interpret for non-experts. The WQI simplifies this complexity by aggregating multiple parameters into a single, easily understandable score, providing a snapshot of water health at a specific location and time.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This calculator provides a simplified yet effective method for determining a Water Quality Index based on several key parameters. It is designed to give a general indication of water quality, helping to identify potential pollution issues or areas requiring further investigation. While comprehensive water quality assessments involve more parameters and sophisticated methodologies, this tool serves as an excellent educational resource and a quick preliminary assessment tool.
            </p>
            <h5 className="text-lg font-semibold mb-2">Key Water Quality Parameters Included:</h5>
            <ul className="list-disc list-inside mb-4">
              <li><strong>pH:</strong> Measures the acidity or alkalinity of water. Most aquatic organisms thrive within a narrow pH range (typically 6.5-8.5). Extreme pH values can be lethal.</li>
              <li><strong>Dissolved Oxygen (DO):</strong> The amount of oxygen dissolved in water, essential for the survival of fish and other aquatic life. Low DO levels indicate pollution, often from organic matter decomposition.</li>
              <li><strong>Turbidity:</strong> A measure of the cloudiness or haziness of water caused by suspended particles. High turbidity can reduce light penetration, affecting aquatic plants, and can indicate erosion or pollution.</li>
              <li><strong>Nitrates (NO₃⁻):</strong> A form of nitrogen, often from agricultural runoff or sewage. High nitrate levels can lead to eutrophication (excessive algal growth) and can be harmful to aquatic life and human health.</li>
              <li><strong>Phosphates (PO₄³⁻):</strong> A form of phosphorus, also often from agricultural runoff or detergents. Like nitrates, high phosphate levels contribute to eutrophication.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Each of these parameters is assigned a score based on its measured value, reflecting its impact on water quality. These individual scores are then combined using a weighted average to produce the final Water Quality Index. The weighting reflects the relative importance of each parameter to overall aquatic ecosystem health.
            </p>
            <h5 className="text-lg font-semibold mb-2">How to Use the Water Quality Index Calculator</h5>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use this calculator, you will need to have measured values for pH, Dissolved Oxygen, Turbidity, Nitrates, and Phosphates from your water sample. Input these values into the respective fields. Ensure your units match those specified (mg/L for DO, Nitrates, Phosphates; NTU for Turbidity; standard pH scale).
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For example, if your water sample has:
            </p>
            <pre className="bg-base-200 p-2 rounded-md text-sm">pH: 7.5
Dissolved Oxygen: 7.0 mg/L
Turbidity: 8 NTU
Nitrates: 3.0 mg/L
Phosphates: 0.05 mg/L</pre>
            <p className="text-base-content/80 leading-relaxed mb-4">
              After entering the values and clicking "Calculate," the tool will provide an overall Water Quality Index score and an associated status (e.g., Excellent, Good, Fair, Poor). It will also show the individual score and status for each parameter, allowing you to see which factors are contributing positively or negatively to the overall water quality.
            </p>
            <h5 className="text-lg font-semibold mb-2">Interpreting the Water Quality Index</h5>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The final WQI score provides a general classification of water quality:
            </p>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Excellent:</strong> Water is of very high quality, suitable for most uses and supporting healthy aquatic ecosystems.</li>
              <li><strong>Good:</strong> Water quality is generally good, with minor impairments that may not significantly affect most uses or aquatic life.</li>
              <li><strong>Fair:</strong> Water quality is moderately impaired. Some uses may be limited, and aquatic ecosystems may show signs of stress.</li>
              <li><strong>Poor:</strong> Water quality is significantly impaired. Many uses may be restricted, and aquatic ecosystems are likely to be severely stressed or degraded.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              It's important to remember that this WQI is a simplified model. Real-world water quality assessment often involves more parameters (e.g., temperature, conductivity, fecal coliforms, heavy metals, pesticides) and more complex index calculations. However, this calculator provides a valuable starting point for understanding the concept of water quality assessment and the interplay of different parameters.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This tool is particularly useful for:
            </p>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Students and Educators:</strong> As a practical demonstration of water quality principles.</li>
              <li><strong>Citizen Scientists:</strong> For preliminary assessment of local water bodies.</li>
              <li><strong>Environmental Enthusiasts:</strong> To gain a quick understanding of water health.</li>
              <li><strong>Initial Screening:</strong> To identify areas that might require more detailed professional water quality analysis.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              By making water quality assessment more accessible, the Water Quality Index Calculator empowers individuals and communities to become more aware of their local aquatic environments and the factors that influence their health. This increased awareness is a crucial step towards promoting responsible water stewardship and protecting our planet's invaluable freshwater resources.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterQualityIndexCalculatorAbout;
