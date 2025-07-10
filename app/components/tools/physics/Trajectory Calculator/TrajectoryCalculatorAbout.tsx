import React from "react";

const TrajectoryCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-4">Charting the Curve: The Ultimate Guide to Our Trajectory Calculator</h1>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The graceful arc of a thrown baseball, the determined flight of an arrow, the explosive path of a firework—these are all examples of a trajectory, one of the most fundamental and beautiful concepts in physics. For millennia, humanity has sought to understand and predict the path of a projectile. This quest has been central to the development of sports, warfare, and even our exploration of space.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              At the heart of this study lies projectile motion: the motion of an object thrown or projected into the air, subject only to the acceleration of gravity. Understanding this allows us to answer critical questions. How far will it go? How high will it fly? How long will it be in the air?
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the definitive guide to projectile motion and our powerful Trajectory Calculator. This tool is more than a simple answer machine; it's a virtual physics laboratory. This comprehensive article will not only guide you through its use but will also illuminate the elegant principles that govern every object in flight, empowering you to predict and analyze trajectories with confidence and precision.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">What is a Trajectory? The Parabolic Path</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A trajectory is simply the path that a moving object follows through space as a function of time. In the context of projectile motion, and under ideal conditions (ignoring air resistance), this path is always a perfect **parabola**.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This parabolic shape is the result of an object having two independent motions simultaneously. It has a constant horizontal velocity that carries it forward, and a constantly changing vertical velocity due to the relentless downward pull of gravity. The combination of these two motions creates the familiar, elegant curve of a trajectory. Our calculator is designed to solve for all the key characteristics of this parabolic path.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Cornerstone of Projectile Physics: Decomposing Motion</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The genius of analyzing projectile motion lies in a single, powerful simplification: we break the complex, two-dimensional motion into two separate, much simpler one-dimensional problems. We analyze the horizontal (x-axis) and vertical (y-axis) components of the motion independently, linked only by the shared variable of time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <h3 className="text-xl font-medium mb-2">Horizontal Motion (The X-Axis)</h3>
                <p className="text-sm text-base-content/70 mb-3">
                  In our ideal model, we assume there are no forces acting in the horizontal direction once the object is launched. This means the horizontal acceleration is zero. According to Newton's Laws, an object with zero acceleration moves at a **constant velocity**. The object simply glides sideways at the same speed throughout its entire flight.
                </p>
                <div className="bg-base-200 p-3 rounded-md font-mono text-center">
                    aₓ = 0<br/>
                    vₓ = constant
                </div>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Vertical Motion (The Y-Axis)</h3>
                <p className="text-sm text-base-content/70 mb-3">
                  The vertical motion is a story of a constant battle with gravity. The only force acting vertically is the force of gravity, which causes a **constant downward acceleration**, denoted by `g` (approximately 9.81 m/s² on Earth). This causes the object to slow down as it rises, momentarily stop at its peak, and then speed up as it falls back down.
                </p>
                <div className="bg-base-200 p-3 rounded-md font-mono text-center">
                    aᵧ = -g<br/>
                    vᵧ = changes constantly
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Key Metrics of a Trajectory: What Our Calculator Solves</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              By analyzing the motion in this way, our calculator can determine all the essential characteristics of a projectile's flight path.
            </p>
            <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2 text-lg">1. Time of Flight</h3>
                  <p className="text-sm text-base-content/70">
                    This is the total duration the object spends in the air, from launch to landing. It is dictated entirely by the vertical motion: the initial upward velocity and the pull of gravity.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2 text-lg">2. Maximum Height (Apex)</h3>
                  <p className="text-sm text-base-content/70">
                    This is the highest vertical point the projectile reaches in its flight. At this exact moment, its vertical velocity is momentarily zero as it transitions from moving upwards to moving downwards.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2 text-lg">3. Range</h3>
                  <p className="text-sm text-base-content/70">
                    This is the total horizontal distance the projectile covers. It depends on both the horizontal speed and the total time of flight. To go far, you need to move sideways quickly and stay in the air for a long time.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Formulas Under the Hood</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Trajectory Calculator uses the standard kinematic (SUVAT) equations, applied to the horizontal and vertical components of the motion. The process starts by breaking down the initial launch velocity (`v₀`) and angle (`θ`) into their components:
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 font-mono text-center">
              <p>Initial Vertical Velocity (uᵧ) = v₀ * sin(θ)</p>
              <p>Initial Horizontal Velocity (uₓ) = v₀ * cos(θ)</p>
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              With these components, the calculator can solve for the key metrics. For a symmetrical flight (launching and landing at the same height):
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 font-mono text-center">
              <div className="bg-base-300 p-3 rounded-md">
                <h4 className="font-sans font-semibold mb-2">Time of Flight (T)</h4>
                T = (2 * uᵧ) / g
              </div>
              <div className="bg-base-300 p-3 rounded-md">
                <h4 className="font-sans font-semibold mb-2">Max Height (H)</h4>
                H = uᵧ² / (2 * g)
              </div>
              <div className="bg-base-300 p-3 rounded-md">
                <h4 className="font-sans font-semibold mb-2">Range (R)</h4>
                R = uₓ * T
              </div>
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For more complex, asymmetrical trajectories (e.g., launching from a cliff), the calculator solves the full quadratic kinematic equations, ensuring accurate results for any scenario.
            </p>
            
            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">How to Use the Trajectory Calculator: A Step-by-Step Guide</h2>
            <div className="space-y-4 mb-4">
              <div>
                <h4 className="font-medium mb-2 text-lg">1. Enter Initial Velocity (v₀)</h4>
                <p className="text-sm text-base-content/70">
                  This is the total speed of the projectile at the moment it is launched. A faster launch will result in a higher, longer, and more extended flight.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">2. Set the Launch Angle (θ)</h4>
                <p className="text-sm text-base-content/70">
                  This is the angle, in degrees, measured from the horizontal. This parameter is critical for determining the shape of the trajectory. A high angle prioritizes height, while a lower angle prioritizes initial horizontal speed.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">3. Specify the Initial Height</h4>
                <p className="text-sm text-base-content/70">
                  This is the vertical starting position of the projectile. For a simple ground launch, this is 0. For an object launched from a cliff, a building, or a person's hand, this will be a positive value.
                </p>
              </div>
               <div>
                <h4 className="font-medium mb-2 text-lg">4. Adjust Gravity (g) (Optional)</h4>
                <p className="text-sm text-base-content/70">
                  The calculator defaults to Earth's gravity (9.81 m/s²). For a bit of fun and exploration, you can change this value to see how the same launch would look on the Moon (1.62 m/s²) or Mars (3.72 m/s²).
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Worked Examples: From Theory to Practice</h2>

            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 1: The Golf Drive (Symmetrical)</h3>
                <p className="italic text-base-content/70 mb-3">A golfer strikes a ball, giving it an initial velocity of 70 m/s at an angle of 15° to the ground. Find its time of flight, maximum height, and range.</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Inputs:</strong> v₀ = 70 m/s, θ = 15°, Initial Height = 0 m.</li>
                    <li>• <strong>Component Calculation:</strong>
                        <ul className="list-disc list-inside ml-4">
                            <li>uᵧ = 70 * sin(15°) ≈ 18.12 m/s</li>
                            <li>uₓ = 70 * cos(15°) ≈ 67.61 m/s</li>
                        </ul>
                    </li>
                    <li>• <strong>Results from Calculator:</strong>
                         <ul className="list-disc list-inside ml-4 bg-base-200 p-2 rounded">
                            <li><strong>Time of Flight:</strong> (2 * 18.12) / 9.81 ≈ 3.7 seconds</li>
                            <li><strong>Max Height:</strong> (18.12)² / (2 * 9.81) ≈ 16.7 meters</li>
                            <li><strong>Range:</strong> 67.61 * 3.7 ≈ 250.2 meters</li>
                        </ul>
                    </li>
                </ul>
            </div>

            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 2: The Arrow from the Castle Wall (Asymmetrical)</h3>
                <p className="italic text-base-content/70 mb-3">An archer on a 20-meter-high castle wall fires an arrow with an initial velocity of 50 m/s at an angle of 30° upwards. What is the total range of the arrow when it hits the ground below?</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Inputs:</strong> v₀ = 50 m/s, θ = 30°, Initial Height = 20 m.</li>
                    <li>• <strong>This is more complex:</strong> The simple formulas don't apply. The calculator solves the full quadratic equation for time: `-20 = (50*sin(30))*T - 0.5*9.81*T²`.</li>
                    <li>• <strong>Results from Calculator:</strong>
                         <ul className="list-disc list-inside ml-4 bg-base-200 p-2 rounded">
                            <li><strong>Time of Flight:</strong> The calculator finds T ≈ 5.83 seconds.</li>
                            <li><strong>Range:</strong> uₓ = 50 * cos(30°) ≈ 43.3 m/s. Range = 43.3 * 5.83 ≈ 252.4 meters.</li>
                        </ul>
                    </li>
                </ul>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Angle of Attack: Maximizing Your Trajectory</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A common question is: "What is the best angle to launch at?" The answer depends on your goal.
            </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">For Maximum Range</h5>
                  <p className="text-sm text-base-content/70">
                    On flat ground, the maximum range is always achieved at a launch angle of **45 degrees**. This provides the perfect balance between having a strong horizontal velocity component (to travel fast) and a strong vertical velocity component (to stay in the air long enough).
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">For Maximum Height & Time of Flight</h5>
                  <p className="text-sm text-base-content/70">
                    To maximize the peak height and the time in the air, you need to maximize the initial vertical velocity. This is achieved at a launch angle of **90 degrees** (firing straight up). Of course, the range in this case would be zero!
                  </p>
                </div>
            </div>
             <p className="text-base-content/80 leading-relaxed mt-4">
                <strong>An interesting twist:</strong> If you are launching from a height, the optimal angle for maximum range is actually *less* than 45 degrees. The initial height already gives you extra flight time, so you can afford to trade some vertical velocity for more horizontal velocity.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Elephant in the Room: Air Resistance</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator, like all introductory physics models, operates in an idealized world where we ignore the effects of air resistance (or drag). It's crucial to understand this. In the real world, air resistance is a force that always opposes motion.
            </p>
            <ul className="list-disc list-inside mb-4">
                <li>It slows the object's horizontal speed.</li>
                <li>It reduces the maximum height the object can achieve.</li>
                <li>It shortens the total time of flight.</li>
                <li>It makes the downward part of the trajectory steeper than the upward part.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The result is that a real-world trajectory is not a perfect parabola. The range and height will always be less than the ideal values predicted by our calculator. The calculator provides the fundamental baseline, and more advanced ballistic models are needed to account for drag.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Q: Does the mass of the projectile affect its trajectory?</h4>
                  <p className="text-sm text-base-content/70">
                    In the ideal model (without air resistance), **no**. Mass does not appear in any of the kinematic equations. A ping-pong ball and a cannonball, launched with the same initial velocity in a vacuum, would follow the exact same path. In the real world, mass is very important because a more massive object is less affected by air resistance.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Q: What happens if I enter a negative launch angle?</h4>
                  <p className="text-sm text-base-content/70">
                    A negative angle represents launching downwards from the horizontal. This is a perfectly valid scenario, such as throwing a ball downwards from a bridge. Our calculator can handle this correctly.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mt-6 mb-3 border-b pb-2">Your Virtual Proving Ground</h2>
            <p className="text-base-content/80 leading-relaxed">
              You are now equipped with the knowledge to dissect and understand the flight of any projectile. The Trajectory Calculator is your tool to bring these concepts to life. Use it to check homework, satisfy your curiosity, or design the perfect shot in a game. See for yourself how a small change in angle can drastically alter the outcome. Explore the physics of flight and start charting your own curves today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrajectoryCalculatorAbout;