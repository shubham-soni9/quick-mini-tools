import React from "react";

const OctagonCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Octagon Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Octagon Calculator, a precise and user-friendly tool for all your octagonal calculations. Whether you are a student learning about polygons, a designer working with geometric shapes, an architect planning a building with octagonal features, or a martial artist familiar with the shape of the ring, this calculator is for you. It provides a quick and easy way to find the area and perimeter of a regular octagon, along with other key properties.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is an Octagon?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              An octagon is a polygon with eight sides and eight angles. The name comes from the Greek words "oktō," meaning eight, and "gōnia," meaning angle. While octagons can be irregular, with sides and angles of varying lengths, our calculator focuses on the regular octagon, which is both equilateral (all sides are of equal length) and equiangular (all angles are of equal measure). Each interior angle of a regular octagon is 135 degrees, and the sum of all interior angles is 1080 degrees.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Properties of a Regular Octagon
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Equal Sides and Angles</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A regular octagon has eight equal sides and eight equal interior angles of 135 degrees each.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Symmetry</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A regular octagon has eight lines of reflective symmetry and rotational symmetry of order 8.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonals</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  An octagon has 20 diagonals connecting non-adjacent vertices.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Schläfli Symbol</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The Schläfli symbol for a regular octagon is {8}.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Octagon Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the following formulas to compute the properties of a regular octagon:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  The perimeter of a regular octagon is the sum of the lengths of its eight equal sides:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = 8 * s
                  </code>
                  <br />
                  where 's' is the length of a side.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Area</h5>
                <p className="text-sm text-base-content/70">
                  The area of a regular octagon can be calculated with the formula:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = 2 * (1 + √2) * s²
                  </code>
                  <br />
                  This formula is derived by dividing the octagon into a central rectangle, four corner triangles, and four rectangles on the sides.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Radii</h5>
                <p className="text-sm text-base-content/70">
                  - **Circumradius (R):** The distance from the center to a vertex.
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    R = s / (2 * sin(π/8))
                  </code>
                  <br />
                  - **Inradius (r) or Apothem:** The distance from the center to the midpoint of a side.
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    r = s / (2 * tan(π/8)) = (s/2) * (1 + √2)
                  </code>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Octagons
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The octagon shape is used in various applications, from architecture to everyday objects.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Architecture</h5>
                <p className="text-sm text-base-content/70">
                  Many buildings and structures feature octagonal designs, such as the Dome of the Rock in Jerusalem, the Tower of the Winds in Athens, and many gazebos and pavilions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Design</h5>
                <p className="text-sm text-base-content/70">
                  The octagon is a popular shape in design, used for tiles, windows, mirrors, and other decorative elements.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Everyday Objects</h5>
                <p className="text-sm text-base-content/70">
                  The most common example of an octagon in everyday life is the stop sign. The shape is also used for umbrellas, poker tables, and in some martial arts rings.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Octagon Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use the calculator, simply enter the side length of the regular octagon. The calculator will then instantly display the area, perimeter, and other calculated properties. The results are presented in a clear and easy-to-understand format, and a chart visualizes the main results.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Octagon Calculator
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
                  Learn about the properties of octagons and the formulas used to calculate them.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Octagon Calculator is a versatile tool for a wide range of users. Whether you are a student, a professional, or a hobbyist, this calculator will help you with all your octagonal calculation needs. We hope you find it useful and easy to use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OctagonCalculatorAbout;