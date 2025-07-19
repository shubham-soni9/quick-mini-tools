export const hooksLawCalculatorFAQs = [
  {
    question: "What is a Hooke's Law calculator?",
    answer: "A tool that calculates spring force (F), displacement (x), or spring constant (k) using the formula F = -kx."
  },
  {
    question: "What is Hooke's Law?",
    answer: "The principle that the force needed to extend/compress a spring is proportional to the displacement (F = -kx), valid within the elastic limit."
  },
  {
    question: "What are the units of spring constant (k)?",
    answer: "Newtons per meter (N/m) in SI units, or pounds-force per inch (lbf/in) in imperial units."
  },
  {
    question: "How do you calculate spring force?",
    answer: "F = -kx, where x is displacement from equilibrium (negative sign indicates restoring force direction)."
  },
  {
    question: "What is the elastic limit?",
    answer: "The maximum stress a material can withstand without permanent deformation - Hooke's Law only applies below this limit."
  },
  {
    question: "How do you find the spring constant experimentally?",
    answer: "Measure displacement (x) under known weights (F), then k = F/x from the slope of the force-displacement graph."
  },
  {
    question: "What is typical spring constant range for car suspensions?",
    answer: "15-30 N/mm (15,000-30,000 N/m) for passenger vehicles, varying by vehicle weight and design."
  },
  {
    question: "How does spring length affect the spring constant?",
    answer: "For a given spring material and coil diameter: k ∝ 1/L, so longer springs are less stiff (smaller k)."
  },
  {
    question: "What is the formula for springs in series?",
    answer: "1/k_total = 1/k₁ + 1/k₂ + ... + 1/k_n (resulting in lower equivalent stiffness)."
  },
  {
    question: "What is the formula for springs in parallel?",
    answer: "k_total = k₁ + k₂ + ... + k_n (resulting in higher equivalent stiffness)."
  },
  {
    question: "How do you calculate potential energy in a spring?",
    answer: "U = ½kx² (energy stored when compressed/stretched by distance x)."
  },
  {
    question: "What is the spring constant of a DNA molecule?",
    answer: "~0.1 pN/nm (10⁻⁴ N/m) when stretched, varying with salt concentration and stretching mode."
  },
  {
    question: "How does wire diameter affect spring constant?",
    answer: "k ∝ d⁴ (for helical springs), so doubling wire diameter makes a spring 16× stiffer."
  },
  {
    question: "What is the spring constant of human cartilage?",
    answer: "~500-1000 N/mm (varies by joint and degeneration state - much stiffer than metal springs)."
  },
  {
    question: "How do you calculate natural frequency of a spring-mass system?",
    answer: "f = (1/2π)√(k/m) where m is the attached mass (assuming no damping)."
  },
  {
    question: "What is typical k for a Slinky toy spring?",
    answer: "~0.5 N/m (very soft - stretches under its own weight when held vertically)."
  },
  {
    question: "How do temperature changes affect spring constant?",
    answer: "k increases with lower temperatures (stiffer material) and decreases with higher temperatures."
  },
  {
    question: "What is the spring constant of a diving board?",
    answer: "Typically 5,000-20,000 N/m (depends on material, length, and cross-section - treated as cantilever beam)."
  },
  {
    question: "How do you calculate work done to compress a spring?",
    answer: "W = ½kx² (same as stored potential energy - area under F-x curve)."
  },
  {
    question: "What is the spring constant of human tendon?",
    answer: "~100-300 N/mm (Achilles tendon stores ~35J energy during running)."
  },
  {
    question: "How does coil diameter affect spring constant?",
    answer: "k ∝ 1/D³ (for helical springs), so larger diameter coils make much softer springs."
  },
  {
    question: "What is the spring constant of a trampoline?",
    answer: "~3,000-8,000 N/m (for individual springs - multiple springs work in parallel)."
  },
  {
    question: "How do you calculate the elastic limit force?",
    answer: "F_max = kx_max where x_max is maximum displacement before yielding (from material properties)."
  },
  {
    question: "What is the spring constant of a piano wire?",
    answer: "~8,000-30,000 N/m (for vibrating strings, treated as tensioned 'springs')."
  },
  {
    question: "How do you calculate spring constant for non-linear springs?",
    answer: "Use tangent stiffness k = dF/dx (instantaneous slope of the force-displacement curve)."
  },
  {
    question: "What is the spring constant of a rubber band?",
    answer: "~50-200 N/m (varies with thickness and stretch - often non-Hookean behavior)."
  },
  {
    question: "How do you calculate equivalent k for a cantilever beam?",
    answer: "k = 3EI/L³ where E is Young's modulus, I is area moment of inertia, L is beam length."
  },
  {
    question: "What is the spring constant of a mattress?",
    answer: "~100-300 N/m per coil (with hundreds of coils working in parallel)."
  },
  {
    question: "How do you calculate k for a conical spring?",
    answer: "Use modified formula k = Gd⁴/(8nD³) where G is shear modulus, d is wire diameter, n is active coils, D is mean diameter."
  },
  {
    question: "What is the spring constant of a bow limb?",
    answer: "~300-800 N/m (compound bows use non-linear 'cam' systems to modify effective k)."
  },
  {
    question: "How do you calculate k for a torsion spring?",
    answer: "k = Ed⁴/(64Dn) where E is Young's modulus, d is wire diameter, D is coil diameter, n is number of turns."
  },
  {
    question: "What is the spring constant of a suspension bridge cable?",
    answer: "~10⁷-10⁸ N/m (treated as tension spring - extremely stiff due to massive cross-section)."
  },
  {
    question: "How do you calculate k for a leaf spring?",
    answer: "k = nEbt³/(6L³) where n is number of leaves, b is width, t is thickness, L is length."
  },
  {
    question: "What is the spring constant of a graphene sheet?",
    answer: "~1-5 N/m (2D material - measured as force per unit width rather than traditional k)."
  },
  {
    question: "How do you calculate k for a bungee cord?",
    answer: "Measure force at maximum safe extension (F_max) and use k = F_max/x_max (non-linear in practice)."
  },
  {
    question: "What is the spring constant of a car valve spring?",
    answer: "~30-50 N/mm (must operate at high frequencies without fatigue failure)."
  },
  {
    question: "How do you calculate k for a gas spring?",
    answer: "k ≈ γPA²/V where γ is adiabatic index, P is pressure, A is piston area, V is gas volume."
  },
  {
    question: "What is the spring constant of a watch hairspring?",
    answer: "~0.0001-0.001 N·m/rad (torsional stiffness for precise timekeeping)."
  },
  {
    question: "How do you calculate k for a belleville washer?",
    answer: "k = (4Eδ³)/((1-ν²)D²) where δ is washer thickness, D is diameter, ν is Poisson's ratio."
  },
  {
    question: "What is the spring constant of a human lung?",
    answer: "~1-5 cmH₂O/L (≈100-500 N/m³ - measured as compliance rather than traditional k)."
  },
  {
    question: "How do you calculate k for a rubber bushing?",
    answer: "Use dynamic testing to find complex stiffness k* = k' + ik'' (includes storage and loss moduli)."
  },
  {
    question: "What is the spring constant of a MEMS cantilever?",
    answer: "~0.01-10 N/m (ultra-sensitive for AFM applications - depends on microscopic dimensions)."
  },
  {
    question: "How do you calculate k for a progressive-rate spring?",
    answer: "Specify initial and final k values - actual k(x) varies with displacement (non-linear design)."
  },
  {
    question: "What is the spring constant of a climbing rope?",
    answer: "~2,000-5,000 N/m (designed to stretch 30-40% under 80kg fall to absorb impact)."
  },
  {
    question: "How do you calculate k for a composite spring?",
    answer: "Use rule of mixtures: k_total = ΣV_ik_i where V_i is volume fraction of each component."
  },
  {
    question: "What is the spring constant of a spider's silk?",
    answer: "~1-10 N/m (varies by silk type - capture silk stretches 200-300%, dragline ~30%)."
  },
  {
    question: "How do you calculate k for a conical compression spring?",
    answer: "Treat as variable diameter spring - k varies along length, requiring integration for total deflection."
  },
  {
    question: "What is the spring constant of a piezoelectric actuator?",
    answer: "~10⁶-10⁸ N/m (very stiff but tiny displacements - typically micrometers)."
  },
  {
    question: "How do you calculate k for a non-prismatic beam?",
    answer: "Use energy methods or numerical integration since k varies along the length."
  },
  {
    question: "What is the spring constant of a suspension seat?",
    answer: "~2,000-5,000 N/m (designed to isolate vibrations at 1-5 Hz frequencies)."
  }
];