import React from "react";

const PentagonCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Pentagon Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Pentagon Calculator, a tool dedicated to providing precise calculations for regular pentagons. This calculator is designed for a wide audience, including students, educators, designers, architects, and anyone with an interest in geometry. It allows you to quickly find the area and perimeter of a regular pentagon, along with other important properties, simply by entering the length of one of its sides.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Pentagon?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A pentagon is a polygon with five sides and five angles. The name is derived from the Greek words "pente," meaning five, and "gonia," meaning angle. While pentagons can be irregular, with sides and angles of different measures, the most common type is the regular pentagon, which is both equilateral (all sides are equal) and equiangular (all angles are equal). Each interior angle of a regular pentagon is 108 degrees, and the sum of the interior angles is 540 degrees.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Properties of a Regular Pentagon
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Equal Sides and Angles</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A regular pentagon has five equal sides and five equal interior angles of 108 degrees each.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Golden Ratio</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The ratio of the diagonal to the side of a regular pentagon is the golden ratio, approximately 1.618.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Symmetry</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A regular pentagon has five lines of reflective symmetry and rotational symmetry of order 5.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonals</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A pentagon has five diagonals, which form a pentagram (a five-pointed star) in the center.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Pentagon Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the following formulas to compute the properties of a regular pentagon:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  The perimeter of a regular pentagon is the sum of the lengths of its five equal sides:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = 5 * s
                  </code>
                  <br />
                  where 's' is the length of a side.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Area</h5>
                <p className="text-sm text-base-content/70">
                  The area of a regular pentagon can be calculated with the formula:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = (1/4) * √(5 * (5 + 2 * √5)) * s²
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Radii</h5>
                <p className="text-sm text-base-content/70">
                  - **Circumradius (R):** The distance from the center to a vertex.
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    R = s / (2 * sin(π/5))
                  </code>
                  <br />
                  - **Inradius (r) or Apothem:** The distance from the center to the midpoint of a side.
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    r = s / (2 * tan(π/5))
                  </code>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Pentagons
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The pentagon shape is found in various contexts, from nature to architecture and design.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Architecture</h5>
                <p className="text-sm text-base-content/70">
                  The most famous example of a pentagonal building is the Pentagon, the headquarters of the United States Department of Defense. Many forts and citadels have also been built with a pentagonal layout.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Nature</h5>
                <p className="text-sm text-base-content/70">
                  Some flowers, such as the morning glory, have a pentagonal shape. Starfish and other echinoderms also exhibit five-fold symmetry.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Design</h5>
                <p className="text-sm text-base-content/70">
                  The pentagon is used in various logos and designs. The panels of a traditional soccer ball are made of pentagons and hexagons.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Pentagon Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use the calculator, simply enter the side length of the regular pentagon. The calculator will then instantly display the area, perimeter, and other calculated properties. The results are presented in a clear and easy-to-understand format, and a chart visualizes the main results.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Pentagon Calculator
            </h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Accuracy and Precision</h5>
                <p className="text-sm text-base-content/70">
                  Our calculator provides accurate results based on established geometric formulas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Time-Saving</h5>
                <p className="text-sm text-base-content/70">
                  Avoid manual calculations and get instant results for your projects.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">User-Friendly</h5>
                <p className="text-sm text-base-content/70">
                  The simple interface makes it easy for anyone to use.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Educational</h5>
                <p className="text-sm text-base-content/70">
                  Learn about the properties of pentagons and the formulas used to calculate them.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Pentagon Calculator is a versatile tool for a wide range of users. Whether you are a student, a professional, or a hobbyist, this calculator will help you with all your pentagonal calculation needs. We hope you find it useful and easy to use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PentagonCalculatorAbout;