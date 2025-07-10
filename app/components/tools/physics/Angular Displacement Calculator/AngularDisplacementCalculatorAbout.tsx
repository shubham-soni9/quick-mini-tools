import React from "react";

const AngularDisplacementCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-4">The Language of Rotation: The Ultimate Guide to Our Angular Displacement Calculator</h1>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our world is in constant motion, and much of that motion is rotational. From the gentle turning of a Ferris wheel to the furious spin of a car's engine, from the orbit of a planet around its star to the pirouette of a ballet dancer, understanding rotation is key to understanding the mechanics of the universe.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              When we describe motion in a straight line (linear motion), we use concepts like distance and displacement. But how do we describe the "distance" an object has rotated? We can't simply use meters or feet. We need a new language, a new set of variables specifically designed for circular motion. The most fundamental of these is **Angular Displacement**.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the definitive guide to this foundational concept. Our Angular Displacement Calculator is a tool designed to help you navigate the mathematics of rotation, built upon the kinematic equations for angular motion. This comprehensive article will not only guide you through the calculator's use but will also build your intuition about the unique units, variables, and equations that govern everything that spins.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">What is Angular Displacement? Beyond Degrees</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              **Angular Displacement (θ)** is defined as the angle through which a point or line has been rotated about a specific axis. It is the rotational equivalent of linear displacement.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While we often think of angles in **degrees (°)**, and sometimes in **revolutions (rev)**, the true, fundamental unit for angular displacement in physics is the **radian (rad)**.
            </p>

            <h3 className="text-xl font-semibold mb-3">Why Radians are a Physicist's Best Friend</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A radian is a "pure" unit of angle, directly linking the angle to the properties of a circle. One radian is defined as the angle subtended at the center of a circle by an arc that is equal in length to the circle's radius.
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center">
              <p className="text-lg">Arc Length (s) = Radius (r) * Angle (θ, in radians)</p>
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This simple relationship, `s = rθ`, is the key. It provides a direct, beautiful bridge between the linear distance traveled along the arc (`s`) and the angular distance rotated (`θ`). This connection only works if the angle is measured in radians. All the kinematic equations for rotation are derived assuming the use of radians, which is why they are the standard in physics and engineering.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <div className="border border-base-300 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-center">Revolutions</h4>
                    <p className="text-sm text-base-content/70 text-center">
                    1 revolution = 360°
                    </p>
                </div>
                <div className="border border-base-300 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-center">Degrees</h4>
                    <p className="text-sm text-base-content/70 text-center">
                    360° = 2π radians
                    </p>
                </div>
                <div className="border border-base-300 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-center">Radians</h4>
                    <p className="text-sm text-base-content/70 text-center">
                    1 revolution = 2π radians
                    </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Rotational Kinematic Equations</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Just as we have kinematic equations to describe linear motion, we have a parallel set for rotational motion. If you understand linear kinematics, you already understand the logic of angular kinematics. The variables simply change their names and units. Our calculator uses these equations to solve for angular displacement.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 mb-4">
                <div className="bg-base-200 p-4 rounded-lg">
                    <h4 className="text-lg font-semibold text-center mb-3">Linear Motion</h4>
                    <ul className="list-disc list-inside font-mono">
                        <li>Displacement: `d`</li>
                        <li>Initial Velocity: `v₀`</li>
                        <li>Final Velocity: `v`</li>
                        <li>Acceleration: `a`</li>
                        <li>Time: `t`</li>
                    </ul>
                </div>
                <div className="bg-base-200 p-4 rounded-lg mt-4 md:mt-0">
                    <h4 className="text-lg font-semibold text-center mb-3">Rotational Motion</h4>
                    <ul className="list-disc list-inside font-mono">
                        <li>Angular Displacement: `θ`</li>
                        <li>Initial Angular Velocity: `ω₀`</li>
                        <li>Final Angular Velocity: `ω`</li>
                        <li>Angular Acceleration: `α`</li>
                        <li>Time: `t`</li>
                    </ul>
                </div>
            </div>

            <p className="text-base-content/80 leading-relaxed mb-4">
              The rotational kinematic equations for constant angular acceleration are:
            </p>
            <div className="bg-base-300 p-4 rounded-lg my-4 font-mono text-center space-y-2">
                <p>ω = ω₀ + αt</p>
                <p>θ = ω₀t + ½αt²</p>
                <p>ω² = ω₀² + 2αθ</p>
                <p>θ = ½(ω₀ + ω)t</p>
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Just like with linear kinematics, if you know any three of these five variables, you can always find a formula to solve for the other two. Our calculator is designed to do this for you, specifically solving for the angular displacement `θ`.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">How to Use the Angular Displacement Calculator</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
                Our calculator is a dynamic tool that adapts to the information you have. You need to provide any three of the four other kinematic variables.
            </p>
            <div className="space-y-4 mb-4">
              <div>
                <h4 className="font-medium mb-2 text-lg">1. Initial Angular Velocity (ω₀)</h4>
                <p className="text-sm text-base-content/70">
                  This is the rotational speed at the beginning of the time interval. The standard unit is **radians per second (rad/s)**. Our calculator also accepts common units like revolutions per minute (RPM) and degrees per second and converts them for you.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">2. Final Angular Velocity (ω)</h4>
                <p className="text-sm text-base-content/70">
                  This is the rotational speed at the end of the time interval, also in rad/s. If an object spins up "from rest," its initial angular velocity is 0. If it spins to a stop, its final angular velocity is 0.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">3. Angular Acceleration (α)</h4>
                <p className="text-sm text-base-content/70">
                  This is the rate at which the angular velocity changes. The standard unit is **radians per second squared (rad/s²)**. Positive acceleration means it's spinning up, while negative acceleration (deceleration) means it's slowing down.
                </p>
              </div>
               <div>
                <h4 className="font-medium mb-2 text-lg">4. Time (t)</h4>
                <p className="text-sm text-base-content/70">
                  This is the duration of the rotational motion in seconds (s).
                </p>
              </div>
            </div>
             <p className="text-base-content/80 leading-relaxed mb-4">
                Once you have entered any three of these values, the calculator will automatically select the correct kinematic equation and solve for the **Angular Displacement (θ)**, providing the answer in radians, degrees, and revolutions.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Worked Example: The Spinning Hard Drive</h2>
            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <p className="italic text-base-content/70 mb-3">A computer hard drive platter accelerates uniformly from rest to its operating speed of 7200 RPM in 1.5 seconds. Through how many revolutions has it turned in this time?</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Knowns:</strong>
                        <ul className="list-disc list-inside ml-4">
                            <li><strong>ω₀ = 0 rad/s</strong> (starts from rest).</li>
                            <li><strong>ω = 7200 RPM.</strong> We need to convert this to rad/s.
                                <br/>7200 rev/min * (2π rad / 1 rev) * (1 min / 60 s) ≈ 754 rad/s.
                            </li>
                             <li><strong>t = 1.5 s.</strong></li>
                        </ul>
                    </li>
                    <li>• <strong>Goal:</strong> Find Angular Displacement (θ).</li>
                    <li>• <strong>Method:</strong> We know ω₀, ω, and t. The perfect equation is `θ = ½(ω₀ + ω)t`.</li>
                    <li>• <strong>Calculation:</strong> `θ = 0.5 * (0 + 754) * 1.5 = 0.5 * 1131 ≈ 565.5 radians`.</li>
                    <li>• <strong>Final Conversion:</strong> The question asks for revolutions. We convert our answer:
                        <br/>`565.5 rad * (1 rev / 2π rad) ≈ 90 revolutions`.
                    </li>
                    <li>• <strong>Result:</strong> The hard drive platter turns through approximately 90 full revolutions as it spins up.</li>
                </ul>
            </div>
            
            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Q: Is angular displacement a vector or a scalar?</h4>
                  <p className="text-sm text-base-content/70">
                    This is a tricky one! For infinitesimal (very small) rotations, it behaves like a vector. For large rotations, it does not. The direction of the angular displacement vector is given by the **right-hand rule**: if you curl the fingers of your right hand in the direction of rotation, your thumb points in the direction of the vector, along the axis of rotation. By convention, counter-clockwise rotation is positive, and clockwise is negative.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Q: Can angular displacement be more than 360 degrees?</h4>
                  <p className="text-sm text-base-content/70">
                    Yes, absolutely. Unlike an angle in static geometry, angular displacement tracks the *total* angle swept through. If a wheel makes two full turns, its angular displacement is 720° or 4π radians. This is a critical distinction for kinematics.
                  </p>
                </div>
                 <div>
                  <h4 className="font-medium mb-2">Q: What if the angular acceleration is not constant?</h4>
                  <p className="text-sm text-base-content/70">
                    The kinematic equations used by our calculator are only valid for **constant angular acceleration**. If the acceleration is changing over time, calculating the displacement requires more advanced methods, specifically integral calculus, where you would integrate the angular velocity function with respect to time (`θ = ∫ω(t) dt`).
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mt-6 mb-3 border-b pb-2">The First Step in Understanding Rotation</h2>
            <p className="text-base-content/80 leading-relaxed">
              Angular displacement is the starting point for all of rotational dynamics. From it, we define angular velocity (the rate of change of `θ`) and angular acceleration (the rate of change of `ω`). It is the rotational analog of distance, the fundamental measure of movement.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Use our calculator to master the relationships between the kinematic variables. Test different scenarios, convert between units, and build a solid, quantitative foundation for your exploration of the physics of everything that spins, turns, and orbits.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AngularDisplacementCalculatorAbout;