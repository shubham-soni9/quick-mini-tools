import React from "react";

const PeriodCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-4">The Rhythm of Motion: The Ultimate Guide to Our Period Calculator</h1>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The universe is filled with cycles, rhythms, and repetitions. The Earth completes one rotation on its axis, giving us a day. A clock's pendulum swings back and forth with reassuring regularity. A plucked guitar string vibrates to create a steady musical note. Each of these repeating events can be characterized by a fundamental quantity that describes the duration of a single, complete cycle. This quantity is known as the **Period**.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The period is the cornerstone of understanding periodic motion. It is the answer to the question, "How long does one full cycle take?" While its counterpart, frequency, tells us "how often" something happens, the period gives us a tangible measure of time—the fundamental building block of any oscillation or rotation.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the definitive guide to this essential concept. Our Period Calculator is a versatile tool designed to help you navigate the simple but powerful relationships between period, frequency, and the properties of oscillating systems like pendulums and springs. This comprehensive article will not only guide you through the calculator's use but will also take you on a journey through the physics of periodic motion, revealing the simple math that governs the timing of our world.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">What is the Period? Measuring a Single Cycle</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              In physics, the **Period (T)** is defined as the time required to complete one full cycle of a repeating event. It is a measure of the duration of an oscillation or rotation.
            </p>
             <p className="text-base-content/80 leading-relaxed mb-4">
              Consider a spinning carousel. The time it takes for the carousel to make one complete 360-degree rotation is its period. For a bouncing spring, the time it takes to go from its highest point, down to its lowest, and back up to its highest point again is its period.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The standard unit of the period in the International System of Units (SI) is the **second (s)**.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Fundamental Relationships: The Heart of the Calculator</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is built on the simple, elegant, and powerful relationships that connect the period to other key properties of oscillations and waves.
            </p>

            <h3 className="text-xl font-semibold mb-3">1. Period and Frequency: An Inverse Relationship</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The period is most famously linked to **Frequency (f)**. They are two sides of the same coin, describing the same motion from different perspectives.
            </p>
             <p className="text-base-content/80 leading-relaxed mb-4">
              - **Period (T)** asks: "How many seconds does one cycle take?"
              <br/>- **Frequency (f)** asks: "How many cycles happen per second?"
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              They are perfect inverses of each other:
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              T = 1 / f     and     f = 1 / T
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              An event with a long period has a low frequency. An event with a short period has a high frequency. This is the most basic way to determine the period of any repeating phenomenon.
            </p>

            <h3 className="text-xl font-semibold mb-3">2. Period of a Simple Pendulum</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For a simple pendulum (a mass suspended by a light string), the period of its swing (for small angles) depends on only two factors: the length of the string and the strength of gravity.
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              T = 2π * √(L / g)
            </div>
            <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>L</strong> is the **length** of the pendulum in meters (m).</li>
                <li><strong>g</strong> is the **acceleration due to gravity** (≈ 9.81 m/s² on Earth).</li>
            </ul>
             <p className="text-base-content/80 leading-relaxed mb-4">
               Remarkably, the period of a simple pendulum does *not* depend on the mass of the bob or the amplitude of the swing (as long as the swing is small). A heavier bob on the same string will have the same period as a lighter one.
            </p>

            <h3 className="text-xl font-semibold mb-3">3. Period of a Mass-Spring System</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For a mass attached to an ideal spring and oscillating horizontally or vertically, the period of its oscillation depends on the mass and the stiffness of the spring.
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              T = 2π * √(m / k)
            </div>
            <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>m</strong> is the **mass** of the oscillating object in kilograms (kg).</li>
                <li><strong>k</strong> is the **spring constant** in Newtons per meter (N/m), which measures the spring's stiffness.</li>
            </ul>
             <p className="text-base-content/80 leading-relaxed mb-4">
               A larger mass will oscillate more slowly (longer period), while a stiffer spring will cause the mass to oscillate more rapidly (shorter period).
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">How to Use the Period Calculator</h2>
            <div className="space-y-4 mb-4">
              <div>
                <h4 className="font-medium mb-2 text-lg">1. Choose the Calculation Method</h4>
                <p className="text-sm text-base-content/70">
                  Select the system you are analyzing:
                  <ul className="list-disc list-inside mt-2">
                    <li><strong>From Frequency:</strong> The most general method.</li>
                    <li><strong>Simple Pendulum:</strong> For a swinging mass on a string.</li>
                    <li><strong>Mass-Spring System:</strong> For an oscillating spring.</li>
                  </ul>
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">2. Enter the Known Variables</h4>
                <p className="text-sm text-base-content/70">
                  - For **Frequency**, enter the frequency `f` in Hertz (Hz).
                  <br/>- For a **Simple Pendulum**, enter the length `L` in meters and optionally adjust the gravitational acceleration `g`.
                  <br/>- For a **Mass-Spring System**, enter the mass `m` in kilograms and the spring constant `k` in N/m.
                </p>
              </div>
               <div>
                <h4 className="font-medium mb-2 text-lg">3. View the Result</h4>
                <p className="text-sm text-base-content/70">
                  The calculator will instantly compute the period `T` in seconds.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Worked Examples: The Timing of Oscillations</h2>
            
            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 1: A Grandfather Clock</h3>
                <p className="italic text-base-content/70 mb-3">The pendulum of a grandfather clock is designed to have a period of exactly 2 seconds (1 second to swing left, 1 second to swing right). What is the required length of this pendulum on Earth?</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Knowns:</strong> T = 2 s, g = 9.81 m/s².</li>
                    <li>• <strong>Goal:</strong> Find Length (L).</li>
                    <li>• <strong>Formula:</strong> Start with `T = 2π * √(L / g)` and rearrange to solve for L.
                        <br/>`T² = (2π)² * (L / g)` => `L = g * T² / (2π)²`.
                    </li>
                    <li>• <strong>Calculation:</strong> `L = 9.81 * (2)² / (4π²) ≈ 9.81 * 4 / 39.48 ≈ 0.994` meters.</li>
                    <li>• <strong>Result:</strong> The pendulum needs to be almost exactly one meter long. This is why grandfather clocks are so tall!</li>
                </ul>
            </div>

            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 2: A Car's Suspension</h3>
                <p className="italic text-base-content/70 mb-3">A corner of a 1600 kg car is supported by a spring that has a spring constant of 50,000 N/m. If this corner of the car hits a bump and starts to oscillate, what is the period of the oscillation? (Assume the corner's effective mass is 1/4 of the total, so 400 kg).</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Inputs:</strong> m = 400 kg, k = 50,000 N/m.</li>
                    <li>• <strong>Formula:</strong> `T = 2π * √(m / k)`</li>
                    <li>• <strong>Calculation:</strong> `T = 2π * √(400 / 50000) = 2π * √(0.008) ≈ 2π * 0.0894 ≈ 0.56` seconds.</li>
                    <li>• <strong>Result:</strong> The car's suspension will naturally oscillate with a period of about 0.56 seconds. Shock absorbers are added to "damp" this oscillation quickly so the car doesn't keep bouncing.</li>
                </ul>
            </div>
            
            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Q: Does the amplitude (how far something swings or bounces) affect the period?</h4>
                  <p className="text-sm text-base-content/70">
                    For an ideal simple pendulum and an ideal mass-spring system, no. The period is independent of the amplitude. This property, known as isochronism, is what makes these systems excellent timekeepers. A pendulum with a large swing takes the same time to complete a cycle as one with a small swing. In reality, for very large amplitudes, this breaks down slightly, but for most practical purposes, it holds true.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Q: How would I measure the period of a real-world object?</h4>
                  <p className="text-sm text-base-content/70">
                    The most accurate way is to time multiple cycles. For example, use a stopwatch to measure the time it takes for a swing to complete 10 full cycles. Then, divide the total time by 10. This minimizes the human error associated with starting and stopping the watch for a single, short cycle.
                  </p>
                </div>
                 <div>
                  <h4 className="font-medium mb-2">Q: How is the period of a wave related to its wavelength?</h4>
                  <p className="text-sm text-base-content/70">
                    They are not directly related. The period (T) and frequency (f) describe the *temporal* behavior of a wave (what happens at one point over time). The wavelength (λ) describes the *spatial* behavior (a snapshot of the wave at one instant in time). They are linked through the wave speed `v` by the universal wave equation `v = fλ`. You can substitute `f = 1/T` to get `v = λ/T`, or `T = λ/v`.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mt-6 mb-3 border-b pb-2">The Master Clock of Physics</h2>
            <p className="text-base-content/80 leading-relaxed">
              The period is a simple yet profound concept that forms the basis of timekeeping and the analysis of all periodic systems. It allows us to predict the behavior of pendulums, the oscillations of structures, the rhythm of waves, and the orbits of planets.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Use our Period Calculator to explore these fundamental relationships. Design a pendulum for a specific period, analyze the oscillation of a spring, or simply convert between frequency and period to build your intuition. By understanding the timing of a single cycle, you gain the key to understanding the rhythm of the entire system.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeriodCalculatorAbout;