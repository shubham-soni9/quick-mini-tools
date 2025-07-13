import React from "react";

const SphereCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">
              About the Sphere Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Sphere Calculator, a comprehensive online tool designed to help you quickly and accurately calculate the volume and surface area of any sphere. Whether you're a student tackling geometry problems, an engineer designing spherical components, an architect planning a dome, or simply curious about the properties of three-dimensional shapes, this calculator provides instant and precise results, simplifying complex calculations and enhancing your understanding of spheres.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              What is a Sphere?
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A sphere is a perfectly round three-dimensional geometric object. It is defined as the set of all points in three-dimensional space that are equidistant from a given point, which is the center of the sphere. This constant distance is known as the radius of the sphere. Unlike a circle, which is a two-dimensional shape, a sphere exists in three dimensions, possessing volume and surface area.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Key Properties of a Sphere
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Radius (r)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The distance from the center of the sphere to any point on its surface. It is the fundamental dimension defining a sphere's size.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Diameter (d)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The distance across the sphere passing through its center. It is twice the radius (d = 2r).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Center</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The central point from which all points on the surface are equidistant.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Great Circle</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Any circle on the surface of a sphere whose plane passes through the center of the sphere. The equator on Earth is an example of a great circle.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Formulas Used in the Sphere Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the universally accepted formulas for the volume and surface area of a sphere:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Volume (V)</h5>
                <p className="text-sm text-base-content/70">
                  The volume of a sphere is the amount of three-dimensional space it occupies. It is calculated using the formula:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    V = (4/3) × π × r³
                  </code>
                  <br />
                  where 'π' (Pi) is approximately 3.14159 and 'r' is the radius of the sphere.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Surface Area (A)</h5>
                <p className="text-sm text-base-content/70">
                  The surface area of a sphere is the total area of its outer surface. It is calculated using the formula:
                  <br />
                  <code className="font-mono text-sm bg-base-200 p-1 rounded-md">
                    A = 4 × π × r²
                  </code>
                  <br />
                  where 'π' (Pi) is approximately 3.14159 and 'r' is the radius of the sphere.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Applications of Spheres
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Spheres are fundamental shapes found throughout the universe and in countless human applications:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Astronomy and Physics</h5>
                <p className="text-sm text-base-content/70">
                  Planets, stars, and moons are approximately spherical due to gravity. Spheres are also used in physics to model particles and fields.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Sports and Recreation</h5>
                <p className="text-sm text-base-content/70">
                  Many sports involve spherical objects: basketballs, soccer balls, tennis balls, golf balls, and marbles.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Engineering and Architecture</h5>
                <p className="text-sm text-base-content/70">
                  Spherical tanks are used for storing liquids and gases due to their ability to withstand internal pressure evenly. Geodesic domes are also based on spherical geometry.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Biology and Nature</h5>
                <p className="text-sm text-base-content/70">
                  Many cells, viruses, and fruits (like oranges) are spherical or nearly spherical. Water droplets also tend to form spheres due to surface tension.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              How to Use the Sphere Calculator
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Using our Sphere Calculator is incredibly simple. Just enter the radius of the sphere into the designated input field. The calculator will instantly compute and display both the volume and the surface area. The results are presented clearly, and a visual chart helps you understand the relationship between the radius and the calculated properties.
            </p>

            <h4 className="text-xl font-semibold mb-3">
              Benefits of Using Our Sphere Calculator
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
              Tips for Using the Sphere Calculator Effectively
            </h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Sphere Calculator, consider these tips:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Consistent Units</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always use a consistent unit for the radius (e.g., meters, feet, inches). The volume will be in cubic units (e.g., cubic meters) and the surface area in square units (e.g., square meters).</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Understanding Pi (π)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Pi (π) is a mathematical constant approximately equal to 3.14159. Our calculator uses a high-precision value of Pi for accurate results.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">
              Conclusion
            </h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Sphere Calculator is an indispensable tool for anyone needing quick and accurate calculations for spherical objects. Its ease of use, combined with precise results, makes it an invaluable resource for various applications. We hope this calculator serves your needs effectively and enhances your understanding of this fundamental three-dimensional shape.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SphereCalculatorAbout;