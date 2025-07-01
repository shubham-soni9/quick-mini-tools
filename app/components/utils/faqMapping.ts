import { base64ToolFAQs } from "../tools/base64ToolFAQs";
import { fractionToDecimalConverterFAQs } from "../tools/converter/Fraction Decimal Converter/fractionToDecimalConverterFAQs";
import { lengthDistanceConverterFAQs } from "../tools/converter/Length Distance Converter/lengthDistanceConverterFAQs";
import { octalConverterFAQs } from "../tools/converter/Octal Converter/octalConverterFAQs";
import { percentageCalculatorFAQs } from "../tools/converter/Percentage Calculator/percentageCalculatorFAQs";
import { ratioSimplifierConverterFAQs } from "../tools/converter/Ration Simplifier Converter/ratioSimplifierConverterFAQs";
import { romanNumeralConverterFAQs } from "../tools/converter/Roman Numeral Converter/romanNumeralConverterFAQs";
import { temperatureConverterFAQs } from "../tools/converter/Temperator Converter/temperatureConverterFAQs";
import { colorConverterFAQs } from "../tools/development/Color Converter/ColorConverterFAQs";
import { hashGeneratorFAQs } from "../tools/development/Hash Generator/hashGeneratorFAQs";
import { jwtDebuggerFAQs } from "../tools/development/JWT Debugger/jwtDebuggerFAQs";
import { urlEncoderFAQs } from "../tools/development/URL Encoder/urlEncoderFAQs";
import { uuidGeneratorFAQs } from "../tools/development/UUID Generator/uuidGeneratorFAQs";
import { autoLoanCalculatorFAQs } from "../tools/finance/Auto Loan Calculator/autoLoanCalculatorFAQs";
import { investmentCalculatorFAQs } from "../tools/finance/Investment Calculator/investmentCalculatorFAQs";
import { mortgageCalculatorFAQs } from "../tools/finance/Mortgage Calculator/mortgageCalculatorFAQs";
import { personalLoanCalculatorFAQs } from "../tools/finance/Personal Loan Calculator/personalLoanCalculatorFAQs";
import { studentLoanCalculatorFAQs } from "../tools/finance/Student Loan Calculator/studentLoanCalculatorFAQs";
import { bmiCalculatorFAQs } from "../tools/Health/BMI Calculator/bmiCalculatorFAQs";
import { bodyFatPercentageCalculatorFAQs } from "../tools/Health/Body Fat Percentage Calculator/bodyFatPercentageCalculatorFAQs";
import { reverseDNSLookupFAQs } from "../tools/network/Reverse DNS Lookup/reverseDNSLookupFAQs";
import { whoisLookupFAQs } from "../tools/network/Who is Lookup/whoisLookupFAQs";
import { numberSystemConverterFAQs } from "../tools/numberSystemConverterFAQs";



// Map tool ids to FAQ data
export const toolFaqData: Record<string, any[]> = {
  'jwt-debugger-online': jwtDebuggerFAQs,
  'base64-encoder-decoder-online': base64ToolFAQs,
  'reverse-dns-lookup-ptr-records': reverseDNSLookupFAQs,
  'octal-converter': octalConverterFAQs,
  'whois-lookup-domain-information': whoisLookupFAQs,
  'personal-loan-calculator-online': personalLoanCalculatorFAQs,
  'auto-loan-calculator-online': autoLoanCalculatorFAQs,
  'mortgage-calculator-online': mortgageCalculatorFAQs,
  'hash-generator-md5-sha1-sha256-online': hashGeneratorFAQs,
  'student-loan-calculator-online': studentLoanCalculatorFAQs,
  'investment-calculator-online': investmentCalculatorFAQs,
  'color-converter-hex-rgb-hsl-online': colorConverterFAQs,
  'url-encoder-decoder-online-tool': urlEncoderFAQs,
  'uuid-generator-online-tool': uuidGeneratorFAQs,
  'bmi-calculator-body-mass-index': bmiCalculatorFAQs,
  'body-fat-percentage-calculator': bodyFatPercentageCalculatorFAQs,
  'binary-to-decimal-converter': numberSystemConverterFAQs,
  'decimal-to-binary-converter': numberSystemConverterFAQs,
  'hex-to-decimal-converter': numberSystemConverterFAQs,
  'decimal-to-hex-converter': numberSystemConverterFAQs,
  'roman-numeral-converter': romanNumeralConverterFAQs,
  'temperature-converter-celsius-fahrenheit-kelvin': temperatureConverterFAQs,
  'length-distance-converter-m-cm-inch-feet-km-miles': lengthDistanceConverterFAQs,
  'fraction-to-decimal-converter': fractionToDecimalConverterFAQs,
  'percentage-calculator': percentageCalculatorFAQs,
  'ratio-simplifier-converter': ratioSimplifierConverterFAQs,
  'speed-converter-kmh-mph-ms-knots': speedConverterFAQs,
  'area-converter-sqm-sqft-acre-hectare': areaConverterFAQs,
  // New converter tool FAQs
  'number-base-converter': numberBaseConverterFAQs,
  'angle-converter-degrees-radians-gradians': angleConverterFAQs,
  'volume-converter-liters-ml-gallons-m3': volumeConverterFAQs,
  'kilogram-to-pound-converter': weightMassConverterFAQs,
  'gram-to-ounce-converter': weightMassConverterFAQs,
  'metric-ton-us-ton-converter': weightMassConverterFAQs,
  'stone-pound-converter': weightMassConverterFAQs,
  'carat-converter-jewelry': weightMassConverterFAQs,
  'interest-rate-converter-nominal-effective': interestRateConverterFAQs,
  'time-converter-hours-minutes-seconds': timeConverterFAQs,
  'cooking-measurement-converter': cookingMeasurementConverterFAQs,
  'pressure-converter-pa-atm-psi-bar': pressureConverterFAQs,
  'force-converter-newtons-dynes-pound-force': forceConverterFAQs,
  'energy-converter-joules-calories-btu-kwh': energyConverterFAQs,
  'power-converter-watts-horsepower-btu-hr': powerConverterFAQs,
  'frequency-converter-hz-khz-mhz-ghz': frequencyConverterFAQs,
  'torque-converter-nm-ft-lb-in-lb': torqueConverterFAQs,
  'voltage-converter-volts-millivolts-kilovolts': voltageConverterFAQs,
  'current-converter-amperes-milliamps': currentConverterFAQs,
  // New converter tool FAQs
  'calendar-week-converter': calendarWeekConverterFAQs,
  'timezone-offset-converter-utc-ist-est': timezoneOffsetConverterFAQs,
  'date-duration-calculator': dateDurationCalculatorFAQs,
  'age-in-days-seconds-calculator': ageInDaysSecondsCalculatorFAQs,
  'fuel-efficiency-converter-kml-mpg-l100km': fuelEfficiencyConverterFAQs,
  // New calculator and converter tool FAQs
  'unit-price-calculator': unitPriceCalculatorFAQs,
  'discount-calculator-percentage-off': discountCalculatorFAQs,
  'gst-calculator-tax-add-remove': gstCalculatorFAQs,
  'tip-calculator-split-bill': tipCalculatorFAQs,
  'emi-affordability-calculator': emiAffordabilityCalculatorFAQs,
  'shoe-size-converter-us-uk-eu-cm': shoeSizeConverterFAQs,
  'ring-size-converter-us-uk-eu': ringSizeConverterFAQs,
  'clothing-size-converter': clothingSizeConverterFAQs,
  'body-measurement-converter-inches-cm': bodyMeasurementConverterFAQs,
  // New health tool FAQs
  'cholesterol-ratio-calculator': cholesterolRatioCalculatorFAQs,
  'hba1c-to-average-glucose-converter': hba1cToAverageGlucoseConverterFAQs,
  'baby-growth-percentile-calculator': babyGrowthPercentileCalculatorFAQs,
  'ovulation-calculator': ovulationCalculatorFAQs,
  'pregnancy-week-calculator': pregnancyWeekCalculatorFAQs,
  'conception-date-estimator': conceptionDateEstimatorFAQs,
  'due-date-calculator-pregnancy': dueDateCalculatorFAQs,
  'alcohol-unit-calculator': alcoholUnitCalculatorFAQs,
  'smoking-cost-calculator': smokingCostCalculatorFAQs,
  'caffeine-intake-calculator': caffeineIntakeCalculatorFAQs,
  'stress-level-self-assessment': stressLevelSelfAssessmentFAQs,
  'sleep-cycle-calculator': sleepCycleCalculatorFAQs,
  // New health tool FAQs
  'breastfeeding-calorie-calculator': breastfeedingCalorieCalculatorFAQs,
  'food-calorie-estimator': foodCalorieEstimatorFAQs,
  'pregnancy-calorie-calculator': pregnancyCalorieCalculatorFAQs,
  'fiber-intake-calculator': fiberIntakeCalculatorFAQs,
  'sugar-intake-calculator': sugarIntakeCalculatorFAQs,
  // Finance tool FAQs
  'debt-to-income-ratio-calculator': debtToIncomeCalculatorFAQs,
  'bitwise-calculator-network-tool': bitwiseCalculatorFAQs,
}; 