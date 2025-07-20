export const coulombsLawCalculatorFAQs = [
  {
    question: "What is Coulomb's Law?",
    answer: "Coulomb's Law describes the electrostatic force between two charged particles. It states that the force is directly proportional to the product of the charges and inversely proportional to the square of the distance between them. Mathematically: F = k|q₁q₂|/r², where k = 8.99×10⁹ N⋅m²/C² is Coulomb's constant."
  },
  {
    question: "How do I use this calculator?",
    answer: "Enter the charges of both particles in coulombs (use scientific notation for small values like 1e-6 for 1 microcoulomb), set the distance between them in meters, and choose your analysis type. The calculator will automatically show the electrostatic force, electric field, and potential energy. You can also click on common examples for typical charge configurations."
  },
  {
    question: "What units should I use?",
    answer: "Use SI units: charges in coulombs (C) and distance in meters (m). The calculator automatically converts and displays common prefixes (μC, nC, pC). For example, 1e-6 C = 1 μC (microcoulomb), 1e-9 C = 1 nC (nanocoulomb)."
  },
  {
    question: "What's the difference between attractive and repulsive forces?",
    answer: "Attractive forces occur between opposite charges (positive and negative) - they pull the charges together. Repulsive forces occur between like charges (both positive or both negative) - they push the charges apart. The calculator shows the direction automatically based on the signs of your charges."
  },
  {
    question: "Why does the force decrease with distance squared?",
    answer: "This is called the inverse square law. As distance increases, the force decreases rapidly. If you double the distance, the force becomes 1/4 as strong. If you triple the distance, the force becomes 1/9 as strong. This is because the electric field spreads out in three-dimensional space."
  },
  {
    question: "What is Coulomb's constant (k)?",
    answer: "Coulomb's constant k = 8.99×10⁹ N⋅m²/C² is a proportionality constant that makes the equation work with SI units. It's related to the permittivity of free space and ensures that the force calculation gives the correct numerical value in newtons."
  },
  {
    question: "How does this relate to electric fields?",
    answer: "The electric field at a point is the force per unit charge that would be experienced by a test charge placed at that point. For a point charge q, the electric field is E = k|q|/r². The calculator shows both the force between two charges and the electric field created by one charge."
  },
  {
    question: "What is electrostatic potential energy?",
    answer: "Electrostatic potential energy is the energy stored in the system due to the relative positions of the charges. For two charges, U = kq₁q₂/r. Unlike force, potential energy can be positive or negative depending on whether the charges attract or repel."
  },
  {
    question: "Can I use this for multiple charges?",
    answer: "This calculator is designed for two charges. For multiple charges, you would need to use the superposition principle - calculate the force from each charge separately and add them vectorially. The calculator shows the total force between the two specified charges."
  },
  {
    question: "What are some real-world examples?",
    answer: "Common examples include: electron-proton attraction in atoms, static electricity between rubbed objects, charge interactions in capacitors, lightning (charge separation in clouds), and electrostatic forces in particle accelerators."
  },
  {
    question: "How accurate are the calculations?",
    answer: "The calculations are mathematically accurate based on Coulomb's Law. However, real-world applications may have additional factors like: charge distribution (not point charges), dielectric materials, relativistic effects at high speeds, or quantum effects at very small scales."
  },
  {
    question: "What if I get very large or small results?",
    answer: "Check your input values and units. Very large forces might indicate charges that are too large or distances that are too small. Very small forces might indicate charges that are too small or distances that are too large. The calculator uses scientific notation to display very large or small numbers."
  },
  {
    question: "How do I interpret the charts?",
    answer: "The Force vs Distance chart shows how force decreases with increasing distance (inverse square relationship). The Force vs Charge chart shows how force changes with the second charge while keeping the first charge and distance constant. The Electric Field chart shows field strength vs distance for a single charge."
  },
  {
    question: "What's the difference between this and Newton's law of gravitation?",
    answer: "Both follow inverse square laws, but Coulomb's Law deals with electric charges while Newton's law deals with mass. Electric forces can be attractive or repulsive, while gravitational forces are always attractive. Electric forces are much stronger than gravitational forces for typical charges and masses."
  },
  {
    question: "Can this law be violated?",
    answer: "Coulomb's Law is a fundamental law of physics that has been extensively tested and has never been observed to be violated. It applies to all electrostatic interactions. Any apparent violation usually indicates that we haven't accounted for all the charges or forces in the system."
  }
]; 