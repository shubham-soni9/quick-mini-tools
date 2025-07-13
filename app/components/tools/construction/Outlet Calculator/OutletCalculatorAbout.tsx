import React from "react";

const OutletCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Outlet Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Outlet Calculator is an essential tool for homeowners, electricians, and builders involved in new construction, renovation, or electrical upgrade projects. Properly planning the number and placement of electrical outlets (receptacles) is crucial for convenience, safety, and compliance with electrical codes. This calculator simplifies the process of estimating the minimum number of outlets required for a room or space based on its dimensions and the fundamental guidelines of the National Electrical Code (NEC), helping you ensure adequate power access and a safe electrical environment.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Proper Outlet Placement and Quantity Matter</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The strategic placement and sufficient quantity of electrical outlets are vital for several reasons:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Convenience:</strong> Adequate outlets reduce the need for unsightly and potentially hazardous extension cords, allowing for flexible furniture arrangement and easy access to power for devices.
              </li>
              <li>
                <strong>Safety:</strong> Over-reliance on extension cords can lead to overloaded circuits, tripping hazards, and increased risk of electrical fires. Proper outlet distribution minimizes these risks.
              </li>
              <li>
                <strong>Code Compliance:</strong> Electrical codes mandate minimum requirements for outlet placement to ensure a baseline level of safety and functionality in residential and commercial spaces. Non-compliance can lead to inspection failures and safety issues.
              </li>
              <li>
                <strong>Functionality:</strong> Different areas of a home or building have varying electrical needs. Kitchens, for example, require more outlets and specialized circuits than bedrooms.
              </li>
              <li>
                <strong>Property Value:</strong> A home with well-planned and sufficient electrical outlets is generally more appealing and functional, potentially increasing its market value.
              </li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Understanding the National Electrical Code (NEC) for Outlets</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The NEC is the benchmark for safe electrical installation in the United States. While local jurisdictions may adopt amendments, the core principles for receptacle outlets are:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>The 6-Foot Rule (NEC 210.52):</strong> This is the most fundamental rule for general-purpose receptacle outlets in habitable rooms and hallways. It states that no point along the floor line in any wall space may be more than 6 feet (1.8 meters) from a receptacle outlet. This effectively means that outlets should be spaced no more than 12 feet (3.6 meters) apart along continuous wall spaces.
              </li>
              <li>
                <strong>Wall Space Definition:</strong> For the purpose of the 6-foot rule, a "wall space" is any wall surface 2 feet (0.6 meters) or more in width. This includes wall spaces behind fixed room dividers, such as bars or room screens, and wall spaces created by fixed panels in walls.
              </li>
              <li>
                <strong>Openings:</strong> Doorways, fireplaces, and similar openings are generally not considered wall space. However, fixed panels or room dividers that are 2 feet or wider are considered wall space.
              </li>
              <li>
                <strong>Hallways:</strong> Hallways in dwelling units that are 10 feet (3 meters) or more in length are required to have at least one receptacle outlet.
              </li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">How the Outlet Calculator Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Outlet Calculator provides a simplified estimation based on these general NEC principles. It requires the following inputs:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Room Length (feet) and Room Width (feet):</strong> These inputs help determine the overall perimeter of the room, which is the basis for calculating the total linear feet of wall space.
              </li>
              <li>
                <strong>Total Wall Length with Openings (feet):</strong> This is the sum of all wall lengths in the room, including sections where doors or windows are present. While the calculator simplifies the deduction for openings, in a real-world scenario, you would measure the continuous wall spaces.
              </li>
              <li>
                <strong>Number of Doors/Windows (Openings):</strong> This input helps the calculator make a simplified adjustment for wall spaces interrupted by openings. In practice, the NEC requires outlets in wall spaces 2 feet or wider, even if they are separated by an opening.
              </li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Based on these inputs, the calculator estimates the "effective wall length" available for outlet placement and then applies the 6-foot rule to determine the "Minimum Outlets per Room." It also provides a "Total Recommended Outlets" ensuring at least one outlet is suggested, as per common practice.
            </p>

            <h4 className="text-xl font-semibold mb-3">Specific Outlet Requirements for Different Areas</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Beyond the general 6-foot rule, the NEC has specific requirements for certain areas:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Kitchens:</strong> Countertop receptacles are mandated such that no point along the wall line is more than 24 inches (0.6 meters) from a receptacle outlet. Dedicated circuits are also required for certain appliances (e.g., refrigerator, microwave, dishwasher, garbage disposal).
              </li>
              <li>
                <strong>Bathrooms:</strong> At least one receptacle outlet is required, and it must be GFCI (Ground-Fault Circuit Interrupter) protected.
              </li>
              <li>
                <strong>Laundry Areas:</strong> At least one receptacle outlet is required, and it must be on a dedicated 20-amp circuit.
              </li>
              <li>
                <strong>Garages:</strong> At least one receptacle outlet is required in attached garages and in detached garages with electric power. All 125-volt, single-phase, 15- and 20-ampere receptacles in garages must be GFCI protected.
              </li>
              <li>
                <strong>Basements:</strong> Unfinished basements require at least one receptacle outlet, and all 125-volt, single-phase, 15- and 20-ampere receptacles must be GFCI protected.
              </li>
              <li>
                <strong>Outdoors:</strong> At least one receptacle outlet is required at the front and back of a dwelling unit, accessible from grade level, and they must be GFCI protected.
              </li>
              <li>
                <strong>Attics and Crawl Spaces:</strong> At least one receptacle outlet is typically required in accessible attics and crawl spaces that contain equipment requiring servicing (e.g., HVAC units).
              </li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Types of Outlets and Safety Devices</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Modern electrical systems incorporate various types of outlets and safety devices:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Standard Duplex Receptacle:</strong> The most common type, providing two plug-in slots.
              </li>
              <li>
                <strong>GFCI Outlet:</strong> Protects against electric shock by detecting ground faults. Required in wet or damp locations.
              </li>
              <li>
                <strong>AFCI Breaker:</strong> (Arc-Fault Circuit Interrupter) A circuit breaker designed to protect against fires caused by arc faults in electrical wiring. Required in many residential areas.
              </li>
              <li>
                <strong>Tamper-Resistant (TR) Receptacle:</strong> Features internal shutters that prevent the insertion of foreign objects, enhancing safety for children. Required in most new residential installations.
              </li>
              <li>
                <strong>Weather-Resistant (WR) Receptacle:</strong> Designed for outdoor use, constructed to withstand moisture and UV radiation.
              </li>
              <li>
                <strong>USB Outlet:</strong> Combines traditional AC power outlets with USB charging ports.
              </li>
              <li>
                <strong>Smart Outlet:</strong> Can be controlled remotely via a smartphone app or voice commands.
              </li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Using Our Outlet Calculator for Your Project</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Outlet Calculator is designed to be user-friendly and highly effective for initial planning and understanding. By inputting the room dimensions and accounting for openings, you can quickly obtain an estimate for the minimum number of general-purpose outlets required. This tool is invaluable for:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>Preliminary Design:</strong> Getting a quick estimate of outlet needs for conceptual electrical layouts.
              </li>
              <li>
                <strong>Budgeting:</strong> Helping you estimate the number of outlets to purchase and plan for installation costs.
              </li>
              <li>
                <strong>Educational Purposes:</strong> Learning about the fundamental principles of electrical code requirements for outlets.
              </li>
              <li>
                <strong>Informed Discussions:</strong> Having a better understanding when discussing your electrical needs with electricians or electrical engineers.
              </li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              Remember, while this calculator provides valuable insights, it is a simplified tool. For any actual electrical work, always consult with a qualified and licensed electrician to ensure compliance with all local electrical codes, proper installation, and the safety of your electrical system.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutletCalculatorAbout;