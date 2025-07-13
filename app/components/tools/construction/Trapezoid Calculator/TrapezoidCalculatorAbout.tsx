import React from "react";

const TrapezoidCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Trapezoid Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Trapezoid Calculator, a versatile tool designed to help you quickly and accurately determine the area and perimeter of any trapezoid. Whether you're a student learning geometry, an engineer working on designs, an architect planning structures, or a DIY enthusiast tackling a project, this calculator provides instant and precise results, simplifying complex calculations and enhancing your understanding of this unique quadrilateral.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Trapezoid?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A trapezoid (also known as a trapezium in some regions) is a quadrilateral (a four-sided polygon) with at least one pair of parallel sides. These parallel sides are called the bases of the trapezoid, and the non-parallel sides are called legs. If the non-parallel sides are equal in length, the trapezoid is called an isosceles trapezoid. If one of the non-parallel sides is perpendicular to the bases, it is a right trapezoid.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Key Properties of a Trapezoid
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Parallel Bases</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A trapezoid always has at least one pair of parallel sides, known as the bases (usually denoted as 'a' and 'b').
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Non-Parallel Legs</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The other two sides are non-parallel and are called legs (usually denoted as 'c' and 'd').
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Height</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The perpendicular distance between the two parallel bases.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Angles</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The sum of the interior angles of a trapezoid is 360 degrees. Consecutive angles between the parallel sides are supplementary (add up to 180 degrees).
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Trapezoid Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the following standard formulas for trapezoids:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Area</h5>
                <p className="text-sm text-base-content/70">
                  The area of a trapezoid is the amount of space it covers. It is calculated by averaging the lengths of the two bases and multiplying by the height:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = 0.5 × (a + b) × h
                  </code>
                  <br />
                  where 'a' and 'b' are the lengths of the parallel bases, and 'h' is the height.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  The perimeter of a trapezoid is the total distance around its boundary. It is the sum of the lengths of all four sides:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = a + b + c + d
                  </code>
                  <br />
                  where 'a' and 'b' are the parallel bases, and 'c' and 'd' are the non-parallel legs.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Types of Trapezoids
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While all trapezoids share the property of having at least one pair of parallel sides, there are specific types with additional characteristics:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Isosceles Trapezoid</h5>
                <p className="text-sm text-base-content/70">
                  A trapezoid where the non-parallel sides (legs) are equal in length. The base angles are also equal.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Right Trapezoid</h5>
                <p className="text-sm text-base-content/70">
                  A trapezoid that has at least one right angle (90 degrees). This means one of the non-parallel sides is perpendicular to the bases.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Trapezoids
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Trapezoids are commonly found in various real-world scenarios and applications:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Architecture and Construction</h5>
                <p className="text-sm text-base-content/70">
                  Many roofs, bridges, and architectural elements incorporate trapezoidal shapes for structural stability and aesthetic appeal. For example, the cross-section of a dam or an embankment is often trapezoidal.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Engineering</h5>
                <p className="text-sm text-base-content/70">
                  In civil engineering, the cross-section of canals, roads, and railway embankments are often designed as trapezoids. In mechanical engineering, some machine parts might have trapezoidal cross-sections.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Everyday Objects</h5>
                <p className="text-sm text-base-content/70">
                  Many bags, purses, and some furniture pieces have trapezoidal shapes. The cross-section of a loaf of bread or a slice of cake can also be trapezoidal.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Trapezoid Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Using our Trapezoid Calculator is straightforward. Simply input the lengths of the two parallel bases (Base A and Base B), the height, and the lengths of the two non-parallel sides (Side C and Side D) into the designated fields. The calculator will instantly compute and display the area and perimeter. The results are presented clearly, and a visual chart helps you understand the relationship between the dimensions and the calculated properties.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Trapezoid Calculator
            </h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Accuracy</h5>
                <p className="text-sm text-base-content/70">
                  Eliminate manual calculation errors with precise results based on established formulas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Efficiency</h5>
                <p className="text-sm text-base-content/70">
                  Get instant calculations, saving you valuable time and effort.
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
              Tips for Using the Trapezoid Calculator Effectively
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Trapezoid Calculator, consider these tips:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Consistent Units</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always use the same unit for all dimensions (e.g., all in meters, all in feet). The area will be in square units (e.g., square meters) and the perimeter in the same linear unit.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Understanding the Height</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Remember that the height is the perpendicular distance between the parallel bases, not the length of a slanted side.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Trapezoid Calculator is an essential tool for anyone needing quick and accurate calculations for trapezoidal shapes. Its ease of use, combined with precise results, makes it an invaluable resource for various applications. We hope this calculator serves your needs effectively and enhances your understanding of this fundamental geometric figure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrapezoidCalculatorAbout;