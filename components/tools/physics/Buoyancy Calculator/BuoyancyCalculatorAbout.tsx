import React from "react";

const BuoyancyCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">Buoyancy Calculator: Understanding Archimedes' Principle</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Introduction to Buoyancy</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Buoyancy is the upward force exerted by a fluid that opposes the weight of an immersed object. This fundamental principle of fluid mechanics explains why objects float or sink and is crucial for understanding phenomena ranging from ship navigation to hot air balloon flight.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                The concept of buoyancy was first quantified by the ancient Greek mathematician Archimedes in the 3rd century BCE. His famous principle states: "Any object, wholly or partially immersed in a fluid, is buoyed up by a force equal to the weight of the fluid displaced by the object."
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">The Physics of Buoyancy</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The buoyant force (Fₑ) can be calculated using the following equation:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-4">
                <p className="text-center text-lg font-mono">
                  Fₑ = ρ × V × g
                </p>
              </div>
              <p className="text-base-content/80 leading-relaxed mb-2">
                Where:
              </p>
              <ul className="list-disc pl-6 mb-4 text-base-content/80 leading-relaxed">
                <li className="mb-2"><strong>Fₑ</strong> is the buoyant force (in Newtons, N)</li>
                <li className="mb-2"><strong>ρ</strong> (rho) is the density of the fluid (in kg/m³)</li>
                <li className="mb-2"><strong>V</strong> is the volume of the displaced fluid (in m³)</li>
                <li className="mb-2"><strong>g</strong> is the acceleration due to gravity (9.81 m/s² on Earth)</li>
              </ul>
              <p className="text-base-content/80 leading-relaxed">
                This equation reveals that buoyancy depends on the fluid's density and the volume of fluid displaced, not on the object's mass or composition. This explains why heavy steel ships can float—they displace a volume of water whose weight equals the ship's total weight.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Types of Buoyancy</h2>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="text-xl font-medium mb-2">Positive Buoyancy</h3>
                  <p className="text-base-content/80 leading-relaxed">
                    When the buoyant force is greater than the object's weight, causing it to rise or float. Example: A helium balloon in air.
                  </p>
                </div>
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="text-xl font-medium mb-2">Neutral Buoyancy</h3>
                  <p className="text-base-content/80 leading-relaxed">
                    When the buoyant force exactly equals the object's weight, causing it to remain suspended. Example: A submarine maintaining depth.
                  </p>
                </div>
                <div className="bg-base-200 p-4 rounded-lg">
                  <h3 className="text-xl font-medium mb-2">Negative Buoyancy</h3>
                  <p className="text-base-content/80 leading-relaxed">
                    When the buoyant force is less than the object's weight, causing it to sink. Example: A rock in water.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Applications of Buoyancy</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Buoyancy principles are applied in numerous real-world scenarios:
              </p>
              <ul className="list-disc pl-6 mb-4 text-base-content/80 leading-relaxed">
                <li className="mb-2"><strong>Ship Design:</strong> Naval architects calculate displacement to ensure ships carry maximum cargo while remaining stable.</li>
                <li className="mb-2"><strong>Submarines:</strong> Use ballast tanks to control buoyancy for diving and surfacing.</li>
                <li className="mb-2"><strong>Hot Air Balloons:</strong> Heated air becomes less dense than surrounding air, creating lift.</li>
                <li className="mb-2"><strong>Hydrometers:</strong> Measure liquid density by observing how deeply an instrument sinks.</li>
                <li className="mb-2"><strong>Swimming:</strong> Understanding buoyancy helps swimmers optimize body position.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Buoyancy in Different Fluids</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The same object will experience different buoyant forces in different fluids due to varying densities:
              </p>
              <div className="overflow-x-auto">
                <table className="table w-full mb-4">
                  <thead>
                    <tr>
                      <th>Fluid</th>
                      <th>Density (kg/m³)</th>
                      <th>Buoyant Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Air (at sea level)</td>
                      <td>1.225</td>
                      <td>Helium balloons</td>
                    </tr>
                    <tr>
                      <td>Fresh Water</td>
                      <td>1,000</td>
                      <td>Floating wood</td>
                    </tr>
                    <tr>
                      <td>Salt Water</td>
                      <td>1,025</td>
                      <td>Swimming in ocean</td>
                    </tr>
                    <tr>
                      <td>Mercury</td>
                      <td>13,546</td>
                      <td>Iron floating</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-base-content/80 leading-relaxed">
                The Dead Sea demonstrates extreme buoyancy with salinity around 34% (10 times saltier than ocean water), making it nearly impossible to sink.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Using the Buoyancy Calculator</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Our calculator simplifies buoyancy calculations by automating the application of Archimedes' Principle. Here's how to use it:
              </p>
              <ol className="list-decimal pl-6 mb-4 text-base-content/80 leading-relaxed">
                <li className="mb-2">Select or input the fluid density (default is fresh water at 1000 kg/m³)</li>
                <li className="mb-2">Enter the volume of the submerged portion of your object</li>
                <li className="mb-2">The calculator computes the buoyant force using Fₑ = ρ × V × g</li>
                <li className="mb-2">Compare with the object's weight to determine if it will float</li>
              </ol>
              <div className="bg-primary/10 p-4 rounded-lg border-l-4 border-primary">
                <p className="text-base-content/80 leading-relaxed">
                  <strong>Pro Tip:</strong> For irregularly shaped objects, measure buoyant force by the volume of water displaced when fully submerged.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Advanced Concepts</h2>
              <h3 className="text-xl font-medium mb-2">Center of Buoyancy</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The center of buoyancy is the centroid of the displaced fluid volume. For stable floating, this point must be vertically aligned with the object's center of mass. Ship designers carefully balance these factors to prevent capsizing.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Buoyancy in Compressible Fluids</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                In gases (which are compressible), buoyancy calculations must account for changes in density with altitude. This is critical for aircraft and weather balloon design.
              </p>
              
              <h3 className="text-xl font-medium mb-2">Thermal Buoyancy</h3>
              <p className="text-base-content/80 leading-relaxed">
                Temperature affects fluid density, creating convection currents. This principle drives weather patterns and is used in HVAC system design.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Historical Context</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Archimedes' famous "Eureka!" moment came when he realized he could measure the volume (and thus purity) of King Hiero's golden crown by its water displacement. This story, whether apocryphal or not, illustrates the practical applications of buoyancy principles that were revolutionary for their time.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                Today, buoyancy calculations remain essential for modern engineering, from designing mega-ships like the 400-meter-long Emma Maersk container vessel to planning underwater habitats for marine research.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuoyancyCalculatorAbout;