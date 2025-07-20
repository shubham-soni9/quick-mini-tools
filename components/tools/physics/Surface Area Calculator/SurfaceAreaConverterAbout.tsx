import React from "react";

const SurfaceAreaConverterAbout: React.FC = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Surface Area?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Surface area is the total area that the surface of a three-dimensional object occupies. It's measured in square units (such as square meters, square feet, or square inches) and is essential in various fields including mathematics, engineering, architecture, and physics. Surface area calculations help determine material requirements, heat transfer rates, and other important physical properties of objects.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Surface Area Matters</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Construction & Architecture</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Calculating surface area helps determine the amount of materials needed for projects like painting walls, installing flooring, or constructing buildings.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Manufacturing</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Manufacturers use surface area calculations to determine material costs, coating requirements, and packaging needs for products.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Science & Engineering</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Surface area affects heat transfer, chemical reactions, and filtration processes, making it crucial in thermal dynamics and chemical engineering.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Everyday Life</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  From calculating paint needed for a room to determining fertilizer coverage for a lawn, surface area calculations have practical daily applications.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Surface Area Formulas</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cube</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• SA = 6 × side²</li>
                  <li>• All sides equal</li>
                  <li>• 6 identical square faces</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rectangular Prism</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• SA = 2(lw + lh + wh)</li>
                  <li>• l = length, w = width, h = height</li>
                  <li>• Opposite faces equal</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Sphere</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• SA = 4πr²</li>
                  <li>• r = radius</li>
                  <li>• Perfectly symmetrical</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cylinder</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• SA = 2πr² + 2πrh</li>
                  <li>• r = radius, h = height</li>
                  <li>• Includes circular ends</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cone</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• SA = πr² + πrl</li>
                  <li>• r = radius, l = slant height</li>
                  <li>• Includes circular base</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pyramid</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• SA = base area + (½ × perimeter × slant height)</li>
                  <li>• Depends on base shape</li>
                  <li>• Triangular faces meet at apex</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Surface Area vs. Volume</h4>
            <div className="overflow-x-auto mb-4">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Surface Area</th>
                    <th>Volume</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Definition</td>
                    <td>Total area of all surfaces</td>
                    <td>Space occupied by the object</td>
                  </tr>
                  <tr>
                    <td>Units</td>
                    <td>Square units (m², ft²)</td>
                    <td>Cubic units (m³, ft³)</td>
                  </tr>
                  <tr>
                    <td>Application</td>
                    <td>Material coverage, heat transfer</td>
                    <td>Capacity, displacement</td>
                  </tr>
                  <tr>
                    <td>Relation</td>
                    <td>External measurement</td>
                    <td>Internal measurement</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-semibold mb-3">Units of Surface Area</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Metric System</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Square millimeter (mm²)</li>
                    <li>• Square centimeter (cm²)</li>
                    <li>• Square meter (m²)</li>
                    <li>• Hectare (ha) = 10,000 m²</li>
                    <li>• Square kilometer (km²)</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Imperial/US Customary</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Square inch (in²)</li>
                    <li>• Square foot (ft²)</li>
                    <li>• Square yard (yd²)</li>
                    <li>• Acre = 43,560 ft²</li>
                    <li>• Square mile (mi²)</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Conversion Factors</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Metric to Metric</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1 cm² = 100 mm²</li>
                    <li>• 1 m² = 10,000 cm²</li>
                    <li>• 1 hectare = 10,000 m²</li>
                    <li>• 1 km² = 1,000,000 m²</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Imperial to Imperial</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1 ft² = 144 in²</li>
                    <li>• 1 yd² = 9 ft²</li>
                    <li>• 1 acre = 4,840 yd²</li>
                    <li>• 1 mi² = 640 acres</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Metric to Imperial</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1 cm² ≈ 0.155 in²</li>
                    <li>• 1 m² ≈ 10.764 ft²</li>
                    <li>• 1 hectare ≈ 2.471 acres</li>
                    <li>• 1 km² ≈ 0.386 mi²</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Imperial to Metric</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1 in² ≈ 6.452 cm²</li>
                    <li>• 1 ft² ≈ 0.093 m²</li>
                    <li>• 1 acre ≈ 0.405 hectares</li>
                    <li>• 1 mi² ≈ 2.59 km²</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Surface Area Converter</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Surface Area Converter simplifies the process of converting between different units of area measurement. Simply enter your value, select the current unit, and choose the unit you want to convert to. The converter will instantly calculate the equivalent value in your desired unit, saving you time and ensuring accuracy in your calculations.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're working on a construction project, solving math problems, or comparing measurements from different systems, our tool provides quick and reliable conversions between all major surface area units.
            </p>

            <h4 className="text-xl font-semibold mb-3">Practical Applications</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Home Improvement</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Calculating paint needed for walls</li>
                    <li>• Determining flooring requirements</li>
                    <li>• Sizing wallpaper or tiles</li>
                    <li>• Planning landscaping areas</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Academic Use</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Geometry problem solving</li>
                    <li>• Physics experiments</li>
                    <li>• Chemistry surface reactions</li>
                    <li>• Engineering design projects</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Interesting Surface Area Facts</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Human Body</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Average adult surface area: 1.7-2.0 m²</li>
                    <li>• Used to calculate drug dosages</li>
                    <li>• Affects heat loss and sweat rates</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Natural Phenomena</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Earth's surface area: 510 million km²</li>
                    <li>• Lung surface area: 70-100 m² (for gas exchange)</li>
                    <li>• Leaf surface area important for photosynthesis</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurfaceAreaConverterAbout;