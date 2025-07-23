export const pendulumcalculatorFAQs = [
  {
    question: "What is a Pendulum Calculator?",
    answer: "A Pendulum Calculator computes various properties of pendulums, such as period, frequency, length, and gravitational acceleration, based on given inputs."
  },
  {
    question: "What types of pendulums can this calculator handle?",
    answer: "It can handle simple pendulums (massless string with a point mass) and sometimes physical pendulums (real objects with mass distribution)."
  },
  {
    question: "What is the formula for the period of a simple pendulum?",
    answer: "T = 2π√(L/g), where T is the period, L is the length, and g is gravitational acceleration (9.81 m/s² on Earth)."
  },
  {
    question: "What units should I use for pendulum length?",
    answer: "Meters (m) are preferred for SI units, but the calculator may support other units like centimeters or feet."
  },
  {
    question: "Does the calculator account for air resistance?",
    answer: "No, basic pendulum calculators assume ideal conditions without air resistance or friction."
  },
  {
    question: "How does amplitude affect the pendulum's period?",
    answer: "For small angles (<15°), amplitude has negligible effect. For larger angles, corrections are needed (not always included in basic calculators)."
  },
  {
    question: "Can the calculator determine pendulum length from period?",
    answer: "Yes, by rearranging the period formula: L = g(T/2π)²."
  },
  {
    question: "What is the small-angle approximation?",
    answer: "The assumption that sinθ ≈ θ (in radians) for angles <15°, which simplifies calculations."
  },
  {
    question: "How does gravity affect a pendulum?",
    answer: "Greater gravitational acceleration (g) decreases the period (pendulum swings faster). On the Moon, a pendulum would swing slower."
  },
  {
    question: "Can the calculator work for pendulums on other planets?",
    answer: "Yes, if you input the correct gravitational acceleration for that celestial body."
  },
  {
    question: "What is a physical pendulum?",
    answer: "A real pendulum where mass is distributed (not a point mass), requiring moment of inertia in calculations."
  },
  {
    question: "How do I calculate the period of a physical pendulum?",
    answer: "T = 2π√(I/mgd), where I is moment of inertia, d is distance from pivot to center of mass."
  },
  {
    question: "Does the calculator support torsion pendulums?",
    answer: "Basic calculators typically don't, but advanced versions might include torsional oscillation calculations."
  },
  {
    question: "What is the frequency of a pendulum?",
    answer: "f = 1/T (Hz), where T is the period. Some calculators may output frequency directly."
  },
  {
    question: "How do I calculate angular frequency (ω)?",
    answer: "ω = √(g/L) for simple pendulums, or ω = 2πf where f is frequency."
  },
  {
    question: "Can the calculator determine maximum velocity?",
    answer: "Some advanced calculators may compute v_max = √(2gL(1-cosθ₀)), where θ₀ is initial angle."
  },
  {
    question: "How does mass affect a pendulum's period?",
    answer: "For simple pendulums, mass doesn't affect period. For physical pendulums, mass distribution matters."
  },
  {
    question: "What is a seconds pendulum?",
    answer: "A pendulum with a 2-second period (1 second each way), about 0.994m long on Earth."
  },
  {
    question: "Can the calculator help design a clock pendulum?",
    answer: "Yes, by calculating the required length for a desired period (e.g., 2s for a seconds pendulum)."
  },
  {
    question: "How accurate are pendulum calculations?",
    answer: "For small angles and ideal conditions, very accurate. Real-world factors reduce accuracy."
  },
  {
    question: "What is damping and does the calculator include it?",
    answer: "Damping is energy loss (e.g., from air resistance). Basic calculators ignore damping."
  },
  {
    question: "How do I calculate energy in a pendulum system?",
    answer: "Total mechanical energy = mgh_max (h_max at highest point). Some calculators may include energy."
  },
  {
    question: "What is the restoring force in a pendulum?",
    answer: "F = -mg sinθ ≈ -mgθ for small angles, directed toward equilibrium."
  },
  {
    question: "Can the calculator handle conical pendulums?",
    answer: "Most basic calculators don't, as conical pendulums involve circular motion calculations."
  },
  {
    question: "How does string stiffness affect calculations?",
    answer: "Basic calculators assume a massless, perfectly flexible string. Real strings require advanced models."
  },
  {
    question: "What is the difference between simple and compound pendulums?",
    answer: "Simple pendulums assume point mass; compound (physical) pendulums account for mass distribution."
  },
  {
    question: "Can the calculator determine the center of oscillation?",
    answer: "For physical pendulums, some calculators may find the equivalent simple pendulum length."
  },
  {
    question: "How do I measure pendulum length accurately?",
    answer: "Measure from the pivot point to the center of mass of the bob."
  },
  {
    question: "What is the Q factor of a pendulum?",
    answer: "A measure of energy loss (damping). Q = 2π × (energy stored/energy lost per cycle). Rarely in basic calculators."
  },
  {
    question: "Can the calculator analyze coupled pendulums?",
    answer: "No, coupled pendulums require solving systems of differential equations beyond basic calculators."
  },
  {
    question: "How does temperature affect pendulum calculations?",
    answer: "Temperature changes can alter length (thermal expansion) and air density. Not typically accounted for."
  },
  {
    question: "What is the Lagrangian for a pendulum?",
    answer: "L = T - V = ½mL²θ̇² - mgL(1-cosθ). Advanced calculators might use this formalism."
  },
  {
    question: "Can the calculator solve for initial angle?",
    answer: "Some may calculate maximum angle from other parameters, but period is angle-independent for small angles."
  },
  {
    question: "How do I calculate tension in the string?",
    answer: "T = mg cosθ + mv²/L at any point. Advanced calculators might include this."
  },
  {
    question: "What is chaotic behavior in pendulums?",
    answer: "Complex motion at large angles/driving forces. Not modeled by basic calculators."
  },
  {
    question: "Can the calculator handle magnetic pendulums?",
    answer: "No, magnetic pendulums involve additional force interactions beyond gravity."
  },
  {
    question: "How does the calculator handle non-uniform gravity?",
    answer: "It assumes constant gravitational acceleration. Variations (e.g., with altitude) require manual adjustment."
  },
  {
    question: "What is a Foucault pendulum?",
    answer: "A pendulum demonstrating Earth's rotation. Its calculations involve Coriolis effects, not in basic calculators."
  },
  {
    question: "Can the calculator determine the equivalent simple pendulum length?",
    answer: "For physical pendulums, some may calculate L_eq = I/md, where I is moment of inertia."
  },
  {
    question: "How do I calculate the phase space of a pendulum?",
    answer: "This advanced concept (plotting θ vs θ̇) is beyond basic calculator capabilities."
  },
  {
    question: "What is the difference between linear and nonlinear pendulum models?",
    answer: "Linear uses small-angle approximation; nonlinear handles large angles with elliptic integrals. Basic calculators use linear."
  },
  {
    question: "Can the calculator analyze double pendulums?",
    answer: "No, double pendulums exhibit chaotic motion requiring numerical solutions."
  },
  {
    question: "How do I account for the mass of the string?",
    answer: "This requires treating it as a physical pendulum with distributed mass - not in basic calculators."
  },
  {
    question: "What is the history of pendulum calculations?",
    answer: "Pendulums were crucial in early physics (Galileo, Huygens) and timekeeping development."
  },
  {
    question: "Can the calculator help with pendulum harmonicity?",
    answer: "It can show how period constancy breaks down at large angles, demonstrating anharmonicity."
  },
  {
    question: "How do I calculate the maximum angle from energy?",
    answer: "θ_max = arccos(1 - E/mgL), where E is total energy. Some calculators may include this."
  },
  {
    question: "What practical applications use pendulum calculations?",
    answer: "Clocks, seismometers, gravity measurements, and educational demonstrations."
  },
  {
    question: "How does the calculator handle relativistic effects?",
    answer: "It ignores them, as pendulum speeds are non-relativistic in normal conditions."
  },
  {
    question: "Can the calculator determine local gravity from pendulum measurements?",
    answer: "Yes, by rearranging: g = 4π²L/T², useful for experimental gravity determination."
  },
  {
    question: "What common mistakes should I avoid with pendulum calculations?",
    answer: "Using large angles without correction, ignoring string mass when significant, unit inconsistencies, and forgetting to square the period in length calculations."
  }
];