export const conservationOfMomentumCalculatorFAQs = [
  // --- Basic Concepts & Calculator Fundamentals ---
  {
    question: "What is a Conservation of Momentum Calculator?",
    answer: "A Conservation of Momentum Calculator is a physics tool designed to compute the outcomes of collisions between objects. Based on the masses and initial velocities of the objects, it can calculate their final velocities after they collide, applying the Law of Conservation of Momentum. It can typically handle different types of collisions, such as elastic and perfectly inelastic."
  },
  {
    question: "What is momentum in physics?",
    answer: "Momentum is a fundamental concept in physics, often described as 'mass in motion.' It is a vector quantity, meaning it has both magnitude and direction. The momentum (p) of an object is calculated by multiplying its mass (m) by its velocity (v). The formula is p = mv."
  },
  {
    question: "What is the Law of Conservation of Momentum?",
    answer: "The Law of Conservation of Momentum states that for an isolated system (one with no external forces acting on it), the total momentum before a collision or interaction is equal to the total momentum after the collision. In a two-object system, this is expressed as: m₁v₁ᵢ + m₂v₂ᵢ = m₁v₁f + m₂v₂f, where 'i' denotes initial state and 'f' denotes final state."
  },
  {
    question: "What are the standard units for momentum, mass, and velocity?",
    answer: "In the International System of Units (SI), mass (m) is measured in kilograms (kg), velocity (v) is measured in meters per second (m/s), and momentum (p) is measured in kilogram-meters per second (kg·m/s)."
  },
  {
    question: "Why is the Conservation of Momentum a fundamental principle?",
    answer: "It is a fundamental principle because it is derived directly from Newton's Laws of Motion (specifically the second and third laws). It holds true in all known interactions, from billiard balls colliding on a table to galaxies colliding in space. Its universality makes it a powerful tool for analyzing physical systems."
  },
  {
    question: "What is an 'isolated system' and why is it important for this law?",
    answer: "An isolated system is a collection of objects that do not interact with anything outside the system. This means there are no net external forces, such as friction, air resistance, or gravity from an outside body. The law of conservation of momentum strictly applies only to isolated systems. In real-world scenarios, we often approximate a system as isolated for a short duration, like the moment of impact in a collision, where internal forces are much larger than external ones."
  },
  {
    question: "What inputs are typically required for the calculator?",
    answer: "For a standard two-body collision, you will need to input the mass of the first object (m₁), the initial velocity of the first object (v₁ᵢ), the mass of the second object (m₂), and the initial velocity of the second object (v₂ᵢ). You also need to specify the type of collision (e.g., elastic or perfectly inelastic)."
  },
  {
    question: "What results does the calculator provide?",
    answer: "The calculator typically provides the final velocities of both objects after the collision (v₁f and v₂f). It may also calculate the total initial momentum, total final momentum (which should be equal), initial and final kinetic energy, and the change or loss in kinetic energy during the collision."
  },
  {
    question: "Can the calculator handle one-dimensional (1D) and two-dimensional (2D) collisions?",
    answer: "Most basic calculators focus on one-dimensional (1D) or 'head-on' collisions, where all motion occurs along a single straight line. More advanced calculators can handle two-dimensional (2D) collisions, where objects collide at an angle. For 2D collisions, momentum is conserved independently in both the x and y directions, requiring vector calculations."
  },
  {
    question: "Who would use a Conservation of Momentum Calculator?",
    answer: "This tool is primarily used by physics students (from high school to university level) to solve homework problems and understand collision dynamics. It's also useful for educators, engineers analyzing impacts, and physicists modeling interactions in fields like accident reconstruction or particle physics."
  },
  // --- Types of Collisions & Energy ---
  {
    question: "What is an elastic collision?",
    answer: "An elastic collision is a type of collision in which both momentum and kinetic energy are conserved. The objects bounce off each other perfectly without any loss of energy to heat, sound, or deformation. Collisions between billiard balls or subatomic particles are often approximated as elastic."
  },
  {
    question: "How does the calculator solve for final velocities in an elastic collision?",
    answer: "To find the two unknown final velocities, the calculator solves a system of two equations simultaneously: the conservation of momentum equation (m₁v₁ᵢ + m₂v₂ᵢ = m₁v₁f + m₂v₂f) and the conservation of kinetic energy equation (½m₁v₁ᵢ² + ½m₂v₂ᵢ² = ½m₁v₁f² + ½m₂v₂f²)."
  },
  {
    question: "What is an inelastic collision?",
    answer: "An inelastic collision is one where momentum is conserved, but kinetic energy is not. Some of the kinetic energy is converted into other forms, such as thermal energy (heat), sound, or potential energy due to deformation of the colliding objects. Most real-world collisions are inelastic."
  },
  {
    question: "What is a 'perfectly inelastic' collision?",
    answer: "A perfectly inelastic collision is a specific type of inelastic collision where the maximum possible amount of kinetic energy is lost. After the collision, the objects stick together and move with a single, common final velocity. An example is a piece of clay hitting a wall and sticking to it."
  },
  {
    question: "How does the calculator handle perfectly inelastic collisions?",
    answer: "For perfectly inelastic collisions, the calculation is simpler. Since the objects stick together, they have one final mass (m₁ + m₂) and one final velocity (vf). The calculator uses the momentum conservation formula: m₁v₁ᵢ + m₂v₂ᵢ = (m₁ + m₂)vf, and solves for the single final velocity, vf."
  },
  {
    question: "Is kinetic energy conserved in all collisions?",
    answer: "No. Kinetic energy is only conserved in perfectly elastic collisions. In all inelastic collisions (including perfectly inelastic ones), some kinetic energy is transformed into other forms of energy. Therefore, the total kinetic energy of the system decreases."
  },
  {
    question: "How does the calculator show the change in kinetic energy?",
    answer: "The calculator computes the total kinetic energy before the collision (KEᵢ = ½m₁v₁ᵢ² + ½m₂v₂ᵢ²) and the total kinetic energy after the collision (KEf = ½m₁v₁f² + ½m₂v₂f²). The change in kinetic energy is then calculated as ΔKE = KEf - KEᵢ. For inelastic collisions, this value will be negative, indicating a loss of energy."
  },
  {
    question: "What is the 'coefficient of restitution' (e)?",
    answer: "The coefficient of restitution (e) is a number between 0 and 1 that describes the 'elasticity' of a collision. It is the ratio of the final relative velocity to the initial relative velocity between two objects. For a perfectly elastic collision, e = 1. For a perfectly inelastic collision, e = 0. For all other inelastic collisions, 0 < e < 1."
  },
  {
    question: "Does the calculator use the coefficient of restitution?",
    answer: "Some advanced calculators allow you to input a coefficient of restitution to model partially inelastic collisions. However, most basic calculators simplify the choice to either perfectly elastic (e=1) or perfectly inelastic (e=0) to avoid this complexity."
  },
  {
    question: "What is the key difference in calculation between elastic and inelastic collisions?",
    answer: "The key difference is the treatment of kinetic energy. For elastic collisions, the calculator uses both momentum and kinetic energy conservation laws to find the final velocities. For perfectly inelastic collisions, it only uses the momentum conservation law, with the added condition that the objects stick together."
  },
  // --- Formulas and Calculations ---
  {
    question: "What is the main formula used by the calculator for a two-body collision?",
    answer: "The foundational formula is the conservation of momentum equation: p_initial = p_final, which for two bodies is written as: m₁v₁ᵢ + m₂v₂ᵢ = m₁v₁f + m₂v₂f. All calculations for any collision type start from this principle."
  },
  {
    question: "How is the final velocity of two objects sticking together (perfectly inelastic) calculated?",
    answer: "The formula is derived from momentum conservation. Total initial momentum is m₁v₁ᵢ + m₂v₂ᵢ. Since they stick together, the final mass is (m₁ + m₂) and they share a final velocity, vf. So, m₁v₁ᵢ + m₂v₂ᵢ = (m₁ + m₂)vf. The final velocity is then: vf = (m₁v₁ᵢ + m₂v₂ᵢ) / (m₁ + m₂)."
  },
  {
    question: "What are the formulas for final velocities in a 1D elastic collision?",
    answer: "By solving the momentum and kinetic energy conservation equations simultaneously, we get these direct formulas for the final velocities (v₁f and v₂f): \n v₁f = [v₁ᵢ(m₁ - m₂) + 2m₂v₂ᵢ] / (m₁ + m₂) \n v₂f = [v₂ᵢ(m₂ - m₁) + 2m₁v₁ᵢ] / (m₁ + m₂)."
  },
  {
    question: "How do I handle negative values for velocity?",
    answer: "Velocity is a vector, so its sign indicates direction. In a 1D system, you must define a positive direction (e.g., to the right). Any object moving in that direction has a positive velocity. Any object moving in the opposite direction (e.g., to the left) must be given a negative velocity. The calculator will then correctly compute the final velocities with their corresponding signs."
  },
  {
    question: "Can the calculator solve for an initial mass or velocity if I know the final state?",
    answer: "Most calculators are designed to solve for final states given initial conditions. However, the underlying formulas can be algebraically rearranged to solve for an unknown mass or initial velocity if all other variables are known. Some advanced tools may offer this 'reverse calculation' functionality."
  },
  {
    question: "What happens if one of the objects is initially at rest?",
    answer: "This is a common scenario. If an object is at rest, its initial velocity is zero. You simply input '0' for its initial velocity. For example, if object 2 is at rest (v₂ᵢ = 0), the formulas simplify significantly, making calculations easier."
  },
  {
    question: "How does the calculator handle systems with more than two objects?",
    answer: "The principle remains the same: total initial momentum equals total final momentum. The equation becomes: m₁v₁ᵢ + m₂v₂ᵢ + m₃v₃ᵢ + ... = m₁v₁f + m₂v₂f + m₃v₃f + ... . However, solving for multiple unknown final velocities becomes very complex unless it's a perfectly inelastic collision where all objects stick together."
  },
  {
    question: "What is 'impulse' and how does it relate to momentum?",
    answer: "Impulse (J) is the change in momentum of an object (J = Δp). It is also equal to the average force (F) applied to an object multiplied by the time interval (Δt) over which the force is applied (J = F·Δt). Therefore, F·Δt = Δp. Impulse describes how a force acting over time changes an object's motion."
  },
  {
    question: "Does the calculator compute impulse?",
    answer: "A momentum calculator can easily compute impulse. Since it calculates initial and final velocities, it can find the change in momentum for each object: J₁ = Δp₁ = m₁(v₁f - v₁ᵢ) and J₂ = Δp₂ = m₂(v₂f - v₂ᵢ). According to Newton's Third Law, the impulses on the two objects will be equal in magnitude and opposite in direction (J₁ = -J₂)."
  },
  {
    question: "How are vector components (x and y) used in 2D collision calculations?",
    answer: "In a 2D collision, momentum is conserved along each axis independently. The initial velocity of each object is broken down into x and y components (e.g., v₁ₓ and v₁ᵧ). The conservation equation is then applied twice: once for the x-axis (m₁v₁ₓᵢ + m₂v₂ₓᵢ = m₁v₁ₓf + m₂v₂ₓf) and once for the y-axis (m₁v₁ᵧᵢ + m₂v₂ᵧᵢ = m₁v₁ᵧf + m₂v₂ᵧf)."
  },
  // --- Applications and Real-World Examples ---
  {
    question: "How does conservation of momentum apply to car crashes?",
    answer: "In a car crash, the total momentum of the two vehicles just before impact is equal to the total momentum of the wreckage just after impact. Accident reconstruction experts use this principle, treating the crash as a perfectly inelastic collision, to estimate the speeds of the vehicles before the collision based on skid marks and the final positions of the cars."
  },
  {
    question: "Can this calculator be used to analyze billiard ball collisions?",
    answer: "Yes, collisions between billiard balls are a classic example of a nearly-perfect elastic collision. You can use the calculator's elastic collision mode to predict the final velocities of the balls, assuming a frictionless surface. For angled shots, a 2D analysis would be required."
  },
  {
    question: "How is momentum conserved in rocket propulsion?",
    answer: "A rocket is a great example of momentum conservation in a system where mass changes. The rocket and its fuel are initially at rest (total momentum = 0). When the rocket expels hot gas (fuel) downwards with a certain momentum, the rocket itself must gain an equal and opposite amount of momentum upwards to keep the total momentum of the system at zero. This upward momentum gives the rocket its thrust."
  },
  {
    question: "Is momentum conserved during an explosion?",
    answer: "Yes. An explosion is the reverse of a perfectly inelastic collision. If an object is initially at rest (zero momentum) and then explodes into multiple fragments, the vector sum of the momenta of all the fragments must still be zero. The fragments fly off in different directions such that their individual momenta cancel each other out."
  },
  {
    question: "How do athletes use the principle of momentum?",
    answer: "Athletes intuitively use momentum. For example, a high jumper runs to build up horizontal momentum, which they convert into vertical momentum at takeoff. In sports like boxing or karate, the effectiveness of a strike depends on generating maximum momentum (mass of limb × velocity) and transferring it to the target in a short time (impulse)."
  },
  {
    question: "What is 'recoil' and how does the calculator explain it?",
    answer: "Recoil is another application of momentum conservation. When a gun is fired, the bullet moves forward with a certain momentum. To conserve the total momentum of the gun-bullet system (which was initially zero), the gun must move backward with an equal and opposite momentum. The calculator can find the recoil velocity of the gun if you input the masses of the gun and bullet, and the bullet's muzzle velocity."
  },
  {
    question: "How is this principle used in particle physics experiments?",
    answer: "In particle accelerators like the LHC, physicists collide subatomic particles at extremely high speeds. By measuring the momenta of the resulting new particles, they can work backward to understand the properties of the original particles and the nature of the interaction, even discovering new particles in the process. Momentum conservation is a non-negotiable rule in these analyses."
  },
  {
    question: "Can I use this calculator for astronomical events like asteroid impacts?",
    answer: "Yes, on a conceptual level. The collision between an asteroid and a planet is an inelastic collision where momentum is conserved. The combined planet-asteroid system would have a slightly different velocity and rotation after the impact. The effect is tiny for a large planet but can be calculated using the same principles."
  },
  {
    question: "Does throwing a ball from a skateboard illustrate this principle?",
    answer: "Absolutely. If you are at rest on a skateboard and throw a ball forward, you and the skateboard will move backward. The forward momentum of the ball is perfectly balanced by your backward momentum, keeping the total momentum of the you-ball-skateboard system at zero (as it was initially)."
  },
  {
    question: "How is momentum conserved when catching a ball?",
    answer: "When you catch a moving ball, you and the ball undergo a perfectly inelastic collision. Your combined mass moves with a new, slower velocity such that the total momentum is conserved. This is why you feel a 'push' when catching a fast-moving ball – your body must absorb its momentum."
  },
  // --- Advanced Concepts & Troubleshooting ---
  {
    question: "What role do external forces like friction or air resistance play?",
    answer: "External forces like friction and air resistance cause a system to not be truly 'isolated'. Over time, these forces will decrease the total momentum of the system. However, for very short-duration events like a high-speed collision, the internal forces of the impact are so large that external forces are negligible. The calculator assumes these external forces are zero."
  },
  {
    question: "How accurate are the calculator's results compared to real-world experiments?",
    answer: "The calculator provides a theoretical result based on ideal conditions. Real-world results may differ due to factors not included in the model, such as energy loss to sound and heat, air resistance, friction, and imperfectly elastic or inelastic collisions. The calculator's results are an excellent approximation, but experimental measurements will always have some variance."
  },
  {
    question: "What is the relationship between Newton's Third Law and conservation of momentum?",
    answer: "Conservation of momentum is a direct consequence of Newton's Third Law. The Third Law states that forces come in equal and opposite pairs. In a collision, the force object 1 exerts on object 2 is equal and opposite to the force object 2 exerts on object 1. Since impulse is force multiplied by time, the impulses on the two objects are also equal and opposite (J₁ = -J₂). As impulse is the change in momentum, this means Δp₁ = -Δp₂, which mathematically leads to the conservation of total momentum."
  },
  {
    question: "Can I use the calculator for rotational momentum (angular momentum)?",
    answer: "No. This type of calculator deals with linear momentum (p = mv), which describes motion in a straight line. Rotational or angular momentum is a separate, analogous concept that describes an object's tendency to continue spinning. There is a separate Law of Conservation of Angular Momentum, which requires different calculations involving moment of inertia and angular velocity."
  },
  {
    question: "My final kinetic energy is higher than the initial. Is this possible?",
    answer: "In a typical collision between passive objects, this is not possible as it would violate the law of conservation of energy. However, if stored potential energy is released during the 'collision' (e.g., in an explosion or a collision involving a compressed spring), the final kinetic energy can be greater than the initial kinetic energy. Such collisions are sometimes called 'superelastic'."
  },
  {
    question: "Why does the calculator require an 'isolated system'? What if it's not isolated?",
    answer: "If the system is not isolated, there is a net external force acting on it. This external force will cause the total momentum of the system to change over time. The relationship is described by the impulse-momentum theorem for a whole system: F_ext * Δt = Δp_total. The calculator's simple conservation equations would no longer be valid."
  },
  {
    question: "How do I choose the correct frame of reference for my calculation?",
    answer: "The laws of physics, including momentum conservation, work in any inertial (non-accelerating) frame of reference. The simplest choice is usually the 'lab frame', where the ground or observer is considered stationary. You can also use the 'center-of-mass frame', where the total momentum is always zero, which can simplify some calculations."
  },
  {
    question: "What are common mistakes when using a momentum calculator?",
    answer: "Common mistakes include: (1) Forgetting to use negative signs for velocities in the opposite direction. (2) Using inconsistent units (e.g., grams for one mass and kilograms for another). (3) Applying the elastic collision formulas to an inelastic collision, or vice-versa. (4) Forgetting that kinetic energy is not conserved in inelastic collisions."
  },
  {
    question: "How do I convert units (e.g., km/h to m/s) for the calculator?",
    answer: "It is crucial to use consistent SI units (kg, m/s). To convert: \n - Grams to Kilograms: divide by 1000. \n - Kilometers per hour (km/h) to Meters per second (m/s): divide by 3.6 (or multiply by 1000/3600). \n - Miles per hour (mph) to m/s: multiply by 0.44704."
  },
  {
    question: "What happens in an elastic collision if both objects have the same mass?",
    answer: "If two objects with equal mass collide elastically in one dimension, a very simple and interesting thing happens: they exchange velocities. The final velocity of object 1 will be the initial velocity of object 2, and vice versa. This is commonly seen on a pool table."
  },
  {
    question: "What if a very light object hits a very heavy object at rest elastically?",
    answer: "The light object will bounce back with nearly its original speed, while the heavy object will barely move. Think of a ping-pong ball hitting a bowling ball. The light object's momentum is almost perfectly reversed."
  },
  {
    question: "What if a very heavy object hits a very light object at rest elastically?",
    answer: "The heavy object will continue moving with almost no change in its velocity. The light object will be propelled forward at nearly twice the speed of the incoming heavy object. Think of a bowling ball hitting a stationary ping-pong ball."
  },
  {
    question: "Can the calculator model a glancing collision (2D) versus a head-on collision (1D)?",
    answer: "A standard calculator is set up for 1D head-on collisions. A more advanced 2D calculator is required for glancing collisions. In a 2D tool, you would input initial velocity vectors (or magnitude and angle) and the output would also be velocity vectors, representing the final speeds and directions of the objects."
  },
  {
    question: "What is the difference between center of mass and conservation of momentum?",
    answer: "These concepts are deeply related. The velocity of the center of mass of an isolated system remains constant regardless of the interactions (collisions) happening within the system. This is essentially a restatement of the law of conservation of momentum. If total momentum is constant, and total mass is constant, then the velocity of the center of mass (V_cm = p_total / m_total) must also be constant."
  },
  {
    question: "Where can I learn more about the physics behind these calculations?",
    answer: "You can learn more from standard physics textbooks in chapters on Linear Momentum and Collisions. Online educational resources like Khan Academy, HyperPhysics, and university physics department websites offer excellent, detailed explanations and sample problems on the topic."
  }
];