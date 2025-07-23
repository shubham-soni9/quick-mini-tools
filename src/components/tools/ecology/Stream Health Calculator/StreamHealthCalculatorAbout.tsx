import React from "react";

const StreamHealthCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Stream Health Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Stream Health Calculator is a valuable tool designed to provide a comprehensive, yet simplified, assessment of the ecological condition of streams and rivers. Healthy streams are the lifeblood of terrestrial and aquatic ecosystems, providing essential services such as clean water, habitat for diverse species, nutrient cycling, and flood regulation. However, human activities often lead to degradation of these vital systems.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Assessing stream health involves evaluating multiple factors, as no single parameter can fully capture the complexity of an aquatic ecosystem. This calculator integrates scores from three key indicators: macroinvertebrate communities (reflecting biological health), physical habitat quality, and overall water quality. By combining these aspects, the tool offers a holistic view of a stream's ecological integrity, helping to identify areas of concern and inform restoration or protection efforts.
            </p>
            <h5 className="text-lg font-semibold mb-2">Key Indicators of Stream Health:</h5>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Macroinvertebrate Biotic Index Score:</strong> Aquatic macroinvertebrates (insects, crustaceans, mollusks, worms) are excellent indicators of stream health. Different species have varying tolerances to pollution and habitat degradation. A high diversity and abundance of pollution-sensitive species (like mayflies, stoneflies, and caddisflies, often referred to as EPT taxa) indicate good water quality and habitat. This score typically comes from a standardized biotic index that assesses the community composition.</li>
              <li><strong>Physical Habitat Assessment Score:</strong> The physical structure of a stream and its surrounding riparian zone is crucial for its health. This score evaluates factors such as stream bed composition (e.g., presence of riffles, pools), bank stability, riparian vegetation, instream cover (e.g., large woody debris), and channel alteration. A healthy physical habitat provides diverse niches and supports a robust biological community.</li>
              <li><strong>Water Quality Index (WQI) Score:</strong> While biological and physical assessments provide a long-term view, chemical water quality parameters offer immediate insights into pollution levels. This score, often derived from a separate WQI calculation (like the one provided by our Water Quality Index Calculator), includes parameters such as pH, dissolved oxygen, nitrates, and phosphates. Good chemical water quality is fundamental for supporting aquatic life.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This calculator takes these individual scores and combines them using a simplified weighted average to produce an overall Stream Health Score. The weighting reflects the relative importance of each factor in determining the ecological health of a stream.
            </p>
            <h5 className="text-lg font-semibold mb-2">How to Use the Stream Health Calculator</h5>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use this calculator, you will need to have pre-determined scores for the three key indicators. These scores are typically obtained through field surveys and laboratory analyses using established methodologies (e.g., EPA rapid bioassessment protocols, state-specific stream assessment methods).
            </p>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Macroinvertebrate Biotic Index Score:</strong> Input a score, typically ranging from 0 to 30 (or similar scale depending on the specific index used), reflecting the health based on macroinvertebrate communities.</li>
              <li><strong>Physical Habitat Assessment Score:</strong> Input a score, typically ranging from 0 to 20 (or similar scale), reflecting the quality of the physical stream habitat.</li>
              <li><strong>Water Quality Index (WQI) Score:</strong> Input an overall water quality score, typically ranging from 0 to 100, obtained from a chemical water quality assessment.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              After entering these scores and clicking "Calculate," the tool will provide an overall Stream Health Score and an associated status (e.g., Excellent, Good, Fair, Poor). It will also display the individual scores and statuses for each contributing factor, allowing you to pinpoint which aspects of the stream's health are most impacted or are performing well.
            </p>
            <h5 className="text-lg font-semibold mb-2">Interpreting the Stream Health Results</h5>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The overall Stream Health Score provides a general classification:
            </p>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Excellent:</strong> Indicates a healthy, undisturbed stream with high biodiversity and robust ecosystem functions.</li>
              <li><strong>Good:</strong> Suggests a healthy stream with minor impairments, still supporting diverse aquatic life.</li>
              <li><strong>Fair:</strong> Points to a moderately impaired stream, where some aquatic life may be stressed, and ecosystem functions might be compromised.</li>
              <li><strong>Poor:</strong> Signifies a severely degraded stream, often with low biodiversity, significant pollution, and impaired ecosystem functions.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This calculator is a valuable resource for:
            </p>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Environmental Managers:</strong> For rapid assessment and prioritization of stream segments for restoration or protection.</li>
              <li><strong>Researchers:</strong> To quickly synthesize and compare stream health data across different sites or over time.</li>
              <li><strong>Students and Educators:</strong> As a practical tool for learning about stream ecology and bioassessment methods.</li>
              <li><strong>Citizen Scientists:</strong> To contribute to local stream monitoring efforts and understand the health of their waterways.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              By integrating biological, physical, and chemical indicators, the Stream Health Calculator offers a holistic and accessible approach to evaluating the condition of our vital freshwater resources. This understanding is fundamental for effective conservation, sustainable management, and ensuring that streams continue to provide their invaluable ecological services for future generations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamHealthCalculatorAbout;
