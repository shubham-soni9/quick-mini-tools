export const electricPotentialCalculatorFAQs = [
  {
    question: "What is electric potential?",
    answer: "Electric potential (voltage) is the amount of electric potential energy per unit charge at a point in an electric field, measured in volts (V)."
  },
  {
    question: "How is electric potential calculated for a point charge?",
    answer: "V = kQ/r, where V is potential, k is Coulomb's constant (8.99×10⁹ N·m²/C²), Q is charge, and r is distance from the charge."
  },
  {
    question: "What's the difference between electric potential and electric potential energy?",
    answer: "Potential is energy per charge (V = U/q). Potential energy (U) depends on both the field and test charge, while potential depends only on the source charges."
  },
  {
    question: "How do I calculate electric potential from an electric field?",
    answer: "V = -∫E·dl (line integral of electric field along a path). For uniform fields: ΔV = -Ed, where d is distance in field direction."
  },
  {
    question: "What is the electric potential due to multiple point charges?",
    answer: "Sum the potentials from each charge: V_total = kΣ(qᵢ/rᵢ). Potential is a scalar, so simple addition works (no vector components needed)."
  },
  {
    question: "How is electric potential related to work?",
    answer: "Work done moving charge q through potential difference ΔV is W = qΔV. 1 electron-volt (eV) = work to move 1e through 1V = 1.6×10⁻¹⁹ J."
  },
  {
    question: "What is the potential at infinity in calculations?",
    answer: "By convention, potential is zero at infinity for localized charge distributions. This reference point makes potential calculations meaningful."
  },
  {
    question: "How do I calculate equipotential surfaces?",
    answer: "Surfaces where V is constant. For point charge: concentric spheres. For dipole: more complex surfaces perpendicular to field lines."
  },
  {
    question: "What is the electric potential inside a conductor?",
    answer: "Constant throughout (equipotential). No potential difference means no electric field inside static conductors."
  },
  {
    question: "How is potential calculated for continuous charge distributions?",
    answer: "Integrate dV = kdq/r over the distribution. For line charge: V = k∫λdl/r. Surface charge: V = k∫σdA/r. Volume charge: V = k∫ρdV/r."
  },
  {
    question: "What is the potential of a charged sphere?",
    answer: "Outside: V = kQ/r (like point charge). Inside conducting sphere: constant V = kQ/R. Inside insulating sphere: V = kQ(3R²-r²)/(2R³)."
  },
  {
    question: "How does electric potential relate to capacitance?",
    answer: "C = Q/ΔV. Capacitance measures how much charge a system stores per volt of potential difference between conductors."
  },
  {
    question: "What is the potential difference in a uniform electric field?",
    answer: "ΔV = -Ed, where E is field strength and d is displacement parallel to field. Moving along equipotentials gives ΔV = 0."
  },
  {
    question: "How do I calculate potential energy from electric potential?",
    answer: "U = qV. For multiple charges: U = ½ΣqᵢVᵢ (factor of ½ avoids double-counting pairwise interactions)."
  },
  {
    question: "What is the electric potential of an electric dipole?",
    answer: "V = kp·r̂/r² (far field), where p is dipole moment (qd), r̂ is unit vector from dipole center, and r >> d (dipole separation)."
  },
  {
    question: "How is potential calculated for parallel plates?",
    answer: "Between plates: ΔV = Ed, where E = σ/ε₀ (σ is surface charge density, ε₀ is permittivity). Outside: potential falls off rapidly."
  },
  {
    question: "What is the potential at the midpoint between two equal charges?",
    answer: "For same-sign charges: V = 2kQ/r (add potentials). For opposite charges: V = 0 (equal and opposite potentials cancel)."
  },
  {
    question: "How does grounding affect electric potential?",
    answer: "Grounding sets V = 0 at that point. All potentials are then measured relative to ground potential."
  },
  {
    question: "What is the potential energy of a charge system?",
    answer: "Work needed to assemble the configuration: U = kΣ(qᵢqⱼ)/rᵢⱼ for all pairs (i<j). For continuous distributions: U = ½∫ρVdV."
  },
  {
    question: "How is potential calculated for a ring of charge?",
    answer: "On axis: V = kQ/√(z²+R²), where Q is total charge, R is ring radius, z is axial distance. Off-axis requires numerical integration."
  },
  {
    question: "What is the potential of an infinite line of charge?",
    answer: "V = -2kλln(r/r₀), where λ is linear charge density, r is distance, r₀ is arbitrary reference distance (potential diverges at ∞)."
  },
  {
    question: "How do I find electric field from potential?",
    answer: "E = -∇V (negative gradient of V). In 1D: E = -dV/dx. In 3D: E_x = -∂V/∂x, etc. Field lines point downhill on potential surfaces."
  },
  {
    question: "What is the potential of an infinite plane of charge?",
    answer: "V = -σ|z|/(2ε₀) + C, where σ is surface charge density, z is perpendicular distance, C is integration constant (potential diverges with distance)."
  },
  {
    question: "How is potential calculated for a charged disk?",
    answer: "On axis: V = 2πkσ(√(z²+R²) - |z|), where σ is surface charge density, R is disk radius, z is axial distance."
  },
  {
    question: "What is the potential inside a capacitor?",
    answer: "Between plates: varies linearly from V at one plate to 0 at the other (ΔV = Q/C). Outside: approximately zero for parallel plate capacitors."
  },
  {
    question: "How does potential vary in a circuit?",
    answer: "Drops across resistors (V=IR), constant along ideal wires. Battery increases potential by its emf. Kirchhoff's rules govern potential changes."
  },
  {
    question: "What is the potential of a spherical shell?",
    answer: "Outside: V = kQ/r. On surface: V = kQ/R. Inside: same as surface (constant for conductors, varies for insulators with internal charge)."
  },
  {
    question: "How is potential calculated for a charged cylinder?",
    answer: "Outside: V = -2kλln(r/r₀) (like line charge). Inside depends on charge distribution - constant for conducting cylinder with surface charge."
  },
  {
    question: "What is the potential energy of an electron in an atom?",
    answer: "U = -ke²/r (hydrogen atom), where e is electron charge, r is orbital radius. Negative because bound states have lower energy than free electrons."
  },
  {
    question: "How does potential behave at sharp conductors?",
    answer: "Potential remains constant (conductors are equipotentials), but electric field and surface charge density are highest at sharp points."
  },
  {
    question: "What is the potential of a quadrupole?",
    answer: "V ≈ k(Qr² + D·r̂)/r³ far away, where Q is quadrupole moment tensor and D is dipole moment (if present). Falls off faster than dipole potential."
  },
  {
    question: "How is potential calculated in dielectric materials?",
    answer: "Modified by relative permittivity κ: V = V₀/κ. Polarization creates bound charges that alter the potential distribution."
  },
  {
    question: "What is the potential at a conductor-dielectric boundary?",
    answer: "Potential is continuous across boundary. Normal E field discontinuous by factor of κ (relative permittivity)."
  },
  {
    question: "How does potential vary in a plasma?",
    answer: "Plasmas tend toward quasi-neutrality, creating complex potential distributions. Debye shielding makes potentials fall exponentially over Debye length."
  },
  {
    question: "What is the potential of a charged ellipsoid?",
    answer: "Outside: complex expression involving elliptic integrals. Special cases: sphere (r⁻¹), needle (lnr/r), disk (tan⁻¹(√(R²/ρ²-1))/ρ)."
  },
  {
    question: "How is potential calculated in electrochemical cells?",
    answer: "Nernst equation gives potential difference: E = E° - (RT/nF)lnQ, where Q is reaction quotient, n is electrons transferred."
  },
  {
    question: "What is the potential inside a p-n junction?",
    answer: "Built-in potential V_bi ≈ (kT/e)ln(NₐN_d/nᵢ²), where Nₐ,N_d are doping concentrations, nᵢ is intrinsic carrier density."
  },
  {
    question: "How does potential behave in superconductors?",
    answer: "Perfect conductors maintain constant potential throughout. Magnetic flux quantization creates periodic potential variations in type-II superconductors."
  },
  {
    question: "What is the potential of a charged torus?",
    answer: "Complex calculation requiring elliptic integrals or numerical methods. Approximations exist for large/small aspect ratios."
  },
  {
    question: "How is potential calculated in molecular systems?",
    answer: "Quantum mechanical methods solve for electrostatic potential from electron clouds and nuclei. Often visualized as isopotential surfaces."
  },
  {
    question: "What is the potential near a lightning rod?",
    answer: "Follows conductor potential until breakdown. During discharge, potential gradient becomes extremely steep near the tip."
  },
  {
    question: "How does potential vary in the Van de Graaff generator?",
    answer: "High potential builds on the dome (MV range). Potential falls off roughly as 1/r outside, constant inside the conducting dome."
  },
  {
    question: "What is the potential of a charged fractal?",
    answer: "Depends on fractal dimension. Complex distributions create intricate potential landscapes, often requiring numerical computation."
  },
  {
    question: "How is potential calculated in semiconductor devices?",
    answer: "Solve Poisson's equation ∇²V = -ρ/ε with appropriate boundary conditions and charge distributions (doping profiles, etc.)."
  },
  {
    question: "What is the potential inside a Faraday cage?",
    answer: "Constant throughout (same as cage potential). External fields create surface charges that cancel fields inside."
  },
  {
    question: "How does potential behave in atmospheric electricity?",
    answer: "Potential increases with altitude (~100 V/m near surface). Thunderstorms create large potential differences (100s of MV) in the atmosphere."
  }
];