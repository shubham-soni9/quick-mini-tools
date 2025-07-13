import React from "react";

const MosaicTileCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Mosaic Tile Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Mosaic Tile Calculator, an indispensable tool for homeowners, interior designers, and contractors planning to install mosaic tiles. This calculator simplifies the process of estimating the precise amount of mosaic tiling material you'll need for any project, ensuring you purchase the right quantity without costly overages or frustrating shortages. Accurate material estimation is crucial for staying within budget and achieving a flawless finish, especially with the intricate nature of mosaic tile installations.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What are Mosaic Tiles?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Mosaic tiles are small pieces of tile, glass, stone, or other materials, typically less than 2x2 inches in size, that are usually pre-mounted on mesh sheets for easier installation. They are used to create intricate patterns, decorative accents, or cover entire surfaces. Mosaic tiles come in a vast array of colors, shapes, and materials, offering endless design possibilities for backsplashes, showers, floors, and artistic installations.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Types of Mosaic Tiles
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Glass Mosaics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Known for their vibrant colors, translucency, and ability to reflect light. Ideal for bathrooms, kitchens, and pools.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ceramic/Porcelain Mosaics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Durable, versatile, and available in a wide range of colors and finishes. Suitable for floors, walls, and wet areas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Stone Mosaics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Made from natural stone like marble, travertine, or slate. Offers a natural, earthy look but may require sealing.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Metal Mosaics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Provide a contemporary or industrial look, often used as accents or in modern designs.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How Our Calculator Works
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Mosaic Tile Calculator simplifies the process of estimating material needs. Here's a breakdown of the steps it performs:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">1. Input Room Dimensions</h5>
                <p className="text-sm text-base-content/70">
                  You provide the length and width of the area to be tiled in feet. For irregularly shaped areas, it's best to break them down into rectangular sections, calculate each, and sum the areas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">2. Input Mosaic Sheet Dimensions</h5>
                <p className="text-sm text-base-content/70">
                  You enter the length and width of the individual mosaic sheets in inches. This allows the calculator to determine the area covered by a single sheet.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">3. Calculate Room and Sheet Area</h5>
                <p className="text-sm text-base-content/70">
                  The calculator determines the total area of the room in square feet and the area of a single mosaic sheet in square feet.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">4. Determine Exact Sheets Needed</h5>
                <p className="text-sm text-base-content/70">
                  The exact number of sheets is calculated by dividing the room's area by the area of a single sheet.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">5. Account for Waste</h5>
                <p className="text-sm text-base-content/70">
                  A crucial step for tiling! You input a waste percentage (typically 10-15% for mosaic tiles due to cuts, breakage, and pattern matching). The calculator adds this percentage to the exact number of sheets to give you the total material needed, rounded up to the nearest whole sheet.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Factors Influencing Mosaic Tile Waste Percentage
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The amount of waste you should factor in for mosaic tiles depends on several variables:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Room Shape and Size</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Irregular Areas:** Areas with many angles, curves, or cutouts will require a higher waste percentage (e.g., 15-20%).</li>
                  <li>• **Small Areas:** Often have a higher waste percentage proportionally due to more cuts.</li>
                  <li>• **Large, Rectangular Areas:** May have a lower waste percentage (e.g., 5-10%) as fewer cuts are needed relative to the total area.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pattern and Design</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Intricate Patterns:** Mosaics with complex patterns or designs will require more waste for alignment and matching.</li>
                  <li>• **Diagonal Lay:** Requires more cuts and typically a higher waste percentage.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Installer Skill Level</h5>
                <p className="text-sm text-base-content/70">
                  Experienced tile installers typically generate less waste than DIYers or novices.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tile Material</h5>
                <p className="text-sm text-base-content/70">
                  Some materials, like glass or natural stone, can be more prone to breakage during cutting or handling.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Installing Mosaic Tiles
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Installing mosaic tiles can be a rewarding project. Here are some tips for a successful installation:
              </p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>
                  **Substrate Preparation:** Ensure your surface is clean, dry, smooth, and structurally sound. Any imperfections will show through the mosaic.
                </li>
                <li>
                  **Layout Planning:** Dry-lay your mosaic sheets before applying adhesive to ensure the pattern aligns correctly and to minimize cuts.
                </li>
                <li>
                  **Adhesive Choice:** Use a high-quality thin-set mortar appropriate for your mosaic material and substrate. Ensure it's suitable for the environment (e.g., wet areas).
                </li>
                <li>
                  **Grouting:** Grouting mosaic tiles requires patience. Use a rubber float to press grout into all the small spaces, and clean excess grout promptly.
                </li>
                <li>
                  **Sealing (for natural stone/porous mosaics):** If your mosaic contains natural stone or other porous materials, seal it before and after grouting, and periodically thereafter.
                </li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Mosaic Tile Calculator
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
              Our Mosaic Tile Calculator is an indispensable tool for anyone undertaking a mosaic tiling project. By providing precise material estimates and accounting for waste, it helps you plan efficiently, save costs, and ensure a smooth, successful installation. Use this calculator to take the guesswork out of your mosaic tile orders and bring your intricate designs to life.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MosaicTileCalculatorAbout;