import React from "react";

const DisplacementCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">More Than Just Distance: The Definitive Guide to Displacement</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the ultimate resource for understanding one of the most foundational—and often misunderstood—concepts in physics: Displacement. Have you ever considered this riddle? If you walk a perfect lap around a 400-meter track and end up exactly where you started, the **distance** you traveled is 400 meters, but your **displacement** is zero. This crucial distinction is the key to unlocking the science of kinematics. Our Displacement Calculator is an educational tool designed to help students, programmers, and enthusiasts master the calculation of displacement under various conditions of motion. This guide will illuminate the difference between distance and displacement, explore the key kinematic equations, and show you how to use our calculator to solve for displacement with precision.
            </p>

            <h4 className="text-xl font-semibold mb-3">What is Displacement, Really?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Displacement is defined as the change in an object's position. It is a **vector** quantity, meaning it has both a magnitude (how far) and a direction. It is represented as a straight line drawn from the starting point to the ending point. Distance, on the other hand, is a **scalar** quantity; it only has magnitude and represents the total path length covered. Think of it this way: the distance is the winding road you took on a trip, while the displacement is the "as the crow flies" straight line from your start to your destination.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Displacement is the Language of Physics</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              In physics, displacement is far more important than distance. Key concepts like velocity and acceleration are formally defined using displacement, not distance. Understanding this is essential for accurately describing and predicting motion.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Defining Velocity</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Average velocity is not distance divided by time; it's **displacement divided by time**. This is why your average velocity for a full lap on a track is zero—your total displacement is zero, even though you were moving the whole time.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Navigation and GPS</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Your GPS system's primary function is to calculate the optimal path to reduce the displacement between you and your destination to zero. It constantly updates your current displacement vector from your target location.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Aviation and Maritime</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Pilots and ship captains must chart a course based on displacement. They need to get from Point A to Point B (a vector), while accounting for external factors like wind and water currents that affect their path.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Engineering and Robotics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  When programming a robotic arm or an autonomous vehicle, engineers rely on precise displacement calculations to control the robot's position relative to its starting point and its target.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Kinematic Equations: Your Toolkit for Motion</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Displacement is a central component of the kinematic equations, which describe the motion of objects. Our calculator utilizes these powerful formulas to find displacement when you have different sets of information.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Method 1: Using Initial and Final Position</h5>
                <p className="text-sm text-base-content/70">
                  This is the most direct definition of displacement. If you know where an object started and where it ended, you can find its displacement.
                  <br /><strong className="font-mono">Δx = x_final - x_initial</strong>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Method 2: Using Constant Velocity and Time</h5>
                <p className="text-sm text-base-content/70">
                  If an object moves at a steady speed in a single direction (constant velocity), its displacement is simply that velocity multiplied by the time it traveled.
                  <br /><strong className="font-mono">Δx = v * t</strong>
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Method 3: Using Constant Acceleration</h5>
                <p className="text-sm text-base-content/70">
                  This is one of the most powerful kinematic equations, used when an object is speeding up or slowing down at a constant rate (like an object in freefall).
                  <br /><strong className="font-mono">Δx = u*t + ½at²</strong>
                  <br />Where 'u' is initial velocity, 'a' is acceleration, and 't' is time.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Displacement Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is flexible, allowing you to solve for displacement using the information you have available.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Select Your Calculation Method</h5>
                <p className="text-sm text-base-content/70">
                  Choose the tab that matches your known variables. Do you know the start and end points? Or do you know the initial velocity, acceleration, and time? Selecting the right method will show you the correct input fields.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Input Your Known Values</h5>
                <p className="text-sm text-base-content/70">
                  Carefully enter your data into the provided fields. Pay close attention to units and ensure they are consistent. Most importantly, remember that direction matters.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Use Signs for Direction</h5>
                <p className="text-sm text-base-content/70">
                  For variables like velocity and acceleration, use positive and negative signs to indicate direction. For example, if "up" is positive, then the acceleration due to gravity should be entered as a negative value (e.g., -9.8 m/s²). If a car is braking, its acceleration is negative relative to its velocity.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Calculate and Interpret the Result</h5>
                <p className="text-sm text-base-content/70">
                  The calculator will compute the displacement. The sign of the result tells you the direction of the net movement. A positive displacement means the object ended up in the positive direction from its starting point, while a negative result means it ended up in the negative direction.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Worked Example: A Falling Object</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Let's see how this works. A stone is dropped from a cliff and it takes 3 seconds to hit the water below. What is its displacement? (Assume acceleration due to gravity, g, is 9.8 m/s²).
            </p>
            <ul className="list-disc list-inside text-base-content/70 text-sm mb-4">
              <li><strong>Initial Velocity (u):</strong> 0 m/s (since it was dropped, not thrown)</li>
              <li><strong>Time (t):</strong> 3 s</li>
              <li><strong>Acceleration (a):</strong> -9.8 m/s² (we'll define "down" as the negative direction)</li>
              <li>Using the formula `Δx = u*t + ½at²`:</li>
              <li>`Δx = (0 * 3) + ½ * (-9.8) * (3)²`</li>
              <li>`Δx = 0 + ½ * (-9.8) * 9`</li>
              <li>`Δx = -4.9 * 9 = -44.1` meters.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              The displacement is -44.1 meters. The negative sign correctly indicates that the stone's final position is 44.1 meters *below* its starting position.
            </p>

            <h4 className="text-xl font-semibold mb-3">Mastering the Concept of Motion</h4>
            <p className="text-base-content/80 leading-relaxed">
              Displacement is the bedrock of describing motion. By understanding it, you move beyond simple speed and distance to a more powerful, predictive understanding of physics. Use this calculator to solve problems, check homework, or simply explore how changing one variable can alter an object's entire journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisplacementCalculatorAbout;