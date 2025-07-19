export const momentOfInertiaCalculatorFAQs = [
  {
    question: "What is moment of inertia?",
    answer: "Moment of inertia (I) is a measure of an object's resistance to angular acceleration, calculated as the sum of mass elements multiplied by the square of their distances from the axis of rotation (I = Σmr²)."
  },
  {
    question: "What are the units of moment of inertia?",
    answer: "Standard SI units are kg·m². In imperial units: slug·ft² or lb·ft·s²."
  },
  {
    question: "How is moment of inertia different from mass?",
    answer: "While mass measures linear inertia, moment of inertia measures rotational inertia - it depends on both mass and its distribution relative to the rotation axis."
  },
  {
    question: "What is the parallel axis theorem?",
    answer: "I = I_cm + Md², where I_cm is moment about center of mass, M is total mass, and d is distance between parallel axes."
  },
  {
    question: "What is the perpendicular axis theorem?",
    answer: "For planar objects: I_z = I_x + I_y, where x and y are in-plane axes and z is perpendicular (valid only for flat lamina)."
  },
  {
    question: "How do I calculate moment of inertia for a point mass?",
    answer: "I = mr², where m is mass and r is perpendicular distance from rotation axis."
  },
  {
    question: "What's the moment of inertia for a solid sphere?",
    answer: "About diameter: I = (2/5)MR². About tangent: I = (7/5)MR² (using parallel axis theorem)."
  },
  {
    question: "What's the moment of inertia for a hollow sphere?",
    answer: "About diameter: I = (2/3)MR². About tangent: I = (5/3)MR²."
  },
  {
    question: "What's the moment of inertia for a solid cylinder?",
    answer: "About central axis: I = ½MR². About perpendicular axis through center: I = (1/12)ML² + ¼MR²."
  },
  {
    question: "What's the moment of inertia for a hollow cylinder?",
    answer: "About central axis: I = MR² (same as thin ring). About diameter through center: I = ½MR² + (1/12)ML²."
  },
  {
    question: "What's the moment of inertia for a thin rod?",
    answer: "About center: I = (1/12)ML². About end: I = (1/3)ML² (using parallel axis theorem)."
  },
  {
    question: "What's the moment of inertia for a rectangular plate?",
    answer: "About central axis (perpendicular): I = (1/12)M(a² + b²). About edge parallel to b: I = (1/3)Ma²."
  },
  {
    question: "How does moment of inertia affect angular acceleration?",
    answer: "τ = Iα - Torque (τ) produces angular acceleration (α) inversely proportional to moment of inertia (I)."
  },
  {
    question: "What's the moment of inertia for a flywheel?",
    answer: "Typically modeled as solid cylinder: I ≈ ½MR² (most mass concentrated at rim increases I)."
  },
  {
    question: "How do I calculate moment of inertia for compound objects?",
    answer: "Sum moments of individual components about the same axis, using parallel axis theorem when needed."
  },
  {
    question: "What's the moment of inertia for a cone?",
    answer: "About central axis: I = (3/10)MR². About vertex (parallel axis): I = (3/5)MR² + (3/20)Mh²."
  },
  {
    question: "What's the moment of inertia for a disk?",
    answer: "About central axis: I = ½MR². About diameter: I = ¼MR²."
  },
  {
    question: "How does radius of gyration relate to moment of inertia?",
    answer: "k = √(I/M) - Radius where all mass could be concentrated to give same moment of inertia."
  },
  {
    question: "What's the moment of inertia for a ring?",
    answer: "About central axis: I = MR². About diameter: I = ½MR²."
  },
  {
    question: "How do I calculate moment of inertia for irregular shapes?",
    answer: "Use experimental methods (pendulum oscillation, torque measurements) or CAD software for complex geometries."
  },
  {
    question: "What's the moment of inertia for a cube?",
    answer: "About central axis: I = (1/6)Ma². About edge: I = (2/3)Ma² (a = side length)."
  },
  {
    question: "How does moment of inertia affect rotational kinetic energy?",
    answer: "KE_rot = ½Iω² - For given angular velocity (ω), higher I means more stored rotational energy."
  },
  {
    question: "What's the moment of inertia for a triangle?",
    answer: "About centroid: I = (1/36)M(a² + b² + c²) for sides a,b,c. For equilateral triangle about center: I = (1/12)ML²."
  },
  {
    question: "How do I calculate moment of inertia from density?",
    answer: "I = ∫r²dm = ∫ρr²dV for volume density ρ, or ∫σr²dA for surface density σ."
  },
  {
    question: "What's the moment of inertia for a pulley?",
    answer: "Model as disk (I = ½MR²) or annular cylinder depending on geometry - crucial for calculating acceleration in pulley systems."
  },
  {
    question: "How does moment of inertia affect angular momentum?",
    answer: "L = Iω - Angular momentum is directly proportional to moment of inertia for given angular velocity."
  },
  {
    question: "What's the moment of inertia for a baseball bat?",
    answer: "Approximately I ≈ (1/3)ML² about handle end (modeled as thin rod with non-uniform mass distribution)."
  },
  {
    question: "How do I calculate moment of inertia for a T-beam?",
    answer: "Use parallel axis theorem - calculate I for each rectangular section about common axis and sum."
  },
  {
    question: "What's the moment of inertia for a satellite?",
    answer: "Depends on geometry - typically three principal moments (I₁, I₂, I₃) for attitude dynamics calculations."
  },
  {
    question: "How does moment of inertia affect figure skater spins?",
    answer: "Pulling arms in decreases I, increasing ω to conserve angular momentum (L = Iω = constant)."
  },
  {
    question: "What's the moment of inertia for a car wheel?",
    answer: "Typically I ≈ 0.8-1.2 kg·m² for passenger cars (depends on mass distribution between rim and tire)."
  },
  {
    question: "How do I calculate moment of inertia for a gear system?",
    answer: "Sum moments of individual gears about common axis, accounting for gear ratios in compound systems."
  },
  {
    question: "What's the moment of inertia for a human body?",
    answer: "About vertical axis: ~1-4 kg·m² (depends on posture - arms extended increases I)."
  },
  {
    question: "How does moment of inertia affect pendulum period?",
    answer: "T = 2π√(I/mgd) for physical pendulum - larger I means longer period."
  },
  {
    question: "What's the moment of inertia for a bicycle wheel?",
    answer: "~0.1 kg·m² for lightweight rim (most mass at large radius significantly increases I)."
  },
  {
    question: "How do I calculate moment of inertia for a propeller?",
    answer: "Model as slender rods (blades) plus hub - I = n×(1/3)m_bladeL² + I_hub where n is number of blades."
  },
  {
    question: "What's the moment of inertia for a door?",
    answer: "About hinges: I ≈ (1/3)ML² (modeled as thin rectangular plate rotating about edge)."
  },
  {
    question: "How does moment of inertia affect vehicle dynamics?",
    answer: "Higher rotational inertia in wheels/engine requires more torque for acceleration but provides gyroscopic stability."
  },
  {
    question: "What's the moment of inertia for a golf club?",
    answer: "Driver head: ~0.0004-0.0006 kg·m². Important for 'moment of inertia' ratings affecting club stability."
  },
  {
    question: "How do I calculate moment of inertia for a robotic arm?",
    answer: "Sum contributions from all links using parallel axis theorem, accounting for each joint's position."
  },
  {
    question: "What's the moment of inertia for a ceiling fan?",
    answer: "~0.2-0.5 kg·m² for typical household fan (blades modeled as thin rods: I ≈ 3×(1/3)mL² + I_hub)."
  },
  {
    question: "How does moment of inertia affect gyroscopes?",
    answer: "Larger I provides greater resistance to torque-induced precession, improving stability."
  },
  {
    question: "What's the moment of inertia for a wind turbine?",
    answer: "Blades contribute most - I ≈ 3×(1/3)ML² (each blade modeled as thin rod) plus hub inertia."
  },
  {
    question: "How do I calculate moment of inertia for a crankshaft?",
    answer: "Complex geometry requires CAD modeling or experimental measurement - counterweights significantly affect I."
  },
  {
    question: "What's the moment of inertia for a baseball?",
    answer: "About central axis: I ≈ (2/3)MR² ≈ 4×10⁻⁵ kg·m² for standard baseball (R≈3.7cm, M≈145g)."
  },
  {
    question: "How does moment of inertia affect diving?",
    answer: "Tuck position minimizes I allowing faster rotation, layout position maximizes I slowing rotation."
  },
  {
    question: "What's the moment of inertia for a helicopter rotor?",
    answer: "Main rotor: ~100-1000 kg·m² depending on size (crucial for calculating torque requirements)."
  },
  {
    question: "How do I calculate moment of inertia for a composite material?",
    answer: "Use weighted sum of components: I_total = Σ(ρ_i×I_i) where ρ_i are mass fractions."
  },
  {
    question: "What's the moment of inertia for a yo-yo?",
    answer: "I ≈ ½MR² for solid model, but actual I depends on axle size and mass distribution between rims."
  },
  {
    question: "How does moment of inertia affect spacecraft attitude control?",
    answer: "Higher I requires more control torque for maneuvers but provides better stability against disturbances."
  }
];