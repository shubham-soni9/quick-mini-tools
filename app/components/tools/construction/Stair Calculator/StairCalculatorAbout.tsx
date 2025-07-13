import React from "react";

const StairCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Stair Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Stair Calculator is an indispensable tool for anyone involved in building or renovating stairs, from DIY enthusiasts to professional carpenters and contractors. Designing and constructing stairs requires precise measurements and adherence to strict building codes to ensure safety, comfort, and functionality. This calculator simplifies the complex geometry of stair building by determining the optimal number of risers and treads, their exact dimensions, the total run of the staircase, and the length of the stringers needed. By providing accurate calculations, it helps prevent costly errors, ensures compliance with safety standards, and results in a well-proportioned and comfortable staircase.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Accurate Stair Calculation is Crucial</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Building stairs is not just about connecting two levels; it's about creating a safe and comfortable passage. Inaccurate calculations can lead to:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Safety Hazards:</b> Uneven riser heights or inadequate tread depths are tripping hazards and can lead to serious falls.</li>
              <li><b>Building Code Violations:</b> Most regions have strict building codes for stairs (e.g., maximum riser height, minimum tread depth, minimum width, handrail requirements). Non-compliance can result in fines or forced demolition.</li>
              <li><b>Discomfort:</b> Stairs that are too steep, too shallow, or have inconsistent steps are uncomfortable and tiring to use.</li>
              <li><b>Wasted Materials:</b> Errors in cutting stringers, risers, or treads lead to material waste and increased costs.</li>
              <li><b>Aesthetic Issues:</b> Poorly proportioned stairs can look awkward and detract from the overall appearance of a space.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Key Components of Stair Design</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding the terminology and relationships between stair components is fundamental:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">1. Total Rise</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The total vertical height from the finished floor of the lower level to the finished floor of the upper level. This is the most critical measurement to start with.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">2. Riser</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The vertical part of a step. The riser height is the vertical distance between the top of one tread and the top of the next. Building codes specify maximum and minimum riser heights.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">3. Tread</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The horizontal part of a step that you step on. The tread depth is the horizontal distance from the front edge of the tread to the back edge. Building codes specify minimum tread depths.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">4. Total Run</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The total horizontal length of the staircase, measured from the face of the first riser to the face of the last riser. It's the sum of all tread depths.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">5. Stringer</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The structural support member that runs diagonally from the top to the bottom of the staircase, to which the risers and treads are attached. The calculator determines the length needed for these.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">6. Headroom</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The clear vertical distance from the top of a tread to the ceiling or any obstruction above. Building codes typically require a minimum of 6 feet 8 inches (80 inches) of headroom.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use the Stair Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator simplifies the complex process of stair design. Follow these simple steps:
            </p>
            <ol className="list-decimal list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Enter Total Rise (inches):</b> Measure the vertical distance from the finished floor of the lower level to the finished floor of the upper level. This is your total rise.</li>
              <li><b>Enter Desired Riser Height (inches):</b> Input your preferred riser height. Typical comfortable and code-compliant heights are between 7 and 8 inches.</li>
              <li><b>Enter Desired Tread Depth (inches):</b> Input your preferred tread depth. Typical comfortable and code-compliant depths are between 10 and 11 inches.</li>
              <li><b>Enter Stair Width (inches):</b> Input the desired width of your staircase. Residential codes often require a minimum of 36 inches.</li>
              <li><b>Calculate:</b> Click the "Calculate Stair Dimensions" button. The calculator will instantly provide:
                <ul className="list-disc list-inside ml-4">
                  <li><b>Number of Risers:</b> The total count of vertical steps.</li>
                  <li><b>Actual Riser Height:</b> The precise height of each riser, ensuring consistency.</li>
                  <li><b>Number of Treads:</b> The total count of horizontal steps (always one less than the number of risers).</li>
                  <li><b>Actual Tread Depth:</b> The precise depth of each tread.</li>
                  <li><b>Total Run:</b> The total horizontal length the staircase will occupy.</li>
                  <li><b>Stringer Length:</b> The diagonal length of the structural stringers needed.</li>
                </ul>
              </li>
              <li><b>Clear All:</b> Use the "Clear All" button to reset the form and start a new calculation.</li>
            </ol>

            <h4 className="text-xl font-semibold mb-3">Building Code Compliance and Safety</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Adhering to local building codes is paramount for stair construction. While codes vary by region, common requirements include:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Riser Height:</b> Typically a maximum of 7.75 inches (196.9 mm) and a minimum of 4 inches (102 mm). The variation between the tallest and shortest riser in a flight should be minimal (e.g., less than 3/8 inch).</li>
              <li><b>Tread Depth:</b> Usually a minimum of 10 inches (254 mm) measured from riser to riser.</li>
              <li><b>Stair Width:</b> Minimum clear width often 36 inches (914 mm) for residential stairs, excluding handrails.</li>
              <li><b>Headroom:</b> A minimum clear headroom of 6 feet 8 inches (80 inches or 2032 mm) is typically required, measured vertically from the tread nosing to the ceiling or any overhead obstruction.</li>
              <li><b>Handrails:</b> Required on at least one side for stairs with more than a certain number of risers (e.g., 4 or more). Specific height and graspability requirements apply.</li>
              <li><b>Landings:</b> Required at the top and bottom of each flight of stairs, with minimum dimensions.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Always consult your local building authority for the most current and specific codes in your area before beginning any stair construction.
            </p>

            <h4 className="text-xl font-semibold mb-3">Practical Applications and Use Cases</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Stair Calculator is invaluable for a variety of projects:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Deck Stairs</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Designing safe and comfortable steps from a deck to the ground.</li>
                  <li>Ensuring proper rise and run for outdoor conditions.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Basement Stairs</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Planning new access to a finished or unfinished basement.</li>
                  <li>Optimizing space in tight areas while maintaining code compliance.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Attic Access Stairs</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Designing permanent stairs for attic conversions or storage access.</li>
                  <li>Ensuring adequate headroom and safe passage.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Interior Staircases</h5>
                <ul className="list-disc list-inside text-sm text-base-content/70">
                  <li>Building new staircases in multi-story homes.</li>
                  <li>Renovating existing stairs to improve safety and aesthetics.</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tips for Stair Construction</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Beyond the calculations, here are some practical tips for building stairs:
            </p>
            <ul className="list-disc list-inside text-base-content/80 leading-relaxed mb-4">
              <li><b>Measure Accurately:</b> The total rise is the most critical measurement. Measure it precisely from finished floor to finished floor.</li>
              <li><b>Use a Framing Square:</b> A framing square with stair gauges is essential for marking stringers accurately.</li>
              <li><b>Cut Stringers Carefully:</b> The stringers are the backbone of your stairs. Any inaccuracies here will affect every step.</li>
              <li><b>Check for Level and Plumb:</b> Ensure your stairs are level horizontally and plumb vertically at every stage of construction.</li>
              <li><b>Consider Materials:</b> Choose materials for treads and risers that are durable, slip-resistant, and aesthetically pleasing.</li>
              <li><b>Temporary Risers/Treads:</b> For safety during construction, install temporary risers and treads as you build.</li>
              <li><b>Handrail Installation:</b> Plan for handrail installation early in the process, as they are a critical safety feature.</li>
              <li><b>Test for Comfort:</b> Before final installation, walk up and down the framed stairs to ensure they feel comfortable and natural.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Understanding the 2R + T Rule</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A common rule of thumb for comfortable and safe stair design is the "2R + T" rule, where 2 times the riser height (R) plus the tread depth (T) should fall within a specific range, typically 24 to 25 inches (610 to 635 mm). This rule helps ensure a consistent and ergonomic stepping rhythm. Our calculator helps you achieve these ideal proportions by providing precise actual riser and tread dimensions.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Stair Calculator is an indispensable resource for anyone embarking on a stair building project. By providing accurate, code-compliant dimensions for risers, treads, total run, and stringer length, it takes the guesswork out of a critical construction task. Its user-friendly interface empowers both seasoned professionals and ambitious DIYers to design and build stairs that are not only safe and functional but also comfortable and aesthetically pleasing. Use this tool to streamline your stair construction process, avoid costly mistakes, and create a beautiful, durable staircase that will serve its purpose for years to come. Start calculating your stairs today and build with confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StairCalculatorAbout;
