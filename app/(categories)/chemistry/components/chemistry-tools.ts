import { Tool } from '@/app/components/constants';

export const chemistryTools: Tool[] = [
  // Chemistry Tools - General Chemistry
  {
    id: "atom-calculator",
    name: "Atom Calculator",
    description: "Find the number of protons, neutrons, and electrons in an atom.",
    icon: "⚛️",
    category: "chemistry",
    subcategory: "general-chemistry",    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "atomic-mass-calculator",
    name: "Atomic Mass Calculator",
    description: "Calculate atomic mass in atomic mass units and kilograms from protons and neutrons.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "general-chemistry",   ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "average-atomic-mass-calculator",
    name: "Average Atomic Mass Calculator",
    description: "Determine average atomic mass of elements based on isotopic mass and natural abundance.",
    icon: "📊",
    category: "chemistry",
    subcategory: "general-chemistry",    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "bond-order-calculator",
    name: "Bond Order Calculator",
    description: "Find bond order using Lewis structures or molecular orbital theory formulas.",
    icon: "🔗",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "chemical-name-calculator",
    name: "Chemical Name Calculator",
    description: "Generate the name of ionic compounds from their chemical formulas.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "effective-nuclear-charge-calculator",
    name: "Effective Nuclear Charge Calculator",
    description: "Calculate the effect of shielding on electrons in atoms.",
    icon: "⚡",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "electron-configuration-calculator",
    name: "Electron Configuration Calculator",
    description: "Find full electronic configuration and valence electrons of any periodic element.",
    icon: "🔋",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "electronegativity-calculator",
    name: "Electronegativity Calculator",
    description: "Calculate bond type formed between two atoms based on their electronegativities.",
    icon: "🧲",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "molar-mass-calculator",
    name: "Molar Mass Calculator",
    description: "Calculate grams contained in 1 mole of any element or chemical compound.",
    icon: "⚗️",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "percent-composition-calculator",
    name: "Percent Composition Calculator",
    description: "Compute percentage of elements by weight in a given chemical compound.",
    icon: "📈",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "percent-ionic-character-calculator",
    name: "Percent Ionic Character Calculator",
    description: "Find behavior of chemical bonds between any two atoms.",
    icon: "🔬",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "pka-calculator",
    name: "pKa Calculator",
    description: "Find pKa from pH using Henderson-Hasselbalch equation or acid dissociation constants.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "general-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Stoichiometry
  {
    id: "afr-calculator-air-fuel-ratio",
    name: "AFR Calculator (Air-Fuel Ratio)",
    description: "Calculate the rate between mass of air and mass of fuel in complete combustion.",
    icon: "🔥",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "atom-economy-calculator",
    name: "Atom Economy Calculator",
    description: "Estimate quantity of waste in chemical reactions.",
    icon: "♻️",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "avogadros-number-calculator",
    name: "Avogadro's Number Calculator",
    description: "Find the number of molecules in a mole.",
    icon: "🔢",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "grams-to-moles-calculator",
    name: "Grams to Moles Calculator",
    description: "Convert between grams and moles of a substance with specific mass.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "hydrogen-ion-concentration-calculator",
    name: "Hydrogen Ion Concentration Calculator",
    description: "Determine hydrogen ion concentration from pH values.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "molality-calculator",
    name: "Molality Calculator",
    description: "Find molal concentration given moles of solute and mass of solvent.",
    icon: "⚗️",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "molarity-calculator",
    name: "Molarity Calculator",
    description: "Determine solution molarity and understand molar concentration.",
    icon: "🧬",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "molar-mass-of-gas-calculator",
    name: "Molar Mass of Gas Calculator",
    description: "Calculate molar mass of a gas using the ideal gas law.",
    icon: "💨",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "mole-calculator",
    name: "Mole Calculator",
    description: "Convert between moles, molecular weight and mass.",
    icon: "🔢",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "molecular-weight-calculator",
    name: "Molecular Weight Calculator",
    description: "Calculate the mass of a given molecule.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "mole-fraction-calculator",
    name: "Mole Fraction Calculator",
    description: "Calculate mole fractions using two different methods.",
    icon: "📊",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "normality-calculator",
    name: "Normality Calculator",
    description: "Find number of equivalents present per liter of solution.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ppm-to-molarity-calculator",
    name: "PPM to Molarity Calculator",
    description: "Convert ppm (parts per million) to molarity for solutions.",
    icon: "🔄",
    category: "chemistry",
    subcategory: "stoichiometry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Mixtures and Solutions
  {
    id: "activity-coefficient-calculator",
    name: "Activity Coefficient Calculator",
    description: "Determine ratio of chemical activity to molar concentration of a substance.",
    icon: "📊",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "alligation-calculator",
    name: "Alligation Calculator",
    description: "Calculate alligation ratios of two solutions to produce intermediate concentration.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "bleach-dilution-calculator",
    name: "Bleach Dilution Calculator",
    description: "Calculate chlorine and water needed for desired bleach concentration.",
    icon: "🧴",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "buffer-capacity-calculator",
    name: "Buffer Capacity Calculator",
    description: "Calculate resistance of a buffer to pH change.",
    icon: "🛡️",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "buffer-ph-calculator",
    name: "Buffer pH Calculator",
    description: "Compute pH of a buffer based on acid or base components.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "concentration-calculator",
    name: "Concentration Calculator",
    description: "Recompute concentration (molarity and percentage concentration).",
    icon: "📊",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "dilution-factor-calculator",
    name: "Dilution Factor Calculator",
    description: "Calculate how much you are diluting a solution.",
    icon: "💧",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "henderson-hasselbalch-calculator",
    name: "Henderson-Hasselbalch Calculator",
    description: "Assess pH of buffer solutions using biochemical calculations.",
    icon: "🧬",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "mass-percent-calculator",
    name: "Mass Percent Calculator",
    description: "Find ratio between mass of mixture component and total mass.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "mixing-ratio-calculator",
    name: "Mixing Ratio Calculator",
    description: "Compute percentages of substances in a mixture for desired ratios.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "neutralization-calculator",
    name: "Neutralization Calculator",
    description: "Find normality of a solution through neutralization reactions.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "percentage-concentration-to-molarity-calculator",
    name: "Percentage Concentration to Molarity Calculator",
    description: "Convert percentage concentration to molarity easily.",
    icon: "🔄",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "percent-solution-calculator",
    name: "Percent Solution Calculator",
    description: "Find mass by volume percentage, mass percentage, and volume percentage.",
    icon: "📊",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ph-calculator",
    name: "pH Calculator",
    description: "Determine pH from H⁺ molar concentration, Ka, and solution concentration.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "raoults-law-calculator",
    name: "Raoult's Law Calculator",
    description: "Calculate vapor pressure of ideal solutions and pure solvents.",
    icon: "💨",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "reconstitution-calculator",
    name: "Reconstitution Calculator",
    description: "Evaluate volume and mass required to reconstruct drugs from dry ingredients.",
    icon: "💊",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "saponification-value-calculator",
    name: "Saponification Value Calculator",
    description: "Determine saponification number of fats based on molarity and weight.",
    icon: "🧼",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "serial-dilution-calculator",
    name: "Serial Dilution Calculator",
    description: "Calculate all necessary information for carrying out serial dilutions.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "solution-dilution-calculator",
    name: "Solution Dilution Calculator",
    description: "Calculate how to dilute stock solutions of known concentration.",
    icon: "💧",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "tds-calculator",
    name: "TDS Calculator",
    description: "Determine water's total dissolved solids from chemistry analysis or conductivity.",
    icon: "💧",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "titration-calculator",
    name: "Titration Calculator",
    description: "Determine molarity of solutions through titration calculations.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "water-hardness-calculator",
    name: "Water Hardness Calculator",
    description: "Estimate water hardness based on calcium and magnesium concentration.",
    icon: "💧",
    category: "chemistry",
    subcategory: "mixtures-solutions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Chemical Reactions
  {
    id: "activation-energy-calculator",
    name: "Activation Energy Calculator",
    description: "Find energy required to start chemical reactions using Arrhenius equation.",
    icon: "⚡",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "actual-yield-calculator",
    name: "Actual Yield Calculator",
    description: "Calculate how much product you will make in a chemical reaction.",
    icon: "📊",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "arrhenius-equation-calculator",
    name: "Arrhenius Equation Calculator",
    description: "Find number of successful collisions and rate constant in reactions.",
    icon: "🔬",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "equilibrium-constant-calculator",
    name: "Equilibrium Constant Calculator",
    description: "Calculate equilibrium constant of reversible chemical reactions.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "kp-calculator",
    name: "Kp Calculator",
    description: "Find relationship between equilibrium constants Kp and Kc.",
    icon: "📊",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "molar-ratio-calculator",
    name: "Molar Ratio Calculator",
    description: "Determine molar ratio between reactants and products in balanced reactions.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "percent-yield-calculator",
    name: "Percent Yield Calculator",
    description: "Find reaction efficiency and percent yield of chemical reactions.",
    icon: "📈",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "rate-constant-calculator",
    name: "Rate Constant Calculator",
    description: "Compute rate constant, reaction rate, or concentration using rate laws.",
    icon: "⚡",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "reaction-quotient-calculator",
    name: "Reaction Quotient Calculator",
    description: "Calculate Q for reactions and master reaction quotient in chemistry.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "theoretical-yield-calculator",
    name: "Theoretical Yield Calculator",
    description: "Calculate maximum possible product yield in chemical reactions.",
    icon: "📊",
    category: "chemistry",
    subcategory: "chemical-reactions",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Chemical Thermodynamics
  {
    id: "boiling-point-calculator",
    name: "Boiling Point Calculator",
    description: "Find boiling points of common substances at given pressures.",
    icon: "🌡️",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "boiling-point-at-altitude-calculator",
    name: "Boiling Point at Altitude Calculator",
    description: "Find boiling point of water at different altitudes.",
    icon: "🏔️",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "boiling-point-elevation-calculator",
    name: "Boiling Point Elevation Calculator",
    description: "Determine change in boiling point of solutions.",
    icon: "📈",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "entropy-calculator",
    name: "Entropy Calculator",
    description: "Calculate entropy using Gibbs free energy and entropy change formulas.",
    icon: "📊",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "freezing-point-depression-calculator",
    name: "Freezing Point Depression Calculator",
    description: "Determine effect of nonvolatile solutes on freezing point temperature.",
    icon: "❄️",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "gibbs-free-energy-calculator",
    name: "Gibbs Free Energy Calculator",
    description: "Determine whether reactions are spontaneous or non-spontaneous.",
    icon: "⚡",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "gibbs-phase-rule-calculator",
    name: "Gibbs' Phase Rule Calculator",
    description: "Find degrees of freedom with known components and phases.",
    icon: "📐",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "heat-of-combustion-calculator",
    name: "Heat of Combustion Calculator",
    description: "Determine heat released during combustion processes.",
    icon: "🔥",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "stp-calculator-standard-temperature-pressure",
    name: "STP Calculator (Standard Temperature and Pressure)",
    description: "Compute volume and moles of substances in standard conditions.",
    icon: "🌡️",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "vapor-pressure-calculator",
    name: "Vapor Pressure Calculator",
    description: "Learn about phase transition, latent heat, and Clausius-Clapeyron equation.",
    icon: "💨",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "vapor-pressure-of-water-calculator",
    name: "Vapor Pressure of Water Calculator",
    description: "Find vapor pressure at specific temperatures using multiple formulas.",
    icon: "💧",
    category: "chemistry",
    subcategory: "chemical-thermodynamics",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Electrochemistry
  {
    id: "cell-emf-calculator-electromotive-force",
    name: "Cell EMF Calculator",
    description: "Calculate electromotive force of electrochemical cells.",
    icon: "🔋",
    category: "chemistry",
    subcategory: "electrochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "electrolysis-calculator",
    name: "Electrolysis Calculator",
    description: "Learn principles of electrochemistry using Faraday's law of electrolysis.",
    icon: "⚡",
    category: "chemistry",
    subcategory: "electrochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ionic-strength-calculator",
    name: "Ionic Strength Calculator",
    description: "Calculate ionic strength of solutions based on ions present and their charge.",
    icon: "⚡",
    category: "chemistry",
    subcategory: "electrochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "lattice-energy-calculator",
    name: "Lattice Energy Calculator",
    description: "Find amount of energy stored within large ionic compounds.",
    icon: "💎",
    category: "chemistry",
    subcategory: "electrochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "nernst-equation-calculator",
    name: "Nernst Equation Calculator",
    description: "Apply fundamental electrochemistry equation to find reduction potential.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "electrochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Physical Chemistry
  {
    id: "diffusion-coefficient-calculator",
    name: "Diffusion Coefficient Calculator",
    description: "Calculate diffusion coefficient in Einstein-Smoluchowski diffusion processes.",
    icon: "🌊",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "rate-of-effusion-calculator",
    name: "Rate of Effusion Calculator",
    description: "Calculate rate of diffusion or effusion of gases based on molar weights.",
    icon: "💨",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "half-life-calculator",
    name: "Half-Life Calculator",
    description: "Analyze radioactive decay and half-life calculations.",
    icon: "☢️",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "langmuir-isotherm-calculator",
    name: "Langmuir Isotherm Calculator",
    description: "Compute fraction of adsorbent surface covered by adsorbate.",
    icon: "📊",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "osmotic-pressure-calculator",
    name: "Osmotic Pressure Calculator",
    description: "Find pressure required to completely stop osmosis process.",
    icon: "💧",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "partial-pressure-calculator",
    name: "Partial Pressure Calculator",
    description: "Calculate partial pressures using various formulas and gas laws.",
    icon: "💨",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "radioactive-decay-calculator",
    name: "Radioactive Decay Calculator",
    description: "Understand radioactive decay and activity of substances.",
    icon: "☢️",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "two-photon-absorption-calculator",
    name: "Two-Photon Absorption Calculator",
    description: "Calculate expected excitation rate in two-photon absorption processes.",
    icon: "🔬",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "young-laplace-equation-calculator",
    name: "Young-Laplace Equation Calculator",
    description: "Determine liquid's capillary pressure and height in tubes.",
    icon: "💧",
    category: "chemistry",
    subcategory: "physical-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Organic Chemistry
  {
    id: "chemical-oxygen-demand-calculator",
    name: "Chemical Oxygen Demand Calculator",
    description: "Determine oxygen needed to oxidize organic compounds in water.",
    icon: "💧",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "combustion-analysis-calculator",
    name: "Combustion Analysis Calculator",
    description: "Determine empirical and molecular formulas of C, H, O compounds.",
    icon: "🔥",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "combustion-reaction-calculator",
    name: "Combustion Reaction Calculator",
    description: "Generate balanced combustion reactions for hydrocarbons and organic compounds.",
    icon: "🔥",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "crude-protein-calculator",
    name: "Crude Protein Calculator",
    description: "Estimate protein content using Kjeldahl method analysis.",
    icon: "🥩",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "degree-of-unsaturation-calculator",
    name: "Degree of Unsaturation Calculator",
    description: "Determine number of rings and pi bonds using molecular formulas.",
    icon: "🔗",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "double-bond-equivalent-calculator",
    name: "Double Bond Equivalent Calculator",
    description: "Find number of double bonds, triple bonds, or rings in organic molecules.",
    icon: "🔗",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "liquid-ethylene-density-calculator",
    name: "Liquid Ethylene Density Calculator",
    description: "Calculate and look up density of liquid ethylene at specific conditions.",
    icon: "💧",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "radiocarbon-dating-calculator-carbon-14",
    name: "Radiocarbon Dating Calculator",
    description: "Determine age of prehistoric organic samples using carbon-14 dating.",
    icon: "⏰",
    category: "chemistry",
    subcategory: "organic-chemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Biochemistry
  {
    id: "calibration-curve-calculator",
    name: "Calibration Curve Calculator",
    description: "Find concentration of unknown samples using calibration curves.",
    icon: "📊",
    category: "chemistry",
    subcategory: "biochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "enzyme-activity-calculator",
    name: "Enzyme Activity Calculator",
    description: "Determine amount of enzymes needed for desired activity levels.",
    icon: "🧬",
    category: "chemistry",
    subcategory: "biochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "isoelectric-point-calculator",
    name: "Isoelectric Point Calculator",
    description: "Determine pH value of molecules that carry no net charge.",
    icon: "⚖️",
    category: "chemistry",
    subcategory: "biochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "michaelis-menten-equation-calculator",
    name: "Michaelis-Menten Equation Calculator",
    description: "Compute kinetics of one-substrate enzyme-catalyzed reactions.",
    icon: "🧬",
    category: "chemistry",
    subcategory: "biochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "protein-solubility-calculator",
    name: "Protein Solubility Calculator",
    description: "Calculate percentage concentration of proteins in saturated solutions.",
    icon: "🥚",
    category: "chemistry",
    subcategory: "biochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "resuspension-calculator",
    name: "Resuspension Calculator",
    description: "Create stock solutions for dissolving oligos and biomolecules.",
    icon: "🧪",
    category: "chemistry",
    subcategory: "biochemistry",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Chemistry Tools - Other Calculators
  {
    id: "beer-lambert-law-calculator",
    name: "Beer-Lambert Law Calculator",
    description: "Calculate absorbance of light as it passes through substances.",
    icon: "🔬",
    category: "chemistry",
    subcategory: "other-calculators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "cubic-cell-calculator",
    name: "Cubic Cell Calculator",
    description: "Discover crystallography with cubic cell calculations.",
    icon: "💎",
    category: "chemistry",
    subcategory: "other-calculators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "detention-time-calculator",
    name: "Detention Time Calculator",
    description: "Determine time fluid is kept inside tanks of given volume and flow rate.",
    icon: "⏱️",
    category: "chemistry",
    subcategory: "other-calculators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "hydraulic-retention-time-calculator",
    name: "Hydraulic Retention Time Calculator",
    description: "Calculate length of time liquid remains in reactors or aeration tanks.",
    icon: "💧",
    category: "chemistry",
    subcategory: "other-calculators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "miller-indices-calculator",
    name: "Miller Indices Calculator",
    description: "Find interplanar distance for cubic crystal systems.",
    icon: "💎",
    category: "chemistry",
    subcategory: "other-calculators",
    ready: false,
    updatedAt: new Date("2025-04-07")
  }
]; 
