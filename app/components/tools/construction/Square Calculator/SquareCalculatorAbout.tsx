import React from "react";

const SquareCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Square Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Square Calculator, a straightforward and efficient tool designed to help you quickly determine the area, perimeter, and other essential properties of any square. Whether you're a student learning basic geometry, a DIY enthusiast planning a project, an architect designing spaces, or a professional in construction, this calculator provides instant and accurate results, simplifying your calculations and saving you valuable time.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Square?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A square is a regular quadrilateral, meaning it is a four-sided polygon with all sides equal in length and all four angles equal to 90 degrees (right angles). It is a special case of both a rectangle (since it has four right angles) and a rhombus (since all its sides are equal). The square is one of the most fundamental and recognizable shapes in geometry, widely used in various fields due to its perfect symmetry and simplicity.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Key Properties of a Square
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Equal Sides</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  All four sides of a square are of equal length.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Right Angles</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  All four interior angles of a square are right angles, each measuring 90 degrees.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Parallel Sides</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Opposite sides are parallel to each other.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonals</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The diagonals of a square are equal in length, bisect each other at right angles (90 degrees), and bisect the angles of the square.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Symmetry</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A square has four lines of reflective symmetry and rotational symmetry of order 4.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Square Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the fundamental formulas for squares:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Area</h5>
                <p className="text-sm text-base-content/70">
                  The area of a square is the amount of space it covers. It is calculated by multiplying the side length by itself:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Area = s × s = s²
                  </code>
                  <br />
                  where 's' is the length of one side.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Perimeter</h5>
                <p className="text-sm text-base-content/70">
                  The perimeter of a square is the total distance around its boundary. Since all four sides are equal, the formula is:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Perimeter = 4 × s
                  </code>
                  <br />
                  where 's' is the side length.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diagonal</h5>
                <p className="text-sm text-base-content/70">
                  The length of the diagonal of a square can be found using the Pythagorean theorem:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    Diagonal = s × √2
                  </code>
                  <br />
                  where 's' is the side length.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Squares
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Squares are fundamental shapes found everywhere in our environment and are extensively used in various fields:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Architecture and Construction</h5>
                <p className="text-sm text-base-content/70">
                  Many buildings, rooms, tiles, and foundations are based on square designs due to their stability and ease of measurement.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Art and Design</h5>
                <p className="text-sm text-base-content/70">
                  Squares are a common element in graphic design, patterns, and abstract art, often representing balance and order.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Mathematics and Computing</h5>
                <p className="text-sm text-base-content/70">
                  Squares are foundational in geometry, algebra (e.g., squaring numbers), and computer graphics (e.g., pixels on a screen).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Everyday Objects</h5>
                <p className="text-sm text-base-content/70">
                  Chessboards, windows, floor tiles, and some types of packaging are common examples of square shapes.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Square Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Using our Square Calculator is incredibly simple. Just enter the length of one side of the square into the designated input field. The calculator will instantly compute and display the area and perimeter. The results are presented clearly, and a visual chart helps you understand the relationship between the side length and the calculated properties.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Square Calculator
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
              Tips for Using the Square Calculator Effectively
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Square Calculator, consider these tips:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Consistent Units</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always use a consistent unit for the side length (e.g., meters, feet, inches). The area will be in square units (e.g., square meters) and the perimeter in the same linear unit.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Real-World Applications</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Use it to calculate the amount of paint needed for a square wall, the fencing for a square garden, or the carpet for a square room.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Square Calculator is an essential tool for anyone needing quick and accurate calculations for square shapes. Its ease of use, combined with precise results, makes it an invaluable resource for various applications. We hope this calculator serves your needs effectively and enhances your understanding of this fundamental geometric figure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SquareCalculatorAbout;