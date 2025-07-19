export const resistancecalculatorFAQs = [
  {
    question: "What is a Resistance Calculator?",
    answer: "A tool that calculates electrical resistance using Ohm's Law or material properties, helping design and analyze circuits."
  },
  {
    question: "What is the basic formula for resistance?",
    answer: "R = V/I (Ohm's Law), where R is resistance (ohms), V is voltage (volts), and I is current (amps)."
  },
  {
    question: "How do I calculate resistance using resistivity?",
    answer: "R = ρL/A, where ρ is resistivity (Ω·m), L is length (m), and A is cross-sectional area (m²)."
  },
  {
    question: "What are the units of resistance?",
    answer: "Ohms (Ω), with common prefixes: kΩ (kiloohms), MΩ (megaohms), mΩ (milliohms)."
  },
  {
    question: "How do I calculate total resistance in series?",
    answer: "R_total = R₁ + R₂ + ... + Rₙ (sum of all individual resistances)."
  },
  {
    question: "How do I calculate total resistance in parallel?",
    answer: "1/R_total = 1/R₁ + 1/R₂ + ... + 1/Rₙ (reciprocal sum of resistances)."
  },
  {
    question: "What is the resistance of a short circuit?",
    answer: "Theoretically 0Ω (but real wires have small resistance). Causes extremely high current flow."
  },
  {
    question: "What is the resistance of an open circuit?",
    answer: "Theoretically infinite Ω (no current can flow)."
  },
  {
    question: "How does temperature affect resistance?",
    answer: "For most metals: R increases with temperature (positive temp coefficient). For semiconductors: R decreases."
  },
  {
    question: "What's the resistance of copper wire?",
    answer: "Example: 1mm diameter, 1m length ≈ 0.021Ω (ρ_copper = 1.68×10⁻⁸ Ω·m)."
  },
  {
    question: "How do I calculate wire gauge resistance?",
    answer: "Use AWG tables or R = ρL/A. Thicker wires (lower AWG #) have less resistance."
  },
  {
    question: "What's the resistance of a 1kΩ resistor with 5V across it?",
    answer: "Still 1kΩ (resistance is property of component), but current would be I = V/R = 5mA."
  },
  {
    question: "How do I calculate equivalent resistance for complex networks?",
    answer: "Use series/parallel rules step-by-step or apply Kirchhoff's laws for mesh analysis."
  },
  {
    question: "What's the resistance of human skin?",
    answer: "Dry skin: ~100kΩ-1MΩ. Wet skin: ~1kΩ. Varies greatly with conditions."
  },
  {
    question: "How do I calculate resistor power dissipation?",
    answer: "P = I²R or P = V²/R. Ensure resistor wattage rating exceeds this value."
  },
  {
    question: "What's the resistance of a 10W, 12V light bulb?",
    answer: "R = V²/P = (12²)/10 = 14.4Ω when hot (filament resistance increases with temperature)."
  },
  {
    question: "How does frequency affect resistance?",
    answer: "In DC: pure R. In AC: impedance (Z) includes reactance. For resistors alone, R ≈ Z at all frequencies."
  },
  {
    question: "What's the resistance of a silicon diode?",
    answer: "Forward bias: ~0.7V drop (dynamic resistance depends on current). Reverse bias: near-infinite resistance."
  },
  {
    question: "How do I calculate resistance for PCB traces?",
    answer: "R = ρL/(t×w), where t is trace thickness and w is width. Account for copper weight (e.g., 1oz = 35µm)."
  },
  {
    question: "What's the resistance of a 100m ethernet cable?",
    answer: "Cat5e: ~9-10Ω per 100m (per conductor). Total loop resistance (2 wires) ~20Ω."
  },
  {
    question: "How do I calculate thermistor resistance?",
    answer: "Use Steinhart-Hart equation: 1/T = A + B·ln(R) + C·(ln(R))³, where T is temperature (K)."
  },
  {
    question: "What's the resistance of a lightning bolt?",
    answer: "Approx. 1-10Ω (very low despite high voltage due to ionized air's conductivity)."
  },
  {
    question: "How do I calculate shunt resistor value?",
    answer: "R_shunt = V_measurement_max / I_max (e.g., for 50A current sensing with 50mV output: 1mΩ)."
  },
  {
    question: "What's the resistance of seawater?",
    answer: "~0.2Ω·m resistivity (varies with salinity). A 1m³ cube would have ~0.2Ω face-to-face resistance."
  },
  {
    question: "How do I calculate termination resistor value?",
    answer: "Match cable characteristic impedance (e.g., 50Ω for RF, 120Ω for RS485, 100Ω for Ethernet)."
  },
  {
    question: "What's the resistance of a graphite pencil lead?",
    answer: "6B lead (soft): ~5-10Ω/cm. H lead (hard): ~20-50Ω/cm. Depends on thickness and pressure."
  },
  {
    question: "How do I calculate resistance in a strain gauge?",
    answer: "ΔR/R = G·ε, where G is gauge factor (~2) and ε is strain (ΔL/L)."
  },
  {
    question: "What's the resistance of Earth's ground?",
    answer: "Ideal: 0Ω. Real: <5Ω for electrical systems, but soil resistance varies (10-1000Ω·m)."
  },
  {
    question: "How do I calculate resistance for heating elements?",
    answer: "R = V²/P (e.g., 120V, 1500W heater: R ≈ 9.6Ω). Consider temperature coefficient."
  },
  {
    question: "What's the resistance of a MOSFET when on?",
    answer: "R_DS(on): Power MOSFETs ~0.001-0.1Ω. Small-signal MOSFETs ~0.1-10Ω. Check datasheet."
  },
  {
    question: "How do I calculate resistance of a conductive sphere?",
    answer: "R = ρ/(4πr), where r is radius. Current flows radially from surface to infinity."
  },
  {
    question: "What's the resistance of a car battery?",
    answer: "Internal R ≈ 0.01-0.05Ω (new) to 0.1Ω+ (worn). Measured by voltage drop under load."
  },
  {
    question: "How do I calculate resistance for ESD protection?",
    answer: "Typical discharge path uses 1MΩ series resistor to limit current to safe levels (~0.3mA at 300V)."
  },
  {
    question: "What's the resistance of a vacuum?",
    answer: "Perfect vacuum: infinite Ω. Partial vacuum: depends on residual gas ionization (extremely high R)."
  },
  {
    question: "How do I calculate contact resistance?",
    answer: "Empirical measurement needed. Depends on materials, pressure, and surface cleanliness (often 0.1-100mΩ)."
  },
  {
    question: "What's the resistance of a solar panel?",
    answer: "Varies with illumination. Dark: ~infinite Ω. At max power point: V_MPP/I_MPP (e.g., 36-cell panel ≈ 5-10Ω)."
  },
  {
    question: "How do I calculate resistance of a coaxial cable?",
    answer: "R = ρL/(π(r₂²-r₁²)), where r₂ is outer radius, r₁ is inner. But characteristic impedance is more critical."
  },
  {
    question: "What's the resistance of a human body?",
    answer: "Internal (hand-to-foot): ~300-1000Ω. Highly dependent on current path and skin condition."
  },
  {
    question: "How do I calculate resistance in a Wheatstone bridge?",
    answer: "At balance: R₁/R₂ = R₃/R₄. Used for precise measurements of unknown resistors."
  },
  {
    question: "What's the resistance of a superconductor?",
    answer: "0Ω (below critical temperature). No voltage drop regardless of current."
  },
  {
    question: "How do I calculate resistance for LED current limiting?",
    answer: "R = (V_source - V_LED)/I_LED (e.g., 5V supply, 2V LED, 20mA: R = (5-2)/0.02 = 150Ω)."
  },
  {
    question: "What's the resistance of a fuse?",
    answer: "Small: <0.1Ω for high-current fuses. Measurable resistance increase indicates wear."
  },
  {
    question: "How do I calculate resistance in a multilayer PCB?",
    answer: "Account for via resistance and parallel paths. Use field solvers for complex geometries."
  },
  {
    question: "What's the resistance of a potentiometer?",
    answer: "Total R is marked value (e.g., 10kΩ). Wiper divides this into two variable resistances (R1 + R2 = R_total)."
  },
  {
    question: "How do I calculate resistance of a busbar?",
    answer: "R = ρL/A, where A is cross-section (thickness × width). Example: 1m copper bar 10×100mm ≈ 0.017mΩ."
  },
  {
    question: "What's the resistance of an incandescent bulb when cold?",
    answer: "Much lower than operating R (tungsten's α ≈ 0.0045/°C). Example: 60W/120V bulb: cold R ≈ 20Ω vs hot 240Ω."
  },
  {
    question: "How do I calculate resistance for a voltage divider?",
    answer: "Choose R1 and R2 such that V_out = V_in × R2/(R1+R2). Consider current draw and load effects."
  },
  {
    question: "What's the resistance of a capacitor?",
    answer: "DC: infinite Ω (after charging). AC: capacitive reactance X_C = 1/(2πfC) dominates."
  },
  {
    question: "How do I calculate resistance of a battery pack?",
    answer: "For series: R_total = n×R_cell. Parallel: R_total = R_cell/n. Includes interconnections."
  },
  {
    question: "What's the resistance of a relay contact?",
    answer: "Good contacts: <50mΩ. Worn contacts: >100mΩ. Measure under load with voltage drop test."
  },
  {
    question: "How do I calculate resistance for a current sense resistor?",
    answer: "R = V_drop_desired/I_max (e.g., 100mV at 10A → 10mΩ). Ensure power rating ≥ I²R."
  }
];