export interface Category {
  name: string;
  slug: string;
  icon?: string;
  lightColor?: string; // Light background color for the category
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  link: string;
  hidden?: boolean;
  comingSoon?: boolean;
  featured?: boolean;
  faqs?: { question: string; answer: string }[];
}

export const categories: Category[] = [
  { name: "All", slug: "all", icon: "🧰", lightColor: "bg-gray-50 dark:bg-gray-800" },
  { name: "Development", slug: "development", icon: "💻", lightColor: "bg-blue-50 dark:bg-blue-900/20" },
  { name: "Finance", slug: "finance", icon: "💰", lightColor: "bg-green-50 dark:bg-green-900/20" },
  { name: "Network", slug: "network", icon: "🌐", lightColor: "bg-cyan-50 dark:bg-cyan-900/20" },
  { name: "Health", slug: "health", icon: "❤️", lightColor: "bg-red-50 dark:bg-red-900/20" },
  { name: "Converter", slug: "converter", icon: "🔄", lightColor: "bg-purple-50 dark:bg-purple-900/20" },
  // { name: "AI Tools", slug: "ai-tools", icon: "🤖", lightColor: "bg-purple-50 dark:bg-purple-900/20" },
  // { name: "Text Tools", slug: "text-tools", icon: "📝", lightColor: "bg-orange-50 dark:bg-orange-900/20" },
  // { name: "Image Tools", slug: "image-tools", icon: "🖼️", lightColor: "bg-pink-50 dark:bg-pink-900/20" },
  // { name: "Data Tools", slug: "data-tools", icon: "📊", lightColor: "bg-indigo-50 dark:bg-indigo-900/20" },
];

export const tools: Tool[] = [
  // Development Tools
  {
    id: "base64-encoder-decoder-online",
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings.",
    icon: "💻",
    category: "development",
    link: "/base64",
    featured: true
  },
  {
    id: "jwt-debugger-online",
    name: "JWT Debugger",
    description: "Inspect and debug JWT tokens.",
    icon: "💻",
    category: "development",
    link: "/jwt-debugger"
  },
  {
    id: "text-diff-checker-online-tool",
    name: "Text Diff Checker",
    description: "Compare and find differences between two text files or strings with highlighted changes.",
    icon: "📝",
    category: "development",
    link: "/text-diff-checker"
  },
  {
    id: "uuid-generator-online-tool",
    name: "UUID Generator",
    description: "Generate unique identifiers (UUIDs) in various formats for database records and API endpoints.",
    icon: "🆔",
    category: "development",
    link: "/uuid-generator"
  },
  {
    id: "color-converter-hex-rgb-hsl-online",
    name: "Color Converter",
    description: "Convert colors between HEX, RGB, and HSL formats with real-time preview and color picker.",
    icon: "🎨",
    category: "development",
    link: "/color-converter"
  },
  {
    id: "json-formatter-validator-online-tool",
    name: "JSON Formatter & Validator",
    description: "Format, validate, and beautify JSON data with syntax highlighting and error detection.",
    icon: "📋",
    category: "development",
    link: "/json-formatter"
  },
  {
    id: "url-encoder-decoder-online-tool",
    name: "URL Encoder/Decoder",
    description: "Encode and decode URLs, handle special characters, and convert between URL-safe formats.",
    icon: "🔗",
    category: "development",
    link: "/url-encoder"
  },
  {
    id: "hash-generator-md5-sha1-sha256-online",
    name: "Hash Generator",
    description: "Generate cryptographic hashes (MD5, SHA-1, SHA-256, SHA-512) for data integrity and security.",
    icon: "🔐",
    category: "development",
    link: "/hash-generator"
  },

  // Health Tools - Body & Fitness Calculators
  {
    id: "bmi-calculator-body-mass-index",
    name: "BMI Calculator (Body Mass Index)",
    description: "Calculate your Body Mass Index to determine weight category and health risk assessment.",
    icon: "⚖️",
    category: "health",
    link: "/bmi-calculator"
  },
  {
    id: "bmr-calculator-basal-metabolic-rate",
    name: "BMR Calculator (Basal Metabolic Rate)",
    description: "Estimate the calories your body needs at rest to maintain basic life functions.",
    icon: "🔥",
    category: "health",
    link: "/bmr-calculator"
  },
  {
    id: "body-fat-percentage-calculator",
    name: "Body Fat Percentage Calculator",
    description: "Estimate body fat percentage using circumference measurements or BMI-based methods.",
    icon: "📊",
    category: "health",
    link: "/body-fat-percentage-calculator"
  },
  {
    id: "ideal-body-weight-calculator",
    name: "Ideal Body Weight Calculator",
    description: "Calculate suggested healthy weight range based on height, gender, and body frame size.",
    icon: "🎯",
    category: "health",
    link: "/ideal-body-weight-calculator"
  },
  {
    id: "waist-to-height-ratio-calculator",
    name: "Waist-to-Height Ratio Calculator",
    description: "Assess fat distribution and health risk using waist circumference relative to height.",
    icon: "📏",
    category: "health",
    link: "/waist-to-height-ratio-calculator"
  },
  {
    id: "waist-to-hip-ratio-calculator",
    name: "Waist-to-Hip Ratio Calculator",
    description: "Evaluate abdominal fat distribution and cardiovascular health risk assessment.",
    icon: "📐",
    category: "health",
    link: "/waist-to-hip-ratio-calculator"
  },
  {
    id: "calories-burned-calculator",
    name: "Calories Burned Calculator",
    description: "Estimate calories burned during various physical activities and exercises.",
    icon: "🏃",
    category: "health",
    link: "/calories-burned-calculator"
  },
  {
    id: "daily-calorie-needs-calculator",
    name: "Daily Calorie Needs Calculator",
    description: "Calculate total daily calorie requirements based on BMR and activity level.",
    icon: "🍽️",
    category: "health",
    link: "/daily-calorie-needs-calculator"
  },
  {
    id: "target-heart-rate-calculator",
    name: "Target Heart Rate Calculator",
    description: "Calculate optimal heart rate zones for different types of exercise and fitness goals.",
    icon: "❤️",
    category: "health",
    link: "/target-heart-rate-calculator"
  },
  {
    id: "max-heart-rate-calculator",
    name: "Max Heart Rate Calculator",
    description: "Estimate maximum heart rate using age-based formulas for exercise planning.",
    icon: "💓",
    category: "health",
    link: "/max-heart-rate-calculator"
  },

  // Health Tools - Diet & Nutrition
  {
    id: "macro-calculator-protein-carbs-fat",
    name: "Macro Calculator",
    description: "Calculate daily protein, carbohydrate, and fat intake based on your fitness goals.",
    icon: "🥗",
    category: "health",
    link: "/macro-calculator"
  },
  {
    id: "water-intake-calculator-daily",
    name: "Water Intake Calculator",
    description: "Calculate daily water needs based on body weight, activity level, and climate.",
    icon: "💧",
    category: "health",
    link: "/water-intake-calculator"
  },
  {
    id: "intermittent-fasting-timer",
    name: "Intermittent Fasting Timer",
    description: "Track fasting and eating windows with visual timer for various intermittent fasting protocols.",
    icon: "⏰",
    category: "health",
    link: "/intermittent-fasting-timer"
  },
  {
    id: "keto-macro-calculator",
    name: "Keto Macro Calculator",
    description: "Calculate macronutrient ratios for ketogenic diet with fat, protein, and carb targets.",
    icon: "🥑",
    category: "health",
    link: "/keto-macro-calculator"
  },
  {
    id: "pregnancy-calorie-calculator",
    name: "Pregnancy Calorie Calculator",
    description: "Calculate adjusted caloric needs during different trimesters of pregnancy.",
    icon: "🤱",
    category: "health",
    link: "/pregnancy-calorie-calculator"
  },
  {
    id: "breastfeeding-calorie-calculator",
    name: "Breastfeeding Calorie Calculator",
    description: "Estimate additional caloric needs while nursing and breastfeeding.",
    icon: "🍼",
    category: "health",
    link: "/breastfeeding-calorie-calculator"
  },
  {
    id: "food-calorie-estimator",
    name: "Food Calorie Estimator",
    description: "Estimate total meal calories using manual food entries and portion sizes.",
    icon: "🍎",
    category: "health",
    link: "/food-calorie-estimator"
  },
  {
    id: "portion-size-visual-guide",
    name: "Portion Size Visual Guide",
    description: "Visual reference guide for estimating proper portion sizes of common foods.",
    icon: "👁️",
    category: "health",
    link: "/portion-size-visual-guide"
  },
  {
    id: "sugar-intake-calculator",
    name: "Sugar Intake Calculator",
    description: "Track and estimate daily sugar consumption from foods and beverages.",
    icon: "🍯",
    category: "health",
    link: "/sugar-intake-calculator"
  },
  {
    id: "fiber-intake-calculator",
    name: "Fiber Intake Calculator",
    description: "Calculate recommended daily fiber intake based on age, gender, and health goals.",
    icon: "🌾",
    category: "health",
    link: "/fiber-intake-calculator"
  },

  // Health Tools - Mental & Lifestyle
  {
    id: "sleep-cycle-calculator",
    name: "Sleep Cycle Calculator",
    description: "Calculate optimal sleep and wake times based on 90-minute sleep cycles.",
    icon: "😴",
    category: "health",
    link: "/sleep-cycle-calculator"
  },
  {
    id: "sleep-debt-tracker",
    name: "Sleep Debt Tracker",
    description: "Track cumulative sleep shortage or surplus over time for better sleep management.",
    icon: "📊",
    category: "health",
    link: "/sleep-debt-tracker"
  },
  {
    id: "stress-level-self-assessment",
    name: "Stress Level Self-Assessment Tool",
    description: "Questionnaire-based tool to assess stress levels and identify stress triggers.",
    icon: "😰",
    category: "health",
    link: "/stress-level-self-assessment"
  },
  {
    id: "mood-tracker-daily",
    name: "Mood Tracker",
    description: "Simple interface to log and track daily mood states and emotional patterns.",
    icon: "😊",
    category: "health",
    link: "/mood-tracker"
  },
  {
    id: "caffeine-intake-calculator",
    name: "Caffeine Intake Calculator",
    description: "Estimate daily caffeine consumption and check against recommended safety limits.",
    icon: "☕",
    category: "health",
    link: "/caffeine-intake-calculator"
  },
  {
    id: "smoking-cost-calculator",
    name: "Smoking Cost Calculator",
    description: "Calculate total money spent on smoking over time and potential savings from quitting.",
    icon: "🚬",
    category: "health",
    link: "/smoking-cost-calculator"
  },
  {
    id: "alcohol-unit-calculator",
    name: "Alcohol Unit Calculator",
    description: "Calculate alcohol units consumed and compare with recommended safe drinking limits.",
    icon: "🍷",
    category: "health",
    link: "/alcohol-unit-calculator"
  },
  {
    id: "screen-time-tracker",
    name: "Screen Time Tracker",
    description: "Track daily screen usage and encourage healthy digital habits and breaks.",
    icon: "📱",
    category: "health",
    link: "/screen-time-tracker"
  },
  {
    id: "digital-detox-timer",
    name: "Digital Detox Timer",
    description: "Timer tool for reducing phone and computer usage during digital detox sessions.",
    icon: "🌿",
    category: "health",
    link: "/digital-detox-timer"
  },
  {
    id: "work-break-reminder",
    name: "Work Break Reminder",
    description: "JavaScript-based reminder system for taking regular breaks during long work hours.",
    icon: "⏸️",
    category: "health",
    link: "/work-break-reminder"
  },

  // Health Tools - Pregnancy & Baby
  {
    id: "due-date-calculator-pregnancy",
    name: "Due Date Calculator",
    description: "Estimate pregnancy due date based on last menstrual period and cycle length.",
    icon: "👶",
    category: "health",
    link: "/due-date-calculator"
  },
  {
    id: "pregnancy-week-calculator",
    name: "Pregnancy Week Calculator",
    description: "Calculate current week of pregnancy and track fetal development milestones.",
    icon: "📅",
    category: "health",
    link: "/pregnancy-week-calculator"
  },
  {
    id: "ovulation-calculator",
    name: "Ovulation Calculator",
    description: "Estimate ovulation dates and fertility window for family planning.",
    icon: "🌙",
    category: "health",
    link: "/ovulation-calculator"
  },
  {
    id: "menstrual-cycle-tracker",
    name: "Menstrual Cycle Tracker",
    description: "Track menstrual periods, ovulation, and related symptoms for cycle awareness.",
    icon: "📊",
    category: "health",
    link: "/menstrual-cycle-tracker"
  },
  {
    id: "conception-date-estimator",
    name: "Conception Date Estimator",
    description: "Approximate conception date based on due date and pregnancy timeline.",
    icon: "🎯",
    category: "health",
    link: "/conception-date-estimator"
  },
  {
    id: "baby-growth-percentile-calculator",
    name: "Baby Growth Percentile Calculator",
    description: "Track baby's height and weight percentiles using manual data input.",
    icon: "📈",
    category: "health",
    link: "/baby-growth-percentile-calculator"
  },
  {
    id: "kick-counter-fetal-movement",
    name: "Kick Counter",
    description: "Tap-to-count fetal kicks and monitor baby's movement patterns during pregnancy.",
    icon: "👶",
    category: "health",
    link: "/kick-counter"
  },
  {
    id: "contraction-timer-labor",
    name: "Contraction Timer",
    description: "Track duration and frequency of contractions during labor and delivery.",
    icon: "⏱️",
    category: "health",
    link: "/contraction-timer"
  },
  {
    id: "pregnancy-weight-gain-tracker",
    name: "Pregnancy Weight Gain Tracker",
    description: "Monitor weight gain throughout pregnancy by trimester with recommended ranges.",
    icon: "⚖️",
    category: "health",
    link: "/pregnancy-weight-gain-tracker"
  },
  {
    id: "child-immunization-schedule-tool",
    name: "Child Immunization Schedule Tool",
    description: "Visual guide showing recommended vaccines by age for children's health.",
    icon: "💉",
    category: "health",
    link: "/child-immunization-schedule-tool"
  },

  // Health Tools - Health Condition Trackers
  {
    id: "blood-pressure-log-tool",
    name: "Blood Pressure Log Tool",
    description: "Log and visualize blood pressure readings over time for health monitoring.",
    icon: "🩺",
    category: "health",
    link: "/blood-pressure-log-tool"
  },
  {
    id: "blood-sugar-log-tool",
    name: "Blood Sugar Log Tool",
    description: "Track fasting and post-meal glucose levels for diabetes management.",
    icon: "🩸",
    category: "health",
    link: "/blood-sugar-log-tool"
  },
  {
    id: "cholesterol-ratio-calculator",
    name: "Cholesterol Ratio Calculator",
    description: "Calculate cardiovascular risk using HDL, LDL, and total cholesterol ratios.",
    icon: "❤️",
    category: "health",
    link: "/cholesterol-ratio-calculator"
  },
  {
    id: "hba1c-to-average-glucose-converter",
    name: "HbA1c to Average Glucose Converter",
    description: "Convert HbA1c percentage to estimated average glucose levels for diabetes monitoring.",
    icon: "📊",
    category: "health",
    link: "/hba1c-to-average-glucose-converter"
  },
  {
    id: "migraine-diary-tracker",
    name: "Migraine Diary",
    description: "Track migraine frequency, duration, triggers, and symptoms for pattern analysis.",
    icon: "😵",
    category: "health",
    link: "/migraine-diary"
  },
  {
    id: "medication-reminder-timer",
    name: "Medication Reminder Timer",
    description: "Set countdown timers and alerts for medication doses and schedules.",
    icon: "💊",
    category: "health",
    link: "/medication-reminder-timer"
  },
  {
    id: "pain-scale-tracker",
    name: "Pain Scale Tracker",
    description: "Log pain levels using 1-10 scale for chronic pain management and tracking.",
    icon: "😣",
    category: "health",
    link: "/pain-scale-tracker"
  },
  {
    id: "body-temperature-tracker",
    name: "Body Temperature Tracker",
    description: "Enter and view daily body temperature readings for health monitoring.",
    icon: "🌡️",
    category: "health",
    link: "/body-temperature-tracker"
  },
  {
    id: "symptom-checker-journal",
    name: "Symptom Checker Journal",
    description: "Log and review common symptoms for health tracking and medical consultations.",
    icon: "📝",
    category: "health",
    link: "/symptom-checker-journal"
  },
  {
    id: "health-risk-assessment-quiz",
    name: "Health Risk Assessment Quiz",
    description: "General lifestyle and health condition questionnaire with scoring and recommendations.",
    icon: "🔍",
    category: "health",
    link: "/health-risk-assessment-quiz"
  },

  // Converter Tools - Numerical & System Converters
  {
    id: "binary-to-decimal-converter",
    name: "Binary to Decimal Converter",
    description: "Convert binary numbers to decimal format with step-by-step calculation process.",
    icon: "🔢",
    category: "converter",
    link: "/binary-to-decimal-converter"
  },
  {
    id: "decimal-to-binary-converter",
    name: "Decimal to Binary Converter",
    description: "Convert decimal numbers to binary format with detailed conversion steps.",
    icon: "🔢",
    category: "converter",
    link: "/decimal-to-binary-converter"
  },
  {
    id: "hex-to-decimal-converter",
    name: "Hex to Decimal Converter",
    description: "Convert hexadecimal numbers to decimal format for programming and calculations.",
    icon: "🔢",
    category: "converter",
    link: "/hex-to-decimal-converter"
  },
  {
    id: "decimal-to-hex-converter",
    name: "Decimal to Hex Converter",
    description: "Convert decimal numbers to hexadecimal format for computer programming.",
    icon: "🔢",
    category: "converter",
    link: "/decimal-to-hex-converter"
  },
  {
    id: "octal-converter",
    name: "Octal Converter",
    description: "Convert between octal, decimal, binary, and hexadecimal number systems.",
    icon: "🔢",
    category: "converter",
    link: "/octal-converter"
  },
  {
    id: "number-base-converter",
    name: "Number Base Converter",
    description: "Convert numbers between any base from 2 to 36 with comprehensive base conversion.",
    icon: "🔢",
    category: "converter",
    link: "/number-base-converter"
  },
  {
    id: "roman-numeral-converter",
    name: "Roman Numeral Converter",
    description: "Convert between Roman numerals and Arabic numbers with validation.",
    icon: "📜",
    category: "converter",
    link: "/roman-numeral-converter"
  },
  {
    id: "fraction-to-decimal-converter",
    name: "Fraction to Decimal Converter",
    description: "Convert fractions to decimal numbers and vice versa with precise calculations.",
    icon: "📊",
    category: "converter",
    link: "/fraction-to-decimal-converter"
  },
  {
    id: "percentage-calculator",
    name: "Percentage Calculator",
    description: "Calculate percentages, find percentage of numbers, and solve percentage problems.",
    icon: "📊",
    category: "converter",
    link: "/percentage-calculator"
  },
  {
    id: "ratio-simplifier-converter",
    name: "Ratio Simplifier and Converter",
    description: "Simplify ratios to their lowest terms and convert between different ratio formats.",
    icon: "📊",
    category: "converter",
    link: "/ratio-simplifier-converter"
  },

  // Converter Tools - Science & Physics Converters
  {
    id: "temperature-converter-celsius-fahrenheit-kelvin",
    name: "Temperature Converter",
    description: "Convert between Celsius, Fahrenheit, and Kelvin temperature scales with formulas.",
    icon: "🌡️",
    category: "converter",
    link: "/temperature-converter"
  },
  {
    id: "speed-converter-kmh-mph-ms-knots",
    name: "Speed Converter",
    description: "Convert speed units including km/h, mph, m/s, knots, and other velocity measurements.",
    icon: "🏃",
    category: "converter",
    link: "/speed-converter"
  },
  {
    id: "pressure-converter-pa-atm-psi-bar",
    name: "Pressure Converter",
    description: "Convert pressure units including Pa, atm, PSI, bar, torr, and other pressure measurements.",
    icon: "⚖️",
    category: "converter",
    link: "/pressure-converter"
  },
  {
    id: "force-converter-newtons-dynes-pound-force",
    name: "Force Converter",
    description: "Convert force units including Newtons, dynes, pound-force, and other force measurements.",
    icon: "💪",
    category: "converter",
    link: "/force-converter"
  },
  {
    id: "energy-converter-joules-calories-btu-kwh",
    name: "Energy Converter",
    description: "Convert energy units including Joules, calories, BTU, kWh, and other energy measurements.",
    icon: "⚡",
    category: "converter",
    link: "/energy-converter"
  },
  {
    id: "power-converter-watts-horsepower-btu-hr",
    name: "Power Converter",
    description: "Convert power units including Watts, horsepower, BTU/hr, and other power measurements.",
    icon: "🔋",
    category: "converter",
    link: "/power-converter"
  },
  {
    id: "frequency-converter-hz-khz-mhz-ghz",
    name: "Frequency Converter",
    description: "Convert frequency units including Hz, kHz, MHz, GHz, and other frequency measurements.",
    icon: "📡",
    category: "converter",
    link: "/frequency-converter"
  },
  {
    id: "torque-converter-nm-ft-lb-in-lb",
    name: "Torque Converter",
    description: "Convert torque units including Nm, ft-lb, in-lb, and other torque measurements.",
    icon: "🔧",
    category: "converter",
    link: "/torque-converter"
  },
  {
    id: "voltage-converter-volts-millivolts-kilovolts",
    name: "Voltage Converter",
    description: "Convert voltage units including Volts, millivolts, kilovolts, and other voltage measurements.",
    icon: "⚡",
    category: "converter",
    link: "/voltage-converter"
  },
  {
    id: "current-converter-amperes-milliamps",
    name: "Current Converter",
    description: "Convert current units including Amperes, milliamps, and other current measurements.",
    icon: "⚡",
    category: "converter",
    link: "/current-converter"
  },

  // Converter Tools - Math & Geometry Tools
  {
    id: "angle-converter-degrees-radians-gradians",
    name: "Angle Converter",
    description: "Convert between degrees, radians, and gradians for mathematical calculations.",
    icon: "📐",
    category: "converter",
    link: "/angle-converter"
  },
  {
    id: "area-converter-sqm-sqft-acre-hectare",
    name: "Area Converter",
    description: "Convert area units including square meters, square feet, acres, hectares, and more.",
    icon: "📏",
    category: "converter",
    link: "/area-converter"
  },
  {
    id: "volume-converter-liters-ml-gallons-m3",
    name: "Volume Converter",
    description: "Convert volume units including liters, milliliters, gallons, cubic meters, and more.",
    icon: "📦",
    category: "converter",
    link: "/volume-converter"
  },
  {
    id: "length-distance-converter-m-cm-inch-feet-km-miles",
    name: "Length/Distance Converter",
    description: "Convert length and distance units including meters, centimeters, inches, feet, kilometers, miles.",
    icon: "📏",
    category: "converter",
    link: "/length-distance-converter"
  },
  {
    id: "perimeter-calculator-rectangles-circles",
    name: "Perimeter Calculator",
    description: "Calculate perimeter of rectangles, circles, triangles, and other geometric shapes.",
    icon: "📐",
    category: "converter",
    link: "/perimeter-calculator"
  },
  {
    id: "surface-area-converter",
    name: "Surface Area Converter",
    description: "Convert surface area units useful in geometry, construction, and building calculations.",
    icon: "📐",
    category: "converter",
    link: "/surface-area-converter"
  },
  {
    id: "cube-cubic-unit-converter",
    name: "Cube & Cubic Unit Converter",
    description: "Convert cubic units and calculate cube volumes with different measurement systems.",
    icon: "📦",
    category: "converter",
    link: "/cube-cubic-unit-converter"
  },

  // Converter Tools - Weight & Mass Converters
  {
    id: "kilogram-to-pound-converter",
    name: "Kilogram to Pound Converter",
    description: "Convert between kilograms and pounds with precise weight calculations.",
    icon: "⚖️",
    category: "converter",
    link: "/kilogram-to-pound-converter"
  },
  {
    id: "gram-to-ounce-converter",
    name: "Gram to Ounce Converter",
    description: "Convert between grams and ounces for cooking and precise measurements.",
    icon: "⚖️",
    category: "converter",
    link: "/gram-to-ounce-converter"
  },
  {
    id: "metric-ton-us-ton-converter",
    name: "Metric Ton ↔ US Ton Converter",
    description: "Convert between metric tons and US tons for industrial and commercial applications.",
    icon: "⚖️",
    category: "converter",
    link: "/metric-ton-us-ton-converter"
  },
  {
    id: "stone-pound-converter",
    name: "Stone ↔ Pound Converter",
    description: "Convert between stone and pounds, commonly used in UK weight measurements.",
    icon: "⚖️",
    category: "converter",
    link: "/stone-pound-converter"
  },
  {
    id: "carat-converter-jewelry",
    name: "Carat Converter (Jewelry)",
    description: "Convert carat measurements for gemstones and jewelry weight calculations.",
    icon: "💎",
    category: "converter",
    link: "/carat-converter"
  },

  // Converter Tools - Financial & Commercial Converters
  {
    id: "currency-converter-online",
    name: "Currency Converter",
    description: "Convert between global currencies using real-time or sample exchange rates.",
    icon: "💱",
    category: "converter",
    link: "/currency-converter"
  },
  {
    id: "interest-rate-converter-nominal-effective",
    name: "Interest Rate Converter",
    description: "Convert between nominal and effective annual interest rates for financial planning.",
    icon: "📊",
    category: "converter",
    link: "/interest-rate-converter"
  },
  {
    id: "unit-price-calculator",
    name: "Unit Price Calculator",
    description: "Calculate cost per item or volume to compare prices and find the best deals.",
    icon: "💰",
    category: "converter",
    link: "/unit-price-calculator"
  },
  {
    id: "discount-calculator-percentage-off",
    name: "Discount Calculator",
    description: "Calculate discounts, final prices, and savings from original price and percentage off.",
    icon: "🏷️",
    category: "converter",
    link: "/discount-calculator"
  },
  {
    id: "gst-calculator-tax-add-remove",
    name: "GST Calculator",
    description: "Add or remove GST (Goods and Services Tax) from prices with different tax rates.",
    icon: "🧾",
    category: "converter",
    link: "/gst-calculator"
  },
  {
    id: "tip-calculator-split-bill",
    name: "Tip Calculator",
    description: "Calculate tip amounts and split bills among multiple people with percentage options.",
    icon: "💳",
    category: "converter",
    link: "/tip-calculator"
  },
  {
    id: "emi-affordability-calculator",
    name: "EMI Affordability Calculator",
    description: "Calculate loan affordability and EMI amounts with conversion logic for financial planning.",
    icon: "🏦",
    category: "converter",
    link: "/emi-affordability-calculator"
  },

  // Converter Tools - Lifestyle & Miscellaneous Tools
  {
    id: "cooking-measurement-converter",
    name: "Cooking Measurement Converter",
    description: "Convert cooking measurements between teaspoons, tablespoons, cups, grams, and ounces.",
    icon: "👨‍🍳",
    category: "converter",
    link: "/cooking-measurement-converter"
  },
  {
    id: "shoe-size-converter-us-uk-eu-cm",
    name: "Shoe Size Converter",
    description: "Convert shoe sizes between US, UK, EU, and centimeter measurements.",
    icon: "👟",
    category: "converter",
    link: "/shoe-size-converter"
  },
  {
    id: "ring-size-converter-us-uk-eu",
    name: "Ring Size Converter",
    description: "Convert ring sizes between US, UK, and EU sizing standards for jewelry.",
    icon: "💍",
    category: "converter",
    link: "/ring-size-converter"
  },
  {
    id: "clothing-size-converter",
    name: "Clothing Size Converter",
    description: "Convert clothing sizes between different international sizing standards.",
    icon: "👕",
    category: "converter",
    link: "/clothing-size-converter"
  },
  {
    id: "body-measurement-converter-inches-cm",
    name: "Body Measurement Converter",
    description: "Convert body measurements between inches and centimeters for fitness and tailoring.",
    icon: "📏",
    category: "converter",
    link: "/body-measurement-converter"
  },
  {
    id: "fuel-efficiency-converter-kml-mpg-l100km",
    name: "Fuel Efficiency Converter",
    description: "Convert fuel efficiency between km/l, mpg US, mpg UK, and L/100km measurements.",
    icon: "⛽",
    category: "converter",
    link: "/fuel-efficiency-converter"
  },
  {
    id: "time-converter-hours-minutes-seconds",
    name: "Time Converter",
    description: "Convert time units including hours, minutes, seconds, days, weeks, and months.",
    icon: "⏰",
    category: "converter",
    link: "/time-converter"
  },
  {
    id: "age-in-days-seconds-calculator",
    name: "Age in Days/Seconds Calculator",
    description: "Calculate exact age in days, hours, minutes, and seconds from birth date.",
    icon: "📅",
    category: "converter",
    link: "/age-in-days-seconds-calculator"
  },
  {
    id: "date-duration-calculator",
    name: "Date Duration Calculator",
    description: "Calculate duration between two dates in days, weeks, months, and years.",
    icon: "📅",
    category: "converter",
    link: "/date-duration-calculator"
  },
  {
    id: "calendar-week-converter",
    name: "Calendar Week Converter",
    description: "Find week number from date and convert between different calendar week systems.",
    icon: "📅",
    category: "converter",
    link: "/calendar-week-converter"
  },
  {
    id: "timezone-offset-converter-utc-ist-est",
    name: "Timezone Offset Converter",
    description: "Convert between timezones including UTC, IST, EST, and other global time zones.",
    icon: "🌍",
    category: "converter",
    link: "/timezone-offset-converter"
  },

  // Network Tools - IP, DNS & Domain
  {
    id: "what-is-my-ip-address-checker",
    name: "What is My IP",
    description: "Check your public IP address and location information using browser detection methods.",
    icon: "🌍",
    category: "network",
    link: "/what-is-my-ip"
  },
  {
    id: "local-ip-finder-private-ip-detector",
    name: "Local IP Finder",
    description: "Discover your local/private IP address using WebRTC technology for network diagnostics.",
    icon: "🏠",
    category: "network",
    link: "/local-ip-finder"
  },
  {
    id: "dns-lookup-tool-online",
    name: "DNS Lookup",
    description: "Query DNS records including A, AAAA, MX, CNAME, TXT, and NS records for any domain.",
    icon: "🔍",
    category: "network",
    link: "/dns-lookup"
  },
  {
    id: "whois-lookup-domain-information",
    name: "WHOIS Lookup",
    description: "Get domain registration information, owner details, and registration dates for any domain.",
    icon: "📋",
    category: "network",
    link: "/whois-lookup"
  },
  {
    id: "reverse-dns-lookup-ptr-records",
    name: "Reverse DNS Lookup",
    description: "Convert IP addresses to hostnames using PTR records for reverse DNS resolution.",
    icon: "🔄",
    category: "network",
    link: "/reverse-dns-lookup"
  },
  {
    id: "mx-record-checker-email-dns",
    name: "MX Record Checker",
    description: "Verify email server configuration by checking MX records for proper email delivery setup.",
    icon: "📧",
    category: "network",
    link: "/mx-record-checker"
  },
  {
    id: "ns-lookup-name-server-checker",
    name: "NS Lookup (Name Server)",
    description: "Check name server configuration and domain delegation using NS record queries.",
    icon: "🏢",
    category: "network",
    link: "/ns-lookup"
  },
  {
    id: "cname-lookup-canonical-name",
    name: "CNAME Lookup",
    description: "Resolve canonical name records and trace CNAME chains for domain aliases.",
    icon: "🔗",
    category: "network",
    link: "/cname-lookup"
  },
  {
    id: "ip-to-hostname-lookup-reverse",
    name: "IP to Hostname Lookup",
    description: "Convert IP addresses to hostnames and get reverse DNS information.",
    icon: "🖥️",
    category: "network",
    link: "/ip-to-hostname-lookup"
  },
  {
    id: "geo-ip-lookup-location-finder",
    name: "Geo IP Lookup",
    description: "Find geographical location, country, city, and ISP information for any IP address.",
    icon: "📍",
    category: "network",
    link: "/geo-ip-lookup"
  },

  // Network Tools - Connectivity
  {
    id: "ping-simulator-online-tool",
    name: "Ping Simulator",
    description: "Simulate network ping tests with response times and packet loss statistics.",
    icon: "📡",
    category: "network",
    link: "/ping-simulator"
  },
  {
    id: "traceroute-visualizer-network-path",
    name: "Traceroute Visualizer",
    description: "Visualize network path and hop-by-hop routing between your location and target servers.",
    icon: "🛣️",
    category: "network",
    link: "/traceroute-visualizer"
  },
  {
    id: "port-scanner-visual-network-tool",
    name: "Port Scanner (Visual)",
    description: "Check common ports and services on network devices with visual port status display.",
    icon: "🔌",
    category: "network",
    link: "/port-scanner"
  },
  {
    id: "bandwidth-speed-test-online",
    name: "Bandwidth Speed Test",
    description: "Measure your internet download and upload speeds with real-time performance metrics.",
    icon: "⚡",
    category: "network",
    link: "/bandwidth-speed-test"
  },
  {
    id: "packet-loss-test-network-diagnostics",
    name: "Packet Loss Test (Visual)",
    description: "Monitor packet loss rates and network stability with visual packet flow analysis.",
    icon: "📦",
    category: "network",
    link: "/packet-loss-test"
  },
  {
    id: "latency-monitor-ping-chart",
    name: "Latency Monitor",
    description: "Track network latency over time with real-time ping monitoring and charts.",
    icon: "⏱️",
    category: "network",
    link: "/latency-monitor"
  },
  {
    id: "websocket-test-tool-online",
    name: "WebSocket Test Tool",
    description: "Test WebSocket connections, measure latency, and verify real-time communication.",
    icon: "🔌",
    category: "network",
    link: "/websocket-test-tool"
  },
  {
    id: "internet-health-check-dashboard",
    name: "Internet Health Check",
    description: "Comprehensive network diagnostics including ping, DNS, speed, and connectivity tests.",
    icon: "🏥",
    category: "network",
    link: "/internet-health-check"
  },
  {
    id: "connection-type-detector-network-info",
    name: "Connection Type Detector",
    description: "Detect your internet connection type (WiFi, 4G, 3G, Ethernet) and network capabilities.",
    icon: "📶",
    category: "network",
    link: "/connection-type-detector"
  },
  {
    id: "ipv6-support-checker-online",
    name: "IPv6 Support Checker",
    description: "Check if your network and browser support IPv6 addressing and connectivity.",
    icon: "🌐",
    category: "network",
    link: "/ipv6-support-checker"
  },

  // Network Tools - Browser & HTTP
  {
    id: "user-agent-parser-browser-info",
    name: "User-Agent Parser",
    description: "Parse and display detailed browser, operating system, and device information from User-Agent strings.",
    icon: "🔍",
    category: "network",
    link: "/user-agent-parser"
  },
  {
    id: "referrer-checker-http-headers",
    name: "Referrer Checker",
    description: "Check HTTP referrer information and track how users arrived at your website.",
    icon: "📤",
    category: "network",
    link: "/referrer-checker"
  },
  {
    id: "http-header-viewer-online",
    name: "HTTP Header Viewer",
    description: "View and analyze HTTP request and response headers for debugging and optimization.",
    icon: "📋",
    category: "network",
    link: "/http-header-viewer"
  },
  {
    id: "content-type-checker-mime-types",
    name: "Content-Type Checker",
    description: "Check and validate MIME types and content-type headers for proper file handling.",
    icon: "📄",
    category: "network",
    link: "/content-type-checker"
  },
  {
    id: "request-method-tester-http",
    name: "Request Method Tester",
    description: "Test different HTTP methods (GET, POST, PUT, DELETE) and their request/response behavior.",
    icon: "🧪",
    category: "network",
    link: "/request-method-tester"
  },
  {
    id: "fetch-cors-tester-cross-origin",
    name: "Fetch & CORS Tester",
    description: "Test cross-origin requests and CORS policies with detailed error analysis.",
    icon: "🌐",
    category: "network",
    link: "/fetch-cors-tester"
  },
  {
    id: "http-status-code-tester-online",
    name: "HTTP Status Code Tester",
    description: "Learn about HTTP status codes and test different response codes with explanations.",
    icon: "📊",
    category: "network",
    link: "/http-status-code-tester"
  },
  {
    id: "redirect-checker-url-redirection",
    name: "Redirect Checker",
    description: "Track URL redirections and analyze redirect chains for SEO and debugging purposes.",
    icon: "🔄",
    category: "network",
    link: "/redirect-checker"
  },

  // Network Tools - Network Utilities
  {
    id: "subnet-calculator-cidr-tool",
    name: "Subnet Calculator",
    description: "Calculate subnet masks, CIDR notation, and IP address ranges for network planning.",
    icon: "🧮",
    category: "network",
    link: "/subnet-calculator"
  },
  {
    id: "ip-range-calculator-cidr-blocks",
    name: "IP Range Calculator",
    description: "Generate start and end IP addresses from CIDR blocks and subnet ranges.",
    icon: "📊",
    category: "network",
    link: "/ip-range-calculator"
  },
  {
    id: "ipv4-ipv6-converter-online",
    name: "IPv4 vs IPv6 Converter",
    description: "Convert between IPv4 and IPv6 addresses and understand the differences between protocols.",
    icon: "🔄",
    category: "network",
    link: "/ipv4-ipv6-converter"
  },
  {
    id: "ip-binary-decimal-converter",
    name: "IP Binary/Decimal Converter",
    description: "Convert IP addresses between binary, decimal, and hexadecimal formats.",
    icon: "🔢",
    category: "network",
    link: "/ip-binary-decimal-converter"
  },
  {
    id: "mac-address-generator-online",
    name: "MAC Address Generator",
    description: "Generate random MAC addresses with vendor prefixes for network testing and development.",
    icon: "🏷️",
    category: "network",
    link: "/mac-address-generator"
  },
  {
    id: "mac-vendor-lookup-identifier",
    name: "MAC Vendor Lookup",
    description: "Identify device manufacturers and vendors based on MAC address prefixes.",
    icon: "🏭",
    category: "network",
    link: "/mac-vendor-lookup"
  },
  {
    id: "network-speed-unit-converter",
    name: "Network Speed Unit Converter",
    description: "Convert between different network speed units (Mbps, KBps, Gbps, etc.) for easy comparison.",
    icon: "⚡",
    category: "network",
    link: "/network-speed-unit-converter"
  },
  {
    id: "bitwise-calculator-network-tool",
    name: "Bitwise Calculator",
    description: "Perform bitwise operations (AND, OR, XOR, NOT) on IP addresses and network values.",
    icon: "🔧",
    category: "network",
    link: "/bitwise-calculator"
  },
  {
    id: "ttl-value-decoder-ip-packets",
    name: "TTL Value Decoder",
    description: "Decode and understand Time To Live values in IP packets and their network implications.",
    icon: "⏰",
    category: "network",
    link: "/ttl-value-decoder"
  },
  {
    id: "mtu-checker-simulator-network",
    name: "MTU Checker Simulator",
    description: "Simulate Maximum Transmission Unit testing and understand packet fragmentation concepts.",
    icon: "📦",
    category: "network",
    link: "/mtu-checker-simulator"
  },

  // Network Tools - Developer & Diagnostic
  {
    id: "network-request-logger-online",
    name: "Network Request Logger",
    description: "Capture and log all network requests made by your browser for debugging and analysis.",
    icon: "📝",
    category: "network",
    link: "/network-request-logger"
  },
  {
    id: "online-packet-builder-tcp-udp",
    name: "Online Packet Builder",
    description: "Create and visualize custom TCP/UDP/IP packets for educational and testing purposes.",
    icon: "📦",
    category: "network",
    link: "/online-packet-builder"
  },
  {
    id: "html-form-tester-online",
    name: "HTML Form Tester",
    description: "Test HTML form submissions with different methods and analyze form data handling.",
    icon: "📋",
    category: "network",
    link: "/html-form-tester"
  },
  {
    id: "query-string-parser-url-parameters",
    name: "Query String Parser",
    description: "Parse and extract key-value pairs from URL query strings for debugging and analysis.",
    icon: "🔍",
    category: "network",
    link: "/query-string-parser"
  },
  {
    id: "webrtc-leak-tester-privacy",
    name: "WebRTC Leak Tester",
    description: "Test if your browser leaks local IP addresses through WebRTC connections for privacy assessment.",
    icon: "🔒",
    category: "network",
    link: "/webrtc-leak-tester"
  },
  {
    id: "cookie-inspector-browser-tool",
    name: "Cookie Inspector",
    description: "View, edit, and manage browser cookies for the current domain with detailed analysis.",
    icon: "🍪",
    category: "network",
    link: "/cookie-inspector"
  },
  {
    id: "local-storage-viewer-browser",
    name: "Local Storage Viewer",
    description: "Inspect and modify browser localStorage and sessionStorage data for web development.",
    icon: "💾",
    category: "network",
    link: "/local-storage-viewer"
  },
  {
    id: "dns-propagation-simulator-online",
    name: "DNS Propagation Simulator",
    description: "Simulate DNS propagation timeline and understand how DNS changes spread globally.",
    icon: "🌍",
    category: "network",
    link: "/dns-propagation-simulator"
  },
  {
    id: "ssl-checker-visual-demo",
    name: "SSL Checker (Visual Demo)",
    description: "Visual demonstration of SSL certificate validation and security certificate flow.",
    icon: "🔒",
    category: "network",
    link: "/ssl-checker-visual-demo"
  },
  {
    id: "firewall-port-explanation-tool",
    name: "Firewall Port Explanation Tool",
    description: "Learn about common firewall ports and their purposes with visual explanations.",
    icon: "🛡️",
    category: "network",
    link: "/firewall-port-explanation-tool"
  },

  // Finance Tools - Loans & Debt
  {
    id: "personal-loan-calculator-online",
    name: "Personal Loan Calculator",
    description: "Estimate EMIs, total interest, and repayment schedule for personal loans with detailed breakdown.",
    icon: "💳",
    category: "finance",
    link: "/personal-loan-calculator",
    faqs: [
      {
        question: "What is a Personal Loan Calculator?",
        answer: "A Personal Loan Calculator helps you estimate monthly EMI, total interest payable, and complete repayment schedule for personal loans using principal amount, interest rate, and loan tenure."
      },
      {
        question: "How is EMI calculated for personal loans?",
        answer: "EMI is calculated using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is principal, r is monthly interest rate, and n is total months. This ensures each payment includes both principal and interest."
      },
      {
        question: "What is an amortization schedule?",
        answer: "An amortization schedule shows the breakdown of each EMI payment into principal and interest components, along with remaining loan balance after each payment. It helps understand how your loan balance decreases over time."
      },
      {
        question: "What is the effective interest rate?",
        answer: "The effective interest rate includes all costs like processing fees and gives you the true cost of borrowing. It's higher than the nominal rate because it accounts for additional charges."
      },
      {
        question: "How do processing fees affect my loan?",
        answer: "Processing fees are one-time charges that increase total loan cost and affect effective interest rate. They can be fixed amounts or percentages of the loan amount."
      }
    ]
  },
  {
    id: "auto-loan-calculator-online",
    name: "Auto Loan Calculator",
    description: "Calculate monthly car loan payments, total interest, and complete amortization schedule.",
    icon: "🚗",
    category: "finance",
    link: "/auto-loan-calculator"
  },
  {
    id: "student-loan-calculator-online",
    name: "Student Loan Calculator",
    description: "Plan repayment strategies and explore refinancing options for education loans.",
    icon: "🎓",
    category: "finance",
    link: "/student-loan-calculator"
  },
  {
    id: "debt-snowball-avalanche-calculator",
    name: "Debt Snowball vs. Avalanche Calculator",
    description: "Compare debt payoff strategies to find the most efficient way to eliminate debt.",
    icon: "📊",
    category: "finance",
    link: "/debt-payoff-calculator"
  },
  {
    id: "payday-loan-calculator-online",
    name: "Payday Loan Calculator",
    description: "Determine the true cost and repayment schedule for high-interest payday loans.",
    icon: "⚠️",
    category: "finance",
    link: "/payday-loan-calculator"
  },
  {
    id: "loan-comparison-calculator-online",
    name: "Loan Comparison Calculator",
    description: "Compare costs, interest rates, and terms between multiple loan options side by side.",
    icon: "⚖️",
    category: "finance",
    link: "/loan-comparison-calculator"
  },
  {
    id: "credit-card-payoff-calculator",
    name: "Credit Card Payoff Calculator",
    description: "Calculate how long it will take to repay credit card debt and find optimal payment strategies.",
    icon: "💳",
    category: "finance",
    link: "/credit-card-payoff-calculator"
  },
  {
    id: "business-loan-calculator-online",
    name: "Business Loan Calculator",
    description: "Compute repayment schedule and total interest for business loans and financing.",
    icon: "🏢",
    category: "finance",
    link: "/business-loan-calculator"
  },
  {
    id: "debt-to-income-ratio-calculator",
    name: "Debt-to-Income Ratio Calculator",
    description: "Assess your financial health based on monthly income and debt payments.",
    icon: "📈",
    category: "finance",
    link: "/debt-to-income-calculator"
  },

  // Finance Tools - Mortgage & Real Estate
  {
    id: "mortgage-calculator-online",
    name: "Mortgage Calculator",
    description: "Calculate monthly mortgage payments with principal, interest, taxes, and insurance (PITI).",
    icon: "🏠",
    category: "finance",
    link: "/mortgage-calculator"
  },
  {
    id: "home-affordability-calculator",
    name: "Home Affordability Calculator",
    description: "Find out how much house you can afford based on your income, expenses, and down payment.",
    icon: "💰",
    category: "finance",
    link: "/home-affordability-calculator"
  },
  {
    id: "rent-vs-buy-calculator-online",
    name: "Rent vs. Buy Calculator",
    description: "Compare the long-term cost of renting vs. buying a home with detailed financial analysis.",
    icon: "🏘️",
    category: "finance",
    link: "/rent-vs-buy-calculator"
  },
  {
    id: "refinance-calculator-online",
    name: "Refinance Calculator",
    description: "Estimate your savings when refinancing a mortgage and calculate break-even point.",
    icon: "🔄",
    category: "finance",
    link: "/refinance-calculator"
  },
  {
    id: "reverse-mortgage-calculator",
    name: "Reverse Mortgage Calculator",
    description: "Calculate how much money seniors can receive from a reverse mortgage.",
    icon: "👴",
    category: "finance",
    link: "/reverse-mortgage-calculator"
  },
  {
    id: "property-tax-calculator-online",
    name: "Property Tax Calculator",
    description: "Estimate annual property tax based on home value and local tax rates.",
    icon: "🏛️",
    category: "finance",
    link: "/property-tax-calculator"
  },

  // Finance Tools - Investments & Wealth
  {
    id: "investment-calculator-online",
    name: "Investment Calculator",
    description: "Project future investment value based on returns, time period, and compound interest.",
    icon: "📈",
    category: "finance",
    link: "/investment-calculator"
  },
  {
    id: "sip-calculator-systematic-investment-plan",
    name: "SIP Calculator (Systematic Investment Plan)",
    description: "Calculate returns from periodic mutual fund investments with compound growth.",
    icon: "📊",
    category: "finance",
    link: "/sip-calculator"
  },
  {
    id: "fd-calculator-fixed-deposit-online",
    name: "FD Calculator (Fixed Deposit)",
    description: "Determine maturity amount and interest earned on fixed deposits with different tenures.",
    icon: "🏦",
    category: "finance",
    link: "/fd-calculator"
  },
  {
    id: "rd-calculator-recurring-deposit",
    name: "RD Calculator (Recurring Deposit)",
    description: "Compute returns on monthly recurring deposits with compound interest calculation.",
    icon: "💰",
    category: "finance",
    link: "/rd-calculator"
  },
  {
    id: "ppf-calculator-public-provident-fund",
    name: "PPF Calculator (Public Provident Fund)",
    description: "Estimate maturity amount and tax-free returns of PPF investment over 15 years.",
    icon: "🏛️",
    category: "finance",
    link: "/ppf-calculator"
  },
  {
    id: "mutual-fund-calculator-online",
    name: "Mutual Fund Calculator",
    description: "Calculate fund value growth via lump sum or SIP investments with expense ratio.",
    icon: "📊",
    category: "finance",
    link: "/mutual-fund-calculator"
  },
  {
    id: "lumpsum-vs-sip-calculator",
    name: "Lumpsum vs. SIP Calculator",
    description: "Compare investment growth between lump sum and systematic investment plan strategies.",
    icon: "⚖️",
    category: "finance",
    link: "/lumpsum-vs-sip-calculator"
  },
  {
    id: "stock-return-calculator-online",
    name: "Stock Return Calculator",
    description: "Calculate growth of stock investments based on past or expected returns.",
    icon: "📈",
    category: "finance",
    link: "/stock-return-calculator"
  },
  {
    id: "cagr-calculator-compound-annual-growth-rate",
    name: "CAGR Calculator (Compound Annual Growth Rate)",
    description: "Determine the annual growth rate of investments over a specific time period.",
    icon: "📊",
    category: "finance",
    link: "/cagr-calculator"
  },
  {
    id: "dividend-reinvestment-calculator-drip",
    name: "Dividend Reinvestment Calculator (DRIP)",
    description: "Estimate value of investments with reinvested dividends and compound growth.",
    icon: "🔄",
    category: "finance",
    link: "/dividend-reinvestment-calculator"
  },
  {
    id: "npv-calculator-net-present-value",
    name: "NPV Calculator (Net Present Value)",
    description: "Evaluate investment profitability based on future cash flows and discount rate.",
    icon: "💼",
    category: "finance",
    link: "/npv-calculator"
  },
  {
    id: "irr-calculator-internal-rate-of-return",
    name: "IRR Calculator (Internal Rate of Return)",
    description: "Calculate annual return rate that sets net present value to zero.",
    icon: "📊",
    category: "finance",
    link: "/irr-calculator"
  },
  {
    id: "roi-calculator-return-on-investment",
    name: "ROI Calculator (Return on Investment)",
    description: "Measure return percentage relative to investment cost with time period analysis.",
    icon: "📈",
    category: "finance",
    link: "/roi-calculator"
  },
  {
    id: "inflation-adjusted-return-calculator",
    name: "Inflation-Adjusted Return Calculator",
    description: "Find real return on investment after adjusting for inflation and purchasing power.",
    icon: "💰",
    category: "finance",
    link: "/inflation-adjusted-return-calculator"
  },

  // Finance Tools - Credit & Banking
  {
    id: "interest-calculator-simple-compound",
    name: "Interest Calculator (Simple & Compound)",
    description: "Compute accrued interest over time using simple or compound interest formulas.",
    icon: "🏦",
    category: "finance",
    link: "/interest-calculator"
  },
  {
    id: "credit-score-simulator-online",
    name: "Credit Score Simulator",
    description: "Simulate how different financial actions affect your credit score.",
    icon: "📊",
    category: "finance",
    link: "/credit-score-simulator"
  },
  {
    id: "balance-transfer-calculator",
    name: "Balance Transfer Calculator",
    description: "Determine savings from moving debt to a lower-interest credit card.",
    icon: "💳",
    category: "finance",
    link: "/balance-transfer-calculator"
  },
  {
    id: "apy-calculator-annual-percentage-yield",
    name: "APY Calculator (Annual Percentage Yield)",
    description: "Compare savings or deposit account returns considering compound interest.",
    icon: "🏦",
    category: "finance",
    link: "/apy-calculator"
  },
  {
    id: "cd-calculator-certificate-of-deposit",
    name: "CD Calculator (Certificate of Deposit)",
    description: "Estimate the final amount and interest from a fixed-term certificate of deposit.",
    icon: "📜",
    category: "finance",
    link: "/cd-calculator"
  },

  // Finance Tools - Business & Taxes
  {
    id: "tax-calculator-income-tax-online",
    name: "Tax Calculator (Income Tax)",
    description: "Estimate your annual income tax based on salary, deductions, and tax slabs.",
    icon: "🧾",
    category: "finance",
    link: "/tax-calculator"
  },
  {
    id: "capital-gains-tax-calculator",
    name: "Capital Gains Tax Calculator",
    description: "Calculate taxes on gains from stocks, crypto, or property investments.",
    icon: "📈",
    category: "finance",
    link: "/capital-gains-tax-calculator"
  },
  {
    id: "self-employment-tax-calculator",
    name: "Self-Employment Tax Calculator",
    description: "Estimate tax liabilities for freelancers or self-employed individuals.",
    icon: "👨‍💼",
    category: "finance",
    link: "/self-employment-tax-calculator"
  },
  {
    id: "gratuity-calculator-online",
    name: "Gratuity Calculator",
    description: "Compute gratuity benefits based on tenure and last drawn salary.",
    icon: "🎁",
    category: "finance",
    link: "/gratuity-calculator"
  },
  {
    id: "vat-calculator-online",
    name: "VAT Calculator",
    description: "Add or remove Value-Added Tax from product prices with different tax rates.",
    icon: "🧮",
    category: "finance",
    link: "/vat-calculator"
  },
  {
    id: "depreciation-calculator-straight-line-declining-balance",
    name: "Depreciation Calculator",
    description: "Estimate depreciation on business assets using straight-line or declining balance methods.",
    icon: "📉",
    category: "finance",
    link: "/depreciation-calculator"
  },

  // Finance Tools - Currency & Crypto
  {
    id: "crypto-profit-calculator-online",
    name: "Crypto Profit Calculator",
    description: "Calculate ROI for buying/selling cryptocurrencies with transaction fees.",
    icon: "₿",
    category: "finance",
    link: "/crypto-profit-calculator"
  },
  {
    id: "forex-trading-calculator",
    name: "Forex Trading Calculator",
    description: "Determine pip values, profit/loss, and margins for forex trades.",
    icon: "💱",
    category: "finance",
    link: "/forex-trading-calculator"
  },

  // Finance Tools - Retirement & Savings
  {
    id: "retirement-savings-calculator",
    name: "Retirement Savings Calculator",
    description: "Estimate how much you need to save for retirement goals and lifestyle.",
    icon: "👴",
    category: "finance",
    link: "/retirement-savings-calculator"
  },
  {
    id: "401k-calculator-online",
    name: "401(k) Calculator",
    description: "Project the growth of your 401(k) with employer contributions and matching.",
    icon: "🏦",
    category: "finance",
    link: "/401k-calculator"
  },
  {
    id: "pension-calculator-online",
    name: "Pension Calculator",
    description: "Estimate pension payouts based on service years and final average salary.",
    icon: "📊",
    category: "finance",
    link: "/pension-calculator"
  },

  // Finance Tools - General Utilities
  {
    id: "emi-calculator-equated-monthly-installment",
    name: "EMI Calculator",
    description: "Compute monthly repayment for any type of loan with interest and principal breakdown.",
    icon: "💰",
    category: "finance",
    link: "/emi-calculator"
  },
  {
    id: "simple-budget-calculator-online",
    name: "Simple Budget Calculator",
    description: "Create and manage monthly income and expense tracking with categories.",
    icon: "📊",
    category: "finance",
    link: "/budget-calculator"
  },
  {
    id: "emergency-fund-calculator",
    name: "Emergency Fund Calculator",
    description: "Find out how much to save for unexpected financial setbacks and emergencies.",
    icon: "🆘",
    category: "finance",
    link: "/emergency-fund-calculator"
  },
  {
    id: "savings-goal-calculator-online",
    name: "Savings Goal Calculator",
    description: "Plan how long it takes to reach a savings goal with regular contributions.",
    icon: "🎯",
    category: "finance",
    link: "/savings-goal-calculator"
  },

  // More tools can be added following the same pattern
];

// Helper function to get tool by ID
export function getToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id);
}

// Helper function to get all tool IDs for static generation
export function getAllToolIds(): string[] {
  return tools.filter(tool => !tool.comingSoon).map(tool => tool.id);
}