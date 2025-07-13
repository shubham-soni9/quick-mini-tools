import React from "react";

const VinylFlooringCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Vinyl Flooring Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Vinyl Flooring Calculator, an essential tool for homeowners, DIY enthusiasts, and contractors planning to install vinyl floors. This calculator simplifies the process of estimating the precise amount of vinyl flooring material you'll need for any room, ensuring you purchase the right quantity without costly overages or frustrating shortages. Accurate material estimation is crucial for staying within budget and completing your project efficiently.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Why Choose Vinyl Flooring?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Vinyl flooring is a highly versatile and popular choice known for its affordability, water resistance, durability, and ease of maintenance. It comes in a wide array of styles, including realistic wood, stone, and tile looks, making it suitable for various design aesthetics. Vinyl is an excellent option for high-moisture areas like bathrooms and kitchens, as well as high-traffic zones, offering a comfortable underfoot feel and good sound absorption.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Types of Vinyl Flooring
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Sheet Vinyl</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Comes in large rolls, offering a seamless and highly water-resistant surface. Ideal for bathrooms, kitchens, and laundry rooms.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Vinyl Planks (LVP)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Designed to mimic hardwood planks, LVP is popular for its realistic appearance and easy click-and-lock installation. Often waterproof.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Vinyl Tiles (LVT)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Designed to mimic ceramic or stone tiles, LVT offers similar benefits to LVP, including water resistance and easy installation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">WPC and SPC Vinyl</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Wood Plastic Composite (WPC) and Stone Plastic Composite (SPC) are newer, rigid core vinyl options offering enhanced durability and waterproof properties, ideal for demanding environments.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How Our Calculator Works
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Vinyl Flooring Calculator simplifies the process of estimating material needs. Here's a breakdown of the steps it performs:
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
                  You input a waste percentage (typically 5-10% for vinyl). This accounts for cuts, mistakes, and future repairs. The calculator adds this percentage to the base area to give you the total material needed.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Factors Influencing Vinyl Flooring Waste Percentage
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The amount of waste you should factor in for vinyl flooring depends on several variables:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Room Shape and Size</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Irregular Rooms:** Rooms with many angles, alcoves, or curves will require a higher waste percentage (e.g., 10-15%).</li>
                  <li>• **Small Rooms:** Often have a higher waste percentage proportionally due to more cuts.</li>
                  <li>• **Large, Rectangular Rooms:** May have a lower waste percentage (e.g., 5-7%) as fewer cuts are needed relative to the total area.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Installation Pattern</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Straight Lay:** Typically requires 5-7% waste.</li>
                  <li>• **Diagonal Lay:** Requires more cuts and typically 10-15% waste.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Plank/Tile Size</h5>
                <p className="text-sm text-base-content/70">
                  Larger planks or tiles might generate less waste in large, open areas, but more in small, complex spaces.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Installer Skill Level</h5>
                <p className="text-sm text-base-content/70">
                  Experienced installers typically generate less waste than DIYers or novices.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Installing Vinyl Flooring
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Vinyl flooring is generally easy to install, but these tips will ensure a smooth and successful project:
              </p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>
                  **Subfloor Preparation:** Ensure your subfloor is clean, dry, level, and structurally sound. Any imperfections can show through the finished vinyl.
                </li>
                <li>
                  **Acclimation:** Allow vinyl planks or tiles to acclimate to the room's temperature for at least 48 hours before installation.
                </li>
                <li>
                  **Underlayment:** While some vinyl has integrated underlayment, others may require a separate one for sound dampening or moisture protection.
                </li>
                <li>
                  **Expansion Gaps:** For floating vinyl floors, leave a small expansion gap around the perimeter to allow for slight movement.
                </li>
                <li>
                  **Proper Tools:** Use a sharp utility knife for cutting sheet vinyl or a vinyl tile cutter for planks/tiles to ensure clean edges.
                </li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Vinyl Flooring Calculator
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
              Our Vinyl Flooring Calculator is an indispensable tool for anyone undertaking a vinyl flooring project. By providing precise material estimates and accounting for waste, it helps you plan efficiently, save costs, and ensure a smooth, successful installation. Use this calculator to take the guesswork out of your vinyl orders and enjoy the practical beauty of your new floors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VinylFlooringCalculatorAbout;