import React from "react";

const ParallelogramCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Parallelogram Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Parallelogram Calculator. This tool is designed to help you easily and accurately calculate the area and perimeter of a parallelogram. Whether you are a student studying geometry, a teacher preparing a lesson, or a professional in a field that requires geometric calculations, our calculator is a handy resource. It simplifies the process, saving you time and ensuring you get the correct results.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Parallelogram?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A parallelogram is a quadrilateral (a four-sided polygon) with two pairs of parallel sides. In a parallelogram, opposite sides are equal in length, and opposite angles are equal in measure. The name "parallelogram" comes from the Greek word "parallelogrammon," which means "bounded by parallel lines."
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Properties of a Parallelogram
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Opposite Sides</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The opposite sides of a parallelogram are parallel and equal in length.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Opposite Angles</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The opposite angles of a parallelogram are equal in measure.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Consecutive Angles</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Consecutive angles (angles next to each other) in a parallelogram are supplementary, meaning they add up to 180 degrees.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonals</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The diagonals of a parallelogram bisect each other, meaning they intersect at their midpoints.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Parallelogram Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the following standard formulas to calculate the area and perimeter of a parallelogram:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Area</h5>
                <p className="text-sm text-base-content/70">
                  The area of a parallelogram is calculated by multiplying the length of the base by the height:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = base × height
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  The perimeter of a parallelogram is the total length of its four sides. Since opposite sides are equal, the formula is:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = 2 * (base + side)
                  </code>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Special Types of Parallelograms
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              There are several special types of parallelograms, each with its own unique properties:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Rectangle</h5>
                <p className="text-sm text-base-content/70">
                  A rectangle is a parallelogram with four right angles (90 degrees).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rhombus</h5>
                <p className="text-sm text-base-content/70">
                  A rhombus is a parallelogram with four equal sides.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Square</h5>
                <p className="text-sm text-base-content/70">
                  A square is a parallelogram with four equal sides and four right angles. A square is both a rectangle and a rhombus.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Parallelogram Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To use our calculator, simply input the lengths of the base, a side, and the height of the parallelogram. The calculator will then provide you with the area and perimeter. The results are displayed clearly, and a chart helps to visualize the calculated values.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Parallelogram Calculator
            </h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Accurate Calculations</h5>
                <p className="text-sm text-base-content/70">
                  Our calculator uses precise formulas to ensure you get accurate results.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Time-Saving</h5>
                <p className="text-sm text-base-content/70">
                  Save time by letting our calculator perform the calculations for you.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Easy to Use</h5>
                <p className="text-sm text-base-content/70">
                  The simple interface makes it easy for anyone to use.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Educational</h5>
                <p className="text-sm text-base-content/70">
                  Learn about the properties of parallelograms and the formulas used to calculate them.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Parallelogram Calculator is a reliable and easy-to-use tool for anyone who needs to work with parallelograms. We hope you find it helpful for your studies, projects, or professional work.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParallelogramCalculatorAbout;