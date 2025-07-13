import React from "react";

const RectangleCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Rectangle Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Rectangle Calculator, a simple yet powerful tool designed to help you quickly and accurately determine the area, perimeter, and other properties of any rectangle. Whether you're a student working on geometry problems, a homeowner planning a renovation, a designer laying out a room, or an engineer calculating material needs, this calculator provides instant results, saving you time and effort.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Rectangle?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A rectangle is a quadrilateral (a four-sided polygon) with four right angles (90 degrees). By definition, opposite sides of a rectangle are parallel and equal in length. It is a special type of parallelogram. The properties of a rectangle make it one of the most common and fundamental shapes in geometry and real-world applications.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Key Properties of a Rectangle
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Four Right Angles</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Every angle in a rectangle measures exactly 90 degrees.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Opposite Sides Parallel and Equal</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The top and bottom sides are parallel and equal in length, as are the left and right sides.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonals are Equal and Bisect Each Other</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The two diagonals of a rectangle have the same length and intersect at their midpoints.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Symmetry</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A rectangle has two lines of reflective symmetry (one horizontal, one vertical) and rotational symmetry of order 2.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Rectangle Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the fundamental formulas for rectangles:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Area</h5>
                <p className="text-sm text-base-content/70">
                  The area of a rectangle is the amount of space it covers. It is calculated by multiplying its length by its width:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = Length × Width
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  The perimeter of a rectangle is the total distance around its boundary. Since a rectangle has two lengths and two widths, the formula is:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = 2 × (Length + Width)
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonal</h5>
                <p className="text-sm text-base-content/70">
                  The length of the diagonal of a rectangle can be found using the Pythagorean theorem:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Diagonal = √(Length² + Width²)
                  </code>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Rectangles
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Rectangles are ubiquitous in our daily lives and are fundamental in many fields:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Architecture and Construction</h5>
                <p className="text-sm text-base-content/70">
                  Most buildings, rooms, windows, doors, and furniture are rectangular. This shape provides structural stability and ease of construction.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Design and Art</h5>
                <p className="text-sm text-base-content/70">
                  Canvases, frames, screens (TVs, computers, phones), and books are typically rectangular. The golden rectangle is a classic example of its aesthetic appeal.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Engineering</h5>
                <p className="text-sm text-base-content/70">
                  Rectangular cross-sections are common in beams, pipes, and ducts due to their ease of manufacturing and predictable properties.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Everyday Objects</h5>
                <p className="text-sm text-base-content/70">
                  Tables, carpets, swimming pools, and even credit cards are rectangular.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Rectangle Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Using our Rectangle Calculator is straightforward. Simply input the length and width of your rectangle into the designated fields. The calculator will instantly compute and display the area and perimeter. The results are presented clearly, and a visual chart helps you understand the relationship between the dimensions and the calculated properties.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Rectangle Calculator
            </h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Accuracy</h5>
                <p className="text-sm text-base-content/70">
                  Eliminate manual calculation errors with precise results.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Efficiency</h5>
                <p className="text-sm text-base-content/70">
                  Get instant calculations, saving you valuable time.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">User-Friendly Interface</h5>
                <p className="text-sm text-base-content/70">
                  Designed for ease of use, accessible to everyone regardless of mathematical background.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Versatility</h5>
                <p className="text-sm text-base-content/70">
                  Useful for a wide range of applications, from academic studies to professional projects.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Using the Rectangle Calculator Effectively
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Rectangle Calculator, consider these tips:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Consistent Units</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always use the same unit for both length and width (e.g., all in meters, all in feet). The area will be in square units (e.g., square meters) and the perimeter in the same linear unit.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Real-World Applications</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Use it to calculate the amount of paint needed for a rectangular wall, the fencing for a rectangular garden, or the carpet for a rectangular room.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Rectangle Calculator is an essential tool for anyone needing quick and accurate calculations for rectangular shapes. Its ease of use, combined with precise results, makes it an invaluable resource for various applications. We hope this calculator serves your needs effectively and enhances your understanding of this fundamental geometric figure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RectangleCalculatorAbout;