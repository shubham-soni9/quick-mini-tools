import React from "react";

const MarbleTileCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Marble Tile Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Marble Tile Calculator, an indispensable tool for homeowners, interior designers, and contractors planning to install luxurious marble tiles. This calculator simplifies the process of estimating the precise amount of marble tiling material you'll need for any room, ensuring you purchase the right quantity without costly overages or frustrating shortages. Accurate material estimation is crucial for staying within budget and completing your project efficiently, especially with a premium and often delicate material like marble.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Why Choose Marble Tiles?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Marble tiles are a timeless and elegant choice for flooring, walls, and countertops, known for their unique veining, natural beauty, and sophisticated appeal. Each piece of marble is distinct, offering a one-of-a-kind aesthetic that can elevate any space. While marble requires proper care and sealing, its durability and ability to be polished make it a long-lasting and valuable investment in your home.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Types of Marble Finishes
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Polished Marble</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Features a high-gloss, reflective surface that brings out the stone's natural colors and veining. It is more susceptible to scratches and etching.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Honed Marble</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Has a matte or satin finish, offering a softer, less reflective look. It is less prone to showing scratches and etching but may be more porous.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tumbled Marble</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Achieved by tumbling marble pieces with abrasive grit, resulting in a rustic, aged appearance with rounded edges and a porous surface.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How Our Calculator Works
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Marble Tile Calculator simplifies the process of estimating material needs. Here's a breakdown of the steps it performs:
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
                  You enter the length and width of the individual marble tiles in inches. This allows the calculator to determine the area covered by a single tile.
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
                  A crucial step for tiling! You input a waste percentage (typically 10-20% for marble due to cuts, breakage, and pattern matching). The calculator adds this percentage to the exact number of tiles to give you the total material needed, rounded up to the nearest whole tile.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Factors Influencing Marble Tile Waste Percentage
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The amount of waste you should factor in for marble tiles depends on several variables:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Room Shape and Size</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Irregular Rooms:** Rooms with many angles, alcoves, or curves will require a higher waste percentage (e.g., 15-20%).</li>
                  <li>• **Small Rooms:** Often have a higher waste percentage proportionally due to more cuts.</li>
                  <li>• **Large, Rectangular Rooms:** May have a lower waste percentage (e.g., 10-15%) as fewer cuts are needed relative to the total area.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tile Size and Pattern</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Smaller Tiles:** Generally produce less waste than larger tiles, as they are easier to fit into odd spaces.</li>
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
                <h5 className="font-medium mb-2">Tile Breakage</h5>
                <p className="text-sm text-base-content/70">
                  Marble is a natural stone and can be more prone to breakage during cutting or handling compared to ceramic or porcelain tiles.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Installing Marble Tiles
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Installing marble tiles requires careful attention to detail. Here are some tips for a successful project:
              </p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>
                  **Subfloor Preparation:** Ensure your subfloor is clean, dry, level, and structurally sound. Any imperfections will show through the finished marble.
                </li>
                <li>
                  **Sealing:** Marble is porous and must be sealed before and after grouting, and periodically thereafter, to protect it from stains and etching.
                </li>
                <li>
                  **Proper Adhesives:** Use thin-set mortar specifically designed for natural stone. Avoid mastics or adhesives that can stain or damage marble.
                </li>
                <li>
                  **Grout Selection:** Choose a grout color that complements the marble and consider using a sanded grout for wider joints and unsanded for narrower ones.
                </li>
                <li>
                  **Cutting Marble:** Use a wet saw with a diamond blade designed for cutting natural stone to minimize chipping and breakage.
                </li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Marble Tile Calculator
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
              Our Marble Tile Calculator is an indispensable tool for anyone undertaking a marble tiling project. By providing precise material estimates and accounting for waste, it helps you plan efficiently, save costs, and ensure a smooth, successful installation. Use this calculator to take the guesswork out of your marble tile orders and enjoy the lasting beauty of your new surfaces.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarbleTileCalculatorAbout;