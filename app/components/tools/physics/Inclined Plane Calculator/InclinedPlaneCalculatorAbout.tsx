import React from "react";

const InclinedPlaneCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">The Simple Machine That Changed the World: A Guide to the Inclined Plane</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              From the great pyramids of Egypt to a modern wheelchair ramp, the **Inclined Plane** is one of humanity's oldest and most essential simple machines. It allows us to lift heavy objects with less effort by trading distance for force. But how does it work? What are the forces at play when an object sits on, or slides down, a slope? Our Inclined Plane Calculator is a comprehensive educational tool designed to help students, physicists, and engineers dissect these forces. This guide will explain how to break down the force of gravity into its components, introduce the concepts of normal force and friction on a slope, and show you how to use our calculator to analyze any inclined plane scenario.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Genius of the Inclined Plane: Decomposing Gravity</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The entire secret to understanding an inclined plane lies in a clever bit of trigonometry. When an object of mass 'm' rests on a horizontal surface, the force of gravity (its weight, `W = mg`) acts straight down, and the surface pushes back up with an equal and opposite normal force. But on an incline, the force of gravity is no longer perpendicular to the surface. To analyze the situation, we must resolve the gravity vector into two perpendicular components:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">The Perpendicular Component (F⊥)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This component of gravity acts perpendicularly *into* the plane. It's the force that presses the object against the surface of the incline. Its magnitude is `mg * cos(θ)`, where θ is the angle of the incline. This component is important because it determines the size of the Normal Force.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">The Parallel Component (F∥)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This component of gravity acts parallel to the surface of the plane, pulling the object *down the slope*. Its magnitude is `mg * sin(θ)`. This is the "sliding force." If there were no friction, this is the force that would cause the object to accelerate down the ramp.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Key Forces at Play on a Slope</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator helps you determine all the critical forces acting on an object placed on an inclined plane.
            </p>
            <div className="space-y-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Normal Force (Fₙ)</h5>
                <p className="text-sm text-base-content/70">
                  The normal force is the support force exerted by the surface of the plane, acting perpendicular to the surface. On an incline, the normal force is **not** equal to the object's weight. It is equal and opposite to the perpendicular component of gravity. Therefore, `Fₙ = mg * cos(θ)`. As the angle of the incline increases, the cosine of the angle decreases, and so does the normal force.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Friction Force (F_f)</h5>
                <p className="text-sm text-base-content/70">
                  Friction is the force that opposes motion, acting parallel to the surface. Its strength depends on the normal force and the coefficient of friction (μ) between the surfaces (`F_f = μ * Fₙ`). Since the normal force decreases as the incline gets steeper, the maximum possible friction force also decreases.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Net Force (F_net) and Acceleration</h5>
                <p className="text-sm text-base-content/70">
                  The net force is the sum of all forces acting along the plane. It's a tug-of-war between the parallel component of gravity (pulling down the slope) and the friction force (resisting that pull).
                  <br /><strong className="font-mono">F_net = F∥ - F_f = mg*sin(θ) - μ*mg*cos(θ)</strong>
                  <br />If this net force is positive, the object will accelerate down the slope. If it's zero or negative, static friction is strong enough to hold the object in place. The object's acceleration is then found using Newton's Second Law, `a = F_net / m`.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Inclined Plane Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our tool is designed to break down the complex interactions on a slope into clear, understandable numbers.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Enter Object and Plane Properties</h5>
                <p className="text-sm text-base-content/70">
                  Input the **Mass** of the object resting on the plane and the **Angle of Inclination** of the plane in degrees.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Enter the Coefficient of Friction</h5>
                <p className="text-sm text-base-content/70">
                  Input the **Coefficient of Kinetic Friction (μₖ)** for the two surfaces. If you are analyzing a frictionless scenario, simply enter 0.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Add Any Applied Force (Optional)</h5>
                <p className="text-sm text-base-content/70">
                  You can add an optional **Applied Force** that is pushing the object either up or down the plane. Use a positive value for a force pushing up the slope and a negative value for a force pushing down the slope.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Analyze the Comprehensive Results</h5>
                <p className="text-sm text-base-content/70">
                  The calculator will instantly compute and display a full breakdown of the forces at play:
                  <ul className="list-disc list-inside text-xs">
                    <li>The parallel and perpendicular components of gravity.</li>
                    <li>The Normal Force.</li>
                    <li>The Force of Friction.</li>
                    <li>The Net Force acting along the plane.</li>
                    <li>The resulting **Acceleration** of the object. A positive acceleration means it's accelerating up the plane, while a negative value means it's accelerating down the plane.</li>
                  </ul>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Applications from the Everyday to the Extraordinary</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The physics of inclined planes are fundamental to countless engineering and design challenges:
              <ul className="list-disc list-inside text-base-content/70 text-sm mt-2">
                <li><strong>Civil Engineering:</strong> Designing safe, accessible ramps for wheelchairs and vehicles, and determining the stability of structures on hillsides.</li>
                <li><strong>Transportation:</strong> Calculating the force required for a car to drive up a hill or the braking force needed to stop it from sliding down.</li>
                <li><strong>Material Handling:</strong> Designing conveyor belts and chutes to move materials efficiently in factories and mines.</li>
                <li><strong>Geophysics:</strong> Understanding the forces that lead to landslides and avalanches.</li>
              </ul>
            </p>

            <h4 className="text-xl font-semibold mb-3">A Tool for Mastering Force Analysis</h4>
            <p className="text-base-content/80 leading-relaxed">
              The inclined plane is the quintessential problem for learning how to resolve vectors and apply Newton's Laws of Motion. Use this calculator to check your homework, to visualize how forces change as the angle increases, or to explore how friction impacts the motion of an object on a slope. By mastering the inclined plane, you master the art of force analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InclinedPlaneCalculatorAbout;