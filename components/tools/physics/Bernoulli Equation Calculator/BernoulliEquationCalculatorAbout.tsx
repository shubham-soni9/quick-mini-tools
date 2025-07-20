import React from "react";

const BernoulliEquationCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h2 className="text-2xl font-bold mb-6">Bernoulli Equation Calculator</h2>
            
            <h4 className="text-xl font-semibold mb-3">What is the Bernoulli Principle?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Bernoulli equation, derived from Daniel Bernoulli's work in the 18th century, is a fundamental principle in fluid dynamics that describes the conservation of energy in flowing fluids. It states that for an inviscid (frictionless), incompressible fluid in steady flow, the sum of pressure energy, kinetic energy, and potential energy remains constant along a streamline.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Bernoulli Equation Formula</h4>
            <div className="bg-base-200 p-4 rounded-lg mb-4">
              <code className="text-lg font-mono">
                P + ½ρv² + ρgh = constant
              </code>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Variables Explained</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• <strong>P</strong> = Static pressure (Pa)</li>
                  <li>• <strong>ρ</strong> = Fluid density (kg/m³)</li>
                  <li>• <strong>v</strong> = Flow velocity (m/s)</li>
                  <li>• <strong>g</strong> = Gravity (9.81 m/s²)</li>
                  <li>• <strong>h</strong> = Elevation height (m)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Energy Components</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• <strong>P</strong> = Pressure energy</li>
                  <li>• <strong>½ρv²</strong> = Kinetic energy</li>
                  <li>• <strong>ρgh</strong> = Potential energy</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Common Units</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Pressure: Pascals (Pa), psi, bar</li>
                  <li>• Velocity: m/s, ft/s, knots</li>
                  <li>• Density: kg/m³, slugs/ft³</li>
                  <li>• Height: meters, feet</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Key Assumptions of Bernoulli's Equation</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Required Conditions</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Steady flow (no time dependence)</li>
                  <li>• Incompressible fluid (constant density)</li>
                  <li>• Inviscid flow (no friction losses)</li>
                  <li>• Flow along a streamline</li>
                  <li>• No energy added/removed</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">When It Doesn't Apply</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Turbulent or highly viscous flows</li>
                  <li>• Compressible gases at high speeds</li>
                  <li>• Flows with significant heat transfer</li>
                  <li>• Rotating reference frames</li>
                  <li>• Across shock waves</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Practical Applications</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Aerospace Engineering</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Airfoil lift calculations</li>
                  <li>• Venturi meter designs</li>
                  <li>• Pitot tube airspeed measurement</li>
                  <li>• Wind tunnel analysis</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Civil Engineering</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Water distribution systems</li>
                  <li>• Dam and spillway design</li>
                  <li>• Pipe network analysis</li>
                  <li>• Pump station design</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Medical Applications</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Blood flow in arteries</li>
                  <li>• Respiratory airflow</li>
                  <li>• Venturi masks for oxygen</li>
                  <li>• Aneurysm risk assessment</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Extended Bernoulli Equation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For real-world applications, engineers often use the extended Bernoulli equation that accounts for energy losses and additions:
            </p>
            <div className="bg-base-200 p-4 rounded-lg mb-4">
              <code className="text-lg font-mono">
                P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂ + ρgh<sub>L</sub> - ρgh<sub>P</sub>
              </code>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Additional Terms</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• <strong>h<sub>L</sub></strong> = Head loss (friction)</li>
                  <li>• <strong>h<sub>P</sub></strong> = Pump head added</li>
                  <li>• <strong>1,2</strong> = Two points in system</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Head Loss Calculations</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Darcy-Weisbach equation</li>
                  <li>• Hazen-Williams formula</li>
                  <li>• Minor losses (fittings, valves)</li>
                  <li>• Turbulent vs laminar flow</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Problem Types</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Venturi Effect Problems</h5>
                <div className="bg-base-200 p-3 rounded-lg mb-2">
                  <p className="text-sm">A horizontal pipe narrows from 0.5m to 0.2m diameter. If velocity at wide section is 2m/s and pressure is 50kPa, find narrow section pressure.</p>
                </div>
                <p className="text-xs text-base-content/70">Solution approach: Use continuity equation first to find v₂, then apply Bernoulli.</p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tank Drainage Problems</h5>
                <div className="bg-base-200 p-3 rounded-lg mb-2">
                  <p className="text-sm">A 10m tall tank with 2m diameter has a 5cm hole at bottom. Calculate exit velocity and flow rate.</p>
                </div>
                <p className="text-xs text-base-content/70">Solution approach: Apply Torricelli's law (special Bernoulli case).</p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pump Power Calculations</h5>
                <div className="bg-base-200 p-3 rounded-lg mb-2">
                  <p className="text-sm">A pump moves water 20m uphill through 100m of 15cm pipe at 0.03m³/s. Calculate required pump power.</p>
                </div>
                <p className="text-xs text-base-content/70">Solution approach: Calculate head loss first, then power = ρgQh<sub>P</sub>.</p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Aircraft Lift Problems</h5>
                <div className="bg-base-200 p-3 rounded-lg mb-2">
                  <p className="text-sm">Air moves 15% faster over a wing's top surface than bottom. If ambient pressure is 101kPa and v<sub>bottom</sub>=90m/s, find lift pressure.</p>
                </div>
                <p className="text-xs text-base-content/70">Solution approach: Assume same elevation, solve for ΔP.</p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations and Modifications</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h5 className="font-medium mb-2">Compressible Flow</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  For gases at high speeds (Mach &gt; 0.3), use the compressible Bernoulli equation with density as a function of pressure. The energy equation must account for temperature changes and enthalpy.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Viscous Effects</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Real fluids experience viscous losses described by the Navier-Stokes equations. Engineers use Moody charts and friction factors to estimate these losses in the extended Bernoulli equation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Unsteady Flow</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  For transient conditions like water hammer or pulsatile flow, additional terms accounting for local acceleration must be included, leading to the unsteady Bernoulli equation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rotational Effects</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  In rotating systems like turbomachinery, centrifugal forces introduce additional terms. The Euler turbine equation extends Bernoulli principles for these applications.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Historical Context</h4>
            <div className="space-y-3 mb-6">
              <p className="text-base-content/80 leading-relaxed">
                Daniel Bernoulli published his principle in 1738 in "Hydrodynamica," establishing the relationship between pressure and velocity. His work built on earlier concepts from Leonardo da Vinci and Evangelista Torricelli. The equation gained practical importance in the 19th century with the development of hydraulic engineering and aerodynamics.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Key Milestones</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1738: Original Bernoulli equation published</li>
                    <li>• 1843: Saint-Venant and Wantzel extend to viscous flow</li>
                    <li>• 1904: Prandtl develops boundary layer theory</li>
                    <li>• 1930s: Widespread use in aeronautics</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Modern Applications</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• CFD software validation</li>
                    <li>• Microfluidics device design</li>
                    <li>• Cardiovascular flow modeling</li>
                    <li>• Renewable energy systems</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Bernoulli Equation Calculator</h4>
            <div className="space-y-4">
              <p className="text-base-content/80 leading-relaxed">
                Our calculator simplifies Bernoulli equation calculations for both students and professionals. Enter known values for any two points in a system, and the calculator will solve for the remaining variables. The tool handles:
              </p>
              <ul className="list-disc pl-5 text-base-content/80 space-y-2">
                <li>Unit conversions between metric and imperial systems</li>
                <li>Solutions for pressure, velocity, or elevation changes</li>
                <li>Basic head loss estimations</li>
                <li>Common fluid properties database</li>
                <li>Multiple calculation modes (simple, extended, compressible)</li>
              </ul>
              <div className="alert alert-info">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current flex-shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span>For complex systems with significant energy losses or compressibility effects, consider using our advanced fluid dynamics calculator.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BernoulliEquationCalculatorAbout;