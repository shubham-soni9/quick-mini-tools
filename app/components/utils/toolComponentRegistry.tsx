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
import PropertyTaxCalculator from '../tools/finance/Property Tax Calculator/PropertyTaxCalculator';
import PropertyTaxCalculatorAbout from '../tools/finance/Property Tax Calculator/PropertyTaxCalculatorAbout';
import { propertyTaxCalculatorFAQs } from '../tools/finance/Property Tax Calculator/PropertyTaxCalculatorFaqs';
import InvestmentCalculator from '../tools/finance/Investment Calculator/InvestmentCalculator';
import InvestmentCalculatorAbout from '../tools/finance/Investment Calculator/InvestmentCalculatorAbout';
import { investmentCalculatorFAQs } from '../tools/finance/Investment Calculator/investmentCalculatorFAQs';
import SIPCalculator from '../tools/finance/SIP Calculator/SIPCalculator';
import SIPCalculatorAbout from '../tools/finance/SIP Calculator/SIPCalculatorAbout';
import { sipCalculatorFAQs } from '../tools/finance/SIP Calculator/SIPCalculatorFaq';
import FDCalculator from '../tools/finance/FD Calculator/FDCalculator';
import FDCalculatorAbout from '../tools/finance/FD Calculator/FDCalculatorAbout';
import { fdCalculatorFAQs } from '../tools/finance/FD Calculator/FDCalculatorFaqs';
import RDCalculator from '../tools/finance/RD Calculator/RDCalculator';
import RDCalculatorAbout from '../tools/finance/RD Calculator/RDCalculatorAbout';
import { rdCalculatorFAQs } from '../tools/finance/RD Calculator/RDCalculatorFaqs';
import PPFCalculator from '../tools/finance/PPF Calculator/PPFCalculator';
import PPFCalculatorAbout from '../tools/finance/PPF Calculator/PPFCalculatorAbout';
import { ppfCalculatorFAQs } from '../tools/finance/PPF Calculator/PPFCalculatorFaqs';
import BodyFatPercentageCalculator from '../tools/Health/Body Fat Percentage Calculator/BodyFatPercentageCalculator';
import BodyFatPercentageCalculatorAbout from '../tools/Health/Body Fat Percentage Calculator/BodyFatPercentageCalculatorAbout';
import { bodyFatPercentageCalculatorFAQs } from '../tools/Health/Body Fat Percentage Calculator/bodyFatPercentageCalculatorFAQs';
import IdealBodyWeightCalculator from '../tools/Health/Ideal Body Weight Calculator/IdealBodyWeightCalculator';
import IdealBodyWeightCalculatorAbout from '../tools/Health/Ideal Body Weight Calculator/IdealBodyWeightCalculatorAbout';
import { idealBodyWeightCalculatorFAQs } from '../tools/Health/Ideal Body Weight Calculator/idealBodyWeightCalculatorFAQs';
import WaistToHipRatioCalculator from '../tools/Health/Waist To Hip Ration Calculator/WaistToHipRatioCalculator';
import WaistToHipRatioCalculatorAbout from '../tools/Health/Waist To Hip Ration Calculator/WaistToHipRatioCalculatorAbout';
import { waistToHipRatioCalculatorFAQs } from '../tools/Health/Waist To Hip Ration Calculator/waistToHipRatioCalculatorFaqs';
import WaistToHeightRatioCalculator from '../tools/Health/Waist To Height Ratio Calculator/WaistToHeightRatioCalculator';
import WaistToHeightRatioCalculatorAbout from '../tools/Health/Waist To Height Ratio Calculator/WaistToHeightRatioCalculatorAbout';
import { waistToHeightRatioCalculatorFAQs } from '../tools/Health/Waist To Height Ratio Calculator/waistToHeightRatioCalculatorFAQs';
import CalorieBurnedCalculator from '../tools/Health/Calorie Burned Calculator/CalorieBurnedCalculator';
import CalorieBurnedCalculatorAbout from '../tools/Health/Calorie Burned Calculator/CalorieBurnedCalculatorAbout';
import { calorieBurnedCalculatorFAQs } from '../tools/Health/Calorie Burned Calculator/calorieBurnedCalculatorFaqs';
import DailyCalorieNeedsCalculator from '../tools/Health/Daily Calorie Needs Calculator/DailyCalorieNeedsCalculator';
import DailyCalorieNeedsCalculatorAbout from '../tools/Health/Daily Calorie Needs Calculator/DailyCalorieNeedsCalculatorAbout';
import { dailyCalorieNeedsCalculatorFAQs } from '../tools/Health/Daily Calorie Needs Calculator/dailyCalorieNeedsCalculatorFaqs';
import TargetHeartRateCalculator from '../tools/Health/Target Heart Rate Calculator/TargetHeartRateCalculator';
import TargetHeartRateCalculatorAbout from '../tools/Health/Target Heart Rate Calculator/TargetHeartRateCalculatorAbout';
import { targetHeartRateCalculatorFAQs } from '../tools/Health/Target Heart Rate Calculator/targetHeartRateCalculatorFaqs';
import MaxHeartRateCalculator from '../tools/Health/Max Heart Rate Calculator/MaxHeartRateCalculator';
import MaxHeartRateCalculatorAbout from '../tools/Health/Max Heart Rate Calculator/MaxHeartRateCalculatorAbout';
import { maxHeartRateCalculatorFAQs } from '../tools/Health/Max Heart Rate Calculator/maxHeartRateCalculatorFaqs';
import MacroCalculator from '../tools/Health/Macro Calculator/MacroCalculator';
import MacroCalculatorAbout from '../tools/Health/Macro Calculator/MacroCalculatorAbout';
import { macroCalculatorFAQs } from '../tools/Health/Macro Calculator/MacroCalculatorFaqs';
import KetoMacroCalculator from '../tools/Health/Keto Macro Calculator/KetoMacroCalculator';
import KetoMacroCalculatorAbout from '../tools/Health/Keto Macro Calculator/KetoMacroCalculatorAbout';
import { ketoMacroCalculatorFAQs } from '../tools/Health/Keto Macro Calculator/ketoMacroCalculatorFaqs';
import BreastFeedingCalorieCalculator from '../tools/Health/Breast Feeding Calorie Calculator/BreastFeedingCalorieCalculator';
import BreastFeedingCalorieCalculatorAbout from '../tools/Health/Breast Feeding Calorie Calculator/BreastFeedingCalorieCalculatorAbout';
import { breastFeedingCalorieCalculatorFAQs } from '../tools/Health/Breast Feeding Calorie Calculator/breastFeedingCalorieCalculatorFaqs';
import SugerIntakeCalculator from '../tools/Health/Suger Intake Calculator/SugerIntakeCalculator';
import SugerIntakeCalculatorAbout from '../tools/Health/Suger Intake Calculator/SugerIntakeCalculatorAbout';
import { sugerIntakeCalculatorFAQs } from '../tools/Health/Suger Intake Calculator/sugerIntakeCalculatorFaqs';
import PregnancyCalorieCalculator from '../tools/Health/Pregnancy Calorie Calculator/PregnancyCalorieCalculator';
import PregnancyCalorieCalculatorAbout from '../tools/Health/Pregnancy Calorie Calculator/PregnancyCalorieCalculatorAbout';
import { pregnancyCalorieCalculatorFAQs } from '../tools/Health/Pregnancy Calorie Calculator/pregnancyCalorieCalculatorFaqs';
import WaterIntakeCalculator from '../tools/Health/Water Intake Calculator/WaterIntakeCalculator';
import WaterIntakeCalculatorAbout from '../tools/Health/Water Intake Calculator/WaterIntakeCalculatorAbout';
import { waterIntakeCalculatorFAQs } from '../tools/Health/Water Intake Calculator/waterIntakeCalculatorFaqs';
import FiberIntakeCalculator from '../tools/Health/Fiber Intake Calculator/FiberIntakeCalculator';
import FiberIntakeCalculatorAbout from '../tools/Health/Fiber Intake Calculator/FiberIntakeCalculatorAbout';
import { fiberIntakeCalculatorFAQs } from '../tools/Health/Fiber Intake Calculator/FiberIntakeCalculatorFaqs';
import DNSLookup from '../tools/network/DNS Lookup/DNSLookup';
import DNSLookupAbout from '../tools/network/DNS Lookup/DNSLookupAbout';
import { dnsLookupFAQs } from '../tools/network/DNS Lookup/dnsLookupFaqs';
import WHOISLookup from '../tools/network/Who is Lookup/WHOISLookup';
import WHOISLookupAbout from '../tools/network/Who is Lookup/WHOISLookupAbout';
import { whoisLookupFAQs } from '../tools/network/Who is Lookup/whoisLookupFAQs';
import TracerouteVisualizer from '../tools/network/Trace Route Visualizer/TracerouteVisualizer';
import TracerouteVisualizerAbout from '../tools/network/Trace Route Visualizer/TracerouteVisualizerAbout';
import { tracerouteVisualizerFAQs } from '../tools/network/Trace Route Visualizer/tracerouteVisualizerFAQs';
import MXRecordChecker from '../tools/network/MX Record Checker/MXRecordChecker';
import MXRecordCheckerAbout from '../tools/network/MX Record Checker/MXRecordCheckerAbout';
import { mxRecordCheckerFAQs } from '../tools/network/MX Record Checker/mxRecordCheckerFAQs';
import ReverseDNSLookup from '../tools/network/Reverse DNS Lookup/ReverseDNSLookup';
import ReverseDNSLookupAbout from '../tools/network/Reverse DNS Lookup/ReverseDNSLookupAbout';
import { reverseDNSLookupFAQs } from '../tools/network/Reverse DNS Lookup/reverseDNSLookupFAQs';
import NSLookup from '../tools/network/NS Lookup/NSLookup';
import NSLookupAbout from '../tools/network/NS Lookup/NSLookupAbout';
import { nsLookupFAQs } from '../tools/network/NS Lookup/nsLookupFAQs';
import CNAMELookup from '../tools/network/CNAME Lookup/CNAMELookup';
import CNAMELookupAbout from '../tools/network/CNAME Lookup/CNAMELookupAbout';
import { cnameLookupFAQs } from '../tools/network/CNAME Lookup/cnameLookupFAQs';
import IPToHostnameLookup from '../tools/network/IP to Hostname Lookup/IPToHostnameLookup';
import IPToHostnameLookupAbout from '../tools/network/IP to Hostname Lookup/IPToHostnameLookupAbout';
import { ipToHostnameLookupFAQs } from '../tools/network/IP to Hostname Lookup/ipToHostnameLookupFAQs';
import GeoIPLookup from '../tools/network/Geo IP Lookup/GeoIPLookup';
import GeoIPLookupAbout from '../tools/network/Geo IP Lookup/GeoIPLookupAbout';
import { geoIPLookupFAQs } from '../tools/network/Geo IP Lookup/geoIPLookupFAQs';
import PingSimulator from '../tools/network/Ping Simulator/PingSimulator';
import PingSimulatorAbout from '../tools/network/Ping Simulator/PingSimulatorAbout';
import { pingSimulatorFAQs } from '../tools/network/Ping Simulator/pingSimulatorFAQs';
import BandwidthSpeedTest from '../tools/network/Bandwidth Speed Test/BandwidthSpeedTest';
import BandwidthSpeedTestAbout from '../tools/network/Bandwidth Speed Test/BandwidthSpeedTestAbout';
import { bandwidthSpeedTestFAQs } from '../tools/network/Bandwidth Speed Test/bandwidthSpeedTestFAQs';
import PortScanner from '../tools/network/Port Scanner/PortScanner';
import PortScannerAbout from '../tools/network/Port Scanner/PortScannerAbout';
import { portScannerFAQs } from '../tools/network/Port Scanner/portScannerFAQs';
import PacketLossTest from '../tools/network/Packet Loss Test/PacketLossTest';
import PacketLossTestAbout from '../tools/network/Packet Loss Test/PacketLossTestAbout';
import { packetLossTestFAQs } from '../tools/network/Packet Loss Test/packetLossTestFAQs';
import NPVCalculator from '../tools/finance/NPV Calculator/NPVCalculator';
import NPVCalculatorAbout from '../tools/finance/NPV Calculator/NPVCalculatorAbout';
import { npvCalculatorFAQs } from '../tools/finance/NPV Calculator/npvCalculatorFAQs';
import LatencyMonitor from '../tools/network/Latency Monitor/LatencyMonitor';
import LatencyMonitorAbout from '../tools/network/Latency Monitor/LatencyMonitorAbout';
import { latencyMonitorFAQs } from '../tools/network/Latency Monitor/latencyMonitorFAQs';
import WebSocketTool from '../tools/network/Websocket Test Tool/WebSocketTool';
import WebsocketToolAbout from '../tools/network/Websocket Test Tool/WebSocketToolAbout';
import { webSocketToolFAQs } from '../tools/network/Websocket Test Tool/WebSocketToolFaqs';
import InternetHealthCheck from '../tools/network/Internet Health Check/InternetHealthCheck';

// Component registry mapping - starting with just PersonalLoanCalculator
const componentRegistry: Record<string, React.ComponentType> = {
  "personal-loan-calculator": PersonalLoanCalculator,
  "mortgage-calculator": MortgageCalculator,
  "base64-encoder-decoder": Base64Tool,
  "uuid-generator": UuidGeneratorTool,
  "jwt-debugger": JwtDebuggerTool,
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
  "hash-generator-md5-sha1-sha256": HashGenerator,
  "text-diff-checker": TextDiffChecker,
  "color-converter-hex-rgb-hsl": ColorConverterTool,
  "json-formatter-validator": JsonFormatter,
  "url-encoder-decoder": UrlEncoder,
  "auto-loan-calculator": AutoLoanCalculator,
  "student-loan-calculator": StudentLoanCalculator,
  "debt-snowball-avalanche-calculator": DebtSnowballCalculator,
  "payday-loan-calculator": PaydayLoanCalculator,
  "loan-comparison-calculator": LoanComparisonCalculator,
  "credit-card-payoff-calculator": CreditCardPayoffCalculator,
  "business-loan-calculator": BusinessLoanCalculator,
  "debt-to-income-calculator": DebtToIncomeCalculator,
  "home-affordability-calculator": HomeAffordabilityCalculator,
  "rent-vs-buy-calculator": RentVsBuyCalculator,
  "reverse-mortgage-calculator": ReverseMortgageCalculator,
  "property-tax-calculator": PropertyTaxCalculator,
  "investment-calculator": InvestmentCalculator,
  "sip-calculator": SIPCalculator,
  "fd-calculator": FDCalculator,
  "rd-calculator": RDCalculator,
  "ppf-calculator": PPFCalculator,
  "body-fat-percentage-calculator": BodyFatPercentageCalculator,
  "ideal-body-weight-calculator": IdealBodyWeightCalculator,
  "waist-to-hip-ratio-calculator": WaistToHipRatioCalculator,
  "waist-to-height-ratio-calculator": WaistToHeightRatioCalculator,
  "calories-burned-calculator": CalorieBurnedCalculator,
  "daily-calorie-needs-calculator": DailyCalorieNeedsCalculator,
  "target-heart-rate-calculator": TargetHeartRateCalculator,
  "max-heart-rate-calculator": MaxHeartRateCalculator,
  "macro-calculator": MacroCalculator,
  "keto-macro-calculator": KetoMacroCalculator,
  "breastfeeding-calorie-calculator": BreastFeedingCalorieCalculator,
  "sugar-intake-calculator": SugerIntakeCalculator,
  "pregnancy-calorie-calculator": PregnancyCalorieCalculator,
  "water-intake-calculator": WaterIntakeCalculator,
  "fiber-intake-calculator": FiberIntakeCalculator,
  "dns-lookup-tool": DNSLookup,
  "whois-lookup-domain-information": WHOISLookup,
  "traceroute-visualizer": TracerouteVisualizer,
  "mx-record-checker-email-dns": MXRecordChecker,
  "reverse-dns-lookup": ReverseDNSLookup,
  "ns-lookup-name-server-checker": NSLookup,
  "cname-lookup-canonical-name": CNAMELookup,
  "ip-to-hostname-lookup-reverse": IPToHostnameLookup,
  "geo-ip-lookup-location-finder": GeoIPLookup,
  "ping-simulator": PingSimulator,
  "bandwidth-speed-test": BandwidthSpeedTest,
  "port-scanner": PortScanner,
  "packet-loss-test": PacketLossTest,
  "latency-monitor": LatencyMonitor,
  "npv-calculator": NPVCalculator,
  "websocket-test-tool": WebSocketTool,
  "internet-health-check": InternetHealthCheck,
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
    "personal-loan-calculator": PersonalLoanCalculatorAbout,
    "mortgage-calculator": MortgageCalculatorAbout,
    "base64-encoder-decoder": Base64EncoderAbout,
    "uuid-generator": UUIDGeneratorAbout,
    "jwt-debugger": JwtDebuggerAbout,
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
    "hash-generator-md5-sha1-sha256": HashGeneratorAbout,
    "text-diff-checker": TextDiffCheckerAbout,
    "color-converter-hex-rgb-hsl": ColorConverterAbout,
    "json-formatter-validator": JsonFormatterAbout,
    "url-encoder-decoder": UrlEncoderAbout,
    "auto-loan-calculator": AutoLoanCalculatorAbout,
    "student-loan-calculator": StudentLoanCalculatorAbout,
    "debt-snowball-avalanche-calculator": DebtSnowballCalculatorAbout,
    "payday-loan-calculator": PaydayLoanCalculatorAbout,
    "loan-comparison-calculator": LoanComparisonCalculatorAbout,
    "credit-card-payoff-calculator": CreditCardPayoffCalculatorAbout,
    "business-loan-calculator": BusinessLoanCalculatorAbout,
    "debt-to-income-calculator": DebtToIncomeCalculatorAbout,
    "home-affordability-calculator": HomeAffordabilityCalculatorAbout,
    "rent-vs-buy-calculator": RentVsBuyCalculatorAbout,
    "reverse-mortgage-calculator": ReverseMortgageCalculatorAbout,
    "property-tax-calculator": PropertyTaxCalculatorAbout,
    "investment-calculator": InvestmentCalculatorAbout,
    "sip-calculator": SIPCalculatorAbout,
    "fd-calculator": FDCalculatorAbout,
    "rd-calculator": RDCalculatorAbout,
    "ppf-calculator": PPFCalculatorAbout,
    "body-fat-percentage-calculator": BodyFatPercentageCalculatorAbout,
    "ideal-body-weight-calculator": IdealBodyWeightCalculatorAbout,
    "waist-to-hip-ratio-calculator": WaistToHipRatioCalculatorAbout,
    "waist-to-height-ratio-calculator": WaistToHeightRatioCalculatorAbout,
    "calories-burned-calculator": CalorieBurnedCalculatorAbout,
    "daily-calorie-needs-calculator": DailyCalorieNeedsCalculatorAbout,
    "target-heart-rate-calculator": TargetHeartRateCalculatorAbout,
    "max-heart-rate-calculator": MaxHeartRateCalculatorAbout,
    "macro-calculator": MacroCalculatorAbout,
    "keto-macro-calculator": KetoMacroCalculatorAbout,
    "breastfeeding-calorie-calculator": BreastFeedingCalorieCalculatorAbout,
    "sugar-intake-calculator": SugerIntakeCalculatorAbout,
    "pregnancy-calorie-calculator": PregnancyCalorieCalculatorAbout,
    "water-intake-calculator": WaterIntakeCalculatorAbout,
    "fiber-intake-calculator": FiberIntakeCalculatorAbout,
    "dns-lookup-tool": DNSLookupAbout,
    "whois-lookup-domain-information": WHOISLookupAbout,
    "traceroute-visualizer": TracerouteVisualizerAbout,
    "mx-record-checker-email-dns": MXRecordCheckerAbout,
    "reverse-dns-lookup": ReverseDNSLookupAbout,
    "ns-lookup-name-server-checker": NSLookupAbout,
    "cname-lookup-canonical-name": CNAMELookupAbout,
    "ip-to-hostname-lookup-reverse": IPToHostnameLookupAbout,
    "geo-ip-lookup-location-finder": GeoIPLookupAbout,
    "ping-simulator": PingSimulatorAbout,
    "bandwidth-speed-test": BandwidthSpeedTestAbout,
    "port-scanner": PortScannerAbout,
    "packet-loss-test": PacketLossTestAbout,
    "npv-calculator": NPVCalculatorAbout,
    "latency-monitor": LatencyMonitorAbout,
    "websocket-test-tool": WebsocketToolAbout,
  };
  return aboutComponents[toolId] || null;
};

// Function to get FAQ data by tool ID
export const getToolFaqData = (toolId: string): any[] | null => {
  const faqData: Record<string, any[]> = {
    "personal-loan-calculator": personalLoanCalculatorFAQs,
    "mortgage-calculator": mortgageCalculatorFAQs,
    "base64-encoder-decoder": base64ToolFAQs,
    "uuid-generator": uuidGeneratorFAQs,
    "jwt-debugger": jwtDebuggerFAQs,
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
    "hash-generator-md5-sha1-sha256": hashGeneratorFAQs,
    "text-diff-checker": textDiffCheckerFAQs,
    "color-converter-hex-rgb-hsl": colorConverterFAQs,
    "json-formatter-validator": jsonFormatterFAQs,
    "url-encoder-decoder": urlEncoderFAQs,
    "auto-loan-calculator": autoLoanCalculatorFAQs,
    "student-loan-calculator": studentLoanCalculatorFAQs,
    "debt-snowball-avalanche-calculator": debtSnowballCalculatorFAQs,
    "payday-loan-calculator": paydayLoanCalculatorFAQs,
    "loan-comparison-calculator": loanComparisonCalculatorFAQs,
    "credit-card-payoff-calculator": creditCardPayoffCalculatorFAQs,
    "business-loan-calculator": businessLoanCalculatorFAQs,
    "debt-to-income-calculator": debtToIncomeCalculatorFAQs,
    "home-affordability-calculator": homeAffordabilityCalculatorFAQs,
    "rent-vs-buy-calculator": rentVsBuyCalculatorFAQs,
    "reverse-mortgage-calculator": reverseMortgageCalculatorFAQs,
    "property-tax-calculator": propertyTaxCalculatorFAQs,
    "investment-calculator": investmentCalculatorFAQs,
    "sip-calculator": sipCalculatorFAQs,
    "fd-calculator": fdCalculatorFAQs,
    "rd-calculator": rdCalculatorFAQs,
    "ppf-calculator": ppfCalculatorFAQs,
    "body-fat-percentage-calculator": bodyFatPercentageCalculatorFAQs,
    "ideal-body-weight-calculator": idealBodyWeightCalculatorFAQs,
    "waist-to-hip-ratio-calculator": waistToHipRatioCalculatorFAQs,
    "waist-to-height-ratio-calculator": waistToHeightRatioCalculatorFAQs,
    "calories-burned-calculator": calorieBurnedCalculatorFAQs,
    "daily-calorie-needs-calculator": dailyCalorieNeedsCalculatorFAQs,
    "target-heart-rate-calculator": targetHeartRateCalculatorFAQs,
    "max-heart-rate-calculator": maxHeartRateCalculatorFAQs,
    "macro-calculator": macroCalculatorFAQs,
    "keto-macro-calculator": ketoMacroCalculatorFAQs,
    "breastfeeding-calorie-calculator": breastFeedingCalorieCalculatorFAQs,
    "sugar-intake-calculator": sugerIntakeCalculatorFAQs,
    "pregnancy-calorie-calculator": pregnancyCalorieCalculatorFAQs,
    "water-intake-calculator": waterIntakeCalculatorFAQs,
    "fiber-intake-calculator": fiberIntakeCalculatorFAQs,
    "dns-lookup-tool": dnsLookupFAQs,
    "whois-lookup-domain-information": whoisLookupFAQs,
    "traceroute-visualizer": tracerouteVisualizerFAQs,
    "mx-record-checker-email-dns": mxRecordCheckerFAQs,
    "reverse-dns-lookup": reverseDNSLookupFAQs,
    "ns-lookup-name-server-checker": nsLookupFAQs,
    "cname-lookup-canonical-name": cnameLookupFAQs,
    "ip-to-hostname-lookup-reverse": ipToHostnameLookupFAQs,
    "geo-ip-lookup-location-finder": geoIPLookupFAQs,
    "ping-simulator": pingSimulatorFAQs,
    "bandwidth-speed-test": bandwidthSpeedTestFAQs,
    "port-scanner": portScannerFAQs,
    "packet-loss-test": packetLossTestFAQs,
    "npv-calculator": npvCalculatorFAQs,
    "latency-monitor": latencyMonitorFAQs,
    "websocket-test-tool": webSocketToolFAQs,
  };
  return faqData[toolId] || null;
};  