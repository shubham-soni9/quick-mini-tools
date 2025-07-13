import React from "react";

const VolumeCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Volume Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our comprehensive Volume Calculator, an indispensable tool designed to help you quickly and accurately determine the volume of various three-dimensional geometric shapes. Whether you're a student grappling with geometry homework, an engineer designing components, an architect planning spaces, a contractor estimating materials, or simply curious about the capacity of different objects, this calculator provides instant and precise results, simplifying complex calculations and enhancing your understanding of 3D geometry.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is Volume?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Volume is a measure of the three-dimensional space occupied by an object or substance. It is often quantified in cubic units (e.g., cubic meters, cubic feet, cubic inches). Understanding volume is crucial in many practical applications, from determining the capacity of containers to calculating the amount of material needed for construction projects.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Shapes Supported by Our Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Volume Calculator supports the most common and fundamental 3D geometric shapes:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cube</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A cube is a three-dimensional solid object bounded by six square faces, facets or sides, with three meeting at each vertex. It is the only regular hexahedron.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rectangular Prism</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A rectangular prism (or cuboid) is a three-dimensional solid shape with six faces, where all faces are rectangles. It has 12 edges and 8 vertices.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cylinder</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A cylinder is a three-dimensional solid that has two parallel circular bases connected by a curved surface. Think of a can of soup.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Sphere</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A sphere is a perfectly round three-dimensional object, where every point on its surface is equidistant from its center. Examples include balls and planets.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cone</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A cone is a three-dimensional geometric shape that tapers smoothly from a flat base (usually circular) to a point called the apex or vertex.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Volume Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator applies the standard mathematical formulas for each shape:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cube</h5>
                <p className="text-sm text-base-content/70">
                  The volume of a cube is the side length cubed:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    V = side³
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rectangular Prism</h5>
                <p className="text-sm text-base-content/70">
                  The volume of a rectangular prism is the product of its length, width, and height:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    V = length × width × height
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cylinder</h5>
                <p className="text-sm text-base-content/70">
                  The volume of a cylinder is the area of its circular base multiplied by its height:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    V = π × radius² × height
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Sphere</h5>
                <p className="text-sm text-base-content/70">
                  The volume of a sphere is given by:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    V = (4/3) × π × radius³
                  </code>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cone</h5>
                <p className="text-sm text-base-content/70">
                  The volume of a cone is one-third the volume of a cylinder with the same base and height:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    V = (1/3) × π × radius² × height
                  </code>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Volume Calculation
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Calculating volume is essential in numerous real-world scenarios:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Construction and Engineering</h5>
                <p className="text-sm text-base-content/70">
                  Estimating the amount of concrete for a foundation, soil for landscaping, water for a pool, or capacity of storage tanks.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Manufacturing and Packaging</h5>
                <p className="text-sm text-base-content/70">
                  Determining the capacity of containers, designing packaging for products, and calculating material usage.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Science and Medicine</h5>
                <p className="text-sm text-base-content/70">
                  Measuring liquid volumes in experiments, calculating dosages in medicine, and understanding the displacement of fluids.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Everyday Life</h5>
                <p className="text-sm text-base-content/70">
                  Calculating the amount of water in a fish tank, the space needed for furniture, or the capacity of a storage box.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Volume Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Using our Volume Calculator is straightforward. First, select the geometric shape for which you want to calculate the volume from the dropdown menu. Then, enter the required dimensions (e.g., side length for a cube, radius and height for a cylinder) into the designated input fields. The calculator will instantly compute and display the volume. The results are presented clearly, and a visual chart helps you understand the calculated value.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Volume Calculator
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
                  Get instant calculations for various shapes, saving you valuable time and effort.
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
                  A single tool for multiple 3D shapes, making it a comprehensive resource.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Tips for Using the Volume Calculator Effectively
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Volume Calculator, consider these tips:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Consistent Units</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always use a consistent unit for all dimensions (e.g., all in meters, all in feet). The volume will be in cubic units (e.g., cubic meters).</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Double-Check Inputs</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Ensure you have selected the correct shape and entered the corresponding dimensions accurately to avoid errors.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Volume Calculator is an essential tool for anyone needing quick and accurate calculations for the volume of various 3D shapes. Its ease of use, combined with precise results, makes it an invaluable resource for academic, professional, and personal applications. We hope this calculator serves your needs effectively and enhances your understanding of three-dimensional geometry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolumeCalculatorAbout;