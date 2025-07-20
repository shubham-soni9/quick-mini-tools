export const heatcapacitycalculatorFAQs = [
  {
    question: "What is a heat capacity calculator?",
    answer: "A tool that calculates the amount of heat required to change a substance's temperature using its heat capacity (C), specific heat (c), or molar heat capacity (Cₘ)."
  },
  {
    question: "What is the basic heat capacity formula?",
    answer: "Q = CΔT = mcΔT = nCₘΔT, where Q is heat, ΔT is temperature change, m is mass, n is moles, c is specific heat, and Cₘ is molar heat capacity."
  },
  {
    question: "What are the units of specific heat capacity?",
    answer: "J/(g·K) or J/(g·°C) commonly, also kJ/(kg·K) - numerically equivalent in ΔT calculations since Kelvin and Celsius scales have equal increments."
  },
  {
    question: "How do you calculate heat capacity from specific heat?",
    answer: "C = mc, where m is mass and c is specific heat (C has units J/K or J/°C for the entire object)."
  },
  {
    question: "What is the specific heat of water?",
    answer: "4.184 J/(g·°C) liquid at 25°C - used as reference for calorie definition. Varies slightly with temperature (4.218 at 0°C, 4.181 at 100°C)."
  },
  {
    question: "How does heat capacity differ for gases at constant pressure vs volume?",
    answer: "C_p > C_v because at constant pressure, energy goes into both temperature increase and expansion work. For ideal gases: C_p - C_v = R."
  },
  {
    question: "What is the Dulong-Petit law?",
    answer: "Classical approximation: molar heat capacity of solids ≈ 3R ≈ 25 J/(mol·K) at high temperatures (works well for many metals at room temp)."
  },
  {
    question: "How do you calculate heat capacity of a mixture?",
    answer: "C_mix = Σm_ic_i where m_i and c_i are mass and specific heat of each component (mass-weighted average)."
  },
  {
    question: "What is the specific heat of aluminum?",
    answer: "0.897 J/(g·°C) at 25°C - explains why aluminum foil cools quickly (low heat capacity per gram)."
  },
  {
    question: "How do you calculate heat capacity from calorimetry data?",
    answer: "C = Q/ΔT where Q is measured heat input (from electrical energy or known reaction) and ΔT is temperature change."
  },
  {
    question: "What is the heat capacity of air?",
    answer: "~1.005 kJ/(kg·K) at constant pressure (c_p), ~0.718 kJ/(kg·K) at constant volume (c_v) for dry air at 20°C."
  },
  {
    question: "How does heat capacity vary with temperature?",
    answer: "Generally increases with T (especially near phase transitions) - quantum effects cause low-T decrease (Debye T³ law for solids)."
  },
  {
    question: "What is the specific heat of iron?",
    answer: "0.449 J/(g·°C) - lower than water, so iron heats/cools faster for same mass."
  },
  {
    question: "How do you calculate molar heat capacity?",
    answer: "Cₘ = M×c where M is molar mass (g/mol) and c is specific heat - gives heat per mole instead of per gram."
  },
  {
    question: "What is the heat capacity of ice?",
    answer: "2.09 J/(g·°C) - about half of liquid water's, explaining slower temperature changes when heating ice."
  },
  {
    question: "How do you calculate heat capacity ratio (γ)?",
    answer: "γ = C_p/C_v - important for gas thermodynamics (γ ≈ 1.4 for diatomic gases like N₂, O₂ at room temp)."
  },
  {
    question: "What is the specific heat of copper?",
    answer: "0.385 J/(g·°C) - excellent thermal conductor despite moderate heat capacity."
  },
  {
    question: "How do you calculate heat capacity in quantum systems?",
    answer: "Use Debye model (solids) or Einstein model (molecular vibrations) - predicts low-T behavior where classical theory fails."
  },
  {
    question: "What is the heat capacity of steam?",
    answer: "~2.08 J/(g·°C) at 100°C - varies significantly with pressure and temperature (unlike liquid water)."
  },
  {
    question: "How do you calculate heat capacity at phase transitions?",
    answer: "Infinite at exact transition point (latent heat dominates) - practical measurements average over temperature ranges."
  },
  {
    question: "What is the specific heat of gold?",
    answer: "0.129 J/(g·°C) - very low, contributing to gold's rapid thermal response."
  },
  {
    question: "How do you calculate heat capacity from vibrational modes?",
    answer: "For molecules: C_vib = ΣR(θᵢ/T)²e^(θᵢ/T)/(e^(θᵢ/T)-1)² where θᵢ are vibrational temperatures."
  },
  {
    question: "What is the heat capacity of diamond?",
    answer: "0.509 J/(g·°C) at 25°C - unusually low due to stiff covalent bonds (Debye temp ~2200K)."
  },
  {
    question: "How do you calculate heat capacity of alloys?",
    answer: "Kopp-Neumann rule: C_alloy ≈ Σx_iC_i where x_i is mole fraction of each component."
  },
  {
    question: "What is the specific heat of ethanol?",
    answer: "2.44 J/(g·°C) - higher than water, contributing to its effectiveness in thermometers."
  },
  {
    question: "How do you calculate heat capacity of nanomaterials?",
    answer: "Modified Debye model with size-dependent phonon confinement effects - typically reduced at nanoscale."
  },
  {
    question: "What is the heat capacity of granite?",
    answer: "~0.79 J/(g·°C) - explains thermal inertia in stone buildings."
  },
  {
    question: "How do you calculate heat capacity from spectroscopy data?",
    answer: "Integrate over all observed vibrational/rotational states using statistical mechanics partition functions."
  },
  {
    question: "What is the specific heat of mercury?",
    answer: "0.139 J/(g·°C) - very low, allowing quick thermal response in thermometers."
  },
  {
    question: "How do you calculate heat capacity of polymers?",
    answer: "Additive contributions from backbone (≈1 J/(g·K)) and side groups - glass transition causes sharp changes."
  },
  {
    question: "What is the heat capacity of concrete?",
    answer: "~0.88 J/(g·°C) - important for thermal mass calculations in buildings."
  },
  {
    question: "How do you calculate heat capacity of magnetic materials?",
    answer: "Include electronic contribution: C_mag ∝ T^(3/2) for ferromagnets below Curie temperature."
  },
  {
    question: "What is the specific heat of olive oil?",
    answer: "~1.97 J/(g·°C) - typical for organic liquids (lower than water)."
  },
  {
    question: "How do you calculate heat capacity of superconductors?",
    answer: "Exponential decrease below T_c: C_e ∝ e^(-Δ/kT) where Δ is superconducting gap."
  },
  {
    question: "What is the heat capacity of sand?",
    answer: "~0.835 J/(g·°C) - explains why beaches cool quickly at night."
  },
  {
    question: "How do you calculate heat capacity of plasma?",
    answer: "C_v = (3/2)Nk for monatomic, (5/2)Nk for diatomic - includes ionization energy at high temperatures."
  },
  {
    question: "What is the specific heat of wood?",
    answer: "~1.38 J/(g·°C) (varies by species) - higher than metals due to organic composition."
  },
  {
    question: "How do you calculate heat capacity of liquid crystals?",
    answer: "Peaks at phase transitions (nematic-smectic etc.) - modeled using Landau-de Gennes theory."
  },
  {
    question: "What is the heat capacity of human tissue?",
    answer: "~3.47 kJ/(kg·K) - similar to water content (used in hyperthermia treatments)."
  },
  {
    question: "How do you calculate heat capacity of supercritical fluids?",
    answer: "Use equations of state (e.g., Peng-Robinson) - exhibits liquid-like and gas-like properties."
  },
  {
    question: "What is the specific heat of glass?",
    answer: "~0.84 J/(g·°C) - explains why glassware heats unevenly."
  },
  {
    question: "How do you calculate heat capacity of metamaterials?",
    answer: "Effective medium theory - may exhibit anomalous thermal properties from engineered structures."
  },
  {
    question: "What is the heat capacity of soil?",
    answer: "~0.8 J/(g·°C) dry, ~1.5 J/(g·°C) wet - moisture content dramatically affects thermal properties."
  },
  {
    question: "How do you calculate heat capacity of graphene?",
    answer: "C ≈ (2π²k_B²T)/(3ħv_F²) per unit area at low T (linear dispersion relation)."
  },
  {
    question: "What is the specific heat of blood?",
    answer: "~3.6 J/(g·°C) - slightly lower than water due to dissolved solids."
  },
  {
    question: "How do you calculate heat capacity of high-entropy alloys?",
    answer: "Ab initio MD simulations - configurational entropy contributes significantly."
  },
  {
    question: "What is the heat capacity of the ocean?",
    answer: "~3.9×10²⁴ J/K total - enormous thermal buffer for climate system."
  },
  {
    question: "How do you calculate heat capacity of quantum dots?",
    answer: "Discrete energy levels create oscillatory C(T) - size-dependent quantization effects."
  },
  {
    question: "What is the specific heat of the human body?",
    answer: "~3.5 kJ/(kg·K) - used to calculate metabolic heat production and thermal regulation."
  }
];