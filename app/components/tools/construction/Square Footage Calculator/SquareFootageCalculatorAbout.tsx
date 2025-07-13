import React from "react";

const SquareFootageCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Square Footage Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Square Footage Calculator is an essential tool for anyone undertaking home improvement projects, construction, landscaping, or even just rearranging furniture. It allows you to accurately determine the area of a space, which is crucial for estimating material quantities, calculating costs, and planning layouts. Whether you're buying flooring, paint, sod, or simply need to know the size of a room, this calculator simplifies the process and helps you avoid costly mistakes.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Accurate Square Footage Calculation Matters</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Precision in square footage calculations can save you time, money, and frustration. Here's why it's so important:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Material Estimation:</b> Most building materials (flooring, paint, wallpaper, tiles, sod) are sold by the square foot or square yard. Accurate calculations prevent over-ordering (wasted money) or under-ordering (delays and extra delivery fees).</li>
              <li><b>Cost Calculation:</b> Many services, like painting or flooring installation, are priced per square foot. Knowing the exact area allows for precise budgeting and fair pricing.</li>
              <li><b>Space Planning:</b> Essential for interior design, furniture placement, and ensuring compliance with building codes or space requirements.</li>
              <li><b>Property Valuation:</b> Square footage is a key metric in real estate for property valuation and comparison.</li>
              <li><b>Energy Efficiency:</b> Understanding the area of walls, ceilings, and floors can help in calculating insulation needs and energy consumption.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Key Concepts in Square Footage Calculation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding the basic principles behind area calculation is helpful:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">1. Area of a Rectangle/Square</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The most common calculation: Area = Length × Width. This applies to most rooms, walls, or rectangular plots of land.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">2. Area of Irregular Shapes</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  For L-shaped rooms or other irregular areas, the best approach is to divide the space into simpler rectangles or squares, calculate the area of each section, and then sum them up. Our calculator allows you to add multiple areas for this purpose.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">3. Cost Per Square Foot</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the price you pay for a material or service for every square foot of area. By multiplying the total square footage by the cost per square foot, you get the total estimated cost for that area.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">4. Deductions for Openings</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  When calculating for painting or wallpapering, you might want to subtract the area of windows and doors. For flooring, you generally don't subtract fixed objects like cabinets unless they are very large and you won't be covering the floor underneath.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use the Square Footage Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is designed for simplicity and efficiency. Here's how to get your accurate measurements and cost estimates:
            </p>
            <ol className="list-decimal list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Add Area:</b> Start by adding a section for each distinct rectangular or square area you need to measure. Click "Add Area" to add more sections.</li>
              <li><b>Enter Dimensions:</b> For each area, input the following:
                <ul className="list-disc list-inside ml-4">
                  <li><b>Length:</b> The length of the area (e.g., in feet, meters, inches).</li>
                  <li><b>Width:</b> The width of the area (using the same unit as length).</li>
                  <li><b>Cost Per Square Foot ($):</b> If you know the cost of material or service per square foot, enter it here. If not, you can leave it at 0 or omit it.</li>
                </ul>
              </li>
              <li><b>Calculate:</b> Click the "Calculate Square Footage" button. The calculator will instantly display the total square footage of all entered areas and the total estimated cost based on your inputs.</li>
              <li><b>Clear All:</b> Use the "Clear All" button to reset the form and start a new calculation.</li>
            </ol>

            <h4 className="text-xl font-semibold mb-3">Practical Applications and Use Cases</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Square Footage Calculator is incredibly versatile and useful for a variety of projects:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Flooring Projects</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Hardwood, laminate, vinyl, tile, or carpet installation.</li>
                  <li>Estimating the number of boxes or rolls needed.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Painting & Wallpapering</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Calculating wall area for paint coverage.</li>
                  <li>Determining the number of wallpaper rolls required.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Landscaping & Gardening</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Estimating sod, mulch, topsoil, or gravel quantities.</li>
                  <li>Planning garden bed sizes or patio areas.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Construction & Remodeling</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Calculating the area of roofs for shingles or metal roofing.</li>
                  <li>Estimating drywall, insulation, or siding needs.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Real Estate & Property Management</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Verifying property dimensions.</li>
                  <li>Calculating rental space or usable area.</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tips for Accurate Measurements</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To ensure the most accurate results from the calculator, follow these measurement tips:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Use a Reliable Tape Measure:</b> A long, sturdy tape measure is essential.</li>
              <li><b>Measure Twice:</b> Always double-check your measurements to avoid errors.</li>
              <li><b>Measure at Multiple Points:</b> For rooms that aren't perfectly square, measure length and width at several points and use the largest measurement to ensure you have enough material.</li>
              <li><b>Account for Irregularities:</b> For L-shaped rooms or rooms with alcoves, break them down into simple rectangles and add the areas together.</li>
              <li><b>Consider Waste:</b> For materials like flooring or tiles, it's often recommended to add 5-10% to your total square footage to account for cuts, errors, and waste. While our calculator doesn't directly add waste, you can manually increase your input dimensions or total square footage to factor this in.</li>
              <li><b>Be Consistent with Units:</b> Ensure you use the same unit of measurement (e.g., feet, inches, meters) for both length and width. If you measure in inches, convert to feet before inputting (e.g., 120 inches = 10 feet).</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Understanding Cost Per Square Foot in Detail</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The "Cost Per Square Foot" input is a powerful feature that allows you to quickly estimate the total material or service cost for your project. This figure can represent:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Material Cost:</b> The price of a specific material (e.g., $3.50/sq ft for laminate flooring).</li>
              <li><b>Installation Cost:</b> The labor cost charged by a professional installer (e.g., $2.00/sq ft for tile installation).</li>
              <li><b>Combined Cost:</b> A total cost that includes both material and installation (e.g., $5.50/sq ft for installed carpet).
              </li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              By inputting this value, the calculator provides an immediate estimate of your total expenditure, helping you budget effectively and compare different options.
            </p>

            <h4 className="text-xl font-semibold mb-3">Beyond Square Footage: Other Considerations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While square footage is fundamental, remember that some projects require additional measurements or considerations:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Linear Feet:</b> For baseboards, crown molding, fencing, or trim.</li>
              <li><b>Cubic Feet/Yards:</b> For concrete, soil, gravel, or anything measured by volume.</li>
              <li><b>Number of Items:</b> For fixtures, cabinets, or individual plants.</li>
              <li><b>Waste Factor:</b> Always consider adding a percentage for waste, especially for materials that require cutting or are prone to breakage.</li>
              <li><b>Tools & Supplies:</b> Don't forget the cost of adhesives, grout, nails, brushes, and other necessary tools.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Square Footage Calculator focuses on area, but these other factors should be part of your overall project planning.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Square Footage Calculator is an indispensable tool for accurate measurement and cost estimation in a wide array of projects. By simplifying the calculation of area and allowing for cost per square foot input, it empowers users to make informed decisions, budget effectively, and ensure they purchase the right amount of materials. Whether you're a DIY enthusiast, a professional contractor, or simply planning a home update, this calculator will be a valuable asset in achieving your project goals with precision and confidence. Start calculating your square footage today and take the first step towards a well-planned and successful project.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SquareFootageCalculatorAbout;