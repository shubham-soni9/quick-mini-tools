import React from "react";

const StoneTileCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Stone Tile Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Stone Tile Calculator, an essential tool for homeowners, interior designers, and contractors planning to install natural stone tiles. This calculator simplifies the process of estimating the precise amount of stone tiling material you'll need for any room, ensuring you purchase the right quantity without costly overages or frustrating shortages. Accurate material estimation is crucial for staying within budget and completing your project efficiently, especially with a premium and often delicate material like natural stone.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Why Choose Natural Stone Tiles?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Natural stone tiles, such as granite, marble, travertine, slate, and limestone, offer unparalleled beauty, uniqueness, and a connection to nature. Each piece is distinct, with variations in color, veining, and texture that create a one-of-a-kind aesthetic. Stone tiles are durable and can last for decades, adding significant value and timeless elegance to any space. They are a popular choice for floors, walls, countertops, and outdoor applications.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Types of Natural Stone Tiles
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Granite</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Extremely hard and durable, resistant to scratches and heat. Ideal for high-traffic areas and countertops. Available in various colors and patterns.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Marble</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Known for its luxurious appearance, unique veining, and classic elegance. Softer than granite, requires sealing, and is susceptible to etching from acids.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Travertine</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A form of limestone, often characterized by its porous surface (which can be filled). Offers a warm, earthy feel and is popular for both indoor and outdoor use.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Slate</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A fine-grained, metamorphic rock known for its distinctive cleft (layered) surface and rich, earthy colors. Durable and slip-resistant, often used for flooring and roofing.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Limestone</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A sedimentary rock with a soft, natural appearance. Softer and more porous than marble or granite, requiring regular sealing.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How Our Calculator Works
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Stone Tile Calculator simplifies the process of estimating material needs. Here's a breakdown of the steps it performs:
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
                  You enter the length and width of the individual stone tiles in inches. This allows the calculator to determine the area covered by a single tile.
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
                  A crucial step for tiling! You input a waste percentage (typically 15-20% for natural stone due to cuts, breakage, and pattern matching). The calculator adds this percentage to the exact number of tiles to give you the total material needed, rounded up to the nearest whole tile.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Factors Influencing Stone Tile Waste Percentage
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The amount of waste you should factor in for natural stone tiles depends on several variables:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Room Shape and Size</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Irregular Rooms:** Rooms with many angles, alcoves, or curves will require a higher waste percentage (e.g., 20-25%).</li>
                  <li>• **Small Rooms:** Often have a higher waste percentage proportionally due to more cuts.</li>
                  <li>• **Large, Rectangular Rooms:** May have a lower waste percentage (e.g., 10-15%) as fewer cuts are needed relative to the total area.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tile Size and Pattern</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Larger Tiles:** Can sometimes lead to more waste in smaller or irregular rooms due to fewer cuts fitting perfectly.</li>
                  <li>• **Diagonal Lay or Intricate Patterns:** Can require 20-25% or more waste due to complex cuts and pattern matching.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Installer Skill Level</h5>
                <p className="text-sm text-base-content/70">
                  Experienced tile installers typically generate less waste than DIYers or novices.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Natural Variations & Breakage</h5>
                <p className="text-sm text-base-content/70">
                  Natural stone can have inherent flaws or be more prone to breakage during cutting or handling compared to manufactured tiles.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Installing Natural Stone Tiles
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Installing natural stone tiles requires careful attention to detail and specialized knowledge. Here are some tips for a successful installation:
              </p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>
                  **Subfloor Preparation:** Ensure your subfloor is clean, dry, level, and structurally sound. Any imperfections will show through the finished stone.
                </li>
                <li>
                  **Sealing:** Most natural stones are porous and must be sealed before and after grouting, and periodically thereafter, to protect them from stains and etching.
                </li>
                <li>
                  **Proper Adhesives:** Use thin-set mortar specifically designed for natural stone. Avoid mastics or adhesives that can stain or damage stone.
                </li>
                <li>
                  **Grout Selection:** Choose a grout color that complements the stone and consider using a sanded grout for wider joints and unsanded for narrower ones.
                </li>
                <li>
                  **Cutting Stone:** Use a wet saw with a high-quality diamond blade designed for cutting natural stone to minimize chipping and breakage.
                </li>
                <li>
                  **Dry Layout:** Always dry-lay your stone tiles before applying adhesive to plan the pattern, account for variations, and minimize cuts.
                </li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Stone Tile Calculator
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
              Our Stone Tile Calculator is an indispensable tool for anyone undertaking a natural stone tiling project. By providing precise material estimates and accounting for waste, it helps you plan efficiently, save costs, and ensure a smooth, successful installation. Use this calculator to take the guesswork out of your stone tile orders and enjoy the lasting beauty and elegance of natural stone in your space.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoneTileCalculatorAbout;