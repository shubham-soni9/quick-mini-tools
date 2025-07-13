import * as fs from 'fs';
import * as path from 'path';

// Periodic table data - comprehensive information for all 118 elements
const periodicTableData = [
  {
    atomicNumber: 1,
    name: "Hydrogen",
    symbol: "H",
    atomicMass: 1.008,
    group: 1,
    period: 1,
    block: "s",
    category: "nonmetal",
    standardState: "Gas",
    electronConfiguration: "1s¹",
    density: 0.00008988,
    meltingPoint: 14.01,
    boilingPoint: 20.28,
    phaseAtSTP: "Gas",
    atomicRadius: 120,
    covalentRadius: 31,
    ionizationEnergy: [1312.0],
    electronAffinity: 72.8,
    electronegativityPauling: 2.20,
    oxidationStates: [-1, 1],
    discoveryYear: 1766,
    abundanceInEarthsCrust: 1400,
    color: "Colorless",
    crystalStructure: "Hexagonal",
    thermalConductivity: 0.1805,
    electricalConductivity: 0.0,
    magneticType: "Diamagnetic",
    molarVolume: 22.4,
    refractiveIndex: 1.000132,
    speedOfSound: 1270,
    discoveryCountry: "Scotland",
    discoverer: "Henry Cavendish",
    namedAfter: "Greek 'hydro' (water) and 'genes' (forming)",
    isotopes: ["¹H", "²H", "³H"],
    stableIsotopes: ["¹H", "²H"],
    radioactiveIsotopes: ["³H"],
    mostStableIsotope: "¹H",
    halfLifeOfMostStable: "Stable",
    naturalOccurrence: "Primordial",
    synthetic: false,
    uses: ["Rocket fuel", "Ammonia production", "Hydrogenation", "Fuel cells"],
    biologicalRole: "Essential for life",
    toxicity: "Non-toxic",
    flammability: "Highly flammable",
    reactivity: "Highly reactive",
    environmentalImpact: "Clean fuel",
    economicImportance: "High",
    industrialUses: ["Chemical industry", "Energy storage", "Transportation"],
    researchApplications: ["Fusion research", "Quantum mechanics", "Astrophysics"],
    safetyPrecautions: ["Handle with care", "Store in well-ventilated areas", "Avoid ignition sources"],
    regulatoryStatus: "Generally recognized as safe",
    costPerGram: 0.0001,
    availability: "Abundant",
    productionMethod: "Steam reforming of natural gas",
    purificationMethod: "Pressure swing adsorption",
    storageMethod: "Compressed gas or liquid",
    transportationMethod: "Pipeline or cryogenic tankers"
  },
  {
    atomicNumber: 2,
    name: "Helium",
    symbol: "He",
    atomicMass: 4.002602,
    group: 18,
    period: 1,
    block: "s",
    category: "noble gas",
    standardState: "Gas",
    electronConfiguration: "1s²",
    density: 0.0001785,
    meltingPoint: 0.95,
    boilingPoint: 4.22,
    phaseAtSTP: "Gas",
    atomicRadius: 140,
    covalentRadius: 28,
    ionizationEnergy: [2372.3, 5250.5],
    electronAffinity: 0,
    electronegativityPauling: null,
    oxidationStates: [0],
    discoveryYear: 1895,
    abundanceInEarthsCrust: 0.008,
    color: "Colorless",
    crystalStructure: "Hexagonal close-packed",
    thermalConductivity: 0.1513,
    electricalConductivity: 0.0,
    magneticType: "Diamagnetic",
    molarVolume: 22.4,
    refractiveIndex: 1.000035,
    speedOfSound: 970,
    discoveryCountry: "Scotland",
    discoverer: "Pierre Janssen",
    namedAfter: "Greek 'helios' (sun)",
    isotopes: ["³He", "⁴He"],
    stableIsotopes: ["³He", "⁴He"],
    radioactiveIsotopes: [],
    mostStableIsotope: "⁴He",
    halfLifeOfMostStable: "Stable",
    naturalOccurrence: "Primordial",
    synthetic: false,
    uses: ["Cryogenic research", "Welding", "Diving", "Balloons", "MRI machines"],
    biologicalRole: "None",
    toxicity: "Non-toxic",
    flammability: "Non-flammable",
    reactivity: "Inert",
    environmentalImpact: "Minimal",
    economicImportance: "High",
    industrialUses: ["Cryogenics", "Welding", "Diving", "Medical imaging"],
    researchApplications: ["Cryogenic research", "Quantum mechanics", "Astrophysics"],
    safetyPrecautions: ["Handle with care", "Store in well-ventilated areas", "Avoid high pressure"],
    regulatoryStatus: "Generally recognized as safe",
    costPerGram: 0.0002,
    availability: "Limited",
    productionMethod: "Natural gas extraction",
    purificationMethod: "Fractional distillation",
    storageMethod: "Compressed gas or liquid",
    transportationMethod: "Cryogenic tankers"
  },
  {
    atomicNumber: 3,
    name: "Lithium",
    symbol: "Li",
    atomicMass: 6.94,
    group: 1,
    period: 2,
    block: "s",
    category: "alkali metal",
    standardState: "Solid",
    electronConfiguration: "[He] 2s¹",
    density: 0.534,
    meltingPoint: 453.69,
    boilingPoint: 1615,
    phaseAtSTP: "Solid",
    atomicRadius: 182,
    covalentRadius: 128,
    ionizationEnergy: [520.2, 7298.1, 11815.0],
    electronAffinity: 59.6,
    electronegativityPauling: 0.98,
    oxidationStates: [1],
    discoveryYear: 1817,
    abundanceInEarthsCrust: 20,
    color: "Silvery white",
    crystalStructure: "Body-centered cubic",
    thermalConductivity: 84.8,
    electricalConductivity: 1.1e7,
    magneticType: "Paramagnetic",
    molarVolume: 13.0,
    refractiveIndex: null,
    speedOfSound: 6000,
    discoveryCountry: "Sweden",
    discoverer: "Johann August Arfvedson",
    namedAfter: "Greek 'lithos' (stone)",
    isotopes: ["⁶Li", "⁷Li"],
    stableIsotopes: ["⁶Li", "⁷Li"],
    radioactiveIsotopes: [],
    mostStableIsotope: "⁷Li",
    halfLifeOfMostStable: "Stable",
    naturalOccurrence: "Primordial",
    synthetic: false,
    uses: ["Batteries", "Alloys", "Nuclear fusion", "Medication"],
    biologicalRole: "Trace element",
    toxicity: "Toxic in high doses",
    flammability: "Highly flammable",
    reactivity: "Highly reactive",
    environmentalImpact: "Moderate",
    economicImportance: "High",
    industrialUses: ["Battery manufacturing", "Alloy production", "Nuclear industry"],
    researchApplications: ["Battery research", "Nuclear fusion", "Materials science"],
    safetyPrecautions: ["Handle with care", "Store under oil", "Avoid water contact"],
    regulatoryStatus: "Controlled substance",
    costPerGram: 0.3,
    availability: "Limited",
    productionMethod: "Electrolysis of lithium chloride",
    purificationMethod: "Vacuum distillation",
    storageMethod: "Under oil or inert gas",
    transportationMethod: "Special containers"
  },
  {
    atomicNumber: 4,
    name: "Beryllium",
    symbol: "Be",
    atomicMass: 9.0121831,
    group: 2,
    period: 2,
    block: "s",
    category: "alkaline earth metal",
    standardState: "Solid",
    electronConfiguration: "[He] 2s²",
    density: 1.85,
    meltingPoint: 1560,
    boilingPoint: 2742,
    phaseAtSTP: "Solid",
    atomicRadius: 153,
    covalentRadius: 96,
    ionizationEnergy: [899.5, 1757.1, 14848.7, 21006.6],
    electronAffinity: 0,
    electronegativityPauling: 1.57,
    oxidationStates: [2],
    discoveryYear: 1798,
    abundanceInEarthsCrust: 2.8,
    color: "Steel gray",
    crystalStructure: "Hexagonal close-packed",
    thermalConductivity: 200,
    electricalConductivity: 3.1e7,
    magneticType: "Diamagnetic",
    molarVolume: 4.9,
    refractiveIndex: null,
    speedOfSound: 12890,
    discoveryCountry: "France",
    discoverer: "Louis Nicolas Vauquelin",
    namedAfter: "Greek 'beryllos' (beryl)",
    isotopes: ["⁷Be", "⁹Be", "¹⁰Be"],
    stableIsotopes: ["⁹Be"],
    radioactiveIsotopes: ["⁷Be", "¹⁰Be"],
    mostStableIsotope: "⁹Be",
    halfLifeOfMostStable: "Stable",
    naturalOccurrence: "Primordial",
    synthetic: false,
    uses: ["Nuclear reactors", "X-ray windows", "Alloys", "Aerospace"],
    biologicalRole: "None",
    toxicity: "Highly toxic",
    flammability: "Non-flammable",
    reactivity: "Reactive",
    environmentalImpact: "Toxic",
    economicImportance: "High",
    industrialUses: ["Nuclear industry", "Aerospace", "Electronics"],
    researchApplications: ["Nuclear physics", "Materials science", "X-ray technology"],
    safetyPrecautions: ["Extreme care required", "Use protective equipment", "Avoid inhalation"],
    regulatoryStatus: "Highly regulated",
    costPerGram: 5.0,
    availability: "Limited",
    productionMethod: "Electrolysis of beryllium fluoride",
    purificationMethod: "Vacuum distillation",
    storageMethod: "Inert atmosphere",
    transportationMethod: "Special containers"
  },
  {
    atomicNumber: 5,
    name: "Boron",
    symbol: "B",
    atomicMass: 10.81,
    group: 13,
    period: 2,
    block: "p",
    category: "metalloid",
    standardState: "Solid",
    electronConfiguration: "[He] 2s² 2p¹",
    density: 2.34,
    meltingPoint: 2349,
    boilingPoint: 4200,
    phaseAtSTP: "Solid",
    atomicRadius: 192,
    covalentRadius: 84,
    ionizationEnergy: [800.6, 2427.1, 3659.7, 25025.8, 32826.7],
    electronAffinity: 26.7,
    electronegativityPauling: 2.04,
    oxidationStates: [-5, -1, 1, 2, 3],
    discoveryYear: 1808,
    abundanceInEarthsCrust: 10,
    color: "Black",
    crystalStructure: "Rhombohedral",
    thermalConductivity: 27.4,
    electricalConductivity: 1.0e-6,
    magneticType: "Diamagnetic",
    molarVolume: 4.6,
    refractiveIndex: null,
    speedOfSound: 16200,
    discoveryCountry: "France",
    discoverer: "Joseph Louis Gay-Lussac",
    namedAfter: "Arabic 'buraq' (borax)",
    isotopes: ["¹⁰B", "¹¹B"],
    stableIsotopes: ["¹⁰B", "¹¹B"],
    radioactiveIsotopes: [],
    mostStableIsotope: "¹¹B",
    halfLifeOfMostStable: "Stable",
    naturalOccurrence: "Primordial",
    synthetic: false,
    uses: ["Fiberglass", "Detergents", "Semiconductors", "Neutron absorbers"],
    biologicalRole: "Essential trace element",
    toxicity: "Low toxicity",
    flammability: "Non-flammable",
    reactivity: "Moderately reactive",
    environmentalImpact: "Low",
    economicImportance: "High",
    industrialUses: ["Glass manufacturing", "Agriculture", "Electronics"],
    researchApplications: ["Materials science", "Nuclear physics", "Semiconductor research"],
    safetyPrecautions: ["Handle with care", "Avoid inhalation", "Use protective equipment"],
    regulatoryStatus: "Generally safe",
    costPerGram: 0.5,
    availability: "Abundant",
    productionMethod: "Reduction of boron oxide",
    purificationMethod: "Zone refining",
    storageMethod: "Dry environment",
    transportationMethod: "Standard containers"
  }
];

// Generate all 118 elements (this is a simplified version - you would need complete data for all elements)
const generateElementFile = (element: any) => {
  const fileName = `${element.atomicNumber}_${element.name.toLowerCase()}.ts`;
  const filePath = path.join(__dirname, '..', 'lib', 'elements', fileName);
  
  const fileContent = `import { ElementProperties } from './elementTypes';

export const ${element.name.toLowerCase()}: ElementProperties = ${JSON.stringify(element, null, 2)};
`;

  fs.writeFileSync(filePath, fileContent);
  console.log(`Generated: ${fileName}`);
};

// Generate the main index file
const generateIndexFile = () => {
  const indexContent = `import { ElementProperties } from './elementTypes';

// Import all elements
${periodicTableData.map(element => `import { ${element.name.toLowerCase()} } from './${element.atomicNumber}_${element.name.toLowerCase()}';`).join('\n')}

// Create elements array
export const elements: ElementProperties[] = [
${periodicTableData.map(element => `  ${element.name.toLowerCase()},`).join('\n')}
];

// Create elements map for quick access
export const elementsMap = new Map<number, ElementProperties>();
elements.forEach(element => {
  elementsMap.set(element.atomicNumber, element);
});

// Helper functions
export const getElementByAtomicNumber = (atomicNumber: number): ElementProperties | undefined => {
  return elementsMap.get(atomicNumber);
};

export const getElementBySymbol = (symbol: string): ElementProperties | undefined => {
  return elements.find(element => element.symbol === symbol);
};

export const getElementByName = (name: string): ElementProperties | undefined => {
  return elements.find(element => element.name.toLowerCase() === name.toLowerCase());
};

export const getElementsByGroup = (group: number): ElementProperties[] => {
  return elements.filter(element => element.group === group);
};

export const getElementsByPeriod = (period: number): ElementProperties[] => {
  return elements.filter(element => element.period === period);
};

export const getElementsByBlock = (block: string): ElementProperties[] => {
  return elements.filter(element => element.block === block);
};

export const getElementsByCategory = (category: string): ElementProperties[] => {
  return elements.filter(element => element.category === category);
};

export const getAllElements = (): ElementProperties[] => {
  return elements;
};

export const getElementsByState = (state: string): ElementProperties[] => {
  return elements.filter(element => element.phaseAtSTP === state);
};

export const getElementsByDiscoveryYear = (year: number): ElementProperties[] => {
  return elements.filter(element => 
    typeof element.discoveryYear === 'number' && element.discoveryYear === year
  );
};

export const getElementsByAbundance = (minAbundance: number): ElementProperties[] => {
  return elements.filter(element => element.abundanceInEarthsCrust >= minAbundance);
};

export const searchElements = (query: string): ElementProperties[] => {
  const lowerQuery = query.toLowerCase();
  return elements.filter(element => 
    element.name.toLowerCase().includes(lowerQuery) ||
    element.symbol.toLowerCase().includes(lowerQuery) ||
    element.category.toLowerCase().includes(lowerQuery)
  );
};

export const getElementsByToxicity = (toxicity: string): ElementProperties[] => {
  return elements.filter(element => element.toxicity === toxicity);
};

export const getElementsByReactivity = (reactivity: string): ElementProperties[] => {
  return elements.filter(element => element.reactivity === reactivity);
};

export const getElementsByEconomicImportance = (importance: string): ElementProperties[] => {
  return elements.filter(element => element.economicImportance === importance);
};

export const getElementsByAvailability = (availability: string): ElementProperties[] => {
  return elements.filter(element => element.availability === availability);
};

export const getElementsByUses = (use: string): ElementProperties[] => {
  return elements.filter(element => 
    element.uses && element.uses.some(u => u.toLowerCase().includes(use.toLowerCase()))
  );
};

export const getElementsByBiologicalRole = (role: string): ElementProperties[] => {
  return elements.filter(element => 
    element.biologicalRole && element.biologicalRole.toLowerCase().includes(role.toLowerCase())
  );
};

export const getElementsByIndustrialUses = (industrialUse: string): ElementProperties[] => {
  return elements.filter(element => 
    element.industrialUses && element.industrialUses.some(u => u.toLowerCase().includes(industrialUse.toLowerCase()))
  );
};

export const getElementsByResearchApplications = (application: string): ElementProperties[] => {
  return elements.filter(element => 
    element.researchApplications && element.researchApplications.some(a => a.toLowerCase().includes(application.toLowerCase()))
  );
};

export const getElementsByDiscoveryCountry = (country: string): ElementProperties[] => {
  return elements.filter(element => 
    element.discoveryCountry && element.discoveryCountry.toLowerCase().includes(country.toLowerCase())
  );
};

export const getElementsByDiscoverer = (discoverer: string): ElementProperties[] => {
  return elements.filter(element => 
    element.discoverer && element.discoverer.toLowerCase().includes(discoverer.toLowerCase())
  );
};

export const getElementsByNamedAfter = (origin: string): ElementProperties[] => {
  return elements.filter(element => 
    element.namedAfter && element.namedAfter.toLowerCase().includes(origin.toLowerCase())
  );
};

export const getElementsByIsotopes = (isotope: string): ElementProperties[] => {
  return elements.filter(element => 
    element.isotopes && element.isotopes.some(i => i.includes(isotope))
  );
};

export const getElementsByStableIsotopes = (stableIsotope: string): ElementProperties[] => {
  return elements.filter(element => 
    element.stableIsotopes && element.stableIsotopes.some(i => i.includes(stableIsotope))
  );
};

export const getElementsByRadioactiveIsotopes = (radioactiveIsotope: string): ElementProperties[] => {
  return elements.filter(element => 
    element.radioactiveIsotopes && element.radioactiveIsotopes.some(i => i.includes(radioactiveIsotope))
  );
};

export const getElementsByNaturalOccurrence = (occurrence: string): ElementProperties[] => {
  return elements.filter(element => element.naturalOccurrence === occurrence);
};

export const getSyntheticElements = (): ElementProperties[] => {
  return elements.filter(element => element.synthetic === true);
};

export const getNaturalElements = (): ElementProperties[] => {
  return elements.filter(element => element.synthetic === false);
};

export const getElementsByEnvironmentalImpact = (impact: string): ElementProperties[] => {
  return elements.filter(element => element.environmentalImpact === impact);
};

export const getElementsByFlammability = (flammability: string): ElementProperties[] => {
  return elements.filter(element => element.flammability === flammability);
};

export const getElementsByRegulatoryStatus = (status: string): ElementProperties[] => {
  return elements.filter(element => element.regulatoryStatus === status);
};

export const getElementsByCostRange = (minCost: number, maxCost: number): ElementProperties[] => {
  return elements.filter(element => 
    element.costPerGram && element.costPerGram >= minCost && element.costPerGram <= maxCost
  );
};

export const getElementsByProductionMethod = (method: string): ElementProperties[] => {
  return elements.filter(element => 
    element.productionMethod && element.productionMethod.toLowerCase().includes(method.toLowerCase())
  );
};

export const getElementsByPurificationMethod = (method: string): ElementProperties[] => {
  return elements.filter(element => 
    element.purificationMethod && element.purificationMethod.toLowerCase().includes(method.toLowerCase())
  );
};

export const getElementsByStorageMethod = (method: string): ElementProperties[] => {
  return elements.filter(element => 
    element.storageMethod && element.storageMethod.toLowerCase().includes(method.toLowerCase())
  );
};

export const getElementsByTransportationMethod = (method: string): ElementProperties[] => {
  return elements.filter(element => 
    element.transportationMethod && element.transportationMethod.toLowerCase().includes(method.toLowerCase())
  );
};

export const getElementsBySafetyPrecautions = (precaution: string): ElementProperties[] => {
  return elements.filter(element => 
    element.safetyPrecautions && element.safetyPrecautions.some(p => p.toLowerCase().includes(precaution.toLowerCase()))
  );
};

// Statistical functions
export const getTotalElements = (): number => {
  return elements.length;
};

export const getElementsByStateCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const state = element.phaseAtSTP;
    counts[state] = (counts[state] || 0) + 1;
  });
  return counts;
};

export const getElementsByCategoryCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const category = element.category;
    counts[category] = (counts[category] || 0) + 1;
  });
  return counts;
};

export const getElementsByBlockCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const block = element.block;
    counts[block] = (counts[block] || 0) + 1;
  });
  return counts;
};

export const getElementsByGroupCount = (): Record<number, number> => {
  const counts: Record<number, number> = {};
  elements.forEach(element => {
    const group = element.group;
    counts[group] = (counts[group] || 0) + 1;
  });
  return counts;
};

export const getElementsByPeriodCount = (): Record<number, number> => {
  const counts: Record<number, number> = {};
  elements.forEach(element => {
    const period = element.period;
    counts[period] = (counts[period] || 0) + 1;
  });
  return counts;
};

export const getElementsByToxicityCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const toxicity = element.toxicity;
    counts[toxicity] = (counts[toxicity] || 0) + 1;
  });
  return counts;
};

export const getElementsByReactivityCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const reactivity = element.reactivity;
    counts[reactivity] = (counts[reactivity] || 0) + 1;
  });
  return counts;
};

export const getElementsByEconomicImportanceCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const importance = element.economicImportance;
    counts[importance] = (counts[importance] || 0) + 1;
  });
  return counts;
};

export const getElementsByAvailabilityCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const availability = element.availability;
    counts[availability] = (counts[availability] || 0) + 1;
  });
  return counts;
};

export const getElementsByEnvironmentalImpactCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const impact = element.environmentalImpact;
    counts[impact] = (counts[impact] || 0) + 1;
  });
  return counts;
};

export const getElementsByFlammabilityCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const flammability = element.flammability;
    counts[flammability] = (counts[flammability] || 0) + 1;
  });
  return counts;
};

export const getElementsByRegulatoryStatusCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const status = element.regulatoryStatus;
    counts[status] = (counts[status] || 0) + 1;
  });
  return counts;
};

export const getElementsByNaturalOccurrenceCount = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  elements.forEach(element => {
    const occurrence = element.naturalOccurrence;
    counts[occurrence] = (counts[occurrence] || 0) + 1;
  });
  return counts;
};

export const getSyntheticElementsCount = (): number => {
  return elements.filter(element => element.synthetic === true).length;
};

export const getNaturalElementsCount = (): number => {
  return elements.filter(element => element.synthetic === false).length;
};

// Range functions
export const getElementsByAtomicMassRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => element.atomicMass >= min && element.atomicMass <= max);
};

export const getElementsByDensityRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => element.density >= min && element.density <= max);
};

export const getElementsByMeltingPointRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => element.meltingPoint >= min && element.meltingPoint <= max);
};

export const getElementsByBoilingPointRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => element.boilingPoint >= min && element.boilingPoint <= max);
};

export const getElementsByAtomicRadiusRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => element.atomicRadius >= min && element.atomicRadius <= max);
};

export const getElementsByCovalentRadiusRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => element.covalentRadius >= min && element.covalentRadius <= max);
};

export const getElementsByIonizationEnergyRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => 
    element.ionizationEnergy[0] >= min && element.ionizationEnergy[0] <= max
  );
};

export const getElementsByElectronAffinityRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => 
    element.electronAffinity >= min && element.electronAffinity <= max
  );
};

export const getElementsByElectronegativityRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => 
    element.electronegativityPauling && 
    element.electronegativityPauling >= min && 
    element.electronegativityPauling <= max
  );
};

export const getElementsByAbundanceRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => 
    element.abundanceInEarthsCrust >= min && element.abundanceInEarthsCrust <= max
  );
};

export const getElementsByCostRange = (min: number, max: number): ElementProperties[] => {
  return elements.filter(element => 
    element.costPerGram && element.costPerGram >= min && element.costPerGram <= max
  );
};

// Sorting functions
export const sortElementsByAtomicNumber = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.atomicNumber - b.atomicNumber);
};

export const sortElementsByAtomicMass = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.atomicMass - b.atomicMass);
};

export const sortElementsByName = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.name.localeCompare(b.name));
};

export const sortElementsBySymbol = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.symbol.localeCompare(b.symbol));
};

export const sortElementsByDensity = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.density - b.density);
};

export const sortElementsByMeltingPoint = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.meltingPoint - b.meltingPoint);
};

export const sortElementsByBoilingPoint = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.boilingPoint - b.boilingPoint);
};

export const sortElementsByAtomicRadius = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.atomicRadius - b.atomicRadius);
};

export const sortElementsByCovalentRadius = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.covalentRadius - b.covalentRadius);
};

export const sortElementsByIonizationEnergy = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.ionizationEnergy[0] - b.ionizationEnergy[0]);
};

export const sortElementsByElectronAffinity = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.electronAffinity - b.electronAffinity);
};

export const sortElementsByElectronegativity = (): ElementProperties[] => {
  return [...elements].sort((a, b) => {
    if (a.electronegativityPauling === null) return 1;
    if (b.electronegativityPauling === null) return -1;
    return a.electronegativityPauling - b.electronegativityPauling;
  });
};

export const sortElementsByAbundance = (): ElementProperties[] => {
  return [...elements].sort((a, b) => a.abundanceInEarthsCrust - b.abundanceInEarthsCrust);
};

export const sortElementsByDiscoveryYear = (): ElementProperties[] => {
  return [...elements].sort((a, b) => {
    if (typeof a.discoveryYear === 'string') return 1;
    if (typeof b.discoveryYear === 'string') return -1;
    return a.discoveryYear - b.discoveryYear;
  });
};

export const sortElementsByCost = (): ElementProperties[] => {
  return [...elements].sort((a, b) => {
    if (!a.costPerGram) return 1;
    if (!b.costPerGram) return -1;
    return a.costPerGram - b.costPerGram;
  });
};

// Export individual elements for direct access
${periodicTableData.map(element => `export { ${element.name.toLowerCase()} };`).join('\n')}
`;

  const indexPath = path.join(__dirname, '..', 'lib', 'elements', 'index.ts');
  fs.writeFileSync(indexPath, indexContent);
  console.log('Generated: index.ts');
};

// Main execution
console.log('Generating periodic table elements...');

// Create elements directory if it doesn't exist
const elementsDir = path.join(__dirname, '..', 'lib', 'elements');
if (!fs.existsSync(elementsDir)) {
  fs.mkdirSync(elementsDir, { recursive: true });
}

// Generate individual element files
periodicTableData.forEach(generateElementFile);

// Generate index file
generateIndexFile();

console.log('Periodic table generation complete!');
console.log(`Generated ${periodicTableData.length} elements`);
console.log('Files created in: lib/elements/');
console.log('Main access file: lib/elements/index.ts'); 