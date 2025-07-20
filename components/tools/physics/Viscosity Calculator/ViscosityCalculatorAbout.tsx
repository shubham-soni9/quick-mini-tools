import React from "react";

const ViscosityCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-6">Viscosity Calculator: Understanding Fluid Resistance</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Introduction to Viscosity</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Viscosity is a fundamental property of fluids that quantifies their resistance to flow or deformation. 
                It describes the internal friction between fluid layers as they move past one another. 
                In simpler terms, viscosity determines how "thick" or "thin" a fluid is.
              </p>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The scientific study of viscosity dates back to the 19th century, with significant contributions from scientists like Isaac Newton, 
                Jean Léonard Marie Poiseuille, and George Gabriel Stokes. Today, viscosity measurements are crucial in industries ranging from 
                petroleum to food processing, and in scientific fields from meteorology to biomedical engineering.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Types of Viscosity</h2>
              
              <h3 className="text-xl font-medium mb-3">1. Dynamic Viscosity (Absolute Viscosity)</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Dynamic viscosity (μ) measures a fluid's resistance to shear flow when an external force is applied. 
                The SI unit is Pascal-seconds (Pa·s), with the CGS unit being poise (P). 
                Water at 20°C has a dynamic viscosity of about 0.001 Pa·s or 1 centipoise (cP).
              </p>
              
              <h3 className="text-xl font-medium mb-3">2. Kinematic Viscosity</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Kinematic viscosity (ν) is the ratio of dynamic viscosity to fluid density (ν = μ/ρ). 
                It's measured in m²/s in SI units or stokes (St) in CGS units. This measurement is particularly 
                useful when inertial forces are significant.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">The Physics Behind Viscosity</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Viscosity arises from intermolecular forces and momentum transfer between fluid layers. 
                In liquids, viscosity primarily results from molecular cohesion, while in gases, it's 
                mainly due to molecular momentum transfer.
              </p>
              
              <h3 className="text-xl font-medium mb-3">Newton's Law of Viscosity</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                For laminar flow between two parallel plates where one plate moves relative to the other, 
                the shear stress (τ) is proportional to the velocity gradient (du/dy):
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-4">
                <p className="font-mono text-lg">τ = μ × (du/dy)</p>
              </div>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Fluids that obey this linear relationship are called Newtonian fluids (e.g., water, air). 
                Non-Newtonian fluids exhibit more complex behavior.
              </p>
              
              <h3 className="text-xl font-medium mb-3">Temperature Dependence</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Viscosity is highly temperature-dependent:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Liquids: Viscosity decreases with temperature (molecules have more energy to overcome cohesive forces)</li>
                <li>Gases: Viscosity increases with temperature (more frequent molecular collisions transfer more momentum)</li>
              </ul>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The temperature dependence can be modeled by:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-4">
                <p className="font-mono text-lg">μ = A × e^(B/(T - C)) (for liquids)</p>
                <p className="font-mono text-lg">μ ≈ μ₀ × (T/T₀)^n (for gases)</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Measurement Techniques</h2>
              
              <h3 className="text-xl font-medium mb-3">1. Capillary Viscometers</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Based on Poiseuille's law, these measure the time for a fixed volume of fluid to flow through a capillary tube:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-4">
                <p className="font-mono text-lg">μ = (πr⁴ΔP)/(8VL) × t</p>
                <p>where r is tube radius, ΔP is pressure difference, V is volume, L is tube length, and t is flow time.</p>
              </div>
              
              <h3 className="text-xl font-medium mb-3">2. Rotational Viscometers</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                These measure the torque required to rotate a spindle in the fluid at a given speed. 
                The viscosity is calculated from the relationship between torque and angular velocity.
              </p>
              
              <h3 className="text-xl font-medium mb-3">3. Falling Sphere Viscometers</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Based on Stokes' law, these measure the terminal velocity of a sphere falling through the fluid:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-4">
                <p className="font-mono text-lg">μ = (2gr²(ρₛ - ρ_f))/(9v)</p>
                <p>where g is gravity, r is sphere radius, ρ are densities, and v is terminal velocity.</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Practical Applications</h2>
              
              <h3 className="text-xl font-medium mb-3">Industrial Applications</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Petroleum Industry:</strong> Determining optimal pipeline transport conditions</li>
                <li><strong>Food Processing:</strong> Controlling texture and mouthfeel of products</li>
                <li><strong>Paint Manufacturing:</strong> Ensuring proper coverage and leveling</li>
                <li><strong>Pharmaceuticals:</strong> Formulating drug delivery systems</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3">Scientific Research</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Meteorology:</strong> Modeling atmospheric circulation</li>
                <li><strong>Oceanography:</strong> Studying ocean currents</li>
                <li><strong>Geophysics:</strong> Understanding magma flow</li>
                <li><strong>Biomechanics:</strong> Analyzing blood flow</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Common Fluid Viscosities</h2>
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr>
                      <th>Fluid</th>
                      <th>Temperature (°C)</th>
                      <th>Dynamic Viscosity (mPa·s)</th>
                      <th>Kinematic Viscosity (mm²/s)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Water</td>
                      <td>20</td>
                      <td>1.002</td>
                      <td>1.004</td>
                    </tr>
                    <tr>
                      <td>Air</td>
                      <td>20</td>
                      <td>0.0181</td>
                      <td>15.1</td>
                    </tr>
                    <tr>
                      <td>Olive Oil</td>
                      <td>20</td>
                      <td>84</td>
                      <td>91</td>
                    </tr>
                    <tr>
                      <td>Honey</td>
                      <td>20</td>
                      <td>10,000</td>
                      <td>7,100</td>
                    </tr>
                    <tr>
                      <td>Blood (human)</td>
                      <td>37</td>
                      <td>3-4</td>
                      <td>3-4</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Using This Viscosity Calculator</h2>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Our viscosity calculator implements several standard viscosity calculation methods:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-2">
                <li><strong>Dynamic Viscosity Calculation:</strong> Compute from shear stress and shear rate</li>
                <li><strong>Kinematic Viscosity Conversion:</strong> Convert between dynamic and kinematic viscosity using fluid density</li>
                <li><strong>Temperature Corrections:</strong> Adjust viscosity values for different temperatures using known coefficients</li>
                <li><strong>Mixture Viscosity:</strong> Estimate viscosity of fluid mixtures using appropriate models</li>
              </ol>
              <p className="text-base-content/80 leading-relaxed mb-4">
                The calculator is particularly useful for engineers, scientists, and students who need quick viscosity 
                calculations without manual computation errors.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Advanced Topics</h2>
              
              <h3 className="text-xl font-medium mb-3">Non-Newtonian Fluids</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Many real-world fluids don't obey Newton's law of viscosity. Their viscosity changes with applied stress or strain rate:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Shear-thinning:</strong> Viscosity decreases with increasing shear rate (e.g., ketchup)</li>
                <li><strong>Shear-thickening:</strong> Viscosity increases with increasing shear rate (e.g., cornstarch in water)</li>
                <li><strong>Bingham plastics:</strong> Require a minimum yield stress to flow (e.g., toothpaste)</li>
                <li><strong>Thixotropic:</strong> Viscosity decreases over time under constant shear</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3">Microscopic Theory</h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                From kinetic theory, viscosity in gases can be expressed as:
              </p>
              <div className="bg-base-200 p-4 rounded-lg mb-4">
                <p className="font-mono text-lg">μ ≈ (1/3)ρv̄λ</p>
                <p>where v̄ is mean molecular speed and λ is mean free path.</p>
              </div>
              <p className="text-base-content/80 leading-relaxed">
                For liquids, viscosity is better described by Eyring's theory of activated flow, where molecules must overcome 
                energy barriers to move relative to each other.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">References</h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>Batchelor, G. K. (2000). An Introduction to Fluid Dynamics. Cambridge University Press.</li>
                <li>Bird, R. B., Stewart, W. E., & Lightfoot, E. N. (2007). Transport Phenomena. Wiley.</li>
                <li>Munson, B. R., Young, D. F., & Okiishi, T. H. (2013). Fundamentals of Fluid Mechanics. Wiley.</li>
                <li>Tanner, R. I. (2000). Engineering Rheology. Oxford University Press.</li>
                <li>International Association for the Properties of Water and Steam (IAPWS) guidelines</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViscosityCalculatorAbout;