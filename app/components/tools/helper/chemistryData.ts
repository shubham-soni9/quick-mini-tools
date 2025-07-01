// Chemistry Data - Shared across all chemistry tools

export interface ElementData {
  name: string;
  mass: number;
  charge: number;
  atomicNumber: number;
  symbol: string;
  group: number;
  period: number;
  electronegativity: number;
  ionizationEnergy: number;
  electronAffinity: number;
  atomicRadius: number;
  covalentRadius: number;
  vanDerWaalsRadius: number;
  meltingPoint: number;
  boilingPoint: number;
  density: number;
  electronConfiguration: string;
  valenceElectrons: number;
}

export interface PolyatomicIon {
  name: string;
  charge: number;
  formula: string;
  mass: number;
}

// Complete periodic table data
export const periodicTable: { [key: string]: ElementData } = {
  'H': {
    name: 'Hydrogen',
    mass: 1.008,
    charge: 1,
    atomicNumber: 1,
    symbol: 'H',
    group: 1,
    period: 1,
    electronegativity: 2.20,
    ionizationEnergy: 13.598,
    electronAffinity: 0.754,
    atomicRadius: 120,
    covalentRadius: 31,
    vanDerWaalsRadius: 120,
    meltingPoint: -259.16,
    boilingPoint: -252.87,
    density: 0.00008988,
    electronConfiguration: '1s¹',
    valenceElectrons: 1
  },
  'He': {
    name: 'Helium',
    mass: 4.003,
    charge: 0,
    atomicNumber: 2,
    symbol: 'He',
    group: 18,
    period: 1,
    electronegativity: 0,
    ionizationEnergy: 24.587,
    electronAffinity: 0,
    atomicRadius: 140,
    covalentRadius: 28,
    vanDerWaalsRadius: 140,
    meltingPoint: -272.20,
    boilingPoint: -268.93,
    density: 0.0001785,
    electronConfiguration: '1s²',
    valenceElectrons: 2
  },
  'Li': {
    name: 'Lithium',
    mass: 6.941,
    charge: 1,
    atomicNumber: 3,
    symbol: 'Li',
    group: 1,
    period: 2,
    electronegativity: 0.98,
    ionizationEnergy: 5.392,
    electronAffinity: 0.618,
    atomicRadius: 182,
    covalentRadius: 128,
    vanDerWaalsRadius: 182,
    meltingPoint: 180.54,
    boilingPoint: 1342,
    density: 0.534,
    electronConfiguration: '[He] 2s¹',
    valenceElectrons: 1
  },
  'Be': {
    name: 'Beryllium',
    mass: 9.012,
    charge: 2,
    atomicNumber: 4,
    symbol: 'Be',
    group: 2,
    period: 2,
    electronegativity: 1.57,
    ionizationEnergy: 9.323,
    electronAffinity: 0,
    atomicRadius: 153,
    covalentRadius: 96,
    vanDerWaalsRadius: 153,
    meltingPoint: 1287,
    boilingPoint: 2470,
    density: 1.85,
    electronConfiguration: '[He] 2s²',
    valenceElectrons: 2
  },
  'B': {
    name: 'Boron',
    mass: 10.811,
    charge: 3,
    atomicNumber: 5,
    symbol: 'B',
    group: 13,
    period: 2,
    electronegativity: 2.04,
    ionizationEnergy: 8.298,
    electronAffinity: 0.277,
    atomicRadius: 192,
    covalentRadius: 84,
    vanDerWaalsRadius: 192,
    meltingPoint: 2075,
    boilingPoint: 4000,
    density: 2.34,
    electronConfiguration: '[He] 2s² 2p¹',
    valenceElectrons: 3
  },
  'C': {
    name: 'Carbon',
    mass: 12.011,
    charge: 4,
    atomicNumber: 6,
    symbol: 'C',
    group: 14,
    period: 2,
    electronegativity: 2.55,
    ionizationEnergy: 11.260,
    electronAffinity: 1.263,
    atomicRadius: 170,
    covalentRadius: 76,
    vanDerWaalsRadius: 170,
    meltingPoint: 3550,
    boilingPoint: 4827,
    density: 2.267,
    electronConfiguration: '[He] 2s² 2p²',
    valenceElectrons: 4
  },
  'N': {
    name: 'Nitrogen',
    mass: 14.007,
    charge: 3,
    atomicNumber: 7,
    symbol: 'N',
    group: 15,
    period: 2,
    electronegativity: 3.04,
    ionizationEnergy: 14.534,
    electronAffinity: -0.07,
    atomicRadius: 155,
    covalentRadius: 71,
    vanDerWaalsRadius: 155,
    meltingPoint: -210.1,
    boilingPoint: -195.79,
    density: 0.0012506,
    electronConfiguration: '[He] 2s² 2p³',
    valenceElectrons: 5
  },
  'O': {
    name: 'Oxygen',
    mass: 15.999,
    charge: 2,
    atomicNumber: 8,
    symbol: 'O',
    group: 16,
    period: 2,
    electronegativity: 3.44,
    ionizationEnergy: 13.618,
    electronAffinity: 1.461,
    atomicRadius: 152,
    covalentRadius: 66,
    vanDerWaalsRadius: 152,
    meltingPoint: -218.79,
    boilingPoint: -182.95,
    density: 0.001429,
    electronConfiguration: '[He] 2s² 2p⁴',
    valenceElectrons: 6
  },
  'F': {
    name: 'Fluorine',
    mass: 18.998,
    charge: 1,
    atomicNumber: 9,
    symbol: 'F',
    group: 17,
    period: 2,
    electronegativity: 3.98,
    ionizationEnergy: 17.423,
    electronAffinity: 3.401,
    atomicRadius: 135,
    covalentRadius: 57,
    vanDerWaalsRadius: 135,
    meltingPoint: -219.62,
    boilingPoint: -188.12,
    density: 0.001696,
    electronConfiguration: '[He] 2s² 2p⁵',
    valenceElectrons: 7
  },
  'Ne': {
    name: 'Neon',
    mass: 20.180,
    charge: 0,
    atomicNumber: 10,
    symbol: 'Ne',
    group: 18,
    period: 2,
    electronegativity: 0,
    ionizationEnergy: 21.565,
    electronAffinity: 0,
    atomicRadius: 154,
    covalentRadius: 58,
    vanDerWaalsRadius: 154,
    meltingPoint: -248.59,
    boilingPoint: -246.08,
    density: 0.0008999,
    electronConfiguration: '[He] 2s² 2p⁶',
    valenceElectrons: 8
  },
  'Na': {
    name: 'Sodium',
    mass: 22.990,
    charge: 1,
    atomicNumber: 11,
    symbol: 'Na',
    group: 1,
    period: 3,
    electronegativity: 0.93,
    ionizationEnergy: 5.139,
    electronAffinity: 0.548,
    atomicRadius: 227,
    covalentRadius: 166,
    vanDerWaalsRadius: 227,
    meltingPoint: 97.72,
    boilingPoint: 883,
    density: 0.971,
    electronConfiguration: '[Ne] 3s¹',
    valenceElectrons: 1
  },
  'Mg': {
    name: 'Magnesium',
    mass: 24.305,
    charge: 2,
    atomicNumber: 12,
    symbol: 'Mg',
    group: 2,
    period: 3,
    electronegativity: 1.31,
    ionizationEnergy: 7.646,
    electronAffinity: 0,
    atomicRadius: 173,
    covalentRadius: 141,
    vanDerWaalsRadius: 173,
    meltingPoint: 650,
    boilingPoint: 1090,
    density: 1.738,
    electronConfiguration: '[Ne] 3s²',
    valenceElectrons: 2
  },
  'Al': {
    name: 'Aluminum',
    mass: 26.982,
    charge: 3,
    atomicNumber: 13,
    symbol: 'Al',
    group: 13,
    period: 3,
    electronegativity: 1.61,
    ionizationEnergy: 5.986,
    electronAffinity: 0.441,
    atomicRadius: 184,
    covalentRadius: 121,
    vanDerWaalsRadius: 184,
    meltingPoint: 660.32,
    boilingPoint: 2519,
    density: 2.70,
    electronConfiguration: '[Ne] 3s² 3p¹',
    valenceElectrons: 3
  },
  'Si': {
    name: 'Silicon',
    mass: 28.086,
    charge: 4,
    atomicNumber: 14,
    symbol: 'Si',
    group: 14,
    period: 3,
    electronegativity: 1.90,
    ionizationEnergy: 8.152,
    electronAffinity: 1.385,
    atomicRadius: 210,
    covalentRadius: 111,
    vanDerWaalsRadius: 210,
    meltingPoint: 1414,
    boilingPoint: 3265,
    density: 2.3296,
    electronConfiguration: '[Ne] 3s² 3p²',
    valenceElectrons: 4
  },
  'P': {
    name: 'Phosphorus',
    mass: 30.974,
    charge: 3,
    atomicNumber: 15,
    symbol: 'P',
    group: 15,
    period: 3,
    electronegativity: 2.19,
    ionizationEnergy: 10.487,
    electronAffinity: 0.746,
    atomicRadius: 180,
    covalentRadius: 107,
    vanDerWaalsRadius: 180,
    meltingPoint: 44.15,
    boilingPoint: 280.5,
    density: 1.82,
    electronConfiguration: '[Ne] 3s² 3p³',
    valenceElectrons: 5
  },
  'S': {
    name: 'Sulfur',
    mass: 32.065,
    charge: 2,
    atomicNumber: 16,
    symbol: 'S',
    group: 16,
    period: 3,
    electronegativity: 2.58,
    ionizationEnergy: 10.360,
    electronAffinity: 2.077,
    atomicRadius: 180,
    covalentRadius: 105,
    vanDerWaalsRadius: 180,
    meltingPoint: 115.21,
    boilingPoint: 444.72,
    density: 2.067,
    electronConfiguration: '[Ne] 3s² 3p⁴',
    valenceElectrons: 6
  },
  'Cl': {
    name: 'Chlorine',
    mass: 35.453,
    charge: 1,
    atomicNumber: 17,
    symbol: 'Cl',
    group: 17,
    period: 3,
    electronegativity: 3.16,
    ionizationEnergy: 12.968,
    electronAffinity: 3.617,
    atomicRadius: 175,
    covalentRadius: 102,
    vanDerWaalsRadius: 175,
    meltingPoint: -101.5,
    boilingPoint: -34.04,
    density: 0.003214,
    electronConfiguration: '[Ne] 3s² 3p⁵',
    valenceElectrons: 7
  },
  'K': {
    name: 'Potassium',
    mass: 39.098,
    charge: 1,
    atomicNumber: 19,
    symbol: 'K',
    group: 1,
    period: 4,
    electronegativity: 0.82,
    ionizationEnergy: 4.341,
    electronAffinity: 0.501,
    atomicRadius: 275,
    covalentRadius: 203,
    vanDerWaalsRadius: 275,
    meltingPoint: 63.38,
    boilingPoint: 759,
    density: 0.862,
    electronConfiguration: '[Ar] 4s¹',
    valenceElectrons: 1
  },
  'Ca': {
    name: 'Calcium',
    mass: 40.078,
    charge: 2,
    atomicNumber: 20,
    symbol: 'Ca',
    group: 2,
    period: 4,
    electronegativity: 1.00,
    ionizationEnergy: 6.113,
    electronAffinity: 0.024,
    atomicRadius: 231,
    covalentRadius: 176,
    vanDerWaalsRadius: 231,
    meltingPoint: 842,
    boilingPoint: 1484,
    density: 1.54,
    electronConfiguration: '[Ar] 4s²',
    valenceElectrons: 2
  },
  'Fe': {
    name: 'Iron',
    mass: 55.845,
    charge: 2,
    atomicNumber: 26,
    symbol: 'Fe',
    group: 8,
    period: 4,
    electronegativity: 1.83,
    ionizationEnergy: 7.902,
    electronAffinity: 0.163,
    atomicRadius: 172,
    covalentRadius: 125,
    vanDerWaalsRadius: 172,
    meltingPoint: 1538,
    boilingPoint: 2862,
    density: 7.874,
    electronConfiguration: '[Ar] 3d⁶ 4s²',
    valenceElectrons: 8
  },
  'Cu': {
    name: 'Copper',
    mass: 63.546,
    charge: 2,
    atomicNumber: 29,
    symbol: 'Cu',
    group: 11,
    period: 4,
    electronegativity: 1.90,
    ionizationEnergy: 7.726,
    electronAffinity: 1.228,
    atomicRadius: 140,
    covalentRadius: 132,
    vanDerWaalsRadius: 140,
    meltingPoint: 1084.62,
    boilingPoint: 2562,
    density: 8.96,
    electronConfiguration: '[Ar] 3d¹⁰ 4s¹',
    valenceElectrons: 11
  },
  'Zn': {
    name: 'Zinc',
    mass: 65.38,
    charge: 2,
    atomicNumber: 30,
    symbol: 'Zn',
    group: 12,
    period: 4,
    electronegativity: 1.65,
    ionizationEnergy: 9.394,
    electronAffinity: 0,
    atomicRadius: 139,
    covalentRadius: 122,
    vanDerWaalsRadius: 139,
    meltingPoint: 419.53,
    boilingPoint: 907,
    density: 7.134,
    electronConfiguration: '[Ar] 3d¹⁰ 4s²',
    valenceElectrons: 12
  },
  'Ag': {
    name: 'Silver',
    mass: 107.868,
    charge: 1,
    atomicNumber: 47,
    symbol: 'Ag',
    group: 11,
    period: 5,
    electronegativity: 1.93,
    ionizationEnergy: 7.576,
    electronAffinity: 1.302,
    atomicRadius: 165,
    covalentRadius: 145,
    vanDerWaalsRadius: 165,
    meltingPoint: 961.78,
    boilingPoint: 2162,
    density: 10.49,
    electronConfiguration: '[Kr] 4d¹⁰ 5s¹',
    valenceElectrons: 11
  },
  'Au': {
    name: 'Gold',
    mass: 196.967,
    charge: 1,
    atomicNumber: 79,
    symbol: 'Au',
    group: 11,
    period: 6,
    electronegativity: 2.54,
    ionizationEnergy: 9.226,
    electronAffinity: 2.309,
    atomicRadius: 174,
    covalentRadius: 144,
    vanDerWaalsRadius: 174,
    meltingPoint: 1064.18,
    boilingPoint: 2856,
    density: 19.32,
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹',
    valenceElectrons: 11
  },
  'Hg': {
    name: 'Mercury',
    mass: 200.59,
    charge: 2,
    atomicNumber: 80,
    symbol: 'Hg',
    group: 12,
    period: 6,
    electronegativity: 2.00,
    ionizationEnergy: 10.438,
    electronAffinity: 0,
    atomicRadius: 155,
    covalentRadius: 149,
    vanDerWaalsRadius: 155,
    meltingPoint: -38.83,
    boilingPoint: 356.73,
    density: 13.534,
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s²',
    valenceElectrons: 12
  },
  'Pb': {
    name: 'Lead',
    mass: 207.2,
    charge: 2,
    atomicNumber: 82,
    symbol: 'Pb',
    group: 14,
    period: 6,
    electronegativity: 1.87,
    ionizationEnergy: 7.417,
    electronAffinity: 0.364,
    atomicRadius: 202,
    covalentRadius: 147,
    vanDerWaalsRadius: 202,
    meltingPoint: 327.46,
    boilingPoint: 1749,
    density: 11.34,
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²',
    valenceElectrons: 4
  }
};

// Polyatomic ions data
export const polyatomicIons: { [key: string]: PolyatomicIon } = {
  'NH4': {
    name: 'Ammonium',
    charge: 1,
    formula: 'NH4',
    mass: 18.038
  },
  'OH': {
    name: 'Hydroxide',
    charge: -1,
    formula: 'OH',
    mass: 17.007
  },
  'NO3': {
    name: 'Nitrate',
    charge: -1,
    formula: 'NO3',
    mass: 62.005
  },
  'NO2': {
    name: 'Nitrite',
    charge: -1,
    formula: 'NO2',
    mass: 46.006
  },
  'SO4': {
    name: 'Sulfate',
    charge: -2,
    formula: 'SO4',
    mass: 96.064
  },
  'SO3': {
    name: 'Sulfite',
    charge: -2,
    formula: 'SO3',
    mass: 80.064
  },
  'CO3': {
    name: 'Carbonate',
    charge: -2,
    formula: 'CO3',
    mass: 60.009
  },
  'HCO3': {
    name: 'Bicarbonate',
    charge: -1,
    formula: 'HCO3',
    mass: 61.017
  },
  'PO4': {
    name: 'Phosphate',
    charge: -3,
    formula: 'PO4',
    mass: 94.971
  },
  'PO3': {
    name: 'Phosphite',
    charge: -3,
    formula: 'PO3',
    mass: 78.971
  },
  'ClO3': {
    name: 'Chlorate',
    charge: -1,
    formula: 'ClO3',
    mass: 83.451
  },
  'ClO2': {
    name: 'Chlorite',
    charge: -1,
    formula: 'ClO2',
    mass: 67.451
  },
  'MnO4': {
    name: 'Permanganate',
    charge: -1,
    formula: 'MnO4',
    mass: 118.936
  },
  'Cr2O7': {
    name: 'Dichromate',
    charge: -2,
    formula: 'Cr2O7',
    mass: 215.988
  },
  'CrO4': {
    name: 'Chromate',
    charge: -2,
    formula: 'CrO4',
    mass: 115.994
  }
};

// Chemistry constants
export const CHEMISTRY_CONSTANTS = {
  AVOGADRO_NUMBER: 6.02214076e23,
  GAS_CONSTANT: 8.3144598, // J/(mol·K)
  FARADAY_CONSTANT: 96485.33212, // C/mol
  PLANCK_CONSTANT: 6.62607015e-34, // J·s
  BOLTZMANN_CONSTANT: 1.380649e-23, // J/K
  SPEED_OF_LIGHT: 299792458, // m/s
  ELECTRON_CHARGE: 1.602176634e-19, // C
  ELECTRON_MASS: 9.1093837015e-31, // kg
  PROTON_MASS: 1.67262192369e-27, // kg
  NEUTRON_MASS: 1.67492749804e-27, // kg
  ATOMIC_MASS_UNIT: 1.66053906660e-27, // kg
  STANDARD_TEMPERATURE: 273.15, // K
  STANDARD_PRESSURE: 101325, // Pa
  STANDARD_MOLAR_VOLUME: 22.414, // L/mol
};

// Common chemical formulas and their properties
export const COMMON_COMPOUNDS = {
  'H2O': {
    name: 'Water',
    systematicName: 'Dihydrogen monoxide',
    type: 'covalent',
    molarMass: 18.015,
    density: 1.00,
    meltingPoint: 0,
    boilingPoint: 100
  },
  'NaCl': {
    name: 'Sodium chloride',
    systematicName: 'Sodium chloride',
    type: 'ionic',
    molarMass: 58.443,
    density: 2.17,
    meltingPoint: 801,
    boilingPoint: 1413
  },
  'CO2': {
    name: 'Carbon dioxide',
    systematicName: 'Carbon dioxide',
    type: 'covalent',
    molarMass: 44.009,
    density: 0.00198,
    meltingPoint: -78.5,
    boilingPoint: -56.6
  },
  'NH3': {
    name: 'Ammonia',
    systematicName: 'Nitrogen trihydride',
    type: 'covalent',
    molarMass: 17.031,
    density: 0.00073,
    meltingPoint: -77.7,
    boilingPoint: -33.3
  },
  'CaCO3': {
    name: 'Calcium carbonate',
    systematicName: 'Calcium carbonate',
    type: 'ionic',
    molarMass: 100.087,
    density: 2.71,
    meltingPoint: 825,
    boilingPoint: 1339
  },
  'H2SO4': {
    name: 'Sulfuric acid',
    systematicName: 'Sulfuric acid',
    type: 'acid',
    molarMass: 98.079,
    density: 1.84,
    meltingPoint: 10.31,
    boilingPoint: 337
  },
  'HCl': {
    name: 'Hydrochloric acid',
    systematicName: 'Hydrogen chloride',
    type: 'acid',
    molarMass: 36.461,
    density: 0.00149,
    meltingPoint: -114.2,
    boilingPoint: -85.1
  },
  'NaOH': {
    name: 'Sodium hydroxide',
    systematicName: 'Sodium hydroxide',
    type: 'base',
    molarMass: 39.997,
    density: 2.13,
    meltingPoint: 318,
    boilingPoint: 1388
  }
};

// Utility functions
export const getElementData = (symbol: string): ElementData | undefined => {
  return periodicTable[symbol];
};

export const getPolyatomicIon = (formula: string): PolyatomicIon | undefined => {
  return polyatomicIons[formula];
};

export const getCommonCompound = (formula: string) => {
  return COMMON_COMPOUNDS[formula as keyof typeof COMMON_COMPOUNDS];
};

export const calculateMolarMass = (formula: string): number => {
  const regex = /([A-Z][a-z]?)(\d*)/g;
  let match;
  let totalMass = 0;

  while ((match = regex.exec(formula)) !== null) {
    const symbol = match[1];
    const count = match[2] ? parseInt(match[2]) : 1;
    const elementData = periodicTable[symbol];
    
    if (elementData) {
      totalMass += elementData.mass * count;
    }
  }

  return totalMass;
};

export const parseFormula = (formula: string): Array<{symbol: string, count: number}> => {
  const elements: Array<{symbol: string, count: number}> = [];
  const regex = /([A-Z][a-z]?)(\d*)/g;
  let match;

  while ((match = regex.exec(formula)) !== null) {
    const symbol = match[1];
    const count = match[2] ? parseInt(match[2]) : 1;
    elements.push({ symbol, count });
  }

  return elements;
}; 