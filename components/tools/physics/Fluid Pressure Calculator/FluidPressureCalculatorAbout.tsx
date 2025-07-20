import React from "react";

const FluidPressureCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">Fluid Pressure Calculator: Understanding Hydrostatic Pressure</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Introduction to Fluid Pressure</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Fluid pressure is the force exerted by a fluid per unit area on any surface in contact with it. This fundamental concept in fluid mechanics explains phenomena from blood circulation to deep-sea exploration and is governed by the principles of hydrostatics when fluids are at rest.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                The study of fluid pressure dates back to Blaise Pascal in the 17th century, who formulated Pascal's Principle: "Pressure exerted anywhere in a confined incompressible fluid is transmitted equally in all directions throughout the fluid."
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">The Physics of Fluid Pressure</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The hydrostatic pressure (P) at a given depth in a fluid can be calculated using:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-4">
                <p className="text-center text-lg font-mono">
                  P = P₀ + ρgh
                </p>
              </div>
              <p className="text-base-content/80 leading-relaxed mb-2">
                Where:
              </p>
              <ul className="list-disc pl-6 mb-4 text-base-content/80 leading-relaxed">
                <li className="mb-2"><strong>P</strong> is the total pressure at depth (in Pascals, Pa)</li>
                <li className="mb-2"><strong>P₀</strong> is the atmospheric pressure at the surface (101,325 Pa at sea level)</li>
                <li className="mb-2"><strong>ρ</strong> (rho) is the fluid density (in kg/m³)</li>
                <li className="mb-2"><strong>g</strong> is gravitational acceleration (9.81 m/s² on Earth)</li>
                <li className="mb-2"><strong>h</strong> is the depth below the surface (in meters)</li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                This equation shows that pressure increases linearly with depth and depends on the fluid's density. In water, pressure increases by about 1 atmosphere (101.325 kPa) for every 10 meters of depth.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Types of Fluid Pressure</h2>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="text-xl font-medium mb-2">Absolute Pressure</h3>
                  <p className="text-base-content/80 leading-relaxed">
                    Total pressure including atmospheric pressure. Used in scientific calculations and deep pressure measurements.
                  </p>
                </div>
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="text-xl font-medium mb-2">Gauge Pressure</h3>
                  <p className="text-base-content/80 leading-relaxed">
                    Pressure relative to atmospheric pressure. What most pressure gauges measure (tire pressure, blood pressure).
                  </p>
                </div>
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="text-xl font-medium mb-2">Differential Pressure</h3>
                  <p className="text-base-content/80 leading-relaxed">
                    Difference between two pressures. Important in flow measurements and filtration systems.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Applications of Fluid Pressure</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Fluid pressure principles are essential in numerous technologies and natural phenomena:
              </p>
              <ul className="list-disc pl-6 mb-4 text-base-content/80 leading-relaxed">
                <li className="mb-2"><strong>Hydraulic Systems:</strong> Use incompressible fluids to multiply force (car brakes, excavators)</li>
                <li className="mb-2"><strong>Submarine Design:</strong> Hulls must withstand enormous pressures at depth</li>
                <li className="mb-2"><strong>Medical Applications:</strong> Blood pressure monitoring, intravenous therapy</li>
                <li className="mb-2"><strong>Weather Systems:</strong> High and low pressure areas drive weather patterns</li>
                <li className="mb-2"><strong>Industrial Processes:</strong> Pressure vessels, pipelines, and filtration systems</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Pressure in Different Fluids</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Pressure increases at different rates depending on fluid density:
              </p>
              <div className="overflow-x-auto">
                <table className="table w-full mb-4">
                  <thead>
                    <tr>
                      <th>Fluid</th>
                      <th>Density (kg/m³)</th>
                      <th>Pressure Increase per Meter</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Air (at sea level)</td>
                      <td>1.225</td>
                      <td>12.0 Pa/m</td>
                    </tr>
                    <tr>
                      <td>Gasoline</td>
                      <td>750</td>
                      <td>7,358 Pa/m</td>
                    </tr>
                    <tr>
                      <td>Fresh Water</td>
                      <td>1,000</td>
                      <td>9,810 Pa/m</td>
                    </tr>
                    <tr>
                      <td>Sea Water</td>
                      <td>1,025</td>
                      <td>10,055 Pa/m</td>
                    </tr>
                    <tr>
                      <td>Mercury</td>
                      <td>13,546</td>
                      <td>132,887 Pa/m</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-base-content/80 leading-relaxed">
                The Mariana Trench (10,994 m deep) experiences about 1,086 bars of pressure - equivalent to 1,086 times atmospheric pressure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Using the Fluid Pressure Calculator</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Our calculator simplifies pressure calculations by automating the hydrostatic pressure equation:
              </p>
              <ol className="list-decimal pl-6 mb-4 text-base-content/80 leading-relaxed">
                <li className="mb-2">Select or input the fluid density (default is fresh water at 1000 kg/m³)</li>
                <li className="mb-2">Enter the depth below the fluid surface</li>
                <li className="mb-2">Choose whether to include atmospheric pressure (absolute vs gauge pressure)</li>
                <li className="mb-2">The calculator computes pressure using P = P₀ + ρgh</li>
                <li className="mb-2">Results show in your preferred units (Pa, kPa, bar, atm, psi)</li>
              </ol>
              <div className="bg-primary/10 p-4 rounded-lg border-l-4 border-primary">
                <p className="text-base-content/80 leading-relaxed">
                  <strong>Pro Tip:</strong> For accurate results in saltwater, use density 1025 kg/m³. For gasoline, use 750 kg/m³.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Advanced Concepts</h2>
              <h3 className="text-xl font-medium mb-2">Pascal's Principle</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                In a confined fluid, externally applied pressure is transmitted undiminished to all portions of the fluid. This principle enables hydraulic lifts where a small force on a small piston creates a large force on a larger piston.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Compressible vs Incompressible Fluids</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                While liquids are nearly incompressible, gases show significant density changes with pressure. Our calculator assumes incompressible fluids - for gases at significant depths, more complex equations are needed.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Pressure Measurement Devices</h3>
              <p className="text-base-content/80 leading-relaxed">
                Various instruments measure pressure: manometers (U-tube), Bourdon gauges (mechanical), piezoelectric sensors (electronic), and barometers (atmospheric).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Historical and Modern Context</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Evangelista Torricelli's 1643 mercury barometer first demonstrated atmospheric pressure. Today, understanding fluid pressure is crucial for designing everything from scuba gear to space suits, where pressure differences can be life-threatening.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                Modern applications include deep-sea exploration (like James Cameron's 2012 solo dive to 10,908m in the Mariana Trench) and medical technology where precise pressure control is vital for dialysis machines and ventilators.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FluidPressureCalculatorAbout;