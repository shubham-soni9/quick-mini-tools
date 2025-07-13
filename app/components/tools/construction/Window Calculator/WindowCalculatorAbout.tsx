import React from "react";

const WindowCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Window Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Window Calculator is an essential tool for homeowners, builders, and contractors involved in window replacement, new construction, or energy efficiency upgrades. Windows play a crucial role in a building's energy performance, natural lighting, ventilation, and aesthetic appeal. Selecting the right windows involves understanding various metrics beyond just size, such as U-factor and Solar Heat Gain Coefficient (SHGC), which directly impact energy consumption and indoor comfort. This calculator helps you compare different windows based on their dimensions, energy performance ratings, and cost, providing a comprehensive overview to aid in making informed decisions for your project.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Accurate Window Selection Matters</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Choosing the right windows can have a significant impact on your home or building:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Energy Efficiency:</b> High-performance windows reduce heat loss in winter and heat gain in summer, leading to lower heating and cooling bills.</li>
              <li><b>Comfort:</b> Minimize drafts, cold spots, and excessive heat gain, creating a more comfortable indoor environment.</li>
              <li><b>Natural Lighting:</b> Optimize daylighting to reduce reliance on artificial lighting.</li>
              <li><b>Noise Reduction:</b> Better windows can significantly reduce outdoor noise infiltration.</li>
              <li><b>UV Protection:</b> Advanced glazings can block harmful UV rays, protecting furniture and flooring from fading.</li>
              <li><b>Resale Value:</b> Energy-efficient and aesthetically pleasing windows can increase a property's market value.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Key Metrics for Window Performance</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding these technical terms is vital for selecting energy-efficient windows:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">1. U-Factor</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The U-factor (or U-value) measures how well a window prevents heat from escaping a building. It represents the rate of heat transfer through the window. A lower U-factor indicates better insulating properties and less heat loss. U-factor values typically range from 0.20 to 1.20. This is especially important in colder climates.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">2. Solar Heat Gain Coefficient (SHGC)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  SHGC measures how much solar radiation (heat from the sun) passes through a window. A lower SHGC means less solar heat gain, which is beneficial in warmer climates to reduce air conditioning loads. SHGC values range from 0 to 1.0. A window with an SHGC of 0.30 blocks 70% of solar heat.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">3. Visible Transmittance (VT)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  VT measures how much visible light passes through a window. A higher VT means more natural light. Values range from 0 to 1.0. While not directly in this calculator, it's an important consideration for daylighting.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">4. Air Leakage (AL)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  AL measures the amount of air that infiltrates through a window assembly. A lower AL rating indicates less air leakage, which improves energy efficiency and comfort. Measured in cubic feet per minute per square foot of window area.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use the Window Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is designed to help you compare and estimate the performance and cost of multiple windows. Follow these simple steps:
            </p>
            <ol className="list-decimal list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Add Window:</b> Start by adding a section for each window you want to evaluate. Click "Add Window" to add more sections.</li>
              <li><b>Enter Window Details:</b> For each window, input the following:
                <ul className="list-disc list-inside ml-4">
                  <li><b>Width (inches):</b> The width of the window opening.</li>
                  <li><b>Height (inches):</b> The height of the window opening.</li>
                  <li><b>U-Factor:</b> The U-factor rating of the window (found on the NFRC label).</li>
                  <li><b>SHGC (Solar Heat Gain Coefficient):</b> The SHGC rating of the window (found on the NFRC label).</li>
                  <li><b>Cost ($):</b> The individual cost of the window unit.</li>
                </ul>
              </li>
              <li><b>Calculate:</b> Click the "Calculate Window Performance" button. The calculator will instantly display the total window area, the average U-factor, average SHGC across all entered windows, and the total estimated cost.</li>
              <li><b>Clear All:</b> Use the "Clear All" button to reset the form and start a new calculation.</li>
            </ol>

            <h4 className="text-xl font-semibold mb-3">Practical Applications and Benefits</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Window Calculator is versatile and beneficial for various scenarios:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Window Replacement Projects</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Comparing energy performance and costs of different replacement window options.</li>
                  <li>Determining the overall energy savings potential of an upgrade.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">New Home Construction</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Selecting windows that meet specific energy code requirements for new builds.</li>
                  <li>Optimizing window placement and performance for passive solar design.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Energy Audits & Upgrades</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Assessing the current performance of existing windows.</li>
                  <li>Identifying areas where window upgrades would yield the most significant energy savings.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Budgeting & Cost Analysis</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Estimating the total material cost for multiple windows.</li>
                  <li>Comparing the cost-effectiveness of different window types or brands.</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tips for Choosing the Right Windows</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Beyond the numbers, consider these factors when selecting windows:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Climate Zone:</b> Your geographic location and climate play a huge role. In cold climates, prioritize low U-factors. In hot climates, prioritize low SHGC.</li>
              <li><b>Window Type:</b> Different window types (e.g., double-hung, casement, picture, sliding) offer varying levels of energy efficiency, ventilation, and aesthetics.</li>
              <li><b>Frame Material:</b> Common frame materials include vinyl, wood, fiberglass, and aluminum. Each has different insulating properties, maintenance requirements, and costs.</li>
              <li><b>Glazing Options:</b> Single, double, or triple-pane glass, low-emissivity (Low-E) coatings, and inert gas fills (argon, krypton) significantly impact U-factor and SHGC.</li>
              <li><b>Installation:</b> Proper installation is as critical as the window's performance ratings. Even the best window will perform poorly if not installed correctly.</li>
              <li><b>Building Codes:</b> Ensure your chosen windows meet or exceed local building code requirements for energy efficiency.</li>
              <li><b>Warranty:</b> Check the manufacturer's warranty for both the window unit and the glass.</li>
              <li><b>Aesthetics:</b> Consider how the windows will look with your home's architectural style and interior design.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Understanding NFRC Labels</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The National Fenestration Rating Council (NFRC) provides independent ratings for windows, doors, and skylights. Always look for the NFRC label when purchasing windows, as it provides standardized performance data. The label typically includes:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>U-Factor:</b> As discussed, measures heat loss.</li>
              <li><b>SHGC:</b> As discussed, measures solar heat gain.</li>
              <li><b>Visible Transmittance (VT):</b> Measures visible light transmission.</li>
              <li><b>Air Leakage (AL):</b> Measures air infiltration.</li>
              <li><b>Condensation Resistance (CR):</b> Measures the ability of a window to resist condensation formation. Higher numbers are better.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              These ratings allow for an apples-to-apples comparison between different window products.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Window Calculator is an invaluable resource for making informed decisions about window selection. By providing clear estimates of total area, average energy performance metrics (U-factor, SHGC), and total cost, it empowers users to choose windows that not only enhance their home's aesthetics but also contribute significantly to energy efficiency and indoor comfort. Whether you're undertaking a major renovation or simply replacing a single window, leveraging this tool will streamline your decision-making process, optimize your investment, and help create a more sustainable and comfortable living environment. Start calculating your window needs today and open the door to energy savings and enhanced home value.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WindowCalculatorAbout;