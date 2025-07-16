
export interface ElementProperties {
  // Basic Properties (Most Important)
  atomicNumber: number;
  name: string;
  symbol: string;
  atomicMass: number; // In AMU
  group: number;
  period: number;
  block: string; // s, p, d, f
  category: string; // e.g., "alkali metal", "noble gas"
  standardState: string; // e.g., "Gas", "Liquid", "Solid"
  electronConfiguration: string;
  
  // Physical Properties (Essential)
  density: number; // g/cm³
  meltingPoint: number; // K
  boilingPoint: number | null; // K
  phaseAtSTP: string; // "Solid", "Liquid", "Gas"
  
  // Atomic Properties (Key)
  atomicRadius: number; // pm
  covalentRadius: number; // pm
  ionizationEnergy: number[]; // kJ/mol, array for multiple ionization energies
  electronAffinity: number; // kJ/mol
  electronegativityPauling: number | null;
  oxidationStates: number[];
  
  // Discovery and Abundance
  discoveryYear: number | string; // Can be "ancient"
  abundanceInEarthsCrust: number; // ppm

  // Additional Physical Properties
  color?: string;
  crystalStructure?: string;
  thermalConductivity?: number;
  electricalConductivity?: number;
  magneticType?: string;
  molarVolume?: number;
  refractiveIndex?: number | null;
  speedOfSound?: number | null;
  youngsModulus?: number | null;
  shearModulus?: number | null;
  bulkModulus?: number | null;
  poissonRatio?: number | null;
  mohsHardness?: number | null;
  vickersHardness?: number | null;
  brinellHardness?: number | null;
  densityAtSTP?: number;
  triplePoint?: number;
  criticalPoint?: number | null;
  heatOfFusion?: number | null;
  heatOfVaporization?: number | null;
  specificHeatCapacity?: number | null;
  molarHeatCapacity?: number | null;
  thermalExpansion?: number | null;
  electricalResistivity?: number | null;
  superconductingPoint?: number | null;
  curiePoint?: number | null;
  neelPoint?: number | null;
  adiabaticIndex?: number | null;
  surfaceTension?: number | null;
  viscosity?: number | null;
  compressibility?: number | null;
  bulkModulusAtSTP?: number | null;
  shearModulusAtSTP?: number | null;
  youngsModulusAtSTP?: number | null;
  poissonRatioAtSTP?: number | null;
  thermalDiffusivity?: number | null;
  thermalExpansionCoefficient?: number | null;
  electricalConductivityAtSTP?: number;
  thermalConductivityAtSTP?: number;
  magneticSusceptibility?: number | null;
  volumeMagneticSusceptibility?: number | null;
  massMagneticSusceptibility?: number | null;
  molarMagneticSusceptibility?: number | null;
  electricalType?: string;
  resistivity?: number | null;
  superconductingPointTemperature?: number | null;
  colorCategory?: string;
  stateAtRoomTemperature?: string;
  halfLife?: string | null;
  decayMode?: string | null;
  neutronCrossSection?: number;
  neutronMassAbsorption?: number;
  quantumNumbers?: string;
  casNumber?: string;
  pubchemCID?: number;
  chemSpiderID?: number;
  atomicRadiusCalculated?: number;
  covalentRadiusCalculated?: number;
  vanDerWaalsRadius?: number;
  crystalStructureType?: string;
  spaceGroup?: string;
  latticeConstants?: { a: number; b: number; c: number; alpha: number; beta: number; gamma: number };
  atomicVolume?: number;
  atomicWeight?: number;
  atomicWeightUncertainty?: number | null;
  abundanceInUniverse?: number;
  abundanceInSun?: number;
  abundanceInMeteorites?: number;
  abundanceInOcean?: number;
  abundanceInHumanBody?: number;
  discoveryCountry?: string;
  discoverer?: string;
  namedAfter?: string;
  isotopes?: string[];
  stableIsotopes?: string[];
  radioactiveIsotopes?: string[];
  mostStableIsotope?: string;
  halfLifeOfMostStable?: string;
  naturalOccurrence?: string;
  synthetic?: boolean;
  uses?: string[];
  biologicalRole?: string;
  toxicity?: string;
  flammability?: string;
  reactivity?: string;
  environmentalImpact?: string;
  economicImportance?: string;
  industrialUses?: string[];
  researchApplications?: string[];
  safetyPrecautions?: string[];
  regulatoryStatus?: string;
  costPerGram?: number;
  availability?: string;
  productionMethod?: string;
  purificationMethod?: string;
  storageMethod?: string;
  transportationMethod?: string;
}
