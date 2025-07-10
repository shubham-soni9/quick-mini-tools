import React from "react";

const AngularMomentumCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-4">The Universe's Spin: A Master Guide to Our Angular Momentum Calculator</h1>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Watch an ice skater pull in their arms and spin faster. Observe a planet speed up as it gets closer to its star. See how a gyroscope resists being tilted. These seemingly unrelated phenomena are all governed by one of the most profound and fundamental conservation laws in the universe: the **Conservation of Angular Momentum**.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Just as linear momentum describes an object's "quantity of motion" in a straight line, **angular momentum** (`L`) describes its "quantity of rotational motion." It is the rotational equivalent of linear momentum and is a measure of how much effort is required to stop an object from spinning. More importantly, in a closed system, it is a quantity that never changes.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the definitive guide to this cornerstone of physics. Our Angular Momentum Calculator is a tool designed to help you quantify this crucial value for both single particles and rotating rigid bodies. This comprehensive article will not only guide you through the calculator's use but will also take you on a deep dive into the physics, revealing the elegant principles that explain everything from the stability of a bicycle to the formation of galaxies.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">What is Angular Momentum? Inertia in Rotation</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Angular momentum is a measure of an object's rotational inertia. It depends not just on how fast an object is spinning, but also on its mass and how that mass is distributed relative to the axis of rotation.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Like its linear counterpart, angular momentum is a **vector quantity**. It has both a magnitude (how much rotational motion) and a direction. The direction is determined by the **right-hand rule**: if you curl the fingers of your right hand in the direction of the object's rotation, your thumb points in the direction of the angular momentum vector, which lies along the axis of rotation.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator can compute angular momentum for two primary scenarios.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Scenario 1: Angular Momentum of a Single Particle</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Consider a single particle of mass `m` moving with a linear velocity `v` at a distance `r` from a central point. This could be a planet orbiting the sun or a ball being swung on a string. Its angular momentum `L` is defined as the cross product of its position vector `r` and its linear momentum vector `p` (`p = mv`).
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The magnitude of the angular momentum for a particle in circular motion (or at the point of closest approach) is given by a simpler formula:
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              L = r * p = r * m * v
            </div>
            <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>L</strong> is the angular momentum, measured in **kilogram-meters squared per second (kg·m²/s)**.</li>
                <li><strong>r</strong> is the **radius** of the circular path or the distance from the pivot point, in meters (m).</li>
                <li><strong>m</strong> is the **mass** of the particle in kilograms (kg).</li>
                <li><strong>v</strong> is the **linear (tangential) velocity** of the particle in meters per second (m/s).</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Scenario 2: Angular Momentum of a Rotating Rigid Body</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For a solid, extended object that is rotating (like a spinning wheel, a planet rotating on its axis, or a spinning top), we use a different but analogous formula. We need to know how the object's mass is distributed.
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              L = I * ω
            </div>
            <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>L</strong> is the angular momentum (kg·m²/s).</li>
                <li><strong>I</strong> is the **Moment of Inertia** of the object. This is the rotational equivalent of mass. It measures an object's resistance to being spun up or slowed down. Its value depends on the object's mass and, critically, how that mass is shaped and distributed around the axis of rotation. It is measured in **kg·m²**.</li>
                <li><strong>ω (omega)</strong> is the <strong>angular velocity</strong> of the object, measured in <strong>radians per second (rad/s)</strong>.</li>
            </ul>
             <p className="text-base-content/80 leading-relaxed mb-4">
               Notice the beautiful parallel between the linear and rotational formulas:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 mb-4">
                <div className="bg-base-300 p-4 rounded-lg">
                    <h4 className="text-lg font-semibold text-center mb-3">Linear Momentum</h4>
                    <p className="text-center font-mono text-lg">p = m * v</p>
                </div>
                <div className="bg-base-300 p-4 rounded-lg mt-4 md:mt-0">
                    <h4 className="text-lg font-semibold text-center mb-3">Angular Momentum</h4>
                    <p className="text-center font-mono text-lg">L = I * ω</p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">How to Use the Angular Momentum Calculator</h2>
            <div className="space-y-4 mb-4">
              <div>
                <h4 className="font-medium mb-2 text-lg">Step 1: Select the Scenario</h4>
                <p className="text-sm text-base-content/70">
                  Choose whether you are calculating for a **Single Particle** in orbit or a **Rotating Rigid Body**. This will present the correct set of inputs.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">Step 2: Enter the Variables</h4>
                <p className="text-sm text-base-content/70">
                  <strong>For a Single Particle:</strong>
                  <ul className="list-disc list-inside mt-2">
                    <li>Enter the **Mass (m)** in kg.</li>
                    <li>Enter the **Velocity (v)** in m/s.</li>
                    <li>Enter the **Radius (r)** in meters.</li>
                  </ul>
                  <br/>
                  <strong>For a Rotating Rigid Body:</strong>
                  <ul className="list-disc list-inside mt-2">
                    <li>Enter the **Moment of Inertia (I)** in kg·m². (You may need to calculate this first based on the object's shape).</li>
                    <li>Enter the **Angular Velocity (ω)** in rad/s. (Our calculator can help convert from common units like RPM).</li>
                  </ul>
                </p>
              </div>
               <div>
                <h4 className="font-medium mb-2 text-lg">Step 3: View the Result</h4>
                <p className="text-sm text-base-content/70">
                  The calculator will instantly compute the angular momentum `L` in its standard SI unit of kg·m²/s.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Law of Conservation of Angular Momentum</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
                This is where the concept becomes truly powerful. The law states that if no **external torque** acts on a rotating system, its total angular momentum (`L`) will remain constant. A torque is a rotational force—a twist or a turn.
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              If Net External Torque = 0, then L_initial = L_final
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
                This means `I_initial * ω_initial = I_final * ω_final`. This single equation explains a vast range of phenomena.
            </p>
            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example: The Spinning Ice Skater</h3>
                <p className="italic text-base-content/70 mb-3">An ice skater begins a spin with her arms outstretched. She then pulls her arms in tight to her body.</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Initial State (Arms Out):</strong> Her mass is distributed far from her axis of rotation. This gives her a **large Moment of Inertia (I_initial)**. She spins with a certain angular velocity (ω_initial).</li>
                    <li>• <strong>Final State (Arms In):</strong> By pulling her arms in, she brings her mass closer to the axis of rotation. This **decreases her Moment of Inertia (I_final)**.</li>
                    <li>• <strong>Conservation in Action:</strong> Since no external torque is acting on her (we can ignore the tiny friction from the ice), her angular momentum `L` must stay the same. Because `L = I * ω` must be constant, and `I` has decreased, her angular velocity `ω` **must increase** to compensate. She spins dramatically faster.</li>
                </ul>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Real-World Examples and Importance</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Planetary Orbits</h5>
                  <p className="text-sm text-base-content/70">
                    Planets move in elliptical orbits. As a planet gets closer to its star (`r` decreases), its angular momentum (`L=rmv`) must be conserved. To compensate for the smaller radius, its velocity (`v`) must increase. This is why planets move fastest at perihelion (closest approach) and slowest at aphelion (farthest point).
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Gyroscopic Stability</h5>
                  <p className="text-sm text-base-content/70">
                    A spinning top, a gyroscope, or even a rifle bullet is stable because of its angular momentum. The spinning gives it a large `L` vector. To change the direction of this vector (i.e., to make the object wobble or tumble), an external torque must be applied. The object's angular momentum gives it "gyroscopic inertia" that resists this change in orientation, keeping it stable.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Diving and Gymnastics</h5>
                  <p className="text-sm text-base-content/70">
                    A diver leaves the board with a certain amount of angular momentum. By tucking into a tight ball (`I` decreases), they can increase their rotational speed (`ω` increases) to perform multiple somersaults. By extending their body before hitting the water (`I` increases), they slow their rotation (`ω` decreases) for a clean entry.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Galaxy Formation</h5>
                  <p className="text-sm text-base-content/70">
                    A vast, slow-rotating cloud of gas and dust in space has an enormous amount of angular momentum due to its sheer size. As gravity pulls this cloud together to form a star and planets, its overall radius `r` decreases dramatically. To conserve angular momentum, its rotational speed `ω` must increase immensely, leading to the formation of a spinning protostellar disk from which planets are born.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Q: How do I find the Moment of Inertia (I)?</h4>
                  <p className="text-sm text-base-content/70">
                    The Moment of Inertia depends on the shape of the object. For simple shapes, there are standard formulas (e.g., for a solid sphere, `I = (2/5)mr²`; for a solid disk, `I = ½mr²`). For complex shapes like a car or a human body, it is usually determined experimentally or through computer-aided design (CAD) software.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Q: What is a "torque"?</h4>
                  <p className="text-sm text-base-content/70">
                    Torque (`τ`) is the rotational equivalent of force. Just as a net force causes a change in linear momentum, a net torque causes a change in angular momentum (`τ = ΔL / Δt`). If you want to make something start spinning, stop spinning, or change its axis of spin, you must apply a torque.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mt-6 mb-3 border-b pb-2">A Pillar of Modern Physics</h2>
            <p className="text-base-content/80 leading-relaxed">
              The conservation of angular momentum is a principle that holds true from the quantum level of electron spin to the cosmic scale of galactic rotation. It is a concept of breathtaking scope and elegance. Understanding it is essential for anyone serious about physics, astronomy, or engineering.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Use our calculator to quantify the "quantity of rotation" in various systems. Explore how changing mass distribution affects angular velocity. Calculate the immense angular momentum of our own planet and gain a new appreciation for the universal law that keeps our world spinning steadily on its axis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AngularMomentumCalculatorAbout;