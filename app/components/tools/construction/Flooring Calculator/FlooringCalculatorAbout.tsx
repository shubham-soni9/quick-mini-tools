import React from "react";

const FlooringCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Flooring Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Flooring Calculator, an indispensable tool for homeowners, interior designers, contractors, and anyone planning a flooring project. This calculator simplifies the process of estimating the exact amount of flooring material you'll need for any room, ensuring you purchase the right quantity without costly overages or frustrating shortages. Accurate material estimation is crucial for staying within budget and completing your project efficiently.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Why Accurate Flooring Calculation is Essential
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cost Savings</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Over-ordering leads to wasted material and money. Under-ordering means extra trips to the store, potential delays, and the risk of not finding the exact same dye lot or style.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Time Efficiency</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Having all your materials on hand before starting prevents interruptions and keeps your project moving smoothly.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Seamless Installation</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Ensuring you have enough material, including for cuts and mistakes, helps achieve a professional and continuous look without patchwork.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How Our Calculator Works
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Flooring Calculator simplifies the process of estimating material needs. Here's a breakdown of the steps it performs:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">1. Input Room Dimensions</h5>
                <p className="text-sm text-base-content/70">
                  You provide the length and width of the room in feet. For irregularly shaped rooms, it's best to break them down into rectangular sections, calculate each, and sum the areas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">2. Calculate Base Area</h5>
                <p className="text-sm text-base-content/70">
                  The calculator first determines the basic area of the room in square feet (Length × Width).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">3. Account for Waste</h5>
                <p className="text-sm text-base-content/70">
                  A crucial step! You input a waste percentage (typically 5-15% depending on the flooring type and room complexity). This accounts for cuts, mistakes, and future repairs. The calculator adds this percentage to the base area to give you the total material needed.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">4. Convert to Square Yards (Optional)</h5>
                <p className="text-sm text-base-content/70">
                  Many flooring materials, especially carpet, are sold by the square yard. The calculator converts the total material needed from square feet to square yards (1 square yard = 9 square feet).
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Factors Influencing Waste Percentage
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The amount of waste you should factor in depends on several variables:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Flooring Type</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Tile:** 10-15% (due to cuts, breakage, and pattern matching)</li>
                  <li>• **Hardwood/Laminate:** 7-10% (for cuts and end pieces)</li>
                  <li>• **Vinyl/Linoleum:** 5-10% (less waste, but still needed for cuts)</li>
                  <li>• **Carpet:** 5-10% (depends on room shape and pattern repeat)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Room Shape and Size</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Irregular Rooms:** Rooms with many angles, alcoves, or curves will require a higher waste percentage.</li>
                  <li>• **Small Rooms:** Often have a higher waste percentage proportionally due to more cuts.</li>
                  <li>• **Large Rooms:** May have a lower waste percentage as fewer cuts are needed relative to the total area.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pattern and Direction</h5>
                <p className="text-sm text-base-content/70">
                  Flooring with a specific pattern repeat or that needs to be laid in a particular direction (e.g., wood planks) will generally require more waste.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Installer Skill Level</h5>
                <p className="text-sm text-base-content/70">
                  Experienced installers may generate less waste than DIYers or novices.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Measuring Your Room
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Accurate measurements are the foundation of a successful flooring project. Here are some tips:
              </p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>
                  **Measure Twice:** Always measure the length and width of your room at multiple points to account for any irregularities. Use the largest measurements.
                </li>
                <li>
                  **Account for Obstacles:** Don't forget to measure around obstacles like cabinets, islands, or fireplaces. These areas still need flooring.
                </li>
                <li>
                  **Sketch Your Room:** Draw a simple diagram of your room, noting all dimensions. This helps visualize the layout and identify any tricky areas.
                </li>
                <li>
                  **Include Closets and Alcoves:** These areas are often overlooked but require flooring.
                </li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Flooring Calculator
            </h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Accuracy and Precision</h5>
                <p className="text-sm text-base-content/70">
                  Our calculator provides highly accurate estimates, minimizing waste and ensuring you order the right amount.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cost Savings</h5>
                <p className="text-sm text-base-content/70">
                  Avoid over-ordering and extra trips to the store, leading to significant cost efficiencies for your project.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Time Efficiency</h5>
                <p className="text-sm text-base-content/70">
                  Get instant calculations, saving you valuable time in the planning phase.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">User-Friendly Interface</h5>
                <p className="text-sm text-base-content/70">
                  Designed for ease of use, accessible to everyone from seasoned professionals to first-time DIYers.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Flooring Calculator is an indispensable tool for anyone undertaking a flooring project. By providing precise material estimates and accounting for waste, it helps you plan efficiently, save costs, and ensure a smooth, successful installation. Use this calculator to take the guesswork out of your flooring orders and transform your space with confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlooringCalculatorAbout;