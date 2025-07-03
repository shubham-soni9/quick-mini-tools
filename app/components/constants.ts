export interface Category {
  name: string;
  slug: string;
  icon?: string;
  lightColor?: string; // Light background color for the category
  subcategories?: Subcategory[];
}

export interface Subcategory {
  name: string;
  slug: string;
  icon?: string;
  description?: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  subcategory?: string; // New field for subcategories
  ready?: boolean; // defaults to false - set to true to show on website and include in sitemap
  createdAt?: Date; // When the tool was created
  updatedAt?: Date; // When the tool was last updated
}

export const categories: Category[] = [
  { name: "All", slug: "all", icon: "🧰", lightColor: "bg-gray-50 dark:bg-gray-800" },
  { 
    name: "Development", 
    slug: "development", 
    icon: "💻", 
    lightColor: "bg-blue-50 dark:bg-blue-900/20",
    subcategories: [
      { name: "Code Tools", slug: "code-tools", icon: "💻", description: "Programming and code utilities" },
      { name: "Data Formats", slug: "data-formats", icon: "📋", description: "JSON, XML, and data formatting tools" },
      { name: "Security", slug: "security", icon: "🔐", description: "Encryption, hashing, and security tools" },
      { name: "Web Development", slug: "web-development", icon: "🌐", description: "Web-specific development tools" }
    ]
  },
  { 
    name: "Finance", 
    slug: "finance", 
    icon: "💰", 
    lightColor: "bg-green-50 dark:bg-green-900/20",
    subcategories: [
      { name: "Loans & Debt", slug: "loans-debt", icon: "💳", description: "Loan calculators and debt management" },
      { name: "Mortgage & Real Estate", slug: "mortgage-real-estate", icon: "🏠", description: "Home buying and real estate tools" },
      { name: "Investments & Wealth", slug: "investments-wealth", icon: "📈", description: "Investment planning and wealth building" },
      { name: "Taxes & Accounting", slug: "taxes-accounting", icon: "🧮", description: "Tax calculations and financial planning" },
      { name: "Retirement & Savings", slug: "retirement-savings", icon: "👴", description: "Retirement planning and savings tools" },
      { name: "Currency & Crypto", slug: "currency-crypto", icon: "🌍", description: "Currency conversion and cryptocurrency tools" }
    ]
  },
  { 
    name: "Network", 
    slug: "network", 
    icon: "🌐", 
    lightColor: "bg-cyan-50 dark:bg-cyan-900/20",
    subcategories: [
      { name: "DNS & Domain", slug: "dns-domain", icon: "🌍", description: "DNS lookup and domain tools" },
      { name: "Network Diagnostics", slug: "network-diagnostics", icon: "🔍", description: "Network testing and diagnostics" },
      { name: "Browser & HTTP", slug: "browser-http", icon: "🌐", description: "Browser and HTTP analysis tools" },
      { name: "Network Utilities", slug: "network-utilities", icon: "🔧", description: "Network calculation and utility tools" },
      { name: "Developer Tools", slug: "developer-tools", icon: "💻", description: "Developer-focused network tools" }
    ]
  },
  { 
    name: "Health", 
    slug: "health", 
    icon: "❤️", 
    lightColor: "bg-red-50 dark:bg-red-900/20",
    subcategories: [
      { name: "Body & Fitness", slug: "body-fitness", icon: "🏃", description: "Body measurements and fitness calculators" },
      { name: "Diet & Nutrition", slug: "diet-nutrition", icon: "🥗", description: "Nutrition and diet planning tools" },
      { name: "Mental & Lifestyle", slug: "mental-lifestyle", icon: "😴", description: "Mental health and lifestyle tools" },
      { name: "Pregnancy & Women's Health", slug: "pregnancy-womens-health", icon: "🤱", description: "Pregnancy and women's health calculators" },
      { name: "Medical & Health Monitoring", slug: "medical-health-monitoring", icon: "🩺", description: "Medical calculations and health monitoring" }
    ]
  },
  { 
    name: "Chemistry", 
    slug: "chemistry", 
    icon: "🧪", 
    lightColor: "bg-purple-50 dark:bg-purple-900/20",
    subcategories: [
      { name: "General Chemistry", slug: "general-chemistry", icon: "⚛️", description: "Basic atomic and molecular calculations" },
      { name: "Stoichiometry", slug: "stoichiometry", icon: "🧪", description: "Chemical reaction calculations and mole conversions" },
      { name: "Mixtures & Solutions", slug: "mixtures-solutions", icon: "⚗️", description: "Solution chemistry and concentration calculations" },
      { name: "Chemical Reactions", slug: "chemical-reactions", icon: "💥", description: "Reaction kinetics and equilibrium calculations" },
      { name: "Chemical Thermodynamics", slug: "chemical-thermodynamics", icon: "🌡️", description: "Thermodynamic properties and phase changes" },
      { name: "Electrochemistry", slug: "electrochemistry", icon: "🔋", description: "Electrochemical cells and reactions" },
      { name: "Physical Chemistry", slug: "physical-chemistry", icon: "🥼", description: "Physical properties and kinetics" },
      { name: "Organic Chemistry", slug: "organic-chemistry", icon: "🛢️", description: "Organic compounds and reactions" },
      { name: "Biochemistry", slug: "biochemistry", icon: "🧫", description: "Biological molecules and enzyme kinetics" },
      { name: "Other Calculators", slug: "other-calculators", icon: "🔬", description: "Miscellaneous chemistry tools" }
    ]
  },
  { 
    name: "Physics", 
    slug: "physics", 
    icon: "⚡", 
    lightColor: "bg-indigo-50 dark:bg-indigo-900/20",
    subcategories: [
      { name: "Kinematics", slug: "kinematics", icon: "⏱️", description: "Motion and movement calculations" },
      { name: "Dynamics", slug: "dynamics", icon: "➡️", description: "Forces and why things move" },
      { name: "Statics", slug: "statics", icon: "⚖️", description: "When things don't move" },
      { name: "Energy, Work & Power", slug: "energy-work-power", icon: "⚡", description: "Energy calculations and power systems" },
      { name: "Rotational & Periodic Motion", slug: "rotational-periodic-motion", icon: "🌎", description: "Circular motion and oscillations" },
      { name: "Wave & Oscillation", slug: "wave-oscillation", icon: "🌊", description: "Wave properties and oscillations" },
      { name: "Thermodynamics", slug: "thermodynamics", icon: "🌡️", description: "Heat, temperature, and energy transfer" },
      { name: "Electromagnetism", slug: "electromagnetism", icon: "⚡", description: "Electric and magnetic fields" },
      { name: "Optics", slug: "optics", icon: "👁️", description: "Light, lenses, and vision" },
      { name: "Fluid Mechanics", slug: "fluid-mechanics", icon: "💧", description: "Fluids, pressure, and flow" },
      { name: "Modern Physics", slug: "modern-physics", icon: "⚛️", description: "Quantum mechanics and relativity" },
      { name: "Other Physics", slug: "other-physics", icon: "🔬", description: "Miscellaneous physics tools" }
    ]
  },
  { 
    name: "Converter", 
    slug: "converter", 
    icon: "🔄", 
    lightColor: "bg-purple-50 dark:bg-purple-900/20",
    subcategories: [
      { name: "Numerical & System", slug: "numerical-system", icon: "🔢", description: "Number system and mathematical converters" },
      { name: "Science & Physics", slug: "science-physics", icon: "⚡", description: "Scientific and physics unit converters" },
      { name: "Math & Geometry", slug: "math-geometry", icon: "📐", description: "Mathematical and geometric calculations" },
      { name: "Weight & Mass", slug: "weight-mass", icon: "⚖️", description: "Weight and mass unit converters" },
      { name: "Financial & Commercial", slug: "financial-commercial", icon: "💰", description: "Financial and commercial converters" },
      { name: "Lifestyle & Miscellaneous", slug: "lifestyle-miscellaneous", icon: "👕", description: "Lifestyle and miscellaneous converters" }
    ]
  },
  { 
    name: "Text Tools", 
    slug: "text-tools", 
    icon: "📝", 
    lightColor: "bg-orange-50 dark:bg-orange-900/20",
    subcategories: [
      { name: "Text Processing", slug: "text-processing", icon: "📝", description: "Text manipulation and processing tools" },
      { name: "Formatting", slug: "formatting", icon: "🎨", description: "Text formatting and beautification" },
      { name: "Encryption & Security", slug: "encryption-security", icon: "🔐", description: "Text encryption and security tools" },
      { name: "Generators", slug: "generators", icon: "⚡", description: "Text and content generators" }
    ]
  },
  { 
    name: "Data Tools", 
    slug: "data-tools", 
    icon: "📊", 
    lightColor: "bg-indigo-50 dark:bg-indigo-900/20",
    subcategories: [
      { name: "Data Conversion", slug: "data-conversion", icon: "🔄", description: "Data format conversion tools" },
      { name: "Data Analysis", slug: "data-analysis", icon: "📈", description: "Data analysis and visualization" },
      { name: "Data Generation", slug: "data-generation", icon: "⚡", description: "Random data and test data generators" },
      { name: "Data Validation", slug: "data-validation", icon: "✅", description: "Data validation and verification tools" }
    ]
  },
  { 
    name: "Productivity Tools", 
    slug: "productivity-tools", 
    icon: "⚡", 
    lightColor: "bg-yellow-50 dark:bg-yellow-900/20",
    subcategories: [
      { name: "Time Management", slug: "time-management", icon: "⏰", description: "Time tracking and management tools" },
      { name: "Task Management", slug: "task-management", icon: "📋", description: "Task and project management tools" },
      { name: "Goal Tracking", slug: "goal-tracking", icon: "🎯", description: "Goal setting and progress tracking" },
      { name: "Habit Building", slug: "habit-building", icon: "🔄", description: "Habit tracking and building tools" }
    ]
  },
  { 
    name: "Biology", 
    slug: "biology", 
    icon: "🧬", 
    lightColor: "bg-green-50 dark:bg-green-900/20",
    subcategories: [
      { name: "General Biology", slug: "general-biology", icon: "🧬", description: "Basic biological calculations and conversions" },
      { name: "Cell Biology", slug: "cell-biology", icon: "🔬", description: "Cellular processes and molecular biology" },
      { name: "Genetics", slug: "genetics", icon: "🧬", description: "Genetic calculations and inheritance patterns" },
      { name: "Physiology", slug: "physiology", icon: "🫀", description: "Physiological processes and body systems" },
      { name: "Ecology", slug: "ecology", icon: "🌿", description: "Ecological relationships and population dynamics" },
      { name: "Evolution", slug: "evolution", icon: "🦕", description: "Evolutionary biology and natural selection" },
      { name: "Microbiology", slug: "microbiology", icon: "🦠", description: "Microbial processes and calculations" },
      { name: "Biochemistry", slug: "biochemistry", icon: "🧪", description: "Biological molecules and metabolic pathways" },
      { name: "Other Biology", slug: "other-biology", icon: "🔬", description: "Miscellaneous biology tools" }
    ]
  },
  { 
    name: "Ecology", 
    slug: "ecology", 
    icon: "🌿", 
    lightColor: "bg-emerald-50 dark:bg-emerald-900/20",
    subcategories: [
      { name: "Population Ecology", slug: "population-ecology", icon: "📈", description: "Population dynamics and growth models" },
      { name: "Ecosystem Ecology", slug: "ecosystem-ecology", icon: "🕸️", description: "Ecosystem structure and energy flow" },
      { name: "Environmental Ecology", slug: "environmental-ecology", icon: "🌍", description: "Environmental impacts and pollution" },
      { name: "Conservation Ecology", slug: "conservation-ecology", icon: "🦁", description: "Conservation planning and management" },
      { name: "Biodiversity Ecology", slug: "biodiversity-ecology", icon: "🦋", description: "Biodiversity measurement and analysis" },
      { name: "Climate Ecology", slug: "climate-ecology", icon: "🌡️", description: "Climate change impacts and adaptation" },
      { name: "Water Ecology", slug: "water-ecology", icon: "💧", description: "Aquatic ecosystems and water quality" },
      { name: "Soil Ecology", slug: "soil-ecology", icon: "🌱", description: "Soil health and nutrient cycling" },
      { name: "Energy Ecology", slug: "energy-ecology", icon: "⚡", description: "Energy flow and efficiency" },
      { name: "Waste Ecology", slug: "waste-ecology", icon: "🗑️", description: "Waste management and circular economy" }
    ]
  },
  { 
    name: "Construction", 
    slug: "construction", 
    icon: "🏗️", 
    lightColor: "bg-orange-50 dark:bg-orange-900/20",
    subcategories: [
      { name: "Area & Volume", slug: "area-volume", icon: "📐", description: "Area and volume calculations" },
      { name: "Concrete", slug: "concrete", icon: "🧱", description: "Concrete calculations and mix design" },
      { name: "Cost Estimation", slug: "cost-estimation", icon: "💰", description: "Construction cost estimation" },
      { name: "Structural", slug: "structural", icon: "🏛️", description: "Structural analysis and design" },
      { name: "Materials", slug: "materials", icon: "🔨", description: "Material calculations and requirements" },
      { name: "Surveying", slug: "surveying", icon: "📏", description: "Surveying and measurement tools" },
      { name: "HVAC", slug: "hvac", icon: "❄️", description: "HVAC calculations and design" },
      { name: "Electrical", slug: "electrical", icon: "⚡", description: "Electrical calculations and design" },
      { name: "Plumbing", slug: "plumbing", icon: "🚰", description: "Plumbing calculations and design" },
      { name: "Other Construction", slug: "other-construction", icon: "🔧", description: "Miscellaneous construction tools" }
    ]
  }
];

// Import tools from the modular structure
export { 
  tools, 
  getToolById, 
  getAllToolIds, 
  getToolsByCategory,
  getToolsBySubcategory,
  getToolsByCategoryAndSubcategory,
  getSubcategoriesForCategory,
  getToolCount,
  getToolCountByCategory,
  getToolCountsByCategory,
  developmentTools,
  healthTools,
  converterTools,
  networkTools,
  financeTools,
  textTools,
  chemistryTools,
  physicsTools,
  biologyTools,
  ecologyTools,
  constructionTools
} from './tools-categories/index'; 