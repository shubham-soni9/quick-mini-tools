export const forcecalculatorFAQs = [
  {
    question: "What is a force calculator?",
    answer: "A tool that computes force using Newton's laws, work-energy principles, or specialized formulas for different physical scenarios."
  },
  {
    question: "What is the basic force formula?",
    answer: "F = ma (Newton's Second Law), where F is force in newtons (N), m is mass in kg, and a is acceleration in m/s²."
  },
  {
    question: "How do you calculate gravitational force?",
    answer: "F = Gm₁m₂/r² (Newton's Law of Gravitation), where G = 6.674×10⁻¹¹ N·m²/kg², m are masses, r is distance between centers."
  },
  {
    question: "What is the weight formula?",
    answer: "W = mg, where g = 9.81 m/s² on Earth's surface (special case of gravitational force)."
  },
  {
    question: "How do you calculate spring force?",
    answer: "F = -kx (Hooke's Law), where k is spring constant (N/m) and x is displacement from equilibrium."
  },
  {
    question: "What is the normal force?",
    answer: "The perpendicular contact force that surfaces exert to prevent solid objects from passing through each other."
  },
  {
    question: "How do you calculate friction force?",
    answer: "F_friction = μN, where μ is coefficient of friction (static or kinetic) and N is normal force."
  },
  {
    question: "What is the formula for centripetal force?",
    answer: "F = mv²/r, where m is mass, v is tangential velocity, and r is radius of circular motion."
  },
  {
    question: "How do you calculate buoyant force?",
    answer: "F_buoyant = ρVg (Archimedes' Principle), where ρ is fluid density and V is displaced volume."
  },
  {
    question: "What is the formula for electrostatic force?",
    answer: "F = k|q₁q₂|/r² (Coulomb's Law), where k = 9×10⁹ N·m²/C², q are charges, r is separation distance."
  },
  {
    question: "How do you calculate magnetic force on a moving charge?",
    answer: "F = qvBsinθ (Lorentz Force), where q is charge, v is velocity, B is magnetic field, θ is angle between v and B."
  },
  {
    question: "What is the formula for drag force?",
    answer: "F_drag = ½ρv²C_dA, where ρ is fluid density, v is velocity, C_d is drag coefficient, A is cross-sectional area."
  },
  {
    question: "How do you calculate tension force?",
    answer: "For static systems: ΣF = 0 at connection points. For dynamic systems: Include ma terms."
  },
  {
    question: "What is the impact force formula?",
    answer: "F_avg = Δp/Δt (impulse-momentum), where Δp is momentum change and Δt is impact duration."
  },
  {
    question: "How do you calculate force from work?",
    answer: "F = W/d (when force and displacement are parallel), where W is work and d is displacement."
  },
  {
    question: "What is the formula for lift force?",
    answer: "F_lift = ½ρv²C_lA, similar to drag but with lift coefficient C_l dependent on airfoil shape and angle of attack."
  },
  {
    question: "How do you calculate force in a hydraulic system?",
    answer: "F₂ = F₁(A₂/A₁) (Pascal's Principle), where A are piston areas - force multiplication occurs."
  },
  {
    question: "What is the formula for tidal forces?",
    answer: "F_tidal ≈ 2GMmr/d³ (differential gravitational force), where M is primary mass, m is secondary, d is separation."
  },
  {
    question: "How do you calculate force from potential energy?",
    answer: "F = -dU/dx (negative gradient of potential energy), e.g., F_spring = -d(½kx²)/dx = -kx."
  },
  {
    question: "What is the Casimir force formula?",
    answer: "F/A = (π²ħc)/(240d⁴) between parallel plates, where ħ is reduced Planck constant, c is light speed, d is separation."
  },
  {
    question: "How do you calculate force in a pulley system?",
    answer: "For ideal pulleys: F = W/n where W is weight and n is number of supporting rope segments (mechanical advantage)."
  },
  {
    question: "What is the formula for force on a current-carrying wire?",
    answer: "F = IL×B (Lorentz Force), where I is current, L is wire length vector, B is magnetic field."
  },
  {
    question: "How do you calculate force in a collision?",
    answer: "Use impulse: F_avg = mΔv/Δt, or for elastic collisions: F_max ≈ kx_max where k is effective stiffness."
  },
  {
    question: "What is the formula for van der Waals force?",
    answer: "F = -C/r⁷ between molecules, where C depends on polarizability and r is separation."
  },
  {
    question: "How do you calculate force in a lever system?",
    answer: "F₁d₁ = F₂d₂ (torque balance), where d are distances from fulcrum - mechanical advantage = d₁/d₂."
  },
  {
    question: "What is the formula for force in special relativity?",
    answer: "F = dp/dt where p = γmv is relativistic momentum (γ = 1/√(1-v²/c²))."
  },
  {
    question: "How do you calculate force from pressure?",
    answer: "F = PA, where P is pressure and A is area over which pressure acts (perpendicular to surface)."
  },
  {
    question: "What is the formula for force in a rotating reference frame?",
    answer: "F_fictitious = -m(ω×(ω×r) (centrifugal) - 2m(ω×v) (Coriolis), where ω is angular velocity vector."
  },
  {
    question: "How do you calculate force in a truss member?",
    answer: "Use method of joints or sections - sum forces at nodes considering tension/compression in members."
  },
  {
    question: "What is the formula for force between two magnets?",
    answer: "F ≈ (B₀A₁)(B₀A₂)/μ₀πr⁴ for dipoles, where B is magnetic field, A is pole area, μ₀ is permeability of free space."
  },
  {
    question: "How do you calculate force in a gear system?",
    answer: "F = T/r where T is torque and r is gear radius - force transfers at contact point between meshing gears."
  },
  {
    question: "What is the formula for force in a rocket?",
    answer: "F = ṁv_e + A_e(P_e - P_a) (thrust equation), where ṁ is mass flow rate, v_e is exhaust velocity, P are pressures."
  },
  {
    question: "How do you calculate force in a cantilever beam?",
    answer: "At fixed end: F = -wL (for uniform load w over length L) plus any point loads."
  },
  {
    question: "What is the formula for force in a fluid jet?",
    answer: "F = ρAv² (momentum flux), where ρ is density, A is jet area, v is velocity (for stationary deflector)."
  },
  {
    question: "How do you calculate force in a screw jack?",
    answer: "F = 2πT/L where T is applied torque and L is lead (advancement per revolution) - neglecting friction."
  },
  {
    question: "What is the formula for force in a magnetic bearing?",
    answer: "F = (B²A)/(2μ₀) where B is magnetic field and A is pole face area (for attractive force)."
  },
  {
    question: "How do you calculate force in a muscle contraction?",
    answer: "F ≈ 300 kN/m² × physiological cross-sectional area (PCSA) of muscle fibers."
  },
  {
    question: "What is the formula for force in a railgun?",
    answer: "F = ½L'I² where L' is inductance gradient (H/m) and I is current - typically 10,000+ G acceleration."
  },
  {
    question: "How do you calculate force in a planetary gearset?",
    answer: "F = T/r_sun where T is input torque and r_sun is sun gear radius - complex distribution across planet gears."
  },
  {
    question: "What is the formula for force in a hydraulic jump?",
    answer: "F = ρQ(v₁ - v₂) where Q is flow rate and v are velocities before/after jump (momentum principle)."
  },
  {
    question: "How do you calculate force in a tensegrity structure?",
    answer: "Solve equilibrium equations for tension in cables and compression in struts (nonlinear geometry)."
  },
  {
    question: "What is the formula for force in a MEMS actuator?",
    answer: "Electrostatic: F = ½ε₀AV²/d² where A is plate area, V is voltage, d is gap (typical μN-mN range)."
  },
  {
    question: "How do you calculate force in a climbing rope?",
    answer: "F = mg + ma (dynamic loading) + rope elasticity terms - UIAA tests require <12 kN for falls."
  },
  {
    question: "What is the formula for force in a ferrofluid seal?",
    answer: "F = (χB²V)/(2μ₀) where χ is magnetic susceptibility and V is fluid volume in field gradient."
  },
  {
    question: "How do you calculate force in a tendon-driven robot?",
    answer: "F = T/r_pulley where T is tendon tension and r is pulley radius - coordination of multiple tendons."
  },
  {
    question: "What is the formula for force in a vortex levitator?",
    answer: "F = ρΓv (Kutta-Joukowski), where Γ is circulation and v is flow velocity - counteracts gravity."
  },
  {
    question: "How do you calculate force in a piezoelectric actuator?",
    answer: "F = d₃₃nVk where d₃₃ is piezoelectric coefficient, n is stack layers, V is voltage, k is stiffness."
  },
  {
    question: "What is the formula for force in a magnetic gear?",
    answer: "F = (B₁B₂A)/(μ₀g) where B are field strengths, A is overlap area, g is air gap between magnets."
  },
  {
    question: "How do you calculate force in a space tether?",
    answer: "F = mLω² where m is tether mass per length, L is length, ω is orbital angular velocity (centrifugal)."
  }
];