import { Tool } from '../constants';

export const converterTools: Tool[] = [
  // Converter Tools - Numerical & System Converters
  {
    id: "binary-decimal-converter",
    name: "Binary Decimal Converter",
    description: "Convert binary numbers to decimal format with step-by-step calculation process.",
    icon: "🔢",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },
  {
    id: "hex-decimal-converter",
    name: "Hex Decimal Converter",
    description: "Convert hexadecimal numbers to decimal format for programming and calculations.",
    icon: "🔢",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },
  {
    id: "octal-converter",
    name: "Octal Converter",
    description: "Convert between octal, decimal, binary, and hexadecimal number systems.",
    icon: "🔢",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },
  {
    id: "number-base-converter",
    name: "Number Base Converter",
    description: "Convert numbers between any base from 2 to 36 with comprehensive base conversion.",
    icon: "🔢",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },
  {
    id: "roman-numeral-converter",
    name: "Roman Numeral Converter",
    description: "Convert between Roman numerals and Arabic numbers with validation.",
    icon: "📜",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },
  {
    id: "fraction-to-decimal-converter",
    name: "Fraction to Decimal Converter",
    description: "Convert fractions to decimal numbers and vice versa with precise calculations.",
    icon: "📊",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },
  {
    id: "percentage-calculator",
    name: "Percentage Calculator",
    description: "Calculate percentages, find percentage of numbers, and solve percentage problems.",
    icon: "📊",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },
  {
    id: "ratio-simplifier-converter",
    name: "Ratio Simplifier and Converter",
    description: "Simplify ratios to their lowest terms and convert between different ratio formats.",
    icon: "📊",
    category: "converter",
    subcategory: "numerical-system",
    ready: false
  },

  // Converter Tools - Science & Physics Converters
  {
    id: "temperature-converter-celsius-fahrenheit-kelvin",
    name: "Temperature Converter",
    description: "Convert between Celsius, Fahrenheit, and Kelvin temperature scales with formulas.",
    icon: "🌡️",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "speed-converter-kmh-mph-ms-knots",
    name: "Speed Converter",
    description: "Convert speed units including km/h, mph, m/s, knots, and other velocity measurements.",
    icon: "🏃",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "pressure-converter-pa-atm-psi-bar",
    name: "Pressure Converter",
    description: "Convert pressure units including Pa, atm, PSI, bar, torr, and other pressure measurements.",
    icon: "⚖️",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "force-converter-newtons-dynes-pound-force",
    name: "Force Converter",
    description: "Convert force units including Newtons, dynes, pound-force, and other force measurements.",
    icon: "💪",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "energy-converter-joules-calories-btu-kwh",
    name: "Energy Converter",
    description: "Convert energy units including Joules, calories, BTU, kWh, and other energy measurements.",
    icon: "⚡",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "power-converter-watts-horsepower-btu-hr",
    name: "Power Converter",
    description: "Convert power units including Watts, horsepower, BTU/hr, and other power measurements.",
    icon: "🔋",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "frequency-converter-hz-khz-mhz-ghz",
    name: "Frequency Converter",
    description: "Convert frequency units including Hz, kHz, MHz, GHz, and other frequency measurements.",
    icon: "📡",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "torque-converter-nm-ft-lb-in-lb",
    name: "Torque Converter",
    description: "Convert torque units including Nm, ft-lb, in-lb, and other torque measurements.",
    icon: "🔧",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },
  {
    id: "voltage-converter-volts-millivolts-kilovolts",
    name: "Voltage Converter",
    description: "Convert voltage units including Volts, millivolts, kilovolts, and other voltage measurements.",
    icon: "⚡",
    category: "converter",
    subcategory: "science-physics",
    ready: false
  },

  // Converter Tools - Math & Geometry Tools
  {
    id: "angle-converter-degrees-radians-gradians",
    name: "Angle Converter",
    description: "Convert between degrees, radians, and gradians for mathematical calculations.",
    icon: "📐",
    category: "converter",
    subcategory: "math-geometry",
    ready: false
  },
  {
    id: "area-converter-sqm-sqft-acre-hectare",
    name: "Area Converter",
    description: "Convert area units including square meters, square feet, acres, hectares, and more.",
    icon: "📏",
    category: "converter",
    subcategory: "math-geometry",
    ready: false
  },
  {
    id: "volume-converter-liters-ml-gallons-m3",
    name: "Volume Converter",
    description: "Convert volume units including liters, milliliters, gallons, cubic meters, and more.",
    icon: "📦",
    category: "converter",
    subcategory: "math-geometry",
    ready: false
  },
  {
    id: "length-distance-converter-m-cm-inch-feet-km-miles",
    name: "Length/Distance Converter",
    description: "Convert length and distance units including meters, centimeters, inches, feet, kilometers, miles.",
    icon: "📏",
    category: "converter",
    subcategory: "math-geometry",
    ready: false
  },
  {
    id: "perimeter-calculator-rectangles-circles",
    name: "Perimeter Calculator",
    description: "Calculate perimeter of rectangles, circles, triangles, and other geometric shapes.",
    icon: "📐",
    category: "converter",
    subcategory: "math-geometry",
    ready: false
  },
  {
    id: "surface-area-converter",
    name: "Surface Area Converter",
    description: "Convert surface area units useful in geometry, construction, and building calculations.",
    icon: "📐",
    category: "converter",
    subcategory: "math-geometry",
    ready: false
  },
  {
    id: "cube-cubic-unit-converter",
    name: "Cube & Cubic Unit Converter",
    description: "Convert cubic units and calculate cube volumes with different measurement systems.",
    icon: "📦",
    category: "converter",
    subcategory: "math-geometry",
    ready: false
  },

  // Converter Tools - Weight & Mass Converters
  {
    id: "kilogram-to-pound-converter",
    name: "Kilogram to Pound Converter",
    description: "Convert between kilograms and pounds with precise weight calculations.",
    icon: "⚖️",
    category: "converter",
    subcategory: "weight-mass",
    ready: false
  },
  {
    id: "gram-to-ounce-converter",
    name: "Gram to Ounce Converter",
    description: "Convert between grams and ounces for cooking and precise measurements.",
    icon: "⚖️",
    category: "converter",
    subcategory: "weight-mass",
    ready: false
  },
  {
    id: "metric-ton-us-ton-converter",
    name: "Metric Ton ↔ US Ton Converter",
    description: "Convert between metric tons and US tons for industrial and commercial applications.",
    icon: "⚖️",
    category: "converter",
    subcategory: "weight-mass",
    ready: false
  },
  {
    id: "stone-pound-converter",
    name: "Stone ↔ Pound Converter",
    description: "Convert between stone and pounds, commonly used in UK weight measurements.",
    icon: "⚖️",
    category: "converter",
    subcategory: "weight-mass",
    ready: false
  },
  {
    id: "carat-converter-jewelry",
    name: "Carat Converter (Jewelry)",
    description: "Convert carat measurements for gemstones and jewelry weight calculations.",
    icon: "💎",
    category: "converter",
    subcategory: "weight-mass",
    ready: false
  },

  // Converter Tools - Financial & Commercial Converters
  {
    id: "currency-converter-online",
    name: "Currency Converter",
    description: "Convert between global currencies using real-time or sample exchange rates.",
    icon: "💱",
    category: "converter",
    subcategory: "financial-commercial",
    ready: false
  },
  {
    id: "interest-rate-converter-nominal-effective",
    name: "Interest Rate Converter",
    description: "Convert between nominal and effective annual interest rates for financial planning.",
    icon: "📊",
    category: "converter",
    subcategory: "financial-commercial",
    ready: false
  },
  {
    id: "unit-price-calculator",
    name: "Unit Price Calculator",
    description: "Calculate cost per item or volume to compare prices and find the best deals.",
    icon: "💰",
    category: "converter",
    subcategory: "financial-commercial",
    ready: false
  },
  {
    id: "discount-calculator-percentage-off",
    name: "Discount Calculator",
    description: "Calculate discounts, final prices, and savings from original price and percentage off.",
    icon: "🏷️",
    category: "converter",
    subcategory: "financial-commercial",
    ready: false
  },
  {
    id: "gst-calculator-tax-add-remove",
    name: "GST Calculator",
    description: "Add or remove GST (Goods and Services Tax) from prices with different tax rates.",
    icon: "🧾",
    category: "converter",
    subcategory: "financial-commercial",
    ready: false
  },
  {
    id: "tip-calculator-split-bill",
    name: "Tip Calculator",
    description: "Calculate tip amounts and split bills among multiple people with percentage options.",
    icon: "💳",
    category: "converter",
    subcategory: "financial-commercial",
    ready: false
  },
  {
    id: "emi-affordability-calculator",
    name: "EMI Affordability Calculator",
    description: "Calculate loan affordability and EMI amounts with conversion logic for financial planning.",
    icon: "🏦",
    category: "converter",
    subcategory: "financial-commercial",
    ready: false
  },

  // Converter Tools - Lifestyle & Miscellaneous Tools
  {
    id: "cooking-measurement-converter",
    name: "Cooking Measurement Converter",
    description: "Convert cooking measurements between teaspoons, tablespoons, cups, grams, and ounces.",
    icon: "👨‍🍳",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "shoe-size-converter-us-uk-eu-cm",
    name: "Shoe Size Converter",
    description: "Convert shoe sizes between US, UK, EU, and centimeter measurements.",
    icon: "👟",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "ring-size-converter-us-uk-eu",
    name: "Ring Size Converter",
    description: "Convert ring sizes between US, UK, and EU sizing standards for jewelry.",
    icon: "💍",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "clothing-size-converter",
    name: "Clothing Size Converter",
    description: "Convert clothing sizes between different international sizing standards.",
    icon: "👕",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "body-measurement-converter-inches-cm",
    name: "Body Measurement Converter",
    description: "Convert body measurements between inches and centimeters for fitness and tailoring.",
    icon: "📏",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "fuel-efficiency-converter-kml-mpg-l100km",
    name: "Fuel Efficiency Converter",
    description: "Convert fuel efficiency between km/l, mpg US, mpg UK, and L/100km measurements.",
    icon: "⛽",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "time-converter-hours-minutes-seconds",
    name: "Time Converter",
    description: "Convert time units including hours, minutes, seconds, days, weeks, and months.",
    icon: "⏰",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "age-in-days-seconds-calculator",
    name: "Age in Days/Seconds Calculator",
    description: "Calculate exact age in days, hours, minutes, and seconds from birth date.",
    icon: "📅",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "date-duration-calculator",
    name: "Date Duration Calculator",
    description: "Calculate duration between two dates in days, weeks, months, and years.",
    icon: "📅",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "calendar-week-converter",
    name: "Calendar Week Converter",
    description: "Find week number from date and convert between different calendar week systems.",
    icon: "📅",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  },
  {
    id: "timezone-offset-converter-utc-ist-est",
    name: "Timezone Offset Converter",
    description: "Convert between timezones including UTC, IST, EST, and other global time zones.",
    icon: "🌍",
    category: "converter",
    subcategory: "lifestyle-miscellaneous",
    ready: false
  }
]; 
