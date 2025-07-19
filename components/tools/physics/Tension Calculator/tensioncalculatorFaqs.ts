export const tensioncalculatorFAQs = [
  {
    question: "What is tension in physics?",
    answer: "Tension is the pulling force transmitted through a string, rope, cable, or similar object when forces act on opposite ends. It's always directed along the length of the object."
  },
  {
    question: "How do I calculate tension in a rope?",
    answer: "Basic tension T = F when rope is pulled at one end. For suspended objects: T = mg (mass × gravity) at equilibrium."
  },
  {
    question: "What units are used for tension?",
    answer: "Tension is measured in newtons (N) in the SI system, or pounds-force (lbf) in imperial units. 1 N ≈ 0.225 lbf."
  },
  {
    question: "How do I calculate tension in a pulley system?",
    answer: "For a single fixed pulley: T = mg. For multiple pulleys: T = mg/n where n is the number of supporting rope segments (mechanical advantage)."
  },
  {
    question: "What's the tension in a vertical rope holding a weight?",
    answer: "At rest: T = mg. Accelerating upward: T = m(g + a). Accelerating downward: T = m(g - a). Free fall (a=g): T=0."
  },
  {
    question: "How does angle affect tension?",
    answer: "For angled ropes (θ from horizontal): T = F/(2cosθ). As θ increases, tension increases dramatically (90° → infinite tension theoretically)."
  },
  {
    question: "What is tension in a horizontal rope?",
    answer: "For perfectly horizontal rope supporting weight: theoretically infinite tension (impractical). Real ropes always have some sag reducing tension."
  },
  {
    question: "How do I calculate tension in a clothesline?",
    answer: "T ≈ (mgL)/(4h) where L is horizontal span, h is sag height. More sag (h) means less tension."
  },
  {
    question: "What's the tension in a rotating object?",
    answer: "Circular motion tension: T = mv²/r + mgcosθ (θ is angle from vertical). At bottom of loop: T = mv²/r + mg."
  },
  {
    question: "How do I calculate cable tension in a suspension bridge?",
    answer: "Main cable tension T ≈ (wL²)/(8h) where w is weight per unit length, L is span, h is cable sag at center."
  },
  {
    question: "What is tension in a spring?",
    answer: "Spring tension follows Hooke's Law: T = kx where k is spring constant and x is displacement from equilibrium."
  },
  {
    question: "How does friction affect tension?",
    answer: "Friction can create tension differences across surfaces (e.g., belt friction): T₂ = T₁e^(μθ) where μ is friction coefficient, θ is wrap angle in radians."
  },
  {
    question: "What's the tension in a conical pendulum?",
    answer: "T = mg/cosθ = mLω²/sinθ where θ is angle from vertical, ω is angular velocity, L is string length."
  },
  {
    question: "How do I calculate tension in a catenary curve?",
    answer: "Exact solution involves hyperbolic cosine: T = T₀ + wy where T₀ is horizontal tension, w is weight per unit length, y is vertical position."
  },
  {
    question: "What is tension in a DNA molecule?",
    answer: "Single DNA molecule under stretching shows ~65pN tension during overstretching transition, measurable with optical tweezers."
  },
  {
    question: "How do I calculate tension in a belt drive?",
    answer: "T₁ - T₂ = (2τ)/D where τ is torque, D is pulley diameter. Slack side T₂ = T₁/e^(μθ) for friction-driven belts."
  },
  {
    question: "What's the tension in a space elevator cable?",
    answer: "Maximum tension occurs at geostationary orbit height (~35,786km), requiring materials with tensile strength >~63 GPa (currently theoretical)."
  },
  {
    question: "How do I calculate tension in a spider's web?",
    answer: "Radial threads: T ≈ F/(2sinθ) where θ is angle between radial threads. Capture spiral threads have lower tension for elasticity."
  },
  {
    question: "What is tension in a musical instrument string?",
    answer: "T = μv² where μ is mass per unit length, v is wave speed. For frequency f: T = 4μL²f²/n² (n is harmonic number, L is length)."
  },
  {
    question: "How does temperature affect tension?",
    answer: "Heating typically reduces tension due to thermal expansion (ΔT = -αEAΔT where α is thermal expansion coefficient)."
  },
  {
    question: "What's the tension in a soap film?",
    answer: "Surface tension γ (force/length) acts like tension. For soap films: γ ≈ 0.025 N/m, creating minimal tension in the film itself."
  },
  {
    question: "How do I calculate tension in a truss member?",
    answer: "Use method of joints or sections. Tension members have positive force values in analysis (compression would be negative)."
  },
  {
    question: "What is tension in a climbing rope?",
    answer: "During fall: T = mg + √(2mgEAL) where E is elastic modulus, A is cross-section, L is length. Dynamic ropes stretch to reduce peak tension."
  },
  {
    question: "How do I calculate tension in a zip line?",
    answer: "T ≈ (mg)/(2sinθ) + (mv²)/L where θ is angle of sag, L is cable length. Higher speed and less sag increase tension."
  },
  {
    question: "What's the tension in a tendon?",
    answer: "Human Achilles tendon experiences ~2.5kN tension during running (3-4× body weight). Tendon stress ≈ 50 MPa under maximal load."
  },
  {
    question: "How do I calculate tension in a fishing line?",
    answer: "When reeling in fish: T = mg + ma + Fdrag where a is acceleration, Fdrag is water resistance. Line strength rated in pounds (test)."
  },
  {
    question: "What is tension in a space tether?",
    answer: "In orbit: T ≈ mω²r where ω is angular velocity, r is radius. For 100kg at 100m: T ≈ 0.2N (small but critical for stability)."
  },
  {
    question: "How does vibration affect tension?",
    answer: "Vibrating strings have time-varying tension. Fundamental frequency f₁ = (1/2L)√(T/μ) where μ is mass per unit length."
  },
  {
    question: "What's the tension in a suspension bridge hanger?",
    answer: "Hanger tension T = wA where w is deck weight per unit length, A is hanger spacing. Main cables carry most tension."
  },
  {
    question: "How do I calculate tension in a tow rope?",
    answer: "When towing: T = μmg + ma + Fair where μ is rolling friction coefficient, a is acceleration, Fair is air resistance."
  },
  {
    question: "What is tension in a molecular bond?",
    answer: "Molecular bonds act like springs: T ≈ kΔx where k is bond stiffness (~10-100 N/m for covalent bonds), Δx is displacement."
  },
  {
    question: "How do I calculate tension in a crane cable?",
    answer: "T = √(Fv² + Fh²) where Fv is vertical load (mg + inertia), Fh is horizontal load (wind, swing). Dynamic factors increase design tension."
  },
  {
    question: "What's the tension in a bungee cord?",
    answer: "Nonlinear: T = 0 when slack, then T = kx + cv where k is stiffness, x is stretch, c is damping coefficient, v is velocity."
  },
  {
    question: "How do I calculate tension in a sailboat rigging?",
    answer: "Mast stays: T ≈ F/(2sinθ) where F is sail force, θ is stay angle. Running rigging tension varies with sail trim (typically 10-30% of breaking strength)."
  },
  {
    question: "What is tension in a space station tether?",
    answer: "For artificial gravity: T = mω²r. 100m tether at 4rpm: T ≈ 175N for 70kg astronaut (equivalent to ~0.2g)."
  },
  {
    question: "How does material affect maximum tension?",
    answer: "Maximum tension before breaking: Tmax = σA where σ is material tensile strength, A is cross-sectional area. Steel cable: σ ≈ 1.8 GPa."
  },
  {
    question: "What's the tension in a whip when cracking?",
    answer: "At crack: loop travels at ~2× speed of sound in material, creating momentary tensions >1kN in the tapered tip region."
  },
  {
    question: "How do I calculate tension in a conveyor belt?",
    answer: "T₁/T₂ = e^(μθ) for driving pulley. Slack side T₂ = (F₁ + F₂)/(e^(μθ) - 1) where F₁ is material load, F₂ is belt weight load."
  },
  {
    question: "What is tension in a space elevator counterweight?",
    answer: "Counterweight beyond geostationary orbit provides centripetal force to maintain tension. Mass ratio ~1:1 with cable mass for equilibrium."
  },
  {
    question: "How do I calculate tension in a guitar string?",
    answer: "For frequency f: T = 4μL²f² where μ is linear density, L is length. E.g., high E string (330Hz, 0.65m): T ≈ 73N (16.4 lbf)."
  },
  {
    question: "What's the tension in a suspension bridge main cable?",
    answer: "Golden Gate Bridge: maximum cable tension ~500MN (112 million lbf) per cable, with safety factor ~2.5 against breaking strength."
  },
  {
    question: "How does elasticity affect tension calculations?",
    answer: "For elastic materials: ΔT = EA(ΔL/L₀) where E is Young's modulus, A is area, ΔL is length change, L₀ is original length."
  },
  {
    question: "What is tension in a space tether deployment?",
    answer: "During deployment: T = mv²/r + Fdrag + Fcoriolis. Must exceed disturbance forces but remain below breaking strength."
  },
  {
    question: "How do I calculate tension in a net?",
    answer: "Mesh tension T ≈ F/(2nsinθ) where F is total load, n is number of supporting strands, θ is mesh angle at attachment."
  },
  {
    question: "What's the tension in a human muscle?",
    answer: "Maximum isometric tension ~300kN/m² cross-section. Biceps (12cm²): ~360N (81 lbf) max. Achilles tendon: ~4kN (900 lbf) during sprinting."
  },
  {
    question: "How do I calculate tension in a zip tie?",
    answer: "T ≈ πdσ where d is wire diameter, σ is material yield stress. Typical 2.5mm nylon zip tie: T ≈ 200N (45 lbf) working load."
  },
  {
    question: "What is tension in a space tether propulsion system?",
    answer: "Electrodynamic tethers generate thrust via Lorentz force: T ≈ IBL where I is current, B is magnetic field, L is tether length (typically 0.1-1N/km)."
  },
  {
    question: "How does curvature affect cable tension?",
    answer: "For curved cable under load w: ΔT = wR where R is radius of curvature. Tight bends dramatically increase local tension."
  },
  {
    question: "What's the tension in a surgical suture?",
    answer: "Optimal wound closure: ~50-100g tension (0.5-1N). Excessive tension (>2N) causes tissue necrosis. Knot security critical for maintaining tension."
  },
  {
    question: "How do I calculate tension in a power line?",
    answer: "T ≈ (wL²)/(8s) where w is weight per unit length, L is span, s is sag. Ice loading can triple tension (adds ~12mm ice radial thickness)."
  },
  {
    question: "What is tension in a space elevator climber?",
    answer: "Climber induces dynamic tension: T = mg + ma + mv²/r where a is acceleration, v is speed, r is orbital radius. Must stay within cable strength limits."
  },
  {
    question: "How do I calculate tension in a hammock?",
    answer: "T ≈ mg/(2sinθ) where θ is angle from horizontal. Flatter hangs (small θ) create exponentially higher tension - 30° hang has T ≈ mg."
  }
];