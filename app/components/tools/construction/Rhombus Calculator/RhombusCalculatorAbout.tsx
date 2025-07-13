import React from "react";

const RhombusCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Rhombus Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Rhombus Calculator, a specialized tool designed to help you quickly and accurately determine the area, perimeter, and other key properties of a rhombus. Whether you're a student grappling with geometry, a designer working with patterns, or an engineer dealing with structural shapes, this calculator provides instant and precise results, simplifying complex calculations and saving you valuable time.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Rhombus?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A rhombus is a quadrilateral (a four-sided polygon) in which all four sides are equal in length. It is often described as a "diamond" shape. A rhombus is a special type of parallelogram, meaning it has all the properties of a parallelogram (opposite sides are parallel, opposite angles are equal, and diagonals bisect each other). However, it has additional unique properties due to its equal sides.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Key Properties of a Rhombus
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">All Sides Equal</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The defining characteristic: all four sides of a rhombus have the same length.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Opposite Angles Equal</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Like all parallelograms, opposite angles are equal.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonals are Perpendicular Bisectors</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The diagonals of a rhombus intersect at a right angle (90 degrees) and bisect each other. They also bisect the angles of the rhombus.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Symmetry</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A rhombus has two lines of reflective symmetry (its diagonals) and rotational symmetry of order 2.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Rhombus Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the following standard formulas for rhombuses:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Area (using diagonals)</h5>
                <p className="text-sm text-base-content/70">
                  The most common way to calculate the area of a rhombus is using the lengths of its two diagonals:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = (d₁ × d₂) / 2
                  </code>
                  <br />
                  where d₁ and d₂ are the lengths of the diagonals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  Since all four sides of a rhombus are equal, its perimeter is simply four times the length of one side:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = 4 × s
                  </code>
                  <br />
                  where 's' is the side length.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Area (using side and angle)</h5>
                <p className="text-sm text-base-content/70">
                  Alternatively, if you know the side length and one of the angles, the area can be calculated as:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = s² × sin(A)
                  </code>
                  <br />
                  where 's' is the side length and 'A' is any interior angle.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Rhombuses
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Rhombuses appear in various forms in the real world, from natural structures to man-made designs:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Architecture and Design</h5>
                <p className="text-sm text-base-content/70">
                  Rhombus shapes are often used in tiling patterns, mosaics, and decorative elements in architecture due to their aesthetic appeal and ability to tessellate.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Jewelry and Art</h5>
                <p className="text-sm text-base-content/70">
                  The diamond shape (a rhombus) is a classic cut for gemstones and is frequently seen in jewelry designs.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Science and Engineering</h5>
                <p className="text-sm text-base-content/70">
                  Crystals often form in rhombic structures. In engineering, rhombus-shaped linkages can be found in mechanisms that require parallel motion.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Everyday Objects</h5>
                <p className="text-sm text-base-content/70">
                  Kites are a common example of a rhombus in everyday life. Some road signs and logos also incorporate rhombus shapes.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Rhombus Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use our calculator, simply input the side length and the lengths of the two diagonals of your rhombus. The calculator will instantly compute and display the area and perimeter. The results are presented clearly, and a visual chart helps you understand the relationship between the dimensions and the calculated properties.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Rhombus Calculator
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
              Tips for Using the Rhombus Calculator Effectively
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Rhombus Calculator, consider these tips:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Consistent Units</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always use the same unit for side length and diagonals (e.g., all in meters, all in feet). The area will be in square units (e.g., square meters) and the perimeter in the same linear unit.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Valid Rhombus Dimensions</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Remember that for a valid rhombus, the relationship (d₁/2)² + (d₂/2)² = s² must hold true, where s is the side length and d₁ and d₂ are the diagonals. Our calculator includes a check for this.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Rhombus Calculator is an essential tool for anyone needing quick and accurate calculations for rhombus shapes. Its ease of use, combined with precise results, makes it an invaluable resource for various applications. We hope this calculator serves your needs effectively and enhances your understanding of this fascinating geometric figure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RhombusCalculatorAbout;