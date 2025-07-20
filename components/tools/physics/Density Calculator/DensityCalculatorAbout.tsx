import React from "react";

const DensityCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h2 className="text-2xl font-bold mb-6">Density Calculator</h2>
            
            <h4 className="text-xl font-semibold mb-3">What is Density?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Density is a fundamental physical property of matter that quantifies how much mass is contained in a given volume. It's defined as mass per unit volume and is a characteristic property of materials that helps identify substances and predict their behavior in different environments.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Density Formula</h4>
            <div className="bg-base-200 p-4 rounded-lg mb-4">
              <code className="text-lg font-mono">
                ρ = m/V
              </code>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Variables Explained</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• <strong>ρ</strong> (rho) = Density (kg/m³)</li>
                  <li>• <strong>m</strong> = Mass (kg)</li>
                  <li>• <strong>V</strong> = Volume (m³)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Common Units</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• kg/m³ (SI units)</li>
                  <li>• g/cm³ (common for solids/liquids)</li>
                  <li>• lb/ft³ (imperial system)</li>
                  <li>• Specific gravity (dimensionless)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Derived Values</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Mass: m = ρ×V</li>
                  <li>• Volume: V = m/ρ</li>
                  <li>• Weight density: ρ×g</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Measurement Techniques</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">For Regular Solids</h5>
                <ol className="space-y-2 text-sm text-base-content/70 pl-5 list-decimal">
                  <li>Measure dimensions with calipers</li>
                  <li>Calculate volume geometrically</li>
                  <li>Weigh using precision scale</li>
                  <li>Divide mass by volume</li>
                </ol>
              </div>
              <div>
                <h5 className="font-medium mb-2">For Liquids/Irregular Solids</h5>
                <ol className="space-y-2 text-sm text-base-content/70 pl-5 list-decimal">
                  <li>Use graduated cylinder for liquids</li>
                  <li>Water displacement method for solids</li>
                  <li>Pycnometer for precise measurements</li>
                  <li>Hydrometer for quick liquid checks</li>
                </ol>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Density Ranges of Common Materials</h4>
            <div className="overflow-x-auto mb-6">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Density (g/cm³)</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Air (STP)</td>
                    <td>0.001225</td>
                    <td>Gas</td>
                  </tr>
                  <tr>
                    <td>Cork</td>
                    <td>0.24</td>
                    <td>Solid</td>
                  </tr>
                  <tr>
                    <td>Water (4°C)</td>
                    <td>1.000</td>
                    <td>Liquid</td>
                  </tr>
                  <tr>
                    <td>Aluminum</td>
                    <td>2.70</td>
                    <td>Metal</td>
                  </tr>
                  <tr>
                    <td>Iron</td>
                    <td>7.87</td>
                    <td>Metal</td>
                  </tr>
                  <tr>
                    <td>Gold</td>
                    <td>19.32</td>
                    <td>Metal</td>
                  </tr>
                  <tr>
                    <td>Osmium</td>
                    <td>22.59</td>
                    <td>Metal (densest natural element)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting Density</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Temperature Effects</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Most materials expand when heated (increased volume), decreasing density. Water is exceptional - densest at 4°C. Gases are particularly temperature-sensitive (Charles' Law).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pressure Effects</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Increased pressure typically increases density by reducing volume. Gases follow Boyle's Law (P∝1/V). Solids/liquids are nearly incompressible except at extreme pressures.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Phase Changes</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Density changes dramatically during phase transitions. Ice (0.92 g/cm³) is less dense than water. Most substances are denser in solid form than liquid.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Alloying & Composition</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Mixing elements changes density. Bronze (8.8 g/cm³) differs from pure copper (8.96 g/cm³) and tin (7.31 g/cm³). Porosity and impurities also affect measurements.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special Density Concepts</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Bulk Density</h5>
                <p className="text-sm text-base-content/70">
                  Includes voids in granular materials. Important for powders, soils, and aggregates. Always lower than true material density.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Relative Density</h5>
                <p className="text-sm text-base-content/70">
                  (Specific Gravity): Ratio of material density to water density (at 4°C). Dimensionless number used in gemology, brewing, and petroleum.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">API Gravity</h5>
                <p className="text-sm text-base-content/70">
                  Special scale for petroleum: °API = (141.5/SG) - 131.5. Higher values indicate lighter (less dense) oils.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Practical Applications</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Material Identification</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Gemstone verification</li>
                  <li>• Metal alloy analysis</li>
                  <li>• Purity testing</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Engineering Design</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Buoyancy calculations</li>
                  <li>• Aircraft weight distribution</li>
                  <li>• Concrete mix designs</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Quality Control</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Petroleum product grading</li>
                  <li>• Food processing standards</li>
                  <li>• Pharmaceutical consistency</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Interesting Density Phenomena</h4>
            <div className="space-y-3 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Density Stratification</h5>
                  <p className="text-sm text-base-content/70">
                    Layers form by density in oceans (thermocline), lakes, and even Earth's atmosphere. The Dead Sea's high salinity creates extreme buoyancy.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Superdense Materials</h5>
                  <p className="text-sm text-base-content/70">
                    Neutron stars have densities ~10¹⁷ kg/m³ - a sugar cube's worth would weigh billions of tons. Black holes represent infinite density singularities.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Density Calculator</h4>
            <div className="space-y-4">
              <p className="text-base-content/80 leading-relaxed">
                Our calculator simplifies density-related calculations with these features:
              </p>
              <ul className="list-disc pl-5 text-base-content/80 space-y-2">
                <li>Calculate density from mass and volume</li>
                <li>Find mass when density and volume are known</li>
                <li>Determine volume from mass and density</li>
                <li>Unit conversions between metric and imperial</li>
                <li>Built-in densities for common materials</li>
                <li>Temperature correction for liquids</li>
              </ul>
              <div className="alert alert-info">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current flex-shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span>For porous or granular materials, remember to specify whether you're calculating true density or bulk density.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DensityCalculatorAbout;