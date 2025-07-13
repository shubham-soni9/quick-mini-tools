import React from "react";

const PorcelainTileCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Porcelain Tile Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Porcelain Tile Calculator, an essential tool for homeowners, interior designers, and contractors planning to install durable and beautiful porcelain tiles. This calculator simplifies the process of estimating the precise amount of porcelain tiling material you'll need for any room, ensuring you purchase the right quantity without costly overages or frustrating shortages. Accurate material estimation is crucial for staying within budget and completing your project efficiently.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Why Choose Porcelain Tiles?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Porcelain tiles are a highly popular choice for both residential and commercial applications due to their exceptional durability, water resistance, and versatility. Made from fine, dense clay fired at very high temperatures, porcelain is harder and less porous than ceramic tile, making it ideal for high-traffic areas, bathrooms, kitchens, and even outdoor spaces. It comes in a vast array of colors, patterns, and finishes, including realistic wood and stone looks.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Key Characteristics of Porcelain Tiles
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Durability</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Extremely hard and resistant to scratches, chips, and cracks, making it suitable for heavy foot traffic.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Water Resistance</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Very low water absorption rate (less than 0.5%), making it highly resistant to moisture and ideal for wet areas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Versatility</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Available in a wide range of sizes, shapes, colors, and finishes, including rectified edges for tighter grout lines.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Low Maintenance</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Easy to clean and maintain, requiring only regular sweeping and damp mopping.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How Our Calculator Works
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Porcelain Tile Calculator simplifies the process of estimating material needs. Here's a breakdown of the steps it performs:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">1. Input Room Dimensions</h5>
                <p className="text-sm text-base-content/70">
                  You provide the length and width of the room in feet. For irregularly shaped rooms, it's best to break them down into rectangular sections, calculate each, and sum the areas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">2. Input Tile Dimensions</h5>
                <p className="text-sm text-base-content/70">
                  You enter the length and width of the individual porcelain tiles in inches. This allows the calculator to determine the area covered by a single tile.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">3. Calculate Room and Tile Area</h5>
                <p className="text-sm text-base-content/70">
                  The calculator determines the total area of the room in square feet and the area of a single tile in square feet.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">4. Determine Exact Tiles Needed</h5>
                <p className="text-sm text-base-content/70">
                  The exact number of tiles is calculated by dividing the room's area by the area of a single tile.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">5. Account for Waste</h5>
                <p className="text-sm text-base-content/70">
                  A crucial step for tiling! You input a waste percentage (typically 10-15% for porcelain tiles due to cuts, breakage, and pattern matching). The calculator adds this percentage to the exact number of tiles to give you the total material needed, rounded up to the nearest whole tile.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Factors Influencing Porcelain Tile Waste Percentage
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The amount of waste you should factor in for porcelain tiles depends on several variables:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Room Shape and Size</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Irregular Rooms:** Rooms with many angles, alcoves, or curves will require a higher waste percentage (e.g., 15-20%).</li>
                  <li>• **Small Rooms:** Often have a higher waste percentage proportionally due to more cuts.</li>
                  <li>• **Large, Rectangular Rooms:** May have a lower waste percentage (e.g., 5-10%) as fewer cuts are needed relative to the total area.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tile Size and Pattern</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Larger Tiles:** Can sometimes lead to more waste in smaller or irregular rooms due to fewer cuts fitting perfectly.</li>
                  <li>• **Diagonal Lay or Intricate Patterns:** Can require 15-20% or more waste due to complex cuts and pattern matching.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Installer Skill Level</h5>
                <p className="text-sm text-base-content/70">
                  Experienced tile installers typically generate less waste than DIYers or novices.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rectified vs. Non-Rectified Tiles</h5>
                <p className="text-sm text-base-content/70">
                  Rectified tiles have precisely cut edges, allowing for very tight grout lines, which can sometimes reduce waste slightly but require a perfectly flat subfloor.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Installing Porcelain Tiles
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Installing porcelain tiles requires careful attention to detail. Here are some tips for a successful installation:
              </p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>
                  **Subfloor Preparation:** Ensure your subfloor is clean, dry, level, and structurally sound. Any imperfections will show through the finished tile.
                </li>
                <li>
                  **Proper Adhesives:** Use a high-quality thin-set mortar specifically designed for porcelain tiles. Ensure it's suitable for the environment (e.g., wet areas).
                </li>
                <li>
                  **Grout Selection:** Choose a grout color that complements the tile and consider using a sanded grout for wider joints and unsanded for narrower ones.
                </li>
                <li>
                  **Cutting Porcelain:** Porcelain is very hard. Use a wet saw with a high-quality diamond blade designed for porcelain to minimize chipping and ensure clean cuts.
                </li>
                <li>
                  **Layout Planning:** Dry-lay your tiles before applying adhesive to ensure the pattern aligns correctly and to minimize cuts.
                </li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Porcelain Tile Calculator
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
              Our Porcelain Tile Calculator is an indispensable tool for anyone undertaking a porcelain tiling project. By providing precise material estimates and accounting for waste, it helps you plan efficiently, save costs, and ensure a smooth, successful installation. Use this calculator to take the guesswork out of your porcelain tile orders and enjoy the lasting beauty and durability of your new surfaces.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PorcelainTileCalculatorAbout;