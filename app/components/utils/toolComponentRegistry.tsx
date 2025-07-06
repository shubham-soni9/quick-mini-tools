import React from 'react';

// Import PersonalLoanCalculator and related components
import PersonalLoanCalculator from '@/app/components/tools/finance/Personal Loan Calculator/PersonalLoanCalculator';
import PersonalLoanCalculatorAbout from '@/app/components/tools/finance/Personal Loan Calculator/PersonalLoanCalculatorAbout';
import { personalLoanCalculatorFAQs } from '@/app/components/tools/finance/Personal Loan Calculator/PersonalLoanCalcuatatorFaqs';
import MortgageCalculator from '../tools/finance/Mortgage Calculator/MortgageCalculator';
import { mortgageCalculatorFAQs } from '../tools/finance/Mortgage Calculator/mortgageCalculatorFAQs';
import MortgageCalculatorAbout from '../tools/finance/Mortgage Calculator/MortgageCalculatorAbout';
import { base64ToolFAQs } from '../tools/development/Base64 Encoder/base64ToolFAQs';
import Base64Tool from '../tools/development/Base64 Encoder/Base64Tool';
import Base64EncoderAbout from '../tools/development/Base64 Encoder/Base64EncoderAbout';
import UUIDGeneratorAbout from '../tools/development/UUID Generator/UUIDGeneratorAbout';
import UuidGeneratorTool from '../tools/development/UUID Generator/UuidGeneratorTool';
import { uuidGeneratorFAQs } from '../tools/development/UUID Generator/uuidGeneratorFAQs';
import JwtDebuggerTool from '../tools/development/JWT Debugger/JwtDebugger';
import { jwtDebuggerFAQs } from '../tools/development/JWT Debugger/jwtDebuggerFAQs';
import JwtDebuggerAbout from '../tools/development/JWT Debugger/JwtDebuggerAbout';
import BMICalculator from '../tools/Health/BMI Calculator/BMICalculator';
import BMRCalculator from '../tools/Health/BMR Calculator/BMRCalculator';
import { bmrCalculatorFAQs } from '../tools/Health/BMR Calculator/bmrCalculatorFAQs';
import { bmiCalculatorFAQs } from '../tools/Health/BMI Calculator/bmiCalculatorFAQs';
import BMRCalculatorAbout from '../tools/Health/BMR Calculator/BMRCalculatorAbout';
import BMICalculatorAbout from '../tools/Health/BMI Calculator/BMICalculatorAbout';
import WhatIsMyIP from '../tools/network/Who is IP/WhatIsMyIP';
import LocalIPFinder from '../tools/network/Local IP Finder/LocalIPFinder';
import { whatIsMyIPFAQs } from '../tools/network/Who is IP/whatIsMyIPFAQs';
import WhatIsMyIPAbout from '../tools/network/Who is IP/WhatIsMyIPAbout';
import LocalIPFinderAbout from '../tools/network/Local IP Finder/LocalIPFinderAbout';
import { localIPFinderFAQs } from '../tools/network/Local IP Finder/localIPFinderFaqs';
import ArrowSpeedCalculatorAbout from '../tools/physics/Arrow Speed Calculator/ArrowSpeedCalculatorAbout';
import ArrowSpeedCalculator from '../tools/physics/Arrow Speed Calculator/ArrowSpeedCalculator';
import { arrowSpeedCalculatorFAQs } from '../tools/physics/Arrow Speed Calculator/arrowSpeedCalculatorFaq';
import ForceCalculator from '../tools/physics/Force Calculator/ForceCalculator';
import ForceCalculatorAbout from '../tools/physics/Force Calculator/ForceCalculatorAbout';
import { forceCalculatorFAQs } from '../tools/physics/Force Calculator/forceCalculatorFaqs';
import AreaCalculator from '../tools/construction/Area Calculator/AreaCalculator';
import AreaCalculatorAbout from '../tools/construction/Area Calculator/AreaCalculatorAbout';
import { areaCalculatorFAQs } from '../tools/construction/Area Calculator/areaCalculatorFaqs';
import PopulationGrowthCalculator from '../tools/ecology/Population Growth Calculator/PopulationGrowthCalculator';
import PopulationGrowthAbout from '../tools/ecology/Population Growth Calculator/PopulationGrowthAbout';
import { populationGrowthFAQs } from '../tools/ecology/Population Growth Calculator/populationGrowthFaq';
import PHCalculator from '../tools/chemistry/PH Calculator/PHCalculator';
import PHCalculatorAbout from '../tools/chemistry/PH Calculator/PHCalculatorAbout';
import { phCalculatorFAQs } from '../tools/chemistry/PH Calculator/phCalculatorFaq';
import TextCaseConverter from '../tools/text-tools/Text Case Converter/TextCaseConverter';
import TextCaseConverterAbout from '../tools/text-tools/Text Case Converter/TextCaseConverterAbout';
import { textCaseConverterFAQs } from '../tools/text-tools/Text Case Converter/textCaseConverterFaq';
import AnnealingTemperatureCalculator from '../tools/biology/Annealing Temperature Calculator/AnnealingTemperatureCalculator';
import AnnealingTemperatureAbout from '../tools/biology/Annealing Temperature Calculator/AnnealingTemperatureAbout';
import { annealingTemperatureFAQs } from '../tools/biology/Annealing Temperature Calculator/annealingTemperatureFaq';
import HashGenerator from '../tools/development/Hash Generator/HashGenerator';
import HashGeneratorAbout from '../tools/development/Hash Generator/HashGeneratorAbout';
import { hashGeneratorFAQs } from '../tools/development/Hash Generator/HashGeneratorFaq';
import TextDiffChecker from '../tools/development/Text Diff Checker/TextDiffChecker';
import TextDiffCheckerAbout from '../tools/development/Text Diff Checker/TextDiffCheckerAbout';
import { textDiffCheckerFAQs } from '../tools/development/Text Diff Checker/textDiffCheckerFaqs';
import ColorConverterTool from '../tools/development/Color Converter/ColorConverterTool';
import ColorConverterAbout from '../tools/development/Color Converter/ColorConverterAbout';
import { colorConverterFAQs } from '../tools/development/Color Converter/ColorConverterFAQs';
import JsonFormatter from '../tools/development/Json Formatter/JsonFormatter';
import JsonFormatterAbout from '../tools/development/Json Formatter/JsonFormatterAbout';
import { jsonFormatterFAQs } from '../tools/development/Json Formatter/JsonFormatterFaqs';
import UrlEncoder from '../tools/development/URL Encoder/UrlEncoder';
import UrlEncoderAbout from '../tools/development/URL Encoder/UrlEncoderAbout';
import { urlEncoderFAQs } from '../tools/development/URL Encoder/urlEncoderFaqs';
import AutoLoanCalculator from '../tools/finance/Auto Loan Calculator/AutoLoanCalculator';
import AutoLoanCalculatorAbout from '../tools/finance/Auto Loan Calculator/AutoLoanCalculatorAbout';
import { autoLoanCalculatorFAQs } from '../tools/finance/Auto Loan Calculator/autoLoanCalculatorFAQs';
import StudentLoanCalculator from '../tools/finance/Student Loan Calculator/StudentLoanCalculator';
import StudentLoanCalculatorAbout from '../tools/finance/Student Loan Calculator/StudentLoanCalculatorAbout';
import { studentLoanCalculatorFAQs } from '../tools/finance/Student Loan Calculator/studentLoanCalculatorFAQs';
import DebtSnowballCalculator from '../tools/finance/Debt Snowball Avalanche Calculator/DebtSnowballCalculator';
import DebtSnowballCalculatorAbout from '../tools/finance/Debt Snowball Avalanche Calculator/DebtSnowballCalculatorAbout';
import { debtSnowballCalculatorFAQs } from '../tools/finance/Debt Snowball Avalanche Calculator/debtSnowballCalculatorFaqs';
import PaydayLoanCalculator from '../tools/finance/Payday Loan Calculator/PaydayLoanCalculator';
import PaydayLoanCalculatorAbout from '../tools/finance/Payday Loan Calculator/PaydayLoanCalculatorAbout';
import { paydayLoanCalculatorFAQs } from '../tools/finance/Payday Loan Calculator/paydayLoanCalculatorFaqs';
import LoanComparisonCalculator from '../tools/finance/Loan Comparison Calculator/LoanComparisonCalculator';
import LoanComparisonCalculatorAbout from '../tools/finance/Loan Comparison Calculator/LoanComparisonCalculatorAbout';
import { loanComparisonCalculatorFAQs } from '../tools/finance/Loan Comparison Calculator/LoanComparisonCalculatorFaq';
import CreditCardPayoffCalculator from '../tools/finance/Credit Card Payoff Calculator/CreditCardPayoffCalculator';
import CreditCardPayoffCalculatorAbout from '../tools/finance/Credit Card Payoff Calculator/CreditCardPayoffCalculatorAbout';
import { creditCardPayoffCalculatorFAQs } from '../tools/finance/Credit Card Payoff Calculator/CreditCardPayoffCalculatorFaqs';
import BusinessLoanCalculator from '../tools/finance/Business Loan Calculator/BusinessLoanCalculator';
import BusinessLoanCalculatorAbout from '../tools/finance/Business Loan Calculator/BusinessLoanCalculatorAbout';
import { businessLoanCalculatorFAQs } from '../tools/finance/Business Loan Calculator/BusinessLoanCalculatorFaqs';
import DebtToIncomeCalculator from '../tools/finance/Debt To Income Calculator/DebtToIncomeCalculator';
import DebtToIncomeCalculatorAbout from '../tools/finance/Debt To Income Calculator/DebtToIncomeCalculatorAbout';
import { debtToIncomeCalculatorFAQs } from '../tools/finance/Debt To Income Calculator/debtToIncomeCalculatorFAQs';
import HomeAffordabilityCalculator from '../tools/finance/Home Affordability Calculator/HomeAffordabilityCalculator';
import HomeAffordabilityCalculatorAbout from '../tools/finance/Home Affordability Calculator/HomeAffordabilityCalculatorAbout';
import { homeAffordabilityCalculatorFAQs } from '../tools/finance/Home Affordability Calculator/HomeAffordabilityCalculatorFaq';
import RentVsBuyCalculator from '../tools/finance/Rent VS Buy Calculator/RentVsBuyCalculator';
import RentVsBuyCalculatorAbout from '../tools/finance/Rent VS Buy Calculator/RentVsBuyCalculatorAbout';
import { rentVsBuyCalculatorFAQs } from '../tools/finance/Rent VS Buy Calculator/RentVsBuyCalculatorFaq';
import ReverseMortgageCalculator from '../tools/finance/Reverse Mortgage Calculator/ReverseMortgageCalculator';
import ReverseMortgageCalculatorAbout from '../tools/finance/Reverse Mortgage Calculator/ReverseMortgageCalculatorAbout';
import { reverseMortgageCalculatorFAQs } from '../tools/finance/Reverse Mortgage Calculator/ReverseMortgageCalculatorFaqs';

// Component registry mapping - starting with just PersonalLoanCalculator
const componentRegistry: Record<string, React.ComponentType> = {
  "personal-loan-calculator-online": PersonalLoanCalculator,
  "mortgage-calculator-online": MortgageCalculator,
  "base64-encoder-decoder-online": Base64Tool,
  "uuid-generator-online-tool": UuidGeneratorTool,
  "jwt-debugger-online": JwtDebuggerTool,
  "bmi-calculator-body-mass-index": BMICalculator,
  "bmr-calculator-basal-metabolic-rate": BMRCalculator,
  "what-is-my-ip-address-checker": WhatIsMyIP,
  "local-ip-finder-private-ip-detector": LocalIPFinder,
  "arrow-speed-calculator": ArrowSpeedCalculator,
  "force-calculator": ForceCalculator,
  "area-calculator": AreaCalculator,
  "population-growth-calculator": PopulationGrowthCalculator,
  "ph-calculator": PHCalculator,
  "text-case-converter": TextCaseConverter,
  "annealing-temperature-calculator": AnnealingTemperatureCalculator,
  "hash-generator-md5-sha1-sha256-online": HashGenerator,
  "text-diff-checker-online-tool": TextDiffChecker,
  "color-converter-hex-rgb-hsl-online": ColorConverterTool,
  "json-formatter-validator-online-tool": JsonFormatter,
  "url-encoder-decoder-online-tool": UrlEncoder,
  "auto-loan-calculator-online": AutoLoanCalculator,
  "student-loan-calculator-online": StudentLoanCalculator,
  "debt-snowball-avalanche-calculator": DebtSnowballCalculator,
  "payday-loan-calculator-online": PaydayLoanCalculator,
  "loan-comparison-calculator-online": LoanComparisonCalculator,
  "credit-card-payoff-calculator-online": CreditCardPayoffCalculator,
  "business-loan-calculator-online": BusinessLoanCalculator,
  "debt-to-income-calculator-online": DebtToIncomeCalculator,
  "home-affordability-calculator": HomeAffordabilityCalculator,
  "rent-vs-buy-calculator-online": RentVsBuyCalculator,
  "reverse-mortgage-calculator": ReverseMortgageCalculator,
};

// Function to get component by tool ID
export const getToolComponent = (toolId: string): React.ComponentType | null => {
  return componentRegistry[toolId] || null;
};

// Function to check if component exists
export const hasToolComponent = (toolId: string): boolean => {
  return toolId in componentRegistry;
};

// Function to get About component by tool ID
export const getToolAboutComponent = (toolId: string): React.ComponentType | null => {
  const aboutComponents: Record<string, React.ComponentType> = {
    "personal-loan-calculator-online": PersonalLoanCalculatorAbout,
    "mortgage-calculator-online": MortgageCalculatorAbout,
    "base64-encoder-decoder-online": Base64EncoderAbout,
    "uuid-generator-online-tool": UUIDGeneratorAbout,
    "jwt-debugger-online": JwtDebuggerAbout,
    "bmi-calculator-body-mass-index": BMICalculatorAbout,
    "bmr-calculator-basal-metabolic-rate": BMRCalculatorAbout,
    "what-is-my-ip-address-checker": WhatIsMyIPAbout,
    "local-ip-finder-private-ip-detector": LocalIPFinderAbout,
    "arrow-speed-calculator": ArrowSpeedCalculatorAbout,
    "force-calculator": ForceCalculatorAbout,
    "area-calculator": AreaCalculatorAbout,
    "population-growth-calculator": PopulationGrowthAbout,
    "ph-calculator": PHCalculatorAbout,
    "text-case-converter": TextCaseConverterAbout,
    "annealing-temperature-calculator": AnnealingTemperatureAbout,
    "hash-generator-md5-sha1-sha256-online": HashGeneratorAbout,
    "text-diff-checker-online-tool": TextDiffCheckerAbout,
    "color-converter-hex-rgb-hsl-online": ColorConverterAbout,
    "json-formatter-validator-online-tool": JsonFormatterAbout,
    "url-encoder-decoder-online-tool": UrlEncoderAbout,
    "auto-loan-calculator-online": AutoLoanCalculatorAbout,
    "student-loan-calculator-online": StudentLoanCalculatorAbout,
    "debt-snowball-avalanche-calculator": DebtSnowballCalculatorAbout,
    "payday-loan-calculator-online": PaydayLoanCalculatorAbout,
    "loan-comparison-calculator-online": LoanComparisonCalculatorAbout,
    "credit-card-payoff-calculator-online": CreditCardPayoffCalculatorAbout,
    "business-loan-calculator-online": BusinessLoanCalculatorAbout,
    "debt-to-income-calculator-online": DebtToIncomeCalculatorAbout,
    "home-affordability-calculator": HomeAffordabilityCalculatorAbout,
    "rent-vs-buy-calculator-online": RentVsBuyCalculatorAbout,
    "reverse-mortgage-calculator": ReverseMortgageCalculatorAbout,
  };
  return aboutComponents[toolId] || null;
};

// Function to get FAQ data by tool ID
export const getToolFaqData = (toolId: string): any[] | null => {
  const faqData: Record<string, any[]> = {
    "personal-loan-calculator-online": personalLoanCalculatorFAQs,
    "mortgage-calculator-online": mortgageCalculatorFAQs,
    "base64-encoder-decoder-online": base64ToolFAQs,
    "uuid-generator-online-tool": uuidGeneratorFAQs,
    "jwt-debugger-online": jwtDebuggerFAQs,
    "bmi-calculator-body-mass-index": bmiCalculatorFAQs,
    "bmr-calculator-basal-metabolic-rate": bmrCalculatorFAQs,
    "what-is-my-ip-address-checker": whatIsMyIPFAQs,
    "local-ip-finder-private-ip-detector": localIPFinderFAQs,
    "arrow-speed-calculator": arrowSpeedCalculatorFAQs,
    "force-calculator": forceCalculatorFAQs,
    "area-calculator": areaCalculatorFAQs,
    "population-growth-calculator": populationGrowthFAQs,
    "ph-calculator": phCalculatorFAQs,
    "text-case-converter": textCaseConverterFAQs,
    "annealing-temperature-calculator": annealingTemperatureFAQs,
    "hash-generator-md5-sha1-sha256-online": hashGeneratorFAQs,
    "text-diff-checker-online-tool": textDiffCheckerFAQs,
    "color-converter-hex-rgb-hsl-online": colorConverterFAQs,
    "json-formatter-validator-online-tool": jsonFormatterFAQs,
    "url-encoder-decoder-online-tool": urlEncoderFAQs,
    "auto-loan-calculator-online": autoLoanCalculatorFAQs,
    "student-loan-calculator-online": studentLoanCalculatorFAQs,
    "debt-snowball-avalanche-calculator": debtSnowballCalculatorFAQs,
    "payday-loan-calculator-online": paydayLoanCalculatorFAQs,
    "loan-comparison-calculator-online": loanComparisonCalculatorFAQs,
    "credit-card-payoff-calculator-online": creditCardPayoffCalculatorFAQs,
    "business-loan-calculator-online": businessLoanCalculatorFAQs,
    "debt-to-income-calculator-online": debtToIncomeCalculatorFAQs,
    "home-affordability-calculator": homeAffordabilityCalculatorFAQs,
    "rent-vs-buy-calculator-online": rentVsBuyCalculatorFAQs,
    "reverse-mortgage-calculator": reverseMortgageCalculatorFAQs,
  };
  return faqData[toolId] || null;
}; 