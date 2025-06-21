import { Tool } from '../constants';

export const healthTools: Tool[] = [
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
  }
]; 