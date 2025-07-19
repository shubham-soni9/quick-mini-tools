import React from "react";

const MaximumHeightCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">The Peak of the Arc: A Guide to Calculating Maximum Projectile Height</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Every time a ball is thrown, a cannon is fired, or a long jumper leaps into the air, they trace a graceful, parabolic arc through the sky. The highest point of this arc—the **Maximum Height** or **Apex**—is a critical parameter in the study of projectile motion. It represents the moment of perfect balance, where upward motion ceases and downward motion begins. Our Maximum Height Calculator is a specialized tool designed to help students, athletes, and physicists pinpoint this peak with precision. This guide will explore the physics that defines the apex, the kinematic equations used to find it, and how to use our calculator to solve for the maximum height of any projectile.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Physics of the Apex: The Moment of Zero Vertical Velocity</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The secret to finding the maximum height lies in understanding one specific moment in the projectile's flight. As an object travels upwards after being launched, the constant downward pull of gravity relentlessly slows its vertical ascent. The projectile continues to rise, but more and more slowly, until it reaches a point where its **vertical velocity is momentarily zero**. This is the apex.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              It's crucial to note that only the *vertical* velocity is zero at the peak. If the object was launched at an angle, its horizontal velocity remains constant throughout the flight (ignoring air resistance). At the apex, the object is still moving horizontally, but for a fleeting instant, it is not moving up or down. From this point on, gravity takes over completely, and the object's vertical velocity becomes increasingly negative as it accelerates back toward the ground.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Ingredients for Reaching the Peak</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The maximum height a projectile can reach is not arbitrary. It is determined by the vertical component of its launch, which is influenced by two key factors:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Initial Velocity (u)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the overall speed at which the projectile is launched. A more powerful launch provides more initial kinetic energy, which can be converted into the potential energy of height. A higher initial velocity will result in a higher maximum height, all else being equal.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Launch Angle (θ)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The launch angle determines how the initial velocity is split between its horizontal and vertical components. The initial vertical velocity (`uᵧ = u * sin(θ)`) is what fights against gravity. To achieve the absolute maximum possible height for a given initial speed, you would launch the object straight up (an angle of 90 degrees), dedicating all of the initial velocity to the vertical component.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Governing Kinematic Equation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To calculate the maximum height (H), we use a timeless kinematic equation that relates velocity, acceleration, and displacement, specifically for the vertical part of the journey:
            </p>
            <p className="text-center font-mono bg-base-200 p-4 rounded-md text-lg mb-4">
              vᵧ² = uᵧ² + 2aᵧH
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              We know that at the maximum height, the final vertical velocity (`vᵧ`) is 0. We also know the initial vertical velocity is `uᵧ = u * sin(θ)` and the vertical acceleration (`aᵧ`) is `-g` (negative because gravity acts downwards). Plugging these in and rearranging the formula to solve for H gives us the elegant equation our calculator uses:
            </p>
            <p className="text-center font-mono bg-base-200 p-4 rounded-md text-lg mb-4">
              H = (u * sin(θ))² / 2g
            </p>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Maximum Height Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our tool makes finding the apex a simple, three-step process.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Enter Initial Velocity</h5>
                <p className="text-sm text-base-content/70">
                  Input the total speed of the projectile at the moment of launch. Ensure you are using standard units like meters/second or feet/second.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Enter Launch Angle</h5>
                <p className="text-sm text-base-content/70">
                  Input the angle of launch in degrees, measured from the horizontal. A projectile launched horizontally has an angle of 0°, while one launched straight up has an angle of 90°.
                </p>
              </div>
               <div>
                <h5 className="font-medium mb-2">Step 3: Account for Initial Height (Optional)</h5>
                <p className="text-sm text-base-content/70">
                  If the projectile is launched from a height above the ground (e.g., a ball thrown from a cliff), enter that height here. The calculator will add this to the calculated height gained during flight to give you the total maximum height relative to the ground.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Analyze the Result</h5>
                <p className="text-sm text-base-content/70">
                  The calculator will instantly compute and display the **Maximum Height (H)** reached by the projectile relative to its launch point, as well as the total maximum height relative to the ground if an initial height was provided.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Applications in Sports and Science</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Calculating maximum height is crucial in many fields:
              <ul className="list-disc list-inside text-base-content/70 text-sm mt-2">
                <li><strong>Sports Analytics:</strong> Analyzing the apex of a basketball shot to determine the optimal arc, or the maximum height of a high-jumper's center of mass.</li>
                <li><strong>Ballistics:</strong> Determining the peak trajectory of a shell or mortar to ensure it can clear obstacles like hills or buildings.</li>
                <li><strong>Volcanology:</strong> Estimating the initial velocity of volcanic ejecta based on the maximum height it reaches in an eruption.</li>
                <li><strong>Fireworks Design:</strong> Calculating the height a firework will reach before it should detonate for the best visual display.</li>
              </ul>
            </p>
            
            <h4 className="text-xl font-semibold mb-3">A Note on Ideal Conditions</h4>
            <p className="text-base-content/80 leading-relaxed">
              This calculator operates under the assumptions of ideal projectile motion, meaning **air resistance is neglected**. In the real world, air resistance will act to reduce the actual maximum height achieved. However, for dense objects moving at moderate speeds, this model provides a very accurate and useful approximation and serves as the essential foundation for more complex analysis.
            </p>

            <h4 className="text-xl font-semibold mb-3">Find the Peak of Any Trajectory</h4>
            <p className="text-base-content/80 leading-relaxed">
              Use this specialized tool to quickly and accurately solve for the apex of any projectile's path. Whether you're checking physics homework, optimizing a virtual catapult in a game, or simply curious about the world of motion, our Maximum Height Calculator is your direct line to the peak.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaximumHeightCalculatorAbout;