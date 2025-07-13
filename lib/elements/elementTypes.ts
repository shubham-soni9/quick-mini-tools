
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
  boilingPoint: number; // K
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
}
