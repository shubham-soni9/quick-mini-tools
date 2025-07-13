import React from "react";

const PaintCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Paint Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Paint Calculator is an essential tool for anyone planning a painting project, whether it's a single room refresh, an entire home makeover, or a commercial space renovation. Accurately estimating the amount of paint needed is crucial to avoid common pitfalls: buying too little paint, which leads to delays and potential color matching issues, or buying too much, resulting in wasted money and leftover cans. This calculator simplifies the process by taking into account room dimensions, the number of doors and windows, the desired number of coats, and the paint's coverage rate, providing you with a precise estimate of gallons needed and the associated cost.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Accurate Paint Estimation Matters</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Precision in paint calculation offers several significant advantages:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Cost Savings:</b> Prevents over-purchasing, saving you money on unnecessary paint and disposal.</li>
              <li><b>Time Efficiency:</b> Avoids multiple trips to the store for more paint, keeping your project on schedule.</li>
              <li><b>Consistent Color:</b> Ensures you buy enough paint from the same batch, minimizing variations in color that can occur between different production runs.</li>
              <li><b>Reduced Waste:</b> Contributes to environmental responsibility by minimizing unused paint that might otherwise end up in landfills.</li>
              <li><b>Accurate Budgeting:</b> Provides a clear financial picture for the painting portion of your project.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Key Factors in Paint Calculation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator considers the most important variables to give you a reliable estimate:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">1. Room Dimensions (Length, Width, Height)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  These measurements are used to calculate the total surface area of the walls and ceiling. The perimeter of the room multiplied by the height gives you the wall area. For ceilings, it's simply length multiplied by width.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">2. Number of Doors and Windows</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  These openings are typically not painted, so their area is subtracted from the total wall area to determine the actual paintable surface. The calculator uses average dimensions for these openings.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">3. Number of Coats</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Most painting projects require two coats for optimal coverage, durability, and color vibrancy. However, factors like color change (dark to light), paint quality, or surface porosity might necessitate more coats.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">4. Paint Coverage Rate</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the estimated square footage a single gallon of paint can cover in one coat. This information is usually found on the paint can label and can vary by paint type (e.g., primer, latex, oil-based) and finish.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">5. Paint Cost Per Gallon</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Inputting the price of your chosen paint allows the calculator to provide a total estimated material cost for your project.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use the Paint Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is user-friendly and designed to provide quick, accurate estimates. Follow these simple steps:
            </p>
            <ol className="list-decimal list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Measure Your Room:</b>
                <ul className="list-disc list-inside ml-4">
                  <li><b>Room Length (feet):</b> Measure the length of the room.</li>
                  <li><b>Room Width (feet):</b> Measure the width of the room.</li>
                  <li><b>Room Height (feet):</b> Measure the height from floor to ceiling.</li>
                </ul>
              </li>
              <li><b>Count Openings:</b>
                <ul className="list-disc list-inside ml-4">
                  <li><b>Number of Doors:</b> Count all doors in the room.</li>
                  <li><b>Number of Windows:</b> Count all windows in the room.</li>
                </ul>
              </li>
              <li><b>Specify Coats:</b> Enter the desired number of paint coats (typically 2).</li>
              <li><b>Input Paint Details:</b>
                <ul className="list-disc list-inside ml-4">
                  <li><b>Paint Coverage (sq ft per gallon):</b> Find this on your paint can label.</li>
                  <li><b>Paint Cost Per Gallon ($):</b> Enter the price of one gallon of your chosen paint.</li>
                </ul>
              </li>
              <li><b>Calculate:</b> Click the "Calculate Paint Needs" button. The calculator will instantly display the total wall area, paintable area, gallons needed, and the total estimated paint cost.</li>
              <li><b>Clear All:</b> Use the "Clear All" button to reset the form and start a new calculation.</li>
            </ol>

            <h4 className="text-xl font-semibold mb-3">Practical Applications and Benefits</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Paint Calculator is versatile and beneficial for various painting scenarios:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Interior Painting</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Estimating paint for bedrooms, living rooms, kitchens, and bathrooms.</li>
                  <li>Planning for accent walls or multiple color schemes.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Exterior Painting</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Calculating paint for house siding, trim, and doors.</li>
                  <li>Estimating for fences, decks, or sheds.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Commercial Projects</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Estimating paint for offices, retail spaces, or warehouses.</li>
                  <li>Budgeting for large-scale painting contracts.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">DIY Enthusiasts</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Simplifying the planning process for personal home projects.</li>
                  <li>Ensuring they have enough paint before starting.</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tips for Accurate Measurements and Painting Success</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To get the most out of your paint calculation and ensure a smooth painting process, consider these tips:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Measure Accurately:</b> Use a reliable tape measure. Measure each wall's length and height, even if the room seems perfectly square, as slight variations can occur.</li>
              <li><b>Account for Irregularities:</b> For rooms with unique architectural features, arches, or built-ins, you may need to break down the surfaces into simpler geometric shapes and calculate their areas individually.</li>
              <li><b>Consider Surface Texture:</b> Rough or highly textured surfaces (like stucco or heavily textured drywall) will absorb more paint and may require more gallons than smooth surfaces. Adjust your paint coverage rate accordingly.</li>
              <li><b>Primer Usage:</b> If you're painting over a dark color with a light one, or painting new drywall, using a primer first can significantly reduce the number of topcoats needed, saving paint and money.</li>
              <li><b>Ceiling Paint:</b> Remember to calculate paint for the ceiling separately if you plan to paint it. The calculator focuses on walls, but you can use the room length and width to estimate ceiling area.</li>
              <li><b>Trim and Doors:</b> If you're painting trim, doors, or windows, these areas will require separate calculations based on their linear footage or surface area.</li>
              <li><b>Buy a Little Extra:</b> Even with accurate calculations, it's a good idea to buy a small amount of extra paint (e.g., a quart or a half-gallon) for touch-ups later.</li>
              <li><b>Ventilation:</b> Ensure good ventilation during and after painting to help the paint dry properly and dissipate fumes.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Understanding Paint Coverage and Types</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The paint coverage rate is a crucial input. It can vary based on:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Paint Type:</b> Primers, latex paints, oil-based paints, and specialty paints (e.g., one-coat coverage) have different spread rates.</li>
              <li><b>Sheen:</b> Flat paints tend to cover more area than high-gloss paints.</li>
              <li><b>Surface Porosity:</b> Unprimed drywall or highly porous surfaces will absorb more paint than previously painted, smooth surfaces.</li>
              <li><b>Application Method:</b> Spraying paint often uses more paint than rolling or brushing.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Always refer to the specific paint can label for the most accurate coverage rate for your chosen product. If the label provides a range (e.g., 250-400 sq ft/gallon), use the lower end of the range for a more conservative estimate, especially if painting over a dark color or a porous surface.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Paint Calculator is an invaluable resource for streamlining your painting projects. By providing precise estimates of paint quantity and cost, it helps you budget effectively, avoid unnecessary expenses, and ensure a smooth, successful painting experience. Whether you're a seasoned painter or a first-time DIYer, leveraging this tool will save you time, money, and the frustration of running out of paint mid-project. Start calculating your paint needs today and transform your space with confidence and efficiency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaintCalculatorAbout;