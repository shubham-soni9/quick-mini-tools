import React from "react";

const HardwoodFlooringCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Hardwood Flooring Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Hardwood Flooring Calculator, an essential tool for homeowners, interior designers, and contractors planning to install beautiful hardwood floors. This calculator simplifies the process of estimating the precise amount of hardwood flooring material you'll need for any room, ensuring you purchase the right quantity without costly overages or frustrating shortages. Accurate material estimation is crucial for staying within budget and completing your project efficiently, especially with a premium material like hardwood.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Why Choose Hardwood Flooring?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Hardwood flooring is a timeless and popular choice for many reasons. It offers unparalleled beauty, durability, and adds significant value to any home. Hardwood floors are known for their longevity, ease of cleaning, and ability to be refinished multiple times, extending their lifespan for decades. They also contribute to better indoor air quality compared to carpets, as they don't trap dust, pollen, or pet dander.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Types of Hardwood Flooring
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Solid Hardwood</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Made from a single piece of wood, typically 3/4 inch thick. It can be sanded and refinished many times, making it very durable. Best for above-grade installations.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Engineered Hardwood</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Composed of multiple layers of wood, with a top layer of real hardwood veneer. More stable than solid hardwood and can be installed in more environments, including basements.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Parquet Flooring</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Made from small pieces of wood arranged in geometric patterns. Offers a unique, decorative look.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How Our Calculator Works
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Hardwood Flooring Calculator simplifies the process of estimating material needs. Here's a breakdown of the steps it performs:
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
                  A crucial step for hardwood! You input a waste percentage (typically 7-10% for hardwood). This accounts for cuts, mistakes, and future repairs. The calculator adds this percentage to the base area to give you the total material needed.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Factors Influencing Hardwood Waste Percentage
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The amount of waste you should factor in for hardwood depends on several variables:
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
                  <li>• **Herringbone/Parquet:** Can require 15-20% or more waste due to intricate cuts and pattern matching.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Plank Width and Length</h5>
                <p className="text-sm text-base-content/70">
                  Wider or longer planks might generate less waste in large, open areas, but more in small, complex spaces.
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
              Tips for Installing Hardwood Flooring
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Installing hardwood flooring is a significant investment. Here are some tips for a successful project:
              </p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>
                  **Acclimation:** Allow hardwood planks to acclimate to the room's temperature and humidity for several days (or even weeks) before installation. This prevents warping and gapping after installation.
                </li>
                <li>
                  **Subfloor Preparation:** Ensure your subfloor is clean, dry, level, and structurally sound. This is critical for a long-lasting and beautiful hardwood floor.
                </li>
                <li>
                  **Underlayment:** Use an appropriate underlayment for moisture protection, sound dampening, and cushioning, especially for engineered hardwood.
                </li>
                <li>
                  **Expansion Gaps:** Always leave a small expansion gap around the perimeter of the room to allow for natural expansion and contraction of the wood.
                </li>
                <li>
                  **Start Straight:** Begin your installation with a perfectly straight starter row, as this will dictate the alignment of the entire floor.
                </li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Hardwood Flooring Calculator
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
              Our Hardwood Flooring Calculator is an indispensable tool for anyone undertaking a hardwood flooring project. By providing precise material estimates and accounting for waste, it helps you plan efficiently, save costs, and ensure a smooth, successful installation. Use this calculator to take the guesswork out of your hardwood orders and enjoy the lasting beauty of your new floors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HardwoodFlooringCalculatorAbout;