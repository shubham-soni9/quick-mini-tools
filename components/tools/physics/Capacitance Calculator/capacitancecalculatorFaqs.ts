export const capacitancecalculatorFAQs = [
  {
    question: "What is a capacitance calculator?",
    answer: "A tool that computes the capacitance of a capacitor based on its physical properties or circuit configuration."
  },
  {
    question: "What is the basic formula for parallel plate capacitance?",
    answer: "C = ε₀εᵣA/d, where ε₀ is vacuum permittivity, εᵣ is relative permittivity, A is plate area, and d is separation distance."
  },
  {
    question: "What units does the capacitance calculator use?",
    answer: "Typically farads (F), but calculations often use microfarads (μF), nanofarads (nF), or picofarads (pF) for practical values."
  },
  {
    question: "How do you calculate capacitance for capacitors in series?",
    answer: "1/C_total = 1/C₁ + 1/C₂ + ... + 1/Cₙ (reciprocal sum of individual capacitances)."
  },
  {
    question: "How do you calculate capacitance for capacitors in parallel?",
    answer: "C_total = C₁ + C₂ + ... + Cₙ (direct sum of individual capacitances)."
  },
  {
    question: "What is the dielectric constant and how does it affect capacitance?",
    answer: "Dielectric constant (εᵣ) is a material property that increases capacitance by a factor of εᵣ compared to vacuum (εᵣ = 1 for air)."
  },
  {
    question: "How do you calculate the energy stored in a capacitor?",
    answer: "E = ½CV², where C is capacitance and V is voltage across the capacitor."
  },
  {
    question: "What is the capacitance of a spherical capacitor?",
    answer: "C = 4πε₀εᵣ(ab)/(b-a), where a and b are inner and outer sphere radii (b > a)."
  },
  {
    question: "What is the capacitance of a cylindrical capacitor?",
    answer: "C = 2πε₀εᵣL/ln(b/a), where L is length, a and b are inner and outer radii."
  },
  {
    question: "How does plate area affect capacitance?",
    answer: "Capacitance increases directly proportionally with plate area (doubling area doubles capacitance)."
  },
  {
    question: "How does plate separation affect capacitance?",
    answer: "Capacitance decreases inversely with separation distance (halving distance doubles capacitance)."
  },
  {
    question: "What is the vacuum permittivity (ε₀) value?",
    answer: "ε₀ ≈ 8.854 × 10⁻¹² F/m (farads per meter)."
  },
  {
    question: "How do you calculate capacitance with multiple dielectric layers?",
    answer: "Treat as series capacitors for stacked dielectrics: 1/C_total = Σ(dᵢ/(ε₀εᵣᵢA))."
  },
  {
    question: "What is fringe effect in capacitance calculations?",
    answer: "Additional capacitance at plate edges not accounted for in simple parallel plate formula (significant for small plates)."
  },
  {
    question: "How do you calculate the capacitance of a coaxial cable?",
    answer: "Same as cylindrical capacitor: C = 2πε₀εᵣL/ln(b/a), where L is cable length."
  },
  {
    question: "What is the capacitance of a single isolated sphere?",
    answer: "C = 4πε₀εᵣR, where R is sphere radius (assuming other 'plate' at infinity)."
  },
  {
    question: "How do temperature changes affect capacitance?",
    answer: "Depends on dielectric: most materials change εᵣ with temperature (check material's temperature coefficient)."
  },
  {
    question: "What is the time constant (τ) of an RC circuit?",
    answer: "τ = RC, the time to charge to ~63.2% of applied voltage or discharge to ~36.8% of initial voltage."
  },
  {
    question: "How do you calculate charge stored on a capacitor?",
    answer: "Q = CV, where Q is charge in coulombs, C is capacitance, and V is voltage."
  },
  {
    question: "What is the capacitance between two parallel wires?",
    answer: "C ≈ πε₀εᵣL/cosh⁻¹(d/2a), where L is length, d is separation, a is wire radius (d >> a)."
  },
  {
    question: "How does frequency affect capacitance measurements?",
    answer: "At high frequencies, parasitic effects become significant and effective capacitance may differ from DC value."
  },
  {
    question: "What is the capacitance of a p-n junction diode?",
    answer: "Has two components: depletion layer capacitance (C_j) and diffusion capacitance (C_d), both voltage-dependent."
  },
  {
    question: "How do you calculate capacitance in a printed circuit board (PCB)?",
    answer: "For parallel traces: Use empirical formulas or field solvers accounting for substrate εᵣ, trace dimensions, and spacing."
  },
  {
    question: "What is the Miller effect in capacitance calculations?",
    answer: "Apparent input capacitance increases to C_in = C(1 + A_v) in amplifiers, where A_v is voltage gain."
  },
  {
    question: "How do you calculate the capacitance of a varactor diode?",
    answer: "C(V) = C_j0/(1 + V/V_bi)^n, where C_j0 is zero-bias capacitance, V_bi is built-in potential, n depends on doping."
  },
  {
    question: "What is stray capacitance and how is it estimated?",
    answer: "Unintended capacitance between conductors, typically 0.1-5pF for nearby PCB traces or components."
  },
  {
    question: "How do you calculate the capacitance of a human body?",
    answer: "Approximately 100-300pF when standing on ground, depending on posture and surroundings."
  },
  {
    question: "What is the capacitance of Earth?",
    answer: "Approximately 710μF, calculated as C = 4πε₀R_earth (R_earth ≈ 6371km)."
  },
  {
    question: "How do you calculate capacitance in a DRAM memory cell?",
    answer: "Typically 10-30fF per cell, calculated from trench or stacked capacitor geometry and dielectric properties."
  },
  {
    question: "What is quantum capacitance?",
    answer: "In nanoscale devices: C_q = e²D(E_f), where e is electron charge, D(E_f) is density of states at Fermi level."
  },
  {
    question: "How do you calculate capacitance in a MOSFET?",
    answer: "Gate capacitance C_ox = ε₀εᵣA/t_ox, where t_ox is oxide thickness, plus overlap and fringe capacitances."
  },
  {
    question: "What is the capacitance of a neuron membrane?",
    answer: "~1μF/cm² (biological membranes have similar specific capacitance due to lipid bilayer structure)."
  },
  {
    question: "How do you calculate the capacitance of a supercapacitor?",
    answer: "C = ε₀εᵣA/d for each electrode interface, multiplied by high surface area A from porous materials."
  },
  {
    question: "What is the capacitance of the International Space Station?",
    answer: "Estimated at ~100nF (depends on solar panel configuration and proximity to plasma environment)."
  },
  {
    question: "How do you calculate capacitance in a vacuum tube?",
    answer: "Interelectrode capacitances calculated from geometry (e.g., C_gk between grid and cathode)."
  },
  {
    question: "What is the capacitance of a Tesla coil?",
    answer: "Top load capacitance C ≈ 4πε₀R(0.96 + 1.28R/h), where R is toroid radius, h is height above ground."
  },
  {
    question: "How do you calculate capacitance in a MEMS device?",
    answer: "For parallel plates: Standard formula with adjustments for movable plates and squeeze film damping effects."
  },
  {
    question: "What is the capacitance of a lightning bolt?",
    answer: "Channel capacitance ~10-100pF/m, but total capacitance depends on cloud-to-ground geometry."
  },
  {
    question: "How do you calculate capacitance in a quantum dot?",
    answer: "C = e²/ΔE, where ΔE is energy level spacing (single-electron charging effects dominate)."
  },
  {
    question: "What is the capacitance of a human heart?",
    answer: "Approximately 50-100pF between internal tissues and skin surface (ECG measurements)."
  },
  {
    question: "How do you calculate capacitance in a plasma?",
    answer: "Debye shielding creates effective capacitance: C ≈ 4πε₀λ_D for sphere of Debye length λ_D radius."
  },
  {
    question: "What is the capacitance of a graphene sheet?",
    answer: "Quantum capacitance (~1-10μF/cm²) competes with electrostatic capacitance in 2D materials."
  },
  {
    question: "How do you calculate capacitance in a vacuum capacitor?",
    answer: "Standard formulas apply with εᵣ = 1, but breakdown voltage and edge effects become critical."
  },
  {
    question: "What is the capacitance of a submarine cable?",
    answer: "Typically 0.1-0.5μF/km depending on insulation thickness and dielectric properties."
  },
  {
    question: "How do you calculate capacitance in a Josephson junction?",
    answer: "Geometric capacitance plus quantum contributions: C = εA/d + C_q where C_q depends on junction parameters."
  },
  {
    question: "What is the capacitance of the human eye?",
    answer: "Approximately 5-10pF between cornea and retina (relevant for electrical stimulation studies)."
  },
  {
    question: "How do you calculate capacitance in a particle detector?",
    answer: "Strip or pixel detectors: C ≈ ε₀εᵣA/d + fringe terms, minimized for low noise operation."
  },
  {
    question: "What is the capacitance of a satellite?",
    answer: "10-100nF depending on size and solar panel configuration (important for charging/discharging in space plasma)."
  },
  {
    question: "How do you calculate capacitance in a metamaterial?",
    answer: "Effective medium theory gives ε_eff, then standard formulas with ε₀ε_eff for unit cell dimensions."
  },
  {
    question: "What is the capacitance of a tree?",
    answer: "Approximately 1-10nF depending on height and moisture content (relevant to lightning studies)."
  }
];