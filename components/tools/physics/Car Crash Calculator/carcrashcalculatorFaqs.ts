export const carcrashcalculatorFAQs = [
  {
    question: "What is a car crash calculator?",
    answer: "A physics tool that estimates impact forces, speeds, or collision outcomes using principles of momentum and energy conservation."
  },
  {
    question: "What basic physics principles govern car crash calculations?",
    answer: "Primarily conservation of momentum (m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂') and kinetic energy relationships."
  },
  {
    question: "How do you calculate impact force in a collision?",
    answer: "F = Δp/Δt, where Δp is momentum change and Δt is impact duration (typically 0.1-0.2s for crumple zones)."
  },
  {
    question: "What is the formula for calculating crash speed from skid marks?",
    answer: "v = √(2μgd), where μ is friction coefficient, g is gravity (9.81 m/s²), d is skid length."
  },
  {
    question: "How do crumple zones affect crash calculations?",
    answer: "They increase Δt in F=Δp/Δt, reducing peak force by extending deceleration time."
  },
  {
    question: "How do you calculate the speed at impact from vehicle damage?",
    answer: "Using energy methods: v ≈ √(2E_deformation/m) where E_deformation is estimated from crush depth and stiffness coefficients."
  },
  {
    question: "What is the coefficient of restitution in collisions?",
    answer: "e = (v₂' - v₁')/(v₁ - v₂), ranging from 0 (perfectly inelastic) to 1 (perfectly elastic). Most car crashes have e ≈ 0.1-0.3."
  },
  {
    question: "How do you calculate combined speed after a perfectly inelastic collision?",
    answer: "v' = (m₁v₁ + m₂v₂)/(m₁ + m₂) where vehicles stick together post-impact."
  },
  {
    question: "What is the NHTSA stiffness coefficient used for?",
    answer: "To estimate impact energy from vehicle deformation using crash test data (A and B coefficients in E = A*x + B*x²)."
  },
  {
    question: "How do airbags affect crash force calculations?",
    answer: "They increase Δt by ~0.03-0.05s, reducing peak force on occupants while conserving total momentum change."
  },
  {
    question: "What is the typical g-force in a car crash?",
    answer: "20-50g for severe crashes (1g = 9.81 m/s²). Survivable up to ~100g for very short durations."
  },
  {
    question: "How do you calculate deceleration in a crash?",
    answer: "a = Δv/Δt where Δv is speed change and Δt is stopping time (or a = v²/2d using stopping distance)."
  },
  {
    question: "What is the critical speed for rollover accidents?",
    answer: "v_critical ≈ √(g*s*h/2t), where s is track width, h is CG height, t is tire friction (typically 50-80 km/h for SUVs)."
  },
  {
    question: "How do you calculate angular momentum in spinouts?",
    answer: "L = Iω where I is moment of inertia (≈m*r² for yaw) and ω is angular velocity from skid patterns."
  },
  {
    question: "What is the crush depth method for speed estimation?",
    answer: "v ≈ √(C₁*x + C₂*x²) where x is crush depth and C₁,C₂ are vehicle-specific stiffness coefficients."
  },
  {
    question: "How does vehicle mass affect collision outcomes?",
    answer: "Heavier vehicles experience less Δv in collisions (Δv₁/Δv₂ = m₂/m₁) but transfer more total energy."
  },
  {
    question: "What is the time-to-collision formula?",
    answer: "TTC = d/Δv where d is distance and Δv is relative speed (when closing)."
  },
  {
    question: "How do you calculate pedestrian impact forces?",
    answer: "F ≈ m_ped*(v_impact)/Δt where Δt ~0.05-0.1s (depends on vehicle front-end design)."
  },
  {
    question: "What is the sliding friction coefficient for tires on asphalt?",
    answer: "Dry asphalt: μ≈0.7-0.9, Wet: μ≈0.4-0.6, Icy: μ≈0.1-0.2 (varies with tread and temperature)."
  },
  {
    question: "How do you calculate energy dissipated in a crash?",
    answer: "E_loss = ½(1-e²)m₁m₂(v₁-v₂)²/(m₁+m₂) where e is restitution coefficient."
  },
  {
    question: "What is the 3-second rule following distance?",
    answer: "Minimum safe gap = speed * (3s reaction + braking time). At 100 km/h ≈ 83m total stopping distance."
  },
  {
    question: "How do you calculate braking distance?",
    answer: "d_braking = v²/(2μg) ignoring reaction time (or d = vt_reaction + v²/(2μg) including reaction)."
  },
  {
    question: "What is the formula for head-on collision speed analysis?",
    answer: "v_combined = √(2μgd_post) where d_post is post-crash slide distance of both vehicles."
  },
  {
    question: "How do seatbelts affect crash physics?",
    answer: "They distribute force over ~0.3-0.5s (vs 0.05s without), reducing peak force by 5-10x via controlled stretching."
  },
  {
    question: "What is the typical human reaction time in accidents?",
    answer: "1.0-1.5s for braking (0.2-0.3s for perception + 0.7-1.2s for movement initiation)."
  },
  {
    question: "How do you calculate side-impact collision forces?",
    answer: "F_side = m*Δv/Δt where Δt depends on door stiffness (~0.05-0.1s with side airbags)."
  },
  {
    question: "What is the principle of impulse in car crashes?",
    answer: "J = FΔt = mΔv (same momentum change can occur with large force briefly or small force longer)."
  },
  {
    question: "How do you analyze offset frontal collisions?",
    answer: "Use momentum conservation separately for longitudinal and lateral components due to rotational effects."
  },
  {
    question: "What is the crash pulse in accident reconstruction?",
    answer: "The acceleration-time profile (typically 50-150ms duration) measured in crash tests or estimated from damage."
  },
  {
    question: "How do you calculate roof crush strength?",
    answer: "F_roof ≈ m*g*N where N is NHTSA's strength-to-weight ratio requirement (currently ≥3 for US vehicles)."
  },
  {
    question: "What is the 5th percentile female vs 95th percentile male in crash tests?",
    answer: "Reference dummies: 5% female = 1.5m/49kg, 95% male = 1.88m/108kg for injury risk assessment."
  },
  {
    question: "How do you calculate whiplash risk?",
    answer: "Based on Δv (typically >8 km/h increases risk) and head-torso relative acceleration (>9.5 m/s² potential injury)."
  },
  {
    question: "What is the HIC (Head Injury Criterion)?",
    answer: "HIC = max[(t₂-t₁)(1/(t₂-t₁)∫a dt)².⁵] where a is head acceleration (1000 is severe injury threshold)."
  },
  {
    question: "How do you calculate crash energy absorption?",
    answer: "E_absorbed = ½k*x² where k is effective stiffness and x is deformation distance (varies by vehicle structure)."
  },
  {
    question: "What is the typical impact duration in a car crash?",
    answer: "Frontal: 100-150ms, Side: 50-100ms, Rear: 100-200ms (depends on crash speed and vehicle design)."
  },
  {
    question: "How do you calculate bumper collapse forces?",
    answer: "F_bumper ≈ kδ + cδ̇ where k is stiffness, c is damping, δ is displacement (typically 5-15 kN for low-speed impacts)."
  },
  {
    question: "What is the crash reconstruction momentum method?",
    answer: "Solve simultaneous equations: m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂' and e = (v₂'-v₁')/(v₁-v₂) for pre-impact speeds."
  },
  {
    question: "How do you calculate tire marks in a collision?",
    answer: "yaw marks: v = √(15μR) where R is radius of curved mark (US units: v in mph, R in ft)."
  },
  {
    question: "What is the principle of work-energy in crashes?",
    answer: "W = ΔKE = F_avg*d = ½m(v²-u²) where d is crush distance and F_avg is average impact force."
  },
  {
    question: "How do you calculate collision speed from CCTV footage?",
    answer: "v_pixels = (Δpixels/Δt) * (real_length/pixel_length) after calibrating distance per pixel."
  },
  {
    question: "What is the Euro NCAP offset crash speed?",
    answer: "64 km/h (40 mph) frontal offset test against deformable barrier with 40% overlap."
  },
  {
    question: "How do you calculate pedestrian throw distance?",
    answer: "d ≈ v²/(2μg) + hv/g (h = initial height) for projection distance after impact."
  },
  {
    question: "What is the typical crash test dummy measurement frequency?",
    answer: "10,000 Hz sampling rate for accurate peak acceleration capture during <200ms events."
  },
  {
    question: "How do you calculate glass breakage forces?",
    answer: "Windshield: ~20-30 MPa tensile strength (breaks at ~3-5mm deflection depending on laminate)."
  },
  {
    question: "What is the IIHS small overlap test protocol?",
    answer: "64 km/h impact with 25% front overlap on driver side against rigid barrier."
  },
  {
    question: "How do you calculate motorcycle crash forces?",
    answer: "F = m*(v²/r) for lean angle losses or F = mΔv/Δt for direct impacts (Δt ~0.05s without crumple zones)."
  },
  {
    question: "What is the typical seatbelt load limit?",
    answer: "~6-8 kN for 3-point belts before pretensioner or load limiter activation."
  },
  {
    question: "How do you calculate collision probability at intersections?",
    answer: "P_collision = (v₁v₂sinθ)/(d*|v₁-v₂|) where θ is approach angle and d is distance."
  },
  {
    question: "What is the NASA restraint system standard?",
    answer: "Limits to 12g longitudinal, 15g lateral, and 6g vertical for spacecraft (similar to high-performance vehicles)."
  }
];