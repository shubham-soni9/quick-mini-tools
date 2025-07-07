import { Tool } from '@/app/components/constants';

export const healthTools: Tool[] = [
  // Health Tools - Body & Fitness Calculators
  {
    id: "bmi-calculator-body-mass-index",
    name: "BMI Calculator (Body Mass Index)",
    description: "Calculate your Body Mass Index to determine weight category and health risk assessment.",
    icon: "⚖️",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "bmr-calculator-basal-metabolic-rate",
    name: "BMR Calculator (Basal Metabolic Rate)",
    description: "Estimate the calories your body needs at rest to maintain basic life functions.",
    icon: "🔥",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "body-fat-percentage-calculator",
    name: "Body Fat Percentage Calculator",
    description: "Estimate body fat percentage using circumference measurements or BMI-based methods.",
    icon: "📊",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ideal-body-weight-calculator",
    name: "Ideal Body Weight Calculator",
    description: "Calculate suggested healthy weight range based on height, gender, and body frame size.",
    icon: "🎯",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "waist-to-height-ratio-calculator",
    name: "Waist-to-Height Ratio Calculator",
    description: "Assess fat distribution and health risk using waist circumference relative to height.",
    icon: "📏",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "waist-to-hip-ratio-calculator",
    name: "Waist-to-Hip Ratio Calculator",
    description: "Evaluate abdominal fat distribution and cardiovascular health risk assessment.",
    icon: "📐",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "calories-burned-calculator",
    name: "Calories Burned Calculator",
    description: "Estimate calories burned during various physical activities and exercises.",
    icon: "🏃",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "daily-calorie-needs-calculator",
    name: "Daily Calorie Needs Calculator",
    description: "Calculate total daily calorie requirements based on BMR and activity level.",
    icon: "🍽️",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "target-heart-rate-calculator",
    name: "Target Heart Rate Calculator",
    description: "Calculate optimal heart rate zones for different types of exercise and fitness goals.",
    icon: "❤️",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "max-heart-rate-calculator",
    name: "Max Heart Rate Calculator",
    description: "Estimate maximum heart rate using age-based formulas for exercise planning.",
    icon: "💓",
    category: "health",
    subcategory: "body-fitness",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },

  // Health Tools - Diet & Nutrition
  {
    id: "macro-calculator",
    name: "Macro Calculator",
    description: "Calculate daily protein, carbohydrate, and fat intake based on your fitness goals.",
    icon: "🥗",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "water-intake-calculator-daily",
    name: "Water Intake Calculator",
    description: "Calculate daily water needs based on body weight, activity level, and climate.",
    icon: "💧",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "keto-macro-calculator",
    name: "Keto Macro Calculator",
    description: "Calculate macronutrient ratios for ketogenic diet with fat, protein, and carb targets.",
    icon: "🥑",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "pregnancy-calorie-calculator",
    name: "Pregnancy Calorie Calculator",
    description: "Calculate adjusted caloric needs during different trimesters of pregnancy.",
    icon: "🤱",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "breastfeeding-calorie-calculator",
    name: "Breastfeeding Calorie Calculator",
    description: "Calculate personalized daily caloric and nutritional needs for breastfeeding mothers based on personal characteristics, activity level, and breastfeeding patterns.",
    icon: "🍼",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "food-calorie-estimator",
    name: "Food Calorie Estimator",
    description: "Estimate total meal calories using manual food entries and portion sizes.",
    icon: "🍎",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "portion-size-visual-guide",
    name: "Portion Size Visual Guide",
    description: "Visual reference guide for estimating proper portion sizes of common foods.",
    icon: "👁️",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "sugar-intake-calculator",
    name: "Sugar Intake Calculator",
    description: "Track and estimate daily sugar consumption from foods and beverages.",
    icon: "🍯",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "fiber-intake-calculator",
    name: "Fiber Intake Calculator",
    description: "Calculate recommended daily fiber intake based on age, gender, and health goals.",
    icon: "🌾",
    category: "health",
    subcategory: "diet-nutrition",
    ready: true,
    updatedAt: new Date("2025-04-07")
  },

  // Health Tools - Mental & Lifestyle
  {
    id: "sleep-cycle-calculator",
    name: "Sleep Cycle Calculator",
    description: "Calculate optimal sleep and wake times based on 90-minute sleep cycles.",
    icon: "😴",
    category: "health",
    subcategory: "mental-lifestyle",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "stress-level-self-assessment",
    name: "Stress Level Self-Assessment Tool",
    description: "Questionnaire-based tool to assess stress levels and identify stress triggers.",
    icon: "😰",
    category: "health",
    subcategory: "mental-lifestyle",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "caffeine-intake-calculator",
    name: "Caffeine Intake Calculator",
    description: "Estimate daily caffeine consumption and check against recommended safety limits.",
    icon: "☕",
    category: "health",
    subcategory: "mental-lifestyle",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "smoking-cost-calculator",
    name: "Smoking Cost Calculator",
    description: "Calculate total money spent on smoking over time and potential savings from quitting.",
    icon: "🚬",
    category: "health",
    subcategory: "mental-lifestyle",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "alcohol-unit-calculator",
    name: "Alcohol Unit Calculator",
    description: "Calculate alcohol units consumed and compare with recommended safe drinking limits.",
    icon: "🍷",
    category: "health",
    subcategory: "mental-lifestyle",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Health Tools - Pregnancy & Women's Health
  {
    id: "due-date-calculator-pregnancy",
    name: "Due Date Calculator",
    description: "Calculate estimated due date based on last menstrual period or conception date.",
    icon: "👶",
    category: "health",
    subcategory: "pregnancy-womens-health",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "pregnancy-week-calculator",
    name: "Pregnancy Week Calculator",
    description: "Determine current pregnancy week and track fetal development milestones.",
    icon: "📅",
    category: "health",
    subcategory: "pregnancy-womens-health",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "ovulation-calculator",
    name: "Ovulation Calculator",
    description: "Predict ovulation dates and fertile window for family planning purposes.",
    icon: "🌙",
    category: "health",
    subcategory: "pregnancy-womens-health",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "conception-date-estimator",
    name: "Conception Date Estimator",
    description: "Estimate conception date based on due date or ultrasound measurements.",
    icon: "📊",
    category: "health",
    subcategory: "pregnancy-womens-health",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "baby-growth-percentile-calculator",
    name: "Baby Growth Percentile Calculator",
    description: "Track baby's growth percentiles for weight, height, and head circumference.",
    icon: "📈",
    category: "health",
    subcategory: "pregnancy-womens-health",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },

  // Health Tools - Medical & Health Monitoring
  {
    id: "cholesterol-ratio-calculator",
    name: "Cholesterol Ratio Calculator",
    description: "Calculate cholesterol ratios and assess cardiovascular health risk factors.",
    icon: "🩺",
    category: "health",
    subcategory: "medical-health-monitoring",
    ready: false,
    updatedAt: new Date("2025-04-07")
  },
  {
    id: "hba1c-to-average-glucose-converter",
    name: "HbA1c to Average Glucose Converter",
    description: "Convert HbA1c percentages to estimated average glucose levels for diabetes monitoring.",
    icon: "🩸",
    category: "health",
    subcategory: "medical-health-monitoring",
    ready: false,
    updatedAt: new Date("2025-04-07")
  }
]; 
