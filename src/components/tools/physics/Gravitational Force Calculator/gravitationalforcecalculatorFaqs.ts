export const gravitationalForceCalculatorFAQs = [
  {
    question: "What is gravitational force?",
    answer: "Gravitational force is the attractive force between any two objects with mass. It's described by Newton's Law of Universal Gravitation."
  },
  {
    question: "How is gravitational force calculated?",
    answer: "F = G(m₁m₂)/r², where F is force, G is gravitational constant (6.674×10⁻¹¹ N·m²/kg²), m₁ and m₂ are masses, and r is distance between centers."
  },
  {
    question: "What units are used in gravitational force calculations?",
    answer: "Standard SI units: force in newtons (N), mass in kilograms (kg), distance in meters (m). G's units are N·m²/kg²."
  },
  {
    question: "Why is the gravitational constant (G) so small?",
    answer: "G's small value reflects gravity's weakness compared to other fundamental forces. It's the proportionality constant in Newton's law."
  },
  {
    question: "How does distance affect gravitational force?",
    answer: "Force decreases with the square of distance (inverse square law). Double the distance = ¼ the force; triple = 1/9 the force, etc."
  },
  {
    question: "What is the gravitational force between two 1kg masses 1m apart?",
    answer: "F = (6.674×10⁻¹¹ × 1 × 1)/1² = 6.674×10⁻¹¹ N (extremely small - shows why we don't notice gravity between everyday objects)."
  },
  {
    question: "How do I calculate gravitational force on Earth's surface?",
    answer: "Use F = mg, where g = 9.81 m/s² (average). This is a simplified version where Earth's mass and radius are incorporated into g."
  },
  {
    question: "What's the difference between g and G?",
    answer: "G is the universal gravitational constant. g is local gravitational acceleration (9.81 m/s² on Earth), derived from G and Earth's properties."
  },
  {
    question: "How does mass affect gravitational force?",
    answer: "Force is directly proportional to each mass. Double one mass = double the force. Double both masses = quadruple the force."
  },
  {
    question: "What is the gravitational force inside a planet?",
    answer: "At radius r inside a uniform sphere: F = G(M_inside)m/r², where M_inside is the mass within radius r (decreases toward center)."
  },
  {
    question: "How do I calculate orbital velocity using gravity?",
    answer: "Set gravitational force equal to centripetal force: v = √(GM/r), where M is central body's mass, r is orbital radius."
  },
  {
    question: "What is the gravitational force at the center of Earth?",
    answer: "Zero - all mass pulls equally in all directions, canceling out. This assumes Earth is perfectly spherical and uniform (which it isn't exactly)."
  },
  {
    question: "How does altitude affect gravitational force?",
    answer: "Force decreases with (R+h)², where R is Earth's radius, h is altitude. At 2R (Earth radius up): force is ¼ surface value."
  },
  {
    question: "What is the gravitational force between Earth and Moon?",
    answer: "F ≈ (6.674×10⁻¹¹ × 5.97×10²⁴ × 7.34×10²²)/(3.84×10⁸)² ≈ 1.98×10²⁰ N (enormous, but balanced by Moon's orbital motion)."
  },
  {
    question: "How do I calculate gravitational potential energy?",
    answer: "U = -GMm/r (negative because force is attractive). Near Earth's surface: U ≈ mgh (h << Earth radius)."
  },
  {
    question: "What is the gravitational force in Einstein's relativity?",
    answer: "General Relativity replaces force with spacetime curvature. Newton's law is an excellent approximation for weak fields like our solar system."
  },
  {
    question: "How does gravity compare between planets?",
    answer: "Surface gravity g = GM/R². Jupiter has 2.5× Earth's g despite being 318× more massive (it's also much larger - R² term dominates)."
  },
  {
    question: "What is the gravitational force between Earth and Sun?",
    answer: "F ≈ (6.674×10⁻¹¹ × 1.99×10³⁰ × 5.97×10²⁴)/(1.5×10¹¹)² ≈ 3.54×10²² N (keeps Earth in orbit)."
  },
  {
    question: "How do I calculate escape velocity using gravity?",
    answer: "v_escape = √(2GM/R), derived by setting kinetic energy equal to gravitational potential energy."
  },
  {
    question: "What is the gravitational force at a Lagrange point?",
    answer: "At L1-L3 points, gravitational forces from two bodies balance the centripetal force needed for orbital motion (complex calculation)."
  },
  {
    question: "How does gravity work in a binary star system?",
    answer: "Both stars orbit their common center of mass (barycenter). Gravitational force is F = G(m₁m₂)/r² where r is separation distance."
  },
  {
    question: "What is the gravitational force in a black hole?",
    answer: "At event horizon, escape velocity = c. Within, gravity dominates all forces. Newton's law breaks down; need General Relativity."
  },
  {
    question: "How do I calculate tidal forces from gravity?",
    answer: "Tidal force ≈ 2GMmR/d³, where R is object's radius, d is distance to gravitating body. Difference in gravity across object's length."
  },
  {
    question: "What is the gravitational force in a hollow sphere?",
    answer: "Inside: zero (shell theorem). Outside: behaves as if all mass were concentrated at center (Newton's law applies normally)."
  },
  {
    question: "How does gravity vary with latitude on Earth?",
    answer: "About 0.5% difference from pole (9.83 m/s²) to equator (9.78 m/s²) due to Earth's rotation (centrifugal effect) and oblateness."
  },
  {
    question: "What is the gravitational force between protons?",
    answer: "F ≈ (6.674×10⁻¹¹ × 1.67×10⁻²⁷ × 1.67×10⁻²⁷)/(1×10⁻¹⁵)² ≈ 1.86×10⁻³⁴ N (negligible compared to electromagnetic force between them)."
  },
  {
    question: "How do I calculate gravitational time dilation?",
    answer: "Δt₀ = Δt√(1 - 2GM/rc²). Strong gravity slows time. GPS satellites must account for this relativistic effect."
  },
  {
    question: "What is the gravitational force in a galaxy?",
    answer: "For stars orbiting galactic center: F = GM(r)m/r², where M(r) is mass within star's orbit. Dark matter affects observed rotation curves."
  },
  {
    question: "How does gravity work in quantum mechanics?",
    answer: "No complete quantum theory of gravity yet. At small scales, gravity is negligible compared to other forces. String theory attempts unification."
  },
  {
    question: "What is the gravitational force between galaxies?",
    answer: "F = G(m₁m₂)/r² applies, but cosmological expansion dominates at large scales. Local groups of galaxies remain gravitationally bound."
  },
  {
    question: "How do I calculate gravitational lensing?",
    answer: "Light bending angle α = 4GM/rc². Requires General Relativity - Newtonian gravity predicts half the correct value."
  },
  {
    question: "What is the gravitational force in the early universe?",
    answer: "At extremely high densities, quantum gravity effects would dominate. Current physics can describe back to ~10⁻⁴³s after Big Bang."
  },
  {
    question: "How does gravity vary in the solar system?",
    answer: "Sun's gravity dominates (99.86% solar system mass). At Earth's orbit: F = 0.006 N/kg (vs 9.81 N/kg at Earth's surface)."
  },
  {
    question: "What is the gravitational force in a neutron star?",
    answer: "Surface gravity ~10¹¹× Earth's. Intense gravity compresses matter to nuclear densities. Relativistic effects crucial."
  },
  {
    question: "How do I calculate gravitational waves?",
    answer: "Requires solving Einstein's field equations for accelerating masses. Amplitude h ≈ 2G/c⁴ × (E_kinetic/r). LIGO detects h ~10⁻²¹."
  },
  {
    question: "What is the gravitational force in a wormhole?",
    answer: "Theoretical construct - would require negative energy to stabilize. Gravity behavior depends on specific hypothetical model."
  },
  {
    question: "How does gravity work in higher dimensions?",
    answer: "String theories suggest gravity may appear weak because it 'leaks' into extra dimensions. Force law would change at very small scales."
  },
  {
    question: "What is the gravitational force at the edge of the universe?",
    answer: "No edge in standard cosmology. On cosmological scales, gravity competes with dark energy driving accelerated expansion."
  },
  {
    question: "How do I calculate gravitational redshift?",
    answer: "z = Δλ/λ ≈ GM/rc². Photons lose energy climbing out of gravity wells, shifting to longer (redder) wavelengths."
  },
  {
    question: "What is the gravitational force in a vacuum?",
    answer: "Same as in matter - gravity acts on mass/energy regardless of intervening material (though matter can shield gravitational effects)."
  },
  {
    question: "How does gravity behave near cosmic strings?",
    answer: "Theoretical 1D defects - would cause conical spacetime with unusual gravitational lensing effects (double images of background objects)."
  },
  {
    question: "What is the gravitational force of dark matter?",
    answer: "Follows F = Gm₁m₂/r² like normal matter, but dark matter only interacts gravitationally (no electromagnetic effects)."
  },
  {
    question: "How do I calculate gravitational effects in a galaxy cluster?",
    answer: "Treat as N-body problem with dark matter included. Typically requires numerical simulations due to complexity."
  },
  {
    question: "What is the gravitational force in a Bose-Einstein condensate?",
    answer: "Extremely weak - only relevant for very large condensates. Typically dominated by quantum effects at these scales."
  },
  {
    question: "How does gravity work in the holographic principle?",
    answer: "Speculative theory suggesting gravity in a volume may be described by physics on its boundary. Exact relationship still being explored."
  }
];