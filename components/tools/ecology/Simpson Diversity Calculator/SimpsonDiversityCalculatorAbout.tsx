import React from "react";

const SimpsonDiversityCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Simpson Diversity Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Simpson Diversity Index is a widely used metric in ecology to quantify the biodiversity of a habitat. Unlike the Shannon Diversity Index, which gives more weight to rare species, the Simpson Index (D) gives more weight to common or dominant species. It measures the probability that two individuals randomly selected from a sample will belong to the same species. A higher value of D indicates lower diversity (higher dominance), while a lower value of D indicates higher diversity.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Because a higher D value means lower diversity, the Simpson Index is often presented in two other forms to make interpretation more intuitive: the Inverse Simpson Index (1/D) and the Gini-Simpson Index (1-D). This calculator provides all three forms to give a comprehensive understanding of your community's diversity.
            </p>
            <h5 className="text-lg font-semibold mb-2">Understanding the Forms of Simpson Diversity</h5>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Simpson Index (D):</strong> This is the original formulation. It ranges from 0 to 1. A value of 0 means infinite diversity (no two individuals are the same species), and a value of 1 means no diversity (all individuals are the same species). Therefore, the closer D is to 0, the greater the diversity.</li>
              <li><strong>Inverse Simpson Index (1/D):</strong> This is the reciprocal of the original index. It ranges from 1 to the total number of species (species richness). A value of 1 means no diversity. The higher the value of 1/D, the greater the diversity. This form is often preferred because its interpretation is more straightforward: higher values mean higher diversity.</li>
              <li><strong>Gini-Simpson Index (1-D):</strong> This form represents the probability that two individuals randomly selected from a sample will belong to *different* species. It ranges from 0 to 1. A value of 0 means no diversity, and a value of 1 means infinite diversity. The higher the value of 1-D, the greater the diversity. This is also a very intuitive measure of diversity.
              </li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The formulas used are:
            </p>
            <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Simpson Index (D) = Σ [ni * (ni - 1)] / [N * (N - 1)]</p>
            <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Inverse Simpson Index (1/D) = 1 / D</p>
            <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Gini-Simpson Index (1-D) = 1 - D</p>
            <p className="text-sm text-base-content/60 mb-4">
              Where:
              <ul className="list-disc list-inside ml-4">
                <li>ni is the number of individuals of species i.</li>
                <li>N is the total number of individuals of all species.</li>
                <li>Σ denotes the sum over all species.</li>
              </ul>
            </p>
            <h5 className="text-lg font-semibold mb-2">Why Use the Simpson Diversity Index?</h5>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Simpson Index is particularly useful in situations where:
            </p>
            <ul className="list-disc list-inside mb-4">
              <li><strong>Dominance is Key:</strong> When you want to highlight the influence of dominant species on the overall community structure.</li>
              <li><strong>Sensitivity to Common Species:</strong> It is less sensitive to species richness and more sensitive to changes in the abundance of common species.</li>
              <li><strong>Ecological Impact Assessment:</strong> To assess the impact of disturbances that might disproportionately affect common species.</li>
              <li><strong>Conservation:</strong> To identify communities where a few species are highly dominant, which might indicate a less stable or less resilient ecosystem.</li>
            </ul>
            <h5 className="text-lg font-semibold mb-2">How to Use This Calculator</h5>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use the Simpson Diversity Calculator, you will need to input your species abundance data. This involves listing each species and the number of individuals observed for that species. You can enter data in a simple format, such as "SpeciesName Count" or just the "Count" if you don't need to name each species explicitly (the calculator will assign generic names like "Species 1", "Species 2", etc.).
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For example, if you observed 10 individuals of Species A, 5 of Species B, and 8 of Species C, you would input:
            </p>
            <pre className="bg-base-200 p-2 rounded-md text-sm">Species A 10
Species B 5
Species C 8</pre>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Or, if you only have counts:
            </p>
            <pre className="bg-base-200 p-2 rounded-md text-sm">10
5
8</pre>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator will then process this data to provide the Simpson Index (D), Inverse Simpson Index (1/D), Simpson Evenness (E), and the total number of species (S). The results are presented clearly, along with visual charts to help you interpret your data.
            </p>
            <h5 className="text-lg font-semibold mb-2">Interpreting the Results</h5>
            <p className="text-base-content/80 leading-relaxed mb-4">
              When interpreting the results, focus on the Inverse Simpson Index (1/D) or the Gini-Simpson Index (1-D) for a more intuitive understanding of diversity, where higher values mean greater diversity. The value of 1/D can be thought of as the \"effective number of species\" in the community, meaning the number of equally abundant species that would be needed to produce the observed diversity.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Simpson Evenness (E) provides a measure of how evenly distributed the abundances of species are. It is calculated as (1/D) / S, where S is the total number of species. A value closer to 1 indicates higher evenness, meaning species are more equally represented in the community.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This calculator is an invaluable resource for anyone involved in ecological studies, providing a quick, accurate, and user-friendly way to calculate and understand one of the most important measures of biodiversity. By facilitating the analysis of species diversity, it supports informed decision-making in conservation, environmental management, and ecological research, ultimately contributing to a better understanding and protection of our planet's rich biological heritage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpsonDiversityCalculatorAbout;