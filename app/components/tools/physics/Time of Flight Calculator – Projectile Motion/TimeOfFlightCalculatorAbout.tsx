import React from "react";

const TimeOfFlightCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-4">How Long in the Air? The Definitive Guide to Our Time of Flight Calculator</h1>
            <p className="text-base-content/80 leading-relaxed mb-4">
              From the majestic arc of a basketball shot to the powerful drive of a golf ball, the flight path of a launched object has fascinated athletes, scientists, and engineers for centuries. A fundamental question lies at the heart of every one of these trajectories: for precisely how long does the object remain airborne? This duration, known in physics as the **Time of Flight**, is a critical piece of the puzzle of projectile motion.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding time of flight is not just an academic exercise. It's essential for an archer aiming at a distant target, a military strategist calculating the trajectory of a shell, or a filmmaker planning a complex special effect. It dictates how far an object can travel and where it will be at any given moment.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the ultimate resource for mastering this concept. Our Time of Flight Calculator is a precision tool engineered to solve these problems effortlessly. But more than that, this guide will illuminate the profound physics behind the numbers. We will dissect the motion, explore the governing equations, and walk through practical examples, transforming you from a curious observer into a confident analyst of anything that flies.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">What is Time of Flight? The Vertical Journey</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Time of Flight (often denoted as 'T' or 't_total') is defined as the total time an object spends in the air, from the instant it is launched to the instant it lands.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The most critical insight to grasp is this: **an object's time of flight is determined exclusively by its vertical motion.** The horizontal speed, while determining how far it travels (its range), has absolutely no effect on how long it stays in the air. Imagine two bullets fired at the exact same moment from the same height. One is fired horizontally, and the other is simply dropped. Ignoring air resistance, they will both hit the ground at the exact same time. Why? Because their vertical journey is identical. Both start with zero initial vertical velocity and are pulled downwards by gravity over the same vertical distance.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4 font-bold text-center text-lg">
              To find the time of flight, you must focus on the battle against gravity.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Physics of Projectiles: A Tale of Two Components</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The genius of Galileo and Newton was in realizing that complex two-dimensional projectile motion can be simplified by breaking it down into two independent, one-dimensional problems: one for the horizontal (x-axis) and one for the vertical (y-axis).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <h3 className="text-xl font-medium mb-2">Vertical Motion (The Y-Axis)</h3>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the domain of gravity. The motion along this axis is one of **constant downward acceleration**. The acceleration is always equal to `g` (approximately 9.81 m/s² on Earth), acting downwards. The object flies up, slows down, momentarily stops at its peak, and then accelerates back down. This is the component that dictates the time of flight.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Horizontal Motion (The X-Axis)</h3>
                <p className="text-sm text-base-content/70 mb-3">
                  In an ideal world (where we ignore air resistance), there are **no forces** acting horizontally on the projectile after it's launched. According to Newton's First Law, this means its horizontal acceleration is zero. Therefore, its **horizontal velocity is constant** throughout the entire flight. The object just cruises sideways at the same speed it started with.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-3">Resolving the Initial Velocity</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              An object is typically launched with an initial velocity (`v₀`) at a certain launch angle (`θ`). To analyze the motion, we must use trigonometry to resolve this single velocity vector into its initial vertical and horizontal components.
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 font-mono text-center">
              <p>Initial Vertical Velocity (uᵧ) = v₀ * sin(θ)</p>
              <p>Initial Horizontal Velocity (uₓ) = v₀ * cos(θ)</p>
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Think of the launch vector as the hypotenuse of a right-angled triangle. The vertical component is the side *opposite* the angle `θ`, so we use sine. The horizontal component is the side *adjacent* to the angle `θ`, so we use cosine. These two components are the starting points for all our calculations.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Formulas: How the Calculator Works</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator employs the fundamental kinematic equations, applying them to the vertical motion of the projectile. The method used depends on whether the launch and landing heights are the same.
            </p>

            <h3 className="text-xl font-semibold mb-3">Case 1: Symmetrical Trajectory (Landing at Launch Height)</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This is the classic scenario: kicking a ball on a flat field. The path is perfectly symmetrical. The time it takes to reach the highest point (the apex) is exactly equal to the time it takes to fall back down.
            </p>
            <ol className="list-decimal list-inside space-y-2 mb-4">
                <li><strong>Find the time to reach the apex (`t_up`):</strong> At the apex, the vertical velocity is momentarily zero. We use the kinematic equation `v = u + at`.
                    <ul className="list-disc list-inside ml-4 mt-2 bg-base-300 p-3 rounded">
                        <li>`v_y = u_y + a_y * t`</li>
                        <li>`0 = (v₀ * sin(θ)) - g * t_up`</li>
                        <li>Solving for `t_up` gives: <strong>`t_up = (v₀ * sin(θ)) / g`</strong></li>
                    </ul>
                </li>
                <li><strong>Calculate the total time of flight (T):</strong> Since the path is symmetrical, the total time is simply twice the time it takes to reach the apex.
                    <ul className="list-disc list-inside ml-4 mt-2 bg-base-300 p-3 rounded">
                        <li><strong>`T = 2 * t_up = (2 * v₀ * sin(θ)) / g`</strong></li>
                    </ul>
                    This is the primary formula used by the calculator for symmetrical flights.
                </li>
            </ol>
            
            <h3 className="text-xl font-semibold mb-3">Case 2: Asymmetrical Trajectory (Uneven Ground)</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              What if you launch a projectile from a cliff down to the ground below? Or from the ground to a target on a building? Here, the path is not symmetrical, and we need a more powerful equation: `s = ut + ½at²`.
            </p>
             <ol className="list-decimal list-inside space-y-2 mb-4">
                <li><strong>Set up the equation for vertical displacement (`s_y`):</strong> The vertical displacement is the final height minus the initial height (`s_y = h_f - h₀`).
                    <ul className="list-disc list-inside ml-4 mt-2 bg-base-300 p-3 rounded">
                        <li>`s_y = u_y*T + ½*a_y*T²`</li>
                        <li>`s_y = (v₀ * sin(θ)) * T - ½ * g * T²`</li>
                    </ul>
                </li>
                <li><strong>Solve the Quadratic Equation:</strong> Rearranging this gives a standard quadratic equation in terms of T: `(½g)T² - (v₀sin(θ))T + s_y = 0`. Our calculator solves this equation for `T`. The physically meaningful, positive root is the time of flight.
                </li>
            </ol>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">How to Use the Time of Flight Calculator: A Step-by-Step Guide</h2>
            <div className="space-y-4 mb-4">
              <div>
                <h4 className="font-medium mb-2 text-lg">1. Initial Velocity (v₀)</h4>
                <p className="text-sm text-base-content/70">
                  Enter the speed of the object at the exact moment of launch. Ensure your units are consistent (e.g., m/s).
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">2. Launch Angle (θ)</h4>
                <p className="text-sm text-base-content/70">
                  Enter the angle of launch, measured in degrees above the horizontal. A 90° angle means firing straight up, while 0° means launching horizontally.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">3. Initial & Final Height</h4>
                <p className="text-sm text-base-content/70">
                  For a simple ground-to-ground launch, both can be set to 0. If launching from a height (like a cliff), set the Initial Height. If landing on a different height, set the Final Height. The calculator uses these to find the vertical displacement.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">4. Gravitational Acceleration (g)</h4>
                <p className="text-sm text-base-content/70">
                  The calculator defaults to Earth's gravity (9.81 m/s²). You can change this to simulate flight on the Moon (1.62 m/s²) or Mars (3.72 m/s²) to see how dramatically gravity affects flight time.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Worked Examples: Bringing Physics to Life</h2>

            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 1: The Soccer Kick (Symmetrical)</h3>
                <p className="italic text-base-content/70 mb-3">A soccer player kicks a ball with an initial velocity of 25 m/s at an angle of 40° to the ground. How long is the ball in the air?</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Inputs:</strong> v₀ = 25 m/s, θ = 40°, Initial Height = 0, Final Height = 0, g = 9.81 m/s².</li>
                    <li>• <strong>Method:</strong> The calculator uses `T = (2 * v₀ * sin(θ)) / g`.</li>
                    <li>• <strong>Calculation:</strong> `T = (2 * 25 * sin(40°)) / 9.81` => `T = (50 * 0.643) / 9.81` => `T ≈ 3.28` seconds.</li>
                    <li>• <strong>Result:</strong> The ball remains airborne for approximately 3.28 seconds.</li>
                </ul>
            </div>

            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 2: The Cliff Launch (Asymmetrical)</h3>
                <p className="italic text-base-content/70 mb-3">A stone is thrown from the top of a 50-meter cliff with an initial speed of 15 m/s at an angle of 30° upwards. How long does it take to hit the water below?</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Inputs:</strong> v₀ = 15 m/s, θ = 30°, Initial Height = 50 m, Final Height = 0 m, g = 9.81 m/s².</li>
                    <li>• <strong>Vertical Displacement (`s_y`):</strong> `0 - 50 = -50 m`.</li>
                    <li>• <strong>Method:</strong> The calculator solves the quadratic equation `(4.905)T² - (15*sin(30°))T - 50 = 0`.</li>
                    <li>• <strong>Calculation:</strong> `4.905T² - 7.5T - 50 = 0`. Solving this gives a positive root of `T ≈ 3.99` seconds.</li>
                    <li>• <strong>Result:</strong> The stone takes about 3.99 seconds to reach the water.</li>
                </ul>
            </div>
            
            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Factors That Influence Time of Flight</h2>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                In the ideal model, only three factors matter:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h5 className="font-medium mb-2">1. Initial Vertical Velocity</h5>
                  <p className="text-sm text-base-content/70">
                    This is the king. It's a combination of initial speed and launch angle. A higher vertical launch speed means the object fights against gravity for longer, increasing its time of flight.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">2. Gravity</h5>
                  <p className="text-sm text-base-content/70">
                    Stronger gravity pulls the object down faster, reducing the time of flight. This is why an astronaut on the Moon can stay airborne for so long after a simple hop.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">3. Vertical Displacement</h5>
                  <p className="text-sm text-base-content/70">
                    Launching from a higher point than you land (`s_y` is negative) will naturally increase the time the object spends falling, increasing the total time of flight.
                  </p>
                </div>
              </div>
              <p className="text-base-content/80 leading-relaxed pt-4">
                <strong>What about the real world?</strong> The biggest factor our ideal model ignores is **air resistance (drag)**. Drag acts opposite to the direction of motion, robbing the projectile of energy. It reduces the maximum height achieved and, consequently, shortens the time of flight compared to the ideal calculation. Our calculator provides the fundamental physics answer, which is the baseline for more complex analyses.
              </p>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Q: Does the mass of the projectile affect its time of flight?</h4>
                  <p className="text-sm text-base-content/70">
                    In the ideal physics model (ignoring air resistance), **no**. The mass of the object does not appear in any of the time of flight equations. A feather and a cannonball, launched with the same initial velocity in a vacuum, would have the same time of flight. In the real world, mass matters because a more massive object is less affected by air resistance.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Q: At what angle do I get the maximum time of flight?</h4>
                  <p className="text-sm text-base-content/70">
                    Time of flight is maximized when the initial *vertical* velocity is maximized. For a given launch speed `v₀`, this occurs when `sin(θ)` is at its maximum value of 1, which happens at an angle of **90 degrees** (straight up).
                  </p>
                </div>
                 <div>
                  <h4 className="font-medium mb-2">Q: How is this different from calculating the maximum range?</h4>
                  <p className="text-sm text-base-content/70">
                    Range is the horizontal distance (`Range = uₓ * T`). While it depends on the time of flight (T), it also depends on the horizontal velocity (`uₓ = v₀ * cos(θ)`). For maximum range on flat ground, you need a balance between staying in the air long enough and moving sideways fast enough. This balance is famously achieved at an angle of **45 degrees**.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mt-6 mb-3 border-b pb-2">Your Laboratory for Motion</h2>
            <p className="text-base-content/80 leading-relaxed">
              You are now equipped with a thorough understanding of the principles governing an object's journey through the air. You can see how physicists simplify a complex reality into a manageable model and use it to make powerful predictions.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Our Time of Flight Calculator is more than a problem-solver; it's a sandbox for exploration. Use it to build an intuitive feel for these concepts. See how changing the angle affects the flight time. Discover the difference a few meters of initial height can make. Launch projectiles on Mars. The secrets of motion are at your fingertips.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeOfFlightCalculatorAbout;