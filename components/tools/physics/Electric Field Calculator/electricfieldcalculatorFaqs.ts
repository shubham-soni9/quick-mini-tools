export const electricfieldcalculatorFAQs = [
  {
    question: "What is an electric field calculator?",
    answer: "A tool that computes electric field strength (E) based on charge configurations, voltages, or current distributions using fundamental electromagnetic equations."
  },
  {
    question: "What is the basic formula for electric field from a point charge?",
    answer: "E = kQ/r² (vector form: **E** = (kQ/r²)**r̂**) where k=9×10⁹ N·m²/C², Q is charge, r is distance from charge."
  },
  {
    question: "How do you calculate electric field between parallel plates?",
    answer: "E = V/d where V is voltage and d is plate separation (uniform field approximation, neglecting edge effects)."
  },
  {
    question: "What are the units of electric field?",
    answer: "Newtons per Coulomb (N/C) or Volts per meter (V/m) - 1 N/C = 1 V/m."
  },
  {
    question: "How do you calculate electric field from multiple point charges?",
    answer: "Vector sum of individual fields: **E** = Σ(kQ_i/r_i²)**r̂**_i (superposition principle)."
  },
  {
    question: "What is the electric field inside a conductor?",
    answer: "Zero in electrostatic equilibrium (charges redistribute to cancel any internal field)."
  },
  {
    question: "How do you calculate electric field from a line of charge?",
    answer: "E = λ/(2πε₀r) for infinite line, where λ is linear charge density (C/m), r is perpendicular distance."
  },
  {
    question: "What is the electric field inside a capacitor?",
    answer: "E = σ/ε₀ = Q/(Aε₀) where σ is surface charge density, A is plate area (for parallel plates)."
  },
  {
    question: "How do you calculate electric field from a charged ring?",
    answer: "On axis: E = kQz/(z² + R²)^(3/2) where z is axial distance, R is ring radius."
  },
  {
    question: "What is the electric field at the surface of a conductor?",
    answer: "E = σ/ε₀ where σ is local surface charge density (always perpendicular to surface)."
  },
  {
    question: "How do you calculate electric field from a dipole?",
    answer: "On axis: E ≈ 2kp/r³ (far field), where p=qd is dipole moment. Perpendicular bisector: E ≈ kp/r³."
  },
  {
    question: "What is the permittivity of free space (ε₀)?",
    answer: "ε₀ ≈ 8.854×10⁻¹² C²/(N·m²) - appears in Coulomb's law and capacitor equations."
  },
  {
    question: "How do you calculate electric field in a dielectric material?",
    answer: "E = E₀/εᵣ where E₀ is field without dielectric, εᵣ is relative permittivity of the material."
  },
  {
    question: "What is the electric field of an infinite plane?",
    answer: "E = σ/(2ε₀) for single plane, σ/ε₀ between two oppositely charged planes."
  },
  {
    question: "How do you calculate electric field from a charged disk?",
    answer: "On axis: E = (σ/2ε₀)[1 - z/√(z² + R²)] where R is disk radius, z is axial distance."
  },
  {
    question: "What is the electric field inside a uniformly charged sphere?",
    answer: "E = (kQr)/R³ where R is sphere radius, r is distance from center (r ≤ R)."
  },
  {
    question: "How do you calculate electric field from a current-carrying wire?",
    answer: "Moving charges create B-field, but static E-field is zero for neutral wire (unless excess charge present)."
  },
  {
    question: "What is the electric field in a plasma?",
    answer: "Governed by Poisson's equation ∇·E = ρ/ε₀, with ρ from electron/ion distributions (Debye shielding effects)."
  },
  {
    question: "How do you calculate electric field from potential?",
    answer: "E = -∇V (negative gradient of potential), or E_x = -dV/dx in one dimension."
  },
  {
    question: "What is the electric field near a sharp conductor tip?",
    answer: "E ≈ V/r where r is tip radius (very high fields due to small r - basis for lightning rods)."
  },
  {
    question: "How do you calculate electric field of a charged cylinder?",
    answer: "Outside: E = λ/(2πε₀r) like line charge. Inside conducting cylinder: E=0. Inside insulating cylinder: E = (λr)/(2πε₀R²)."
  },
  {
    question: "What is the electric field in a p-n junction?",
    answer: "E = -dV/dx ≈ (V_bi - V)/W where V_bi is built-in potential, W is depletion width, V is applied bias."
  },
  {
    question: "How do you calculate electric field from surface potential?",
    answer: "E = -ΔV/Δz for uniform field, or solve Poisson's equation for complex distributions."
  },
  {
    question: "What is the electric field in a thundercloud?",
    answer: "Typically 1-10 kV/cm (breakdown field of air is ~30 kV/cm at STP)."
  },
  {
    question: "How do you calculate electric field of a spherical shell?",
    answer: "Inside (r<R): E=0. Outside (r>R): E=kQ/r² like point charge (shell theorem)."
  },
  {
    question: "What is the electric field in a vacuum tube?",
    answer: "E ≈ V/d between cathode-anode, modified by space charge effects from emitted electrons."
  },
  {
    question: "How do you calculate electric field at a dielectric boundary?",
    answer: "Tangential E continuous (E_t1=E_t2), normal D continuous (ε₁E_n1=ε₂E_n2) - boundary conditions."
  },
  {
    question: "What is the electric field in a parallel wire transmission line?",
    answer: "E = λ/(πε₀r) between wires (cylindrical coordinates), where λ is line charge density."
  },
  {
    question: "How do you calculate electric field from polarization?",
    answer: "E_pol = -P/ε₀ in uniformly polarized material, where P is polarization vector."
  },
  {
    question: "What is the electric field in a Hall effect sensor?",
    answer: "E_H = v_d×B = (I×B)/(nqA) where v_d is drift velocity, n is charge carrier density."
  },
  {
    question: "How do you calculate electric field of a quadrupole?",
    answer: "E ∝ 1/r⁴ falloff (faster than dipole), with angular dependence from charge arrangement."
  },
  {
    question: "What is the electric field in a cathode ray tube?",
    answer: "E ≈ V_accel/d over 1-30 kV acceleration potential (deflection fields are perpendicular)."
  },
  {
    question: "How do you calculate electric field in a coaxial cable?",
    answer: "E = λ/(2πε₀r) between conductors (a<r<b), where λ is charge per unit length."
  },
  {
    question: "What is the electric field in a neuron membrane?",
    answer: "~10⁷ V/m (resting potential ~70 mV across ~7 nm membrane thickness)."
  },
  {
    question: "How do you calculate electric field from an electron cloud?",
    answer: "Solve Poisson's equation ∇²φ = -ρ/ε₀ where ρ is charge density distribution."
  },
  {
    question: "What is the electric field in a Van de Graaff generator?",
    answer: "At breakdown: E ≈ 30 kV/cm near the dome surface (depends on humidity and pressure)."
  },
  {
    question: "How do you calculate electric field of a charged ellipsoid?",
    answer: "Use ellipsoidal coordinates - field varies with principal axes (special cases: sphere, disk, rod)."
  },
  {
    question: "What is the electric field in a mass spectrometer?",
    answer: "E = ΔV/Δx in acceleration region (typically 1-10 kV/cm for ion separation)."
  },
  {
    question: "How do you calculate electric field from a polarized molecule?",
    answer: "E_dipole ≈ (3(p·r̂)r̂ - p)/(4πε₀r³) for field at position r from dipole p."
  },
  {
    question: "What is the electric field in a piezoelectric material?",
    answer: "E = g×T where g is piezoelectric voltage coefficient, T is mechanical stress."
  },
  {
    question: "How do you calculate electric field in a semiconductor?",
    answer: "E = (1/q)dE_c/dx from conduction band gradient, or from Poisson equation with doping profile."
  },
  {
    question: "What is the electric field in a tokamak plasma?",
    answer: "Poloidal field ~1-10 V/m for current drive, with complex toroidal geometry effects."
  },
  {
    question: "How do you calculate electric field from a charged parabola?",
    answer: "Use parabolic coordinates - field strongest at focus (applied in reflector antenna design)."
  },
  {
    question: "What is the electric field in an electrolytic cell?",
    answer: "E ≈ ΔV/L between electrodes, modified by double layer effects near surfaces."
  },
  {
    question: "How do you calculate electric field of a charged torus?",
    answer: "Complex potential theory solution - strongest field at inner radius (applications in accelerator physics)."
  },
  {
    question: "What is the electric field in a microwave cavity?",
    answer: "Standing wave solutions to ∇²E + ω²μεE = 0 - mode-dependent patterns (e.g., TE₁₀ in rectangular waveguide)."
  },
  {
    question: "How do you calculate electric field from image charges?",
    answer: "For conductors: E_total = E_actual + E_image where image charge mirrors geometry (method of images)."
  },
  {
    question: "What is the electric field in a quantum dot?",
    answer: "E ≈ ΔV/L (L ~1-10 nm) with quantum confinement modifying classical behavior."
  },
  {
    question: "How do you calculate electric field in a ferroelectric material?",
    answer: "E = (D-P)/ε₀ where D is displacement field, P is spontaneous polarization (hysteresis effects)."
  }
];