export const angularAccelerationCalculatorFAQs = [
  {
    question: "What is angular acceleration?",
    answer: "Angular acceleration is the rate of change of angular velocity with respect to time, describing how quickly a rotating object speeds up or slows down."
  },
  {
    question: "How do you calculate angular acceleration?",
    answer: "The basic formula is α = Δω/Δt, where α is angular acceleration, Δω is change in angular velocity, and Δt is change in time."
  },
  {
    question: "What are the units of angular acceleration?",
    answer: "The SI unit is radians per second squared (rad/s²). Other common units include degrees per second squared (°/s²) and revolutions per minute squared (rpm²)."
  },
  {
    question: "What's the difference between angular acceleration and linear acceleration?",
    answer: "Angular acceleration refers to rotational motion (change in rotation rate), while linear acceleration refers to straight-line motion (change in velocity)."
  },
  {
    question: "How do I calculate angular acceleration from torque?",
    answer: "Use α = τ/I, where τ is torque and I is moment of inertia (rotational mass)."
  },
  {
    question: "Can angular acceleration be negative?",
    answer: "Yes, negative angular acceleration indicates decreasing angular velocity (deceleration of rotation)."
  },
  {
    question: "How do I find angular acceleration from angular displacement?",
    answer: "For constant angular acceleration: α = 2(θ - ω₀t)/t², where θ is angular displacement, ω₀ is initial angular velocity, and t is time."
  },
  {
    question: "What is the relationship between angular and linear acceleration?",
    answer: "At a distance r from the axis: a = α × r, where a is tangential linear acceleration and α is angular acceleration."
  },
  {
    question: "How do I calculate angular acceleration without time?",
    answer: "Use ω² = ω₀² + 2αθ, where ω is final angular velocity, ω₀ is initial angular velocity, and θ is angular displacement."
  },
  {
    question: "What causes angular acceleration?",
    answer: "Angular acceleration is caused by torque (rotational force) applied to an object, according to τ = Iα (rotational equivalent of F=ma)."
  },
  {
    question: "How do I measure angular acceleration experimentally?",
    answer: "Measure changes in angular velocity over time using rotary encoders, tachometers, or by analyzing video of rotating objects with known frame rates."
  },
  {
    question: "What is the angular acceleration of Earth's rotation?",
    answer: "Earth's rotation is gradually slowing due to tidal forces, with angular acceleration of about -2.3×10⁻²⁰ rad/s² (very small deceleration)."
  },
  {
    question: "How do I calculate angular acceleration in a pulley system?",
    answer: "Relate linear acceleration of the rope to angular acceleration of the pulley using a = αr, then apply Newton's Second Law and τ = Iα."
  },
  {
    question: "What is instantaneous angular acceleration?",
    answer: "The angular acceleration at a specific moment in time, calculated as the derivative of angular velocity with respect to time (α = dω/dt)."
  },
  {
    question: "How does moment of inertia affect angular acceleration?",
    answer: "For a given torque, greater moment of inertia results in smaller angular acceleration (α = τ/I). Objects with mass farther from axis rotate slower under same torque."
  },
  {
    question: "What is the angular acceleration of a pendulum?",
    answer: "For small angles: α ≈ -(g/L)θ, where g is gravity, L is length, θ is angular displacement. Shows simple harmonic motion."
  },
  {
    question: "How do I calculate angular acceleration from RPM?",
    answer: "Convert RPM to rad/s (ω = RPM × 2π/60), then calculate α = Δω/Δt for changes between different RPM values over time."
  },
  {
    question: "What is centripetal angular acceleration?",
    answer: "Centripetal acceleration is linear (a = v²/r). The angular equivalent is the change in direction of angular velocity vector in 3D rotation."
  },
  {
    question: "How do gears affect angular acceleration?",
    answer: "Gear ratios change torque and angular velocity inversely, affecting angular acceleration by α₂ = α₁(r₁/r₂) where r are gear radii."
  },
  {
    question: "What is the angular acceleration of a spinning top?",
    answer: "Complex due to precession and nutation. Initial angular acceleration depends on applied torque, then decreases due to friction."
  },
  {
    question: "How do I calculate angular acceleration in a car's wheels?",
    answer: "Relate to linear acceleration: α = a/r, where a is car's acceleration and r is wheel radius. Also consider engine torque and gear ratios."
  },
  {
    question: "What is the angular acceleration of a CD/DVD drive?",
    answer: "Constant angular acceleration during spin-up to operating speed (typically 200-500 rad/s² for CD drives reaching 200-500 RPM in ~1 second)."
  },
  {
    question: "How do I calculate angular acceleration from angular momentum?",
    answer: "Use α = τ/I and L = Iω, so α = (dL/dt)/I where L is angular momentum."
  },
  {
    question: "What is the angular acceleration of a merry-go-round?",
    answer: "Depends on applied torque and moment of inertia. For a typical playground merry-go-round, α ≈ 0.1-0.5 rad/s² when pushed."
  },
  {
    question: "How do I calculate angular acceleration in a rigid body?",
    answer: "For rigid body rotation: α = τ_net/I, summing all torques and using total moment of inertia about the axis."
  },
  {
    question: "What is the angular acceleration of a wind turbine?",
    answer: "Depends on wind torque and moment of inertia. Typical values during start-up are ~0.01-0.1 rad/s² for large turbines."
  },
  {
    question: "How do I calculate angular acceleration in a centrifuge?",
    answer: "During spin-up: α = τ/I, where τ is motor torque and I depends on rotor mass distribution. Can reach 1000+ rad/s² in high-speed centrifuges."
  },
  {
    question: "What is the angular acceleration of a gymnast during a somersault?",
    answer: "Varies during maneuver. Peak values can exceed 20 rad/s² as they tuck to increase rotation rate (reducing moment of inertia)."
  },
  {
    question: "How do I calculate angular acceleration in a flywheel system?",
    answer: "α = (τ_applied - τ_friction)/I, accounting for driving torque and frictional losses against the flywheel's large moment of inertia."
  },
  {
    question: "What is the angular acceleration of a baseball pitch?",
    answer: "For a curveball rotating at ~30 rev/sec in 0.1s: α ≈ 1900 rad/s² during the throwing motion."
  },
  {
    question: "How do I calculate angular acceleration in a robotic arm?",
    answer: "Consider motor torque, gear ratios, and moment of inertia about each joint: α_joint = τ_effective/I_effective at that joint."
  },
  {
    question: "What is the angular acceleration of a hard disk drive head?",
    answer: "Very high - can exceed 10,000 rad/s² during seek operations due to small moving mass and strong actuator forces."
  },
  {
    question: "How do I calculate angular acceleration in a rolling object?",
    answer: "For rolling without slipping: α = a/r, where a is linear acceleration and r is radius. Also consider torque from friction."
  },
  {
    question: "What is the angular acceleration of a figure skater's spin?",
    answer: "During pull-in: can exceed 30 rad/s² as moment of inertia decreases dramatically while angular momentum is conserved."
  },
  {
    question: "How do I calculate angular acceleration in a satellite?",
    answer: "For attitude control: α = τ/I where τ comes from thrusters or reaction wheels, and I depends on satellite mass distribution."
  },
  {
    question: "What is the angular acceleration of a car's steering wheel?",
    answer: "During quick turns: ~5-10 rad/s² for normal driving, up to 20 rad/s² for emergency maneuvers."
  },
  {
    question: "How do I calculate angular acceleration in a bicycle wheel?",
    answer: "From pedaling torque: α = (F_chain × r_sprocket)/(I_wheel + I_rider), accounting for chain force, sprocket radius, and total rotational inertia."
  },
  {
    question: "What is the angular acceleration of a fan blade?",
    answer: "During start-up: ~2-10 rad/s² for ceiling fans, higher for smaller fans (50+ rad/s² for computer fans)."
  },
  {
    question: "How do I calculate angular acceleration in a yo-yo?",
    answer: "α = τ/I = (mgR)/I, where R is axle radius and I is moment of inertia about the axle. String tension provides torque."
  },
  {
    question: "What is the angular acceleration of a washing machine drum?",
    answer: "During spin cycle start-up: ~0.5-2 rad/s² for large drums, higher for compact machines."
  },
  {
    question: "How do I calculate angular acceleration in a propeller?",
    answer: "α = (τ_engine - τ_drag)/I, where drag torque depends on air density and propeller design."
  },
  {
    question: "What is the angular acceleration of a drill bit?",
    answer: "Very high during start-up - electric drills can reach 500-1000 rad/s² when triggering at full speed."
  },
  {
    question: "How do I calculate angular acceleration in a carnival ride?",
    answer: "Complex - must account for multiple axes of rotation, varying moments of inertia, and safety-limited maximum accelerations (~3 rad/s² for rider comfort)."
  },
  {
    question: "What is the angular acceleration of a particle in circular motion?",
    answer: "For non-uniform circular motion: α = a_t/r, where a_t is tangential linear acceleration component."
  },
  {
    question: "How do I calculate angular acceleration in a rotating space station?",
    answer: "During spin-up: α = τ/I where τ comes from thrusters and I is large due to station size. Must be gradual for human comfort (~0.01 rad/s² max)."
  },
  {
    question: "What is the angular acceleration of a record player turntable?",
    answer: "During start-up: ~0.5-1 rad/s² for reaching 33⅓ RPM in a few seconds. Direct-drive turntables have higher acceleration."
  },
  {
    question: "How do I calculate angular acceleration in a trebuchet?",
    answer: "Complex - depends on counterweight force, beam length ratios, and changing moment of inertia as projectile moves."
  },
  {
    question: "What is the angular acceleration of a fidget spinner?",
    answer: "During flick: ~100-300 rad/s² initial acceleration, depending on finger force and bearing quality."
  },
  {
    question: "How do I calculate angular acceleration in a rotating galaxy?",
    answer: "Differential rotation makes this complex. Local angular acceleration depends on gravitational torque from density waves and nearby masses."
  }
];