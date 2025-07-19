export const fluidpressurecalculatorFAQs = [
  {
    question: "What is a fluid pressure calculator?",
    answer: "A tool that computes pressure in liquids or gases using parameters like depth, density, and external forces based on fundamental fluid mechanics principles."
  },
  {
    question: "What is the basic hydrostatic pressure formula?",
    answer: "P = P₀ + ρgh where P₀ is surface pressure, ρ is fluid density, g is gravity (9.81 m/s²), h is depth."
  },
  {
    question: "How do you calculate pressure at the bottom of a tank?",
    answer: "P = P_atm + ρgh (for liquids) where h is liquid height and ρ is liquid density."
  },
  {
    question: "What are common units of fluid pressure?",
    answer: "Pascals (Pa), bar (1 bar = 100 kPa), psi (1 psi ≈ 6.895 kPa), atm (1 atm = 101.325 kPa), mmHg."
  },
  {
    question: "How does pressure change with depth in water?",
    answer: "Increases by ~9.81 kPa per meter (or 0.433 psi/ft) due to water's density (ρ = 1000 kg/m³)."
  },
  {
    question: "What is the pressure at Mariana Trench depth?",
    answer: "~1086 bar (108.6 MPa) at 10,994m = ρ_sea_water × g × h ≈ 1025 × 9.81 × 10994."
  },
  {
    question: "How do you calculate gas pressure in a container?",
    answer: "Use ideal gas law: P = nRT/V where n=moles, R=8.314 J/mol·K, T=temperature(K), V=volume."
  },
  {
    question: "What is Pascal's Principle?",
    answer: "Pressure applied to confined fluid transmits undiminished to all portions of the fluid and container walls."
  },
  {
    question: "How do you calculate pressure in a hydraulic system?",
    answer: "P = F/A where F is applied force and A is piston area - same pressure throughout (neglecting elevation changes)."
  },
  {
    question: "What is the pressure gradient in Earth's atmosphere?",
    answer: "~-12 Pa/m (decrease with altitude) near surface, following barometric formula: P = P₀e^(-Mgh/RT)."
  },
  {
    question: "How do you calculate pressure loss in pipes?",
    answer: "ΔP = f(L/D)(ρv²/2) where f is friction factor, L is pipe length, D is diameter, v is flow velocity."
  },
  {
    question: "What is the pressure inside a soap bubble?",
    answer: "P = P_atm + 4γ/r where γ is surface tension and r is bubble radius (Laplace pressure)."
  },
  {
    question: "How do you calculate pressure in a centrifugal pump?",
    answer: "ΔP = ρω²(r₂² - r₁²)/2 where ω is angular velocity, r₂/r₁ are outlet/inlet radii."
  },
  {
    question: "What is the vapor pressure of water at 100°C?",
    answer: "101.325 kPa (1 atm) - boiling occurs when vapor pressure equals ambient pressure."
  },
  {
    question: "How do you calculate pressure in a manometer?",
    answer: "P = P_ref + ρgh where h is height difference between fluid columns and ρ is manometer fluid density."
  },
  {
    question: "What is the pressure at the center of Earth?",
    answer: "~360 GPa (3.6 million atm) from integration of ρ(r)g(r) through planetary layers."
  },
  {
    question: "How do you calculate pressure in a compressible fluid?",
    answer: "For isothermal ideal gas: P = P₀e^(-ρ₀gh/P₀). For adiabatic: P/P₀ = (T/T₀)^(γ/(γ-1))."
  },
  {
    question: "What is the pressure in a car tire?",
    answer: "Typically 30-35 psi (207-241 kPa) for passenger vehicles - 10% over recommended max pressure."
  },
  {
    question: "How do you calculate pressure in a water tower?",
    answer: "P = ρgh where h is water column height (e.g., 30m tower → ~294 kPa or 42.6 psi static pressure)."
  },
  {
    question: "What is the pressure inside a hurricane?",
    answer: "As low as 880 mbar (88 kPa) in Category 5 vs. standard 1013 mbar (101.3 kPa) at sea level."
  },
  {
    question: "How do you calculate pressure in a syringe?",
    answer: "P = F/A_plunger where F is applied force and A_plunger is πr² of plunger cross-section."
  },
  {
    question: "What is the pressure in a scuba tank?",
    answer: "200-300 bar (2900-4350 psi) when full - follows gas laws as air is consumed (P∝n at constant V,T)."
  },
  {
    question: "How do you calculate pressure in a blood vessel?",
    answer: "P = P_heart ± ρ_bloodgh (120/80 mmHg typical arterial, with h relative to heart position)."
  },
  {
    question: "What is the pressure in a steam boiler?",
    answer: "15-300 psi (100-2000 kPa) for low-pressure systems; up to 3200 psi (22 MPa) in power plants."
  },
  {
    question: "How do you calculate pressure in a U-tube?",
    answer: "P₁ - P₂ = (ρ₂ - ρ₁)gh where ρ are densities of the two fluids and h is height difference."
  },
  {
    question: "What is the pressure in an aerosol can?",
    answer: "~3-8 bar (300-800 kPa) at 20°C, increasing with temperature (ΔP/ΔT ≈ 100 kPa per 10°C for propane)."
  },
  {
    question: "How do you calculate pressure in a centrifugal field?",
    answer: "P(r) = P₀ + ∫ρω²rdr from center (r=0) to radius r (important in centrifuges)."
  },
  {
    question: "What is the pressure in a submarine at 300m?",
    answer: "~30 atm (3 MPa) = P_atm + ρ_sea_water × g × h ≈ 101 kPa + (1025 × 9.81 × 300)."
  },
  {
    question: "How do you calculate pressure in a stagnation point?",
    answer: "P_stag = P_static + ½ρv² (Bernoulli's equation for v=0 at stagnation)."
  },
  {
    question: "What is the pressure in a vacuum chamber?",
    answer: "From 1 atm (101 kPa) down to ~10⁻¹² Pa in ultra-high vacuum systems."
  },
  {
    question: "How do you calculate pressure in a capillary tube?",
    answer: "ΔP = 2γcosθ/r where γ is surface tension, θ is contact angle, r is tube radius (Laplace pressure)."
  },
  {
    question: "What is the pressure in a jet engine combustor?",
    answer: "10-50 atm (1-5 MPa) in modern turbofans, achieved by compressor stages."
  },
  {
    question: "How do you calculate pressure in a non-Newtonian fluid?",
    answer: "Hydrostatic component (ρgh) plus viscous terms dependent on rheological model (e.g., Power Law)."
  },
  {
    question: "What is the pressure in a hydraulic press?",
    answer: "Typically 200-700 bar (20-70 MPa) for industrial systems, following P = F/A with force multiplication."
  },
  {
    question: "How do you calculate pressure in a Venturi tube?",
    answer: "P₂ = P₁ + ½ρ(v₁² - v₂²) from Bernoulli's equation where v increases at constriction."
  },
  {
    question: "What is the pressure in a soda can?",
    answer: "~2-4 bar (200-400 kPa) at 20°C from dissolved CO₂ (P = k_H·c where k_H is Henry's constant)."
  },
  {
    question: "How do you calculate pressure in a gravity dam?",
    answer: "P(z) = ρ_wg(H - z) where H is total water depth and z is elevation above base (triangular distribution)."
  },
  {
    question: "What is the pressure in an oil pipeline?",
    answer: "10-100 bar (1-10 MPa) for long-distance transport, overcoming friction losses (ΔP ~ L/D⁴)."
  },
  {
    question: "How do you calculate pressure in a blood pressure cuff?",
    answer: "Korotkoff sounds occur when cuff pressure equals systolic/diastolic arterial pressures (measured in mmHg)."
  },
  {
    question: "What is the pressure in a diesel fuel injector?",
    answer: "200-300 MPa (2000-3000 bar) in common-rail systems for proper atomization."
  },
  {
    question: "How do you calculate pressure in a rotating cylinder?",
    answer: "P(r) = P₀ + ½ρω²r² where ω is angular velocity and r is radial distance from axis."
  },
  {
    question: "What is the pressure in a weather balloon at 30km?",
    answer: "~1.2 kPa (12 mbar) ambient, with balloon expanding to maintain slight overpressure."
  },
  {
    question: "How do you calculate pressure in a sedimentation tank?",
    answer: "P(z) = P_surface + ρ_slurrygz where ρ_slurry varies with particle concentration versus depth z."
  },
  {
    question: "What is the pressure in a coffee espresso machine?",
    answer: "9-10 bar (900-1000 kPa) for proper extraction - about 10× atmospheric pressure."
  },
  {
    question: "How do you calculate pressure in a diving bell?",
    answer: "P = P_atm + ρ_watergh where h is bell's bottom depth, with internal air pressure adjusted to match."
  },
  {
    question: "What is the pressure in a nuclear reactor core?",
    answer: "15-16 MPa (150-160 bar) in PWRs to suppress boiling at ~300°C operating temperature."
  },
  {
    question: "How do you calculate pressure in a capillary blood vessel?",
    answer: "~30 mmHg (4 kPa) at arterial end, ~10 mmHg (1.3 kPa) at venous end (Starling's law considerations)."
  },
  {
    question: "What is the pressure in a whipped cream dispenser?",
    answer: "~8 bar (800 kPa) from N₂O propellant at 20°C - follows gas laws when discharging."
  }
];