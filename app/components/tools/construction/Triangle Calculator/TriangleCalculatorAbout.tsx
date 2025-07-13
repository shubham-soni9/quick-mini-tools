import React from "react";

const TriangleCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Triangle Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Triangle Calculator, a versatile and essential tool for anyone working with triangles. Whether you're a student learning geometry, an engineer designing structures, an architect planning layouts, or a carpenter cutting materials, this calculator provides quick and accurate solutions for finding the area and perimeter of various types of triangles. It simplifies complex calculations, ensuring precision and saving you valuable time.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Triangle?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A triangle is a polygon with three edges and three vertices. It is the simplest polygon and a fundamental shape in geometry. The sum of the interior angles of any triangle is always 180 degrees. Triangles are classified based on their side lengths and angles, each type having unique properties and applications.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Types of Triangles
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">By Sides</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Equilateral Triangle:** All three sides are equal in length, and all three angles are equal (60 degrees each).</li>
                  <li>• **Isosceles Triangle:** Two sides are equal in length, and the angles opposite those sides are equal.</li>
                  <li>• **Scalene Triangle:** All three sides are of different lengths, and all three angles are different.
                </li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">By Angles</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• **Right Triangle:** Has one angle that measures exactly 90 degrees. The side opposite the right angle is called the hypotenuse.</li>
                  <li>• **Acute Triangle:** All three angles are acute (less than 90 degrees).</li>
                  <li>• **Obtuse Triangle:** Has one angle that is obtuse (greater than 90 degrees).</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Triangle Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the following standard formulas for triangles:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Area (using base and height)</h5>
                <p className="text-sm text-base-content/70">
                  The area of a triangle is half the product of its base and its corresponding height:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = 0.5 × base × height
                  </code>
                  <br />
                  where 'base' is the length of one side, and 'height' is the perpendicular distance from that base to the opposite vertex.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  The perimeter of a triangle is the sum of the lengths of its three sides:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = sideA + sideB + sideC
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Area (Heron's Formula)</h5>
                <p className="text-sm text-base-content/70">
                  If you only know the lengths of the three sides (a, b, c), you can use Heron's formula:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    s = (a + b + c) / 2  (semi-perimeter)
                  </code>
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = √(s × (s - a) × (s - b) × (s - c))
                  </code>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Triangles
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Triangles are fundamental in many fields due to their inherent stability and unique properties:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Architecture and Engineering</h5>
                <p className="text-sm text-base-content/70">
                  Triangular shapes are used in trusses, bridges, roofs, and other structures because they provide rigidity and strength. A triangle is the only polygon that cannot be deformed by forces applied to its vertices.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Navigation and Surveying</h5>
                <p className="text-sm text-base-content/70">
                  Triangulation is a technique used to determine distances and positions by forming triangles from known points. This is crucial in GPS, surveying, and mapping.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Art and Design</h5>
                <p className="text-sm text-base-content/70">
                  Triangles are used in art for composition, creating dynamic visual interest, and in patterns like tessellations.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Physics</h5>
                <p className="text-sm text-base-content/70">
                  Vector addition and resolution often involve triangles. The study of forces and motion frequently uses triangular diagrams.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Triangle Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use our calculator, input the lengths of the three sides (Side A, Side B, Side C) and the base and height for area calculation. The calculator will instantly compute and display the area and perimeter. The results are presented clearly, and a visual chart helps you understand the relationship between the dimensions and the calculated properties.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Triangle Calculator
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
              Tips for Using the Triangle Calculator Effectively
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Triangle Calculator, consider these tips:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Triangle Inequality Theorem</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Remember that for a valid triangle, the sum of the lengths of any two sides must be greater than the length of the third side. Our calculator includes a check for this.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Consistent Units</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always use the same unit for all dimensions (e.g., all in meters, all in feet). The area will be in square units (e.g., square meters) and the perimeter in the same linear unit.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Triangle Calculator is an indispensable tool for anyone needing quick and accurate calculations for triangular shapes. Its ease of use, combined with precise results, makes it an invaluable resource for various applications. We hope this calculator serves your needs effectively and enhances your understanding of this fundamental geometric figure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TriangleCalculatorAbout;