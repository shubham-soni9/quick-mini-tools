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
import { forcecalculatorFAQs } from '../tools/physics/Force Calculator/forceCalculatorFaqs';
import NewtonsSecondLawCalculator from '../tools/physics/Newtons Second Law Calculator/NewtonsSecondLawCalculator';
import NewtonsSecondLawCalculatorAbout from '../tools/physics/Newtons Second Law Calculator/NewtonsSecondLawCalculatorAbout';
import { newtonsSecondLawCalculatorFAQs } from '../tools/physics/Newtons Second Law Calculator/newtonsSecondLawCalculatorFaqs';
import NewtonsThirdLawCalculator from '../tools/physics/Newtons Third Law Calculator/NewtonsThirdLawCalculator';
import NewtonsThirdLawCalculatorAbout from '../tools/physics/Newtons Third Law Calculator/NewtonsThirdLawCalculatorAbout';
import { newtonsThirdLawCalculatorFAQs } from '../tools/physics/Newtons Third Law Calculator/newtonsThirdLawCalculatorFaqs';
import CoulombsLawCalculator from '../tools/physics/Coulombs Law Calculator/CoulombsLawCalculator';
import CoulombsLawCalculatorAbout from '../tools/physics/Coulombs Law Calculator/CoulombsLawCalculatorAbout';
import { coulombsLawCalculatorFAQs } from '../tools/physics/Coulombs Law Calculator/coulombsLawCalculatorFaqs';
import OhmsLawCalculator from '../tools/physics/Ohms Law Calculator/OhmsLawCalculator';
import OhmsLawCalculatorAbout from '../tools/physics/Ohms Law Calculator/OhmsLawCalculatorAbout';
import { ohmsLawCalculatorFAQs } from '../tools/physics/Ohms Law Calculator/ohmsLawCalculatorFaqs';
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
import BallisticCoefficientCalculator from '../tools/physics/Ballistic Coefficient Calculator/BallisticCoefficientCalculator';
import BallisticCoefficientCalculatorAbout from '../tools/physics/Ballistic Coefficient Calculator/BallisticCoefficientCalculatorAbout';
import CarJumpDistanceCalculator from '../tools/physics/Car Jump Distance Calculator/CarJumpDistanceCalculator';
import CarJumpDistanceCalculatorAbout from '../tools/physics/Car Jump Distance Calculator/CarJumpDistanceCalculatorAbout';
import ConservationOfMomentumCalculator from '../tools/physics/Conservation of Momentum Calculator/ConservationOfMomentumCalculator';
import ConservationOfMomentumCalculatorAbout from '../tools/physics/Conservation of Momentum Calculator/ConservationOfMomentumCalculatorAbout';
import DisplacementCalculator from '../tools/physics/Displacement Calculator/DisplacementCalculator';
import DisplacementCalculatorAbout from '../tools/physics/Displacement Calculator/DisplacementCalculatorAbout';
import FreeFallCalculator from '../tools/physics/Free Fall Calculator/FreeFallCalculator';
import FreeFallCalculatorAbout from '../tools/physics/Free Fall Calculator/FreeFallCalculatorAbout';
import FreeFallWithAirResistanceCalculator from '../tools/physics/Free Fall with Air Resistance Calculator/FreeFallWithAirResistanceCalculator';
import FreeFallWithAirResistanceCalculatorAbout from '../tools/physics/Free Fall with Air Resistance Calculator/FreeFallWithAirResistanceCalculatorAbout';
import FrictionCalculator from '../tools/physics/Friction Calculator/FrictionCalculator';
import FrictionCalculatorAbout from '../tools/physics/Friction Calculator/FrictionCalculatorAbout';
import GroundSpeedCalculator from '../tools/physics/Ground Speed Calculator/GroundSpeedCalculator';
import GroundSpeedCalculatorAbout from '../tools/physics/Ground Speed Calculator/GroundSpeedCalculatorAbout';
import HorizontalProjectileMotionCalculator from '../tools/physics/Horizontal Projectile Motion Calculator/HorizontalProjectileMotionCalculator';
import HorizontalProjectileMotionCalculatorAbout from '../tools/physics/Horizontal Projectile Motion Calculator/HorizontalProjectileMotionCalculatorAbout';
import { horizontalprojectilemotioncalculatorFAQs } from '../tools/physics/Horizontal Projectile Motion Calculator/horizontalprojectilemotioncalculatorFaqs';
import ImpulseAndMomentumCalculator from '../tools/physics/Impulse and Momentum Calculator/ImpulseAndMomentumCalculator';
import ImpulseAndMomentumCalculatorAbout from '../tools/physics/Impulse and Momentum Calculator/ImpulseAndMomentumCalculatorAbout';
import InclinedPlaneCalculator from '../tools/physics/Inclined Plane Calculator/InclinedPlaneCalculator';
import InclinedPlaneCalculatorAbout from '../tools/physics/Inclined Plane Calculator/InclinedPlaneCalculatorAbout';
import MagnitudeOfAccelerationCalculator from '../tools/physics/Magnitude of Acceleration Calculator/MagnitudeOfAccelerationCalculator';
import MagnitudeOfAccelerationCalculatorAbout from '../tools/physics/Magnitude of Acceleration Calculator/MagnitudeOfAccelerationCalculatorAbout';
import MaximumHeightCalculator from '../tools/physics/Maximum Height Calculator/MaximumHeightCalculator';
import MaximumHeightCalculatorAbout from '../tools/physics/Maximum Height Calculator/MaximumHeightCalculatorAbout';
import { maximumheightcalculatorFAQs } from '../tools/physics/Maximum Height Calculator/maximumheightcalculatorFaqs';
import MomentumCalculator from '../tools/physics/Momentum Calculator/MomentumCalculator';
import MomentumCalculatorAbout from '../tools/physics/Momentum Calculator/MomentumCalculatorAbout';
import MuzzleVelocityCalculator from '../tools/physics/Muzzle Velocity Calculator/MuzzleVelocityCalculator';
import MuzzleVelocityCalculatorAbout from '../tools/physics/Muzzle Velocity Calculator/MuzzleVelocityCalculatorAbout';
import PolarMomentOfInertiaCalculator from '../tools/physics/Polar Moment of Inertia Calculator/PolarMomentOfInertiaCalculator';
import PolarMomentOfInertiaCalculatorAbout from '../tools/physics/Polar Moment of Inertia Calculator/PolarMomentOfInertiaCalculatorAbout';
import ProjectileMotionCalculator from '../tools/physics/Projectile Motion Calculator/ProjectileMotionCalculator';
import ProjectileMotionCalculatorAbout from '../tools/physics/Projectile Motion Calculator/ProjectileMotionCalculatorAbout';
import ProjectileRangeCalculator from '../tools/physics/Projectile Range Calculator/ProjectileRangeCalculator';
import ProjectileRangeCalculatorAbout from '../tools/physics/Projectile Range Calculator/ProjectileRangeCalculatorAbout';
import QuarterMileCalculator from '../tools/physics/Quarter Mile Calculator/QuarterMileCalculator';
import QuarterMileCalculatorAbout from '../tools/physics/Quarter Mile Calculator/QuarterMileCalculatorAbout';
import ResultantVelocityCalculator from '../tools/physics/Resultant Velocity Calculator/ResultantVelocityCalculator';
import ResultantVelocityCalculatorAbout from '../tools/physics/Resultant Velocity Calculator/ResultantVelocityCalculatorAbout';
import RollingResistanceCalculator from '../tools/physics/Rolling Resistance Calculator/RollingResistanceCalculator';
import RollingResistanceCalculatorAbout from '../tools/physics/Rolling Resistance Calculator/RollingResistanceCalculatorAbout';
import SledRideCalculator from '../tools/physics/Sled Ride Calculator/SledRideCalculator';
import SledRideCalculatorAbout from '../tools/physics/Sled Ride Calculator/SledRideCalculatorAbout';
import { sledridecalculatorFAQs } from '../tools/physics/Sled Ride Calculator/sledridecalculatorFaqs';
import SuvatCalculator from '../tools/physics/SUVAT Calculator/SuvatCalculator';
import SuvatCalculatorAbout from '../tools/physics/SUVAT Calculator/SuvatCalculatorAbout';
import { suvatcalculatorFAQs } from '../tools/physics/SUVAT Calculator/suvatcalculatorFaqs';
import TerminalVelocityCalculator from '../tools/physics/Terminal Velocity Calculator/TerminalVelocityCalculator';
import TerminalVelocityCalculatorAbout from '../tools/physics/Terminal Velocity Calculator/TerminalVelocityCalculatorAbout';
import { terminalvelocitycalculatorFAQs } from '../tools/physics/Terminal Velocity Calculator/terminalvelocitycalculatorFaqs';
import TimeOfFlightCalculator from '../tools/physics/Time of Flight Calculator – Projectile Motion/TimeOfFlightCalculator';
import TimeOfFlightCalculatorAbout from '../tools/physics/Time of Flight Calculator – Projectile Motion/TimeOfFlightCalculatorAbout';
import { timeofflightcalculatorFAQs } from '../tools/physics/Time of Flight Calculator – Projectile Motion/timeofflightcalculatorFaqs';
import TrajectoryCalculator from '../tools/physics/Trajectory Calculator/TrajectoryCalculator';
import TrajectoryCalculatorAbout from '../tools/physics/Trajectory Calculator/TrajectoryCalculatorAbout';
import { trajectorycalculatorFAQs } from '../tools/physics/Trajectory Calculator/trajectorycalculatorFaqs';
import VelocityCalculator from '../tools/physics/Velocity Calculator/VelocityCalculator';
import VelocityCalculatorAbout from '../tools/physics/Velocity Calculator/VelocityCalculatorAbout';
import { velocitycalculatorFAQs } from '../tools/physics/Velocity Calculator/velocitycalculatorFaqs';
import AccelerationCalculator from '../tools/physics/Acceleration Calculator/AccelerationCalculator';
import AccelerationCalculatorAbout from '../tools/physics/Acceleration Calculator/AccelerationCalculatorAbout';
import { accelerationcalculatorFAQs } from '../tools/physics/Acceleration Calculator/accelerationcalculatorFaqs';
import AngleOfBankingCalculator from '../tools/physics/Angle of Banking Calculator/AngleOfBankingCalculator';
import AngleOfBankingCalculatorAbout from '../tools/physics/Angle of Banking Calculator/AngleOfBankingCalculatorAbout';
import { angleofbankingcalculatorFAQs } from '../tools/physics/Angle of Banking Calculator/angleofbankingcalculatorFaqs';
import CarCrashCalculator from '../tools/physics/Car Crash Calculator/CarCrashCalculator';
import CarCrashCalculatorAbout from '../tools/physics/Car Crash Calculator/CarCrashCalculatorAbout';
import { carcrashcalculatorFAQs } from '../tools/physics/Car Crash Calculator/carcrashcalculatorFaqs';
import GravitationalForceCalculator from '../tools/physics/Gravitational Force Calculator/GravitationalForceCalculator';
import GravitationalForceCalculatorAbout from '../tools/physics/Gravitational Force Calculator/GravitationalForceCalculatorAbout';
import { gravitationalforcecalculatorFAQs } from '../tools/physics/Gravitational Force Calculator/gravitationalforcecalculatorFaqs';
import NormalForceCalculator from '../tools/physics/Normal Force Calculator/NormalForceCalculator';
import NormalForceCalculatorAbout from '../tools/physics/Normal Force Calculator/NormalForceCalculatorAbout';
import { normalforcecalculatorFAQs } from '../tools/physics/Normal Force Calculator/normalforcecalculatorFaqs';
import NetForceCalculator from '../tools/physics/Net Force Calculator/NetForceCalculator';
import NetForceCalculatorAbout from '../tools/physics/Net Force Calculator/NetForceCalculatorAbout';
import { netforcecalculatorFAQs } from '../tools/physics/Net Force Calculator/netforcecalculatorFaqs';
import StoppingDistanceCalculator from '../tools/physics/Stopping Distance Calculator/StoppingDistanceCalculator';
import StoppingDistanceCalculatorAbout from '../tools/physics/Stopping Distance Calculator/StoppingDistanceCalculatorAbout';
import { stoppingdistancecalculatorFAQs } from '../tools/physics/Stopping Distance Calculator/stoppingdistancecalculatorFaqs';
import TensionCalculator from '../tools/physics/Tension Calculator/TensionCalculator';
import TensionCalculatorAbout from '../tools/physics/Tension Calculator/TensionCalculatorAbout';
import { tensioncalculatorFAQs } from '../tools/physics/Tension Calculator/tensioncalculatorFaqs';
import CarCenterOfMassCalculator from '../tools/physics/Car Center of Mass Calculator/CarCenterOfMassCalculator';
import CarCenterOfMassCalculatorAbout from '../tools/physics/Car Center of Mass Calculator/CarCenterOfMassCalculatorAbout';
import { carcenterofmasscalculatorFAQs } from '../tools/physics/Car Center of Mass Calculator/carcenterofmasscalculatorFaqs';
import PressureCalculator from '../tools/physics/Pressure Calculator/PressureCalculator';
import PressureCalculatorAbout from '../tools/physics/Pressure Calculator/PressureCalculatorAbout';
import { pressurecalculatorFAQs } from '../tools/physics/Pressure Calculator/pressurecalculatorFaqs';
import ReducedMassCalculator from '../tools/physics/Reduced Mass Calculator/ReducedMassCalculator';
import ReducedMassCalculatorAbout from '../tools/physics/Reduced Mass Calculator/ReducedMassCalculatorAbout';
import { reducedmasscalculatorFAQs } from '../tools/physics/Reduced Mass Calculator/reducedmasscalculatorFaqs';
import WeightOnOtherPlanetsCalculator from '../tools/physics/Weight on Other Planets Calculator/WeightOnOtherPlanetsCalculator';
import WeightOnOtherPlanetsCalculatorAbout from '../tools/physics/Weight on Other Planets Calculator/WeightOnOtherPlanetsCalculatorAbout';
import { weightonotherplanetscalculatorFAQs } from '../tools/physics/Weight on Other Planets Calculator/weightonotherplanetscalculatorFaqs';
import BulletEnergyCalculator from '../tools/physics/Bullet Energy Calculator/BulletEnergyCalculator';
import BulletEnergyCalculatorAbout from '../tools/physics/Bullet Energy Calculator/BulletEnergyCalculatorAbout';
import { bulletenergycalculatorFAQs } from '../tools/physics/Bullet Energy Calculator/bulletenergycalculatorFaqs';
import EirpCalculator from '../tools/physics/EIRP Calculator/EirpCalculator';
import EirpCalculatorAbout from '../tools/physics/EIRP Calculator/EirpCalculatorAbout';
import { eirpcalculatorFAQs } from '../tools/physics/EIRP Calculator/eirpcalculatorFaqs';
import ElasticPotentialEnergyCalculator from '../tools/physics/Elastic Potential Energy Calculator/ElasticPotentialEnergyCalculator';
import ElasticPotentialEnergyCalculatorAbout from '../tools/physics/Elastic Potential Energy Calculator/ElasticPotentialEnergyCalculatorAbout';
import { elasticpotentialenergycalculatorFAQs } from '../tools/physics/Elastic Potential Energy Calculator/elasticpotentialenergycalculatorFaqs';
import ImpactEnergyCalculator from '../tools/physics/Impact Energy Calculator/ImpactEnergyCalculator';
import ImpactEnergyCalculatorAbout from '../tools/physics/Impact Energy Calculator/ImpactEnergyCalculatorAbout';
import { impactenergycalculatorFAQs } from '../tools/physics/Impact Energy Calculator/impactenergycalculatorFaqs';
import KineticEnergyCalculator from '../tools/physics/Kinetic Energy Calculator/KineticEnergyCalculator';
import KineticEnergyCalculatorAbout from '../tools/physics/Kinetic Energy Calculator/KineticEnergyCalculatorAbout';
import { kineticenergycalculatorFAQs } from '../tools/physics/Kinetic Energy Calculator/kineticenergycalculatorFaqs';
import PotentialEnergyCalculator from '../tools/physics/Potential Energy Calculator/PotentialEnergyCalculator';
import PotentialEnergyCalculatorAbout from '../tools/physics/Potential Energy Calculator/PotentialEnergyCalculatorAbout';
import { potentialenergycalculatorFAQs } from '../tools/physics/Potential Energy Calculator/potentialenergycalculatorFaqs';
import PowerToWeightRatioCalculator from '../tools/physics/Power To Weight Ratio Calculator/PowerToWeightRatioCalculator';
import PowerToWeightRatioCalculatorAbout from '../tools/physics/Power To Weight Ratio Calculator/PowerToWeightRatioCalculatorAbout';
import { powertoweightratiocalculatorFAQs } from '../tools/physics/Power To Weight Ratio Calculator/powertoweightratiocalculatorFaqs';
import RecoilEnergyCalculator from '../tools/physics/Recoil Energy Calculator/RecoilEnergyCalculator';
import RecoilEnergyCalculatorAbout from '../tools/physics/Recoil Energy Calculator/RecoilEnergyCalculatorAbout';
import { recoilenergycalculatorFAQs } from '../tools/physics/Recoil Energy Calculator/recoilenergycalculatorFaqs';
import SignalToNoiseRatioCalculator from '../tools/physics/Signal To Noise Ratio Calculator/SignalToNoiseRatioCalculator';
import SignalToNoiseRatioCalculatorAbout from '../tools/physics/Signal To Noise Ratio Calculator/SignalToNoiseRatioCalculatorAbout';
import { signaltonoiseratiocalculatorFAQs } from '../tools/physics/Signal To Noise Ratio Calculator/signaltonoiseratiocalculatorFaqs';
import TntEquivalentCalculator from '../tools/physics/TNT Equivalent Calculator/TntEquivalentCalculator';
import TntEquivalentCalculatorAbout from '../tools/physics/TNT Equivalent Calculator/TntEquivalentCalculatorAbout';
import { tntequivalentcalculatorFAQs } from '../tools/physics/TNT Equivalent Calculator/tntequivalentcalculatorFaqs';
import WattConverter from '../tools/physics/Watt Converter/WattConverter';
import WattConverterAbout from '../tools/physics/Watt Converter/WattConverterAbout';
import { wattconverterFAQs } from '../tools/physics/Watt Converter/wattconverterFaqs';
import WorkCalculator from '../tools/physics/Work Calculator/WorkCalculator';
import WorkCalculatorAbout from '../tools/physics/Work Calculator/WorkCalculatorAbout';
import { workcalculatorFAQs } from '../tools/physics/Work Calculator/workcalculatorFaqs';
import WorkAndPowerCalculator from '../tools/physics/Work and Power Calculator/WorkAndPowerCalculator';
import WorkAndPowerCalculatorAbout from '../tools/physics/Work and Power Calculator/WorkAndPowerCalculatorAbout';
import { workandpowercalculatorFAQs } from '../tools/physics/Work and Power Calculator/workandpowercalculatorFaqs';
import AngularAccelerationCalculator from '../tools/physics/Angular Acceleration Calculator/AngularAccelerationCalculator';
import AngularAccelerationCalculatorAbout from '../tools/physics/Angular Acceleration Calculator/AngularAccelerationCalculatorAbout';
import { angularaccelerationcalculatorFAQs } from '../tools/physics/Angular Acceleration Calculator/angularaccelerationcalculatorFaqs';
import AngularDisplacementCalculator from '../tools/physics/Angular Displacement Calculator/AngularDisplacementCalculator';
import AngularDisplacementCalculatorAbout from '../tools/physics/Angular Displacement Calculator/AngularDisplacementCalculatorAbout';
import { angulardisplacementcalculatorFAQs } from '../tools/physics/Angular Displacement Calculator/angulardisplacementcalculatorFaqs';
import AngularFrequencyCalculator from '../tools/physics/Angular Frequency Calculator/AngularFrequencyCalculator';
import AngularFrequencyCalculatorAbout from '../tools/physics/Angular Frequency Calculator/AngularFrequencyCalculatorAbout';
import { angularfrequencycalculatorFAQs } from '../tools/physics/Angular Frequency Calculator/angularfrequencycalculatorFaqs';
import AngularMomentumCalculator from '../tools/physics/Angular Momentum Calculator/AngularMomentumCalculator';
import AngularMomentumCalculatorAbout from '../tools/physics/Angular Momentum Calculator/AngularMomentumCalculatorAbout';
import { angularmomentumcalculatorFAQs } from '../tools/physics/Angular Momentum Calculator/angularmomentumcalculatorFaqs';
import CentripetalForceCalculator from '../tools/physics/Centripetal Force Calculator/CentripetalForceCalculator';
import CentripetalForceCalculatorAbout from '../tools/physics/Centripetal Force Calculator/CentripetalForceCalculatorAbout';
import { centripetalforcecalculatorFAQs } from '../tools/physics/Centripetal Force Calculator/centripetalforcecalculatorFaqs';
import FrequencyCalculator from '../tools/physics/Frequency Calculator/FrequencyCalculator';
import FrequencyCalculatorAbout from '../tools/physics/Frequency Calculator/FrequencyCalculatorAbout';
import { frequencycalculatorFAQs } from '../tools/physics/Frequency Calculator/frequencycalculatorFaqs';
import MomentOfInertiaCalculator from '../tools/physics/Moment of Inertia Calculator/MomentOfInertiaCalculator';
import MomentOfInertiaCalculatorAbout from '../tools/physics/Moment of Inertia Calculator/MomentOfInertiaCalculatorAbout';
import { momentofinertiacalculatorFAQs } from '../tools/physics/Moment of Inertia Calculator/momentofinertiacalculatorFaqs';
import PeriodCalculator from '../tools/physics/Period Calculator/PeriodCalculator';
import PeriodCalculatorAbout from '../tools/physics/Period Calculator/PeriodCalculatorAbout';
import { periodcalculatorFAQs } from '../tools/physics/Period Calculator/periodcalculatorFaqs';
import TangentialVelocityCalculator from '../tools/physics/Tangential Velocity Calculator/TangentialVelocityCalculator';
import TangentialVelocityCalculatorAbout from '../tools/physics/Tangential Velocity Calculator/TangentialVelocityCalculatorAbout';
import { tangentialvelocitycalculatorFAQs } from '../tools/physics/Tangential Velocity Calculator/tangentialvelocitycalculatorFaqs';
import AmplitudeCalculator from '../tools/physics/Amplitude Calculator/AmplitudeCalculator';
import AmplitudeCalculatorAbout from '../tools/physics/Amplitude Calculator/AmplitudeCalculatorAbout';
import { amplitudecalculatorFAQs } from '../tools/physics/Amplitude Calculator/amplitudecalculatorFaqs';
import DopplerEffectCalculator from '../tools/physics/Doppler Effect Calculator/DopplerEffectCalculator';
import DopplerEffectCalculatorAbout from '../tools/physics/Doppler Effect Calculator/DopplerEffectCalculatorAbout';
import { dopplereffectcalculatorFAQs } from '../tools/physics/Doppler Effect Calculator/dopplereffectcalculatorFaqs';
import HarmonicOscillatorCalculator from '../tools/physics/Harmonic Oscillator Calculator/HarmonicOscillatorCalculator';
import HarmonicOscillatorCalculatorAbout from '../tools/physics/Harmonic Oscillator Calculator/HarmonicOscillatorCalculatorAbout';
import { harmonicoscillatorcalculatorFAQs } from '../tools/physics/Harmonic Oscillator Calculator/harmonicoscillatorcalculatorFaqs';
import PendulumCalculator from '../tools/physics/Pendulum Calculator/PendulumCalculator';
import PendulumCalculatorAbout from '../tools/physics/Pendulum Calculator/PendulumCalculatorAbout';
import { pendulumcalculatorFAQs } from '../tools/physics/Pendulum Calculator/pendulumcalculatorFaqs';
import WaveSpeedCalculator from '../tools/physics/Wave Speed Calculator/WaveSpeedCalculator';
import WaveSpeedCalculatorAbout from '../tools/physics/Wave Speed Calculator/WaveSpeedCalculatorAbout';
import { wavespeedcalculatorFAQs } from '../tools/physics/Wave Speed Calculator/wavespeedcalculatorFaqs';
import WavelengthCalculator from '../tools/physics/Wavelength Calculator/WavelengthCalculator';
import WavelengthCalculatorAbout from '../tools/physics/Wavelength Calculator/WavelengthCalculatorAbout';
import { wavelengthcalculatorFAQs } from '../tools/physics/Wavelength Calculator/wavelengthcalculatorFaqs';
import HeatCapacityCalculator from '../tools/physics/Heat Capacity Calculator/HeatCapacityCalculator';
import HeatCapacityCalculatorAbout from '../tools/physics/Heat Capacity Calculator/HeatCapacityCalculatorAbout';
import { heatcapacitycalculatorFAQs } from '../tools/physics/Heat Capacity Calculator/heatcapacitycalculatorFaqs';
import IdealGasLawCalculator from '../tools/physics/Ideal Gas Law Calculator/IdealGasLawCalculator';
import IdealGasLawCalculatorAbout from '../tools/physics/Ideal Gas Law Calculator/IdealGasLawCalculatorAbout';
import { idealgaslawcalculatorFAQs } from '../tools/physics/Ideal Gas Law Calculator/idealgaslawcalculatorFaqs';
import LatentHeatCalculator from '../tools/physics/Latent Heat Calculator/LatentHeatCalculator';
import LatentHeatCalculatorAbout from '../tools/physics/Latent Heat Calculator/LatentHeatCalculatorAbout';
import { latentheatcalculatorFAQs } from '../tools/physics/Latent Heat Calculator/latentheatcalculatorFaqs';
import ThermalExpansionCalculator from '../tools/physics/Thermal Expansion Calculator/ThermalExpansionCalculator';
import ThermalExpansionCalculatorAbout from '../tools/physics/Thermal Expansion Calculator/ThermalExpansionCalculatorAbout';
import { thermalexpansioncalculatorFAQs } from '../tools/physics/Thermal Expansion Calculator/thermalexpansioncalculatorFaqs';
import CapacitanceCalculator from '../tools/physics/Capacitance Calculator/CapacitanceCalculator';
import CapacitanceCalculatorAbout from '../tools/physics/Capacitance Calculator/CapacitanceCalculatorAbout';
import { capacitancecalculatorFAQs } from '../tools/physics/Capacitance Calculator/capacitancecalculatorFaqs';
import ElectricFieldCalculator from '../tools/physics/Electric Field Calculator/ElectricFieldCalculator';
import ElectricFieldCalculatorAbout from '../tools/physics/Electric Field Calculator/ElectricFieldCalculatorAbout';
import { electricfieldcalculatorFAQs } from '../tools/physics/Electric Field Calculator/electricfieldcalculatorFaqs';
import ElectricPotentialCalculator from '../tools/physics/Electric Potential Calculator/ElectricPotentialCalculator';
import ElectricPotentialCalculatorAbout from '../tools/physics/Electric Potential Calculator/ElectricPotentialCalculatorAbout';
import { electricpotentialcalculatorFAQs } from '../tools/physics/Electric Potential Calculator/electricpotentialcalculatorFaqs';
import MagneticFieldCalculator from '../tools/physics/Magnetic Field Calculator/MagneticFieldCalculator';
import MagneticFieldCalculatorAbout from '../tools/physics/Magnetic Field Calculator/MagneticFieldCalculatorAbout';
import { magneticfieldcalculatorFAQs } from '../tools/physics/Magnetic Field Calculator/magneticfieldcalculatorFaqs';
import PowerCalculator from '../tools/physics/Power Calculator/PowerCalculator';
import PowerCalculatorAbout from '../tools/physics/Power Calculator/PowerCalculatorAbout';
import { powercalculatorFAQs } from '../tools/physics/Power Calculator/powercalculatorFaqs';
import ResistanceCalculator from '../tools/physics/Resistance Calculator/ResistanceCalculator';
import ResistanceCalculatorAbout from '../tools/physics/Resistance Calculator/ResistanceCalculatorAbout';
import { resistancecalculatorFAQs } from '../tools/physics/Resistance Calculator/resistancecalculatorFaqs';
import FocalLengthCalculator from '../tools/physics/Focal Length Calculator/FocalLengthCalculator';
import FocalLengthCalculatorAbout from '../tools/physics/Focal Length Calculator/FocalLengthCalculatorAbout';
import { focallengthcalculatorFAQs } from '../tools/physics/Focal Length Calculator/focallengthcalculatorFaqs';
import MagnificationCalculator from '../tools/physics/Magnification Calculator/MagnificationCalculator';
import MagnificationCalculatorAbout from '../tools/physics/Magnification Calculator/MagnificationCalculatorAbout';
import RefractionCalculator from '../tools/physics/Refraction Calculator/RefractionCalculator';
import RefractionCalculatorAbout from '../tools/physics/Refraction Calculator/RefractionCalculatorAbout';
import { refractioncalculatorFAQs } from '../tools/physics/Refraction Calculator/refractioncalculatorFaqs';
import ThinLensCalculator from '../tools/physics/Thin Lens Calculator/ThinLensCalculator';
import ThinLensCalculatorAbout from '../tools/physics/Thin Lens Calculator/ThinLensCalculatorAbout';
import { thinlenscalculatorFAQs } from '../tools/physics/Thin Lens Calculator/thinlenscalculatorFaqs';
import BernoulliEquationCalculator from '../tools/physics/Bernoulli Equation Calculator/BernoulliEquationCalculator';
import BernoulliEquationCalculatorAbout from '../tools/physics/Bernoulli Equation Calculator/BernoulliEquationCalculatorAbout';
import { bernoulliequationcalculatorFAQs } from '../tools/physics/Bernoulli Equation Calculator/bernoulliequationcalculatorFaqs';
import BuoyancyCalculator from '../tools/physics/Buoyancy Calculator/BuoyancyCalculator';
import BuoyancyCalculatorAbout from '../tools/physics/Buoyancy Calculator/BuoyancyCalculatorAbout';
import { buoyancycalculatorFAQs } from '../tools/physics/Buoyancy Calculator/buoyancycalculatorFaqs';
import DensityCalculator from '../tools/physics/Density Calculator/DensityCalculator';
import DensityCalculatorAbout from '../tools/physics/Density Calculator/DensityCalculatorAbout';
import { densitycalculatorFAQs } from '../tools/physics/Density Calculator/densitycalculatorFaqs';
import FluidPressureCalculator from '../tools/physics/Fluid Pressure Calculator/FluidPressureCalculator';
import FluidPressureCalculatorAbout from '../tools/physics/Fluid Pressure Calculator/FluidPressureCalculatorAbout';
import { fluidpressurecalculatorFAQs } from '../tools/physics/Fluid Pressure Calculator/fluidpressurecalculatorFaqs';
import ViscosityCalculator from '../tools/physics/Viscosity Calculator/ViscosityCalculator';
import ViscosityCalculatorAbout from '../tools/physics/Viscosity Calculator/ViscosityCalculatorAbout';
import { viscositycalculatorFAQs } from '../tools/physics/Viscosity Calculator/viscositycalculatorFaqs';
import DeBroglieWavelengthCalculator from '../tools/physics/De Broglie Wavelength Calculator/DeBroglieWavelengthCalculator';
import DeBroglieWavelengthCalculatorAbout from '../tools/physics/De Broglie Wavelength Calculator/DeBroglieWavelengthCalculatorAbout';
import { debrogliewavelengthcalculatorFAQs } from '../tools/physics/De Broglie Wavelength Calculator/debrogliewavelengthcalculatorFaqs';
import EinsteinMassEnergyCalculator from '../tools/physics/Einstein Mass Energy Calculator/EinsteinMassEnergyCalculator';
import EinsteinMassEnergyCalculatorAbout from '../tools/physics/Einstein Mass Energy Calculator/EinsteinMassEnergyCalculatorAbout';
import { einsteinmassenergycalculatorFAQs } from '../tools/physics/Einstein Mass Energy Calculator/einsteinmassenergycalculatorFaqs';
import PhotonEnergyCalculator from '../tools/physics/Photon Energy Calculator/PhotonEnergyCalculator';
import PhotonEnergyCalculatorAbout from '../tools/physics/Photon Energy Calculator/PhotonEnergyCalculatorAbout';
import { photonenergycalculatorFAQs } from '../tools/physics/Photon Energy Calculator/photonenergycalculatorFaqs';
import RelativisticKineticEnergyCalculator from '../tools/physics/Relativistic Kinetic Energy Calculator/RelativisticKineticEnergyCalculator';
import RelativisticKineticEnergyCalculatorAbout from '../tools/physics/Relativistic Kinetic Energy Calculator/RelativisticKineticEnergyCalculatorAbout';
import { relativistickineticenergycalculatorFAQs } from '../tools/physics/Relativistic Kinetic Energy Calculator/relativistickineticenergycalculatorFaqs';
import TimeDilationCalculator from '../tools/physics/Time Dilation Calculator/TimeDilationCalculator';
import TimeDilationCalculatorAbout from '../tools/physics/Time Dilation Calculator/TimeDilationCalculatorAbout';
import { timedilationcalculatorFAQs } from '../tools/physics/Time Dilation Calculator/timedilationcalculatorFaqs';
import AttenuationCalculator from '../tools/physics/Attenuation Calculator/AttenuationCalculator';
import AttenuationCalculatorAbout from '../tools/physics/Attenuation Calculator/AttenuationCalculatorAbout';
import { attenuationcalculatorFAQs } from '../tools/physics/Attenuation Calculator/attenuationcalculatorFaqs';
import BlastRadiusCalculator from '../tools/physics/Blast Radius Calculator/BlastRadiusCalculator';
import BlastRadiusCalculatorAbout from '../tools/physics/Blast Radius Calculator/BlastRadiusCalculatorAbout';
import { blastradiuscalculatorFAQs } from '../tools/physics/Blast Radius Calculator/blastradiuscalculatorFaqs';
import GForceCalculator from '../tools/physics/G Force Calculator/GForceCalculator';
import GForceCalculatorAbout from '../tools/physics/G Force Calculator/GForceCalculatorAbout';
import { gforcecalculatorFAQs } from '../tools/physics/G Force Calculator/gforcecalculatorFaqs';
import ReactionTimeCalculator from '../tools/physics/Reaction Time Calculator/ReactionTimeCalculator';
import ReactionTimeCalculatorAbout from '../tools/physics/Reaction Time Calculator/ReactionTimeCalculatorAbout';
import { reactiontimecalculatorFAQs } from '../tools/physics/Reaction Time Calculator/reactiontimecalculatorFaqs';
import SurfaceTensionCalculator from '../tools/physics/Surface Tension Calculator/SurfaceTensionCalculator';
import SurfaceTensionCalculatorAbout from '../tools/physics/Surface Tension Calculator/SurfaceTensionCalculatorAbout';
import { surfacetensioncalculatorFAQs } from '../tools/physics/Surface Tension Calculator/surfacetensioncalculatorFaqs';
import WarpSpeedCalculator from '../tools/physics/Warp Speed Calculator/WarpSpeedCalculator';
import WarpSpeedCalculatorAbout from '../tools/physics/Warp Speed Calculator/WarpSpeedCalculatorAbout';
import { warpspeedcalculatorFAQs } from '../tools/physics/Warp Speed Calculator/warpspeedcalculatorFaqs';
import { ballisticCoefficientCalculatorFAQs } from '../tools/physics/Ballistic Coefficient Calculator/ballisticcoefficientcalculatorFaqs';
import { carJumpDistanceCalculatorFAQs } from '../tools/physics/Car Jump Distance Calculator/carjumpdistancecalculatorFaqs';
import { conservationOfMomentumCalculatorFAQs } from '../tools/physics/Conservation of Momentum Calculator/conservationofmomentumcalculatorFaqs';
import { displacementCalculatorFAQs } from '../tools/physics/Displacement Calculator/displacementcalculatorFaqs';
import { freeFallCalculatorFAQs } from '../tools/physics/Free Fall Calculator/freefallcalculatorFaqs';
import { frictionCalculatorFAQs } from '../tools/physics/Friction Calculator/frictioncalculatorFaqs';
import { groundSpeedCalculatorFAQs } from '../tools/physics/Ground Speed Calculator/groundspeedcalculatorFaqs';
import { impulseAndMomentumCalculatorFAQs } from '../tools/physics/Impulse and Momentum Calculator/impulseandmomentumcalculatorFaqs';
import { inclinedPlaneCalculatorFAQs } from '../tools/physics/Inclined Plane Calculator/inclinedplanecalculatorFaqs';
import { momentumCalculatorFAQs } from '../tools/physics/Momentum Calculator/momentumcalculatorFaqs';
import { muzzleVelocityCalculatorFAQs } from '../tools/physics/Muzzle Velocity Calculator/muzzlevelocitycalculatorFaqs';
import { polarMomentOfInertiaCalculatorFAQs } from '../tools/physics/Polar Moment of Inertia Calculator/polarmomentofinertiacalculatorFaqs';
import { projectileMotionCalculatorFAQs } from '../tools/physics/Projectile Motion Calculator/projectilemotioncalculatorFaqs';
import { projectileRangeCalculatorFAQs } from '../tools/physics/Projectile Range Calculator/projectilerangecalculatorFaqs';
import { quarterMileCalculatorFAQs } from '../tools/physics/Quarter Mile Calculator/quartermilecalculatorFaqs';
import { resultantVelocityCalculatorFAQs } from '../tools/physics/Resultant Velocity Calculator/resultantvelocitycalculatorFaqs';
import { rollingResistanceCalculatorFAQs } from '../tools/physics/Rolling Resistance Calculator/rollingresistancecalculatorFaqs';
import { freeFallWithAirResistanceFAQs } from '../tools/physics/Free Fall with Air Resistance Calculator/freefallwithairresistancecalculatorFaqs';
import HookesLawCalculator from '../tools/physics/Hooks Law Calculator/HooksLawCalculator';
import HookesLawCalculatorAbout from '../tools/physics/Hooks Law Calculator/HooksLawCalculatorAbout';
import { hooksLawCalculatorFaqs } from '../tools/physics/Hooks Law Calculator/hooksLawCalculatorFaqs';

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
  "newtons-second-law-calculator": NewtonsSecondLawCalculator,
  "newtons-third-law-calculator": NewtonsThirdLawCalculator,
  "coulombs-law-calculator": CoulombsLawCalculator,
  "ohms-law-calculator": OhmsLawCalculator,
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
  "ballistic-coefficient-calculator": BallisticCoefficientCalculator,
  "car-jump-distance-calculator": CarJumpDistanceCalculator,
  "conservation-of-momentum-calculator": ConservationOfMomentumCalculator,
  "displacement-calculator": DisplacementCalculator,
  "free-fall-calculator": FreeFallCalculator,
  "free-fall-with-air-resistance-calculator": FreeFallWithAirResistanceCalculator,
  "friction-calculator": FrictionCalculator,
  "ground-speed-calculator": GroundSpeedCalculator,
  "horizontal-projectile-motion-calculator": HorizontalProjectileMotionCalculator,
  "impulse-and-momentum-calculator": ImpulseAndMomentumCalculator,
  "inclined-plane-calculator": InclinedPlaneCalculator,
  "magnitude-of-acceleration-calculator": MagnitudeOfAccelerationCalculator,
  "maximum-height-calculator": MaximumHeightCalculator,
  "momentum-calculator": MomentumCalculator,
  "muzzle-velocity-calculator": MuzzleVelocityCalculator,
  "polar-moment-of-inertia-calculator": PolarMomentOfInertiaCalculator,
  "projectile-motion-calculator": ProjectileMotionCalculator,
  "projectile-range-calculator": ProjectileRangeCalculator,
  "quarter-mile-calculator": QuarterMileCalculator,
  "resultant-velocity-calculator": ResultantVelocityCalculator,
  "rolling-resistance-calculator": RollingResistanceCalculator,
  "sled-ride-calculator": SledRideCalculator,
  "suvat-calculator": SuvatCalculator,
  "terminal-velocity-calculator": TerminalVelocityCalculator,
  "time-of-flight-calculator": TimeOfFlightCalculator,
  "trajectory-calculator": TrajectoryCalculator,
  "velocity-calculator": VelocityCalculator,
  "acceleration-calculator": AccelerationCalculator,
  "angle-of-banking-calculator": AngleOfBankingCalculator,
  "car-crash-calculator": CarCrashCalculator,
  "gravitational-force-calculator": GravitationalForceCalculator,
  "normal-force-calculator": NormalForceCalculator,
  "net-force-calculator": NetForceCalculator,
  "stopping-distance-calculator": StoppingDistanceCalculator,
  "tension-calculator": TensionCalculator,
  "car-center-of-mass-calculator": CarCenterOfMassCalculator,
  "pressure-calculator": PressureCalculator,
  "reduced-mass-calculator": ReducedMassCalculator,
  "weight-on-other-planets-calculator": WeightOnOtherPlanetsCalculator,
  "bullet-energy-calculator": BulletEnergyCalculator,
  "eirp-calculator": EirpCalculator,
  "elastic-potential-energy-calculator": ElasticPotentialEnergyCalculator,
  "impact-energy-calculator": ImpactEnergyCalculator,
  "kinetic-energy-calculator": KineticEnergyCalculator,
  "potential-energy-calculator": PotentialEnergyCalculator,
  "power-to-weight-ratio-calculator": PowerToWeightRatioCalculator,
  "recoil-energy-calculator": RecoilEnergyCalculator,
  "signal-to-noise-ratio-calculator": SignalToNoiseRatioCalculator,
  "tnt-equivalent-calculator": TntEquivalentCalculator,
  "watt-converter": WattConverter,
  "work-calculator": WorkCalculator,
  "work-and-power-calculator": WorkAndPowerCalculator,
  "angular-acceleration-calculator": AngularAccelerationCalculator,
  "angular-displacement-calculator": AngularDisplacementCalculator,
  "angular-frequency-calculator": AngularFrequencyCalculator,
  "angular-momentum-calculator": AngularMomentumCalculator,
  "centripetal-force-calculator": CentripetalForceCalculator,
  "frequency-calculator": FrequencyCalculator,
  "moment-of-inertia-calculator": MomentOfInertiaCalculator,
  "period-calculator": PeriodCalculator,
  "tangential-velocity-calculator": TangentialVelocityCalculator,
  "amplitude-calculator": AmplitudeCalculator,
  "doppler-effect-calculator": DopplerEffectCalculator,
  "harmonic-oscillator-calculator": HarmonicOscillatorCalculator,
  "pendulum-calculator": PendulumCalculator,
  "wave-speed-calculator": WaveSpeedCalculator,
  "wavelength-calculator": WavelengthCalculator,
  "heat-capacity-calculator": HeatCapacityCalculator,
  "ideal-gas-law-calculator": IdealGasLawCalculator,
  "latent-heat-calculator": LatentHeatCalculator,
  "thermal-expansion-calculator": ThermalExpansionCalculator,
  "capacitance-calculator": CapacitanceCalculator,
  "electric-field-calculator": ElectricFieldCalculator,
  "electric-potential-calculator": ElectricPotentialCalculator,
  "magnetic-field-calculator": MagneticFieldCalculator,
  "power-calculator": PowerCalculator,
  "resistance-calculator": ResistanceCalculator,
  "focal-length-calculator": FocalLengthCalculator,
  "magnification-calculator": MagnificationCalculator,
  "refraction-calculator": RefractionCalculator,
  "thin-lens-calculator": ThinLensCalculator,
  "bernoulli-equation-calculator": BernoulliEquationCalculator,
  "buoyancy-calculator": BuoyancyCalculator,
  "density-calculator": DensityCalculator,
  "fluid-pressure-calculator": FluidPressureCalculator,
  "viscosity-calculator": ViscosityCalculator,
  "de-broglie-wavelength-calculator": DeBroglieWavelengthCalculator,
  "einstein-mass-energy-calculator": EinsteinMassEnergyCalculator,
  "photon-energy-calculator": PhotonEnergyCalculator,
  "relativistic-kinetic-energy-calculator": RelativisticKineticEnergyCalculator,
  "time-dilation-calculator": TimeDilationCalculator,
  "attenuation-calculator": AttenuationCalculator,
  "blast-radius-calculator": BlastRadiusCalculator,
  "g-force-calculator": GForceCalculator,
  "reaction-time-calculator": ReactionTimeCalculator,
  "surface-tension-calculator": SurfaceTensionCalculator,
  "warp-speed-calculator": WarpSpeedCalculator,
  "hookes-law-calculator": HookesLawCalculator,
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
    "newtons-second-law-calculator": NewtonsSecondLawCalculatorAbout,
    "newtons-third-law-calculator": NewtonsThirdLawCalculatorAbout,
    "coulombs-law-calculator": CoulombsLawCalculatorAbout,
    "ohms-law-calculator": OhmsLawCalculatorAbout,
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
    "ballistic-coefficient-calculator": BallisticCoefficientCalculatorAbout,
    "car-jump-distance-calculator": CarJumpDistanceCalculatorAbout,
    "conservation-of-momentum-calculator": ConservationOfMomentumCalculatorAbout,
    "displacement-calculator": DisplacementCalculatorAbout,
    "free-fall-calculator": FreeFallCalculatorAbout,
    "free-fall-with-air-resistance-calculator": FreeFallWithAirResistanceCalculatorAbout,
    "friction-calculator": FrictionCalculatorAbout,
    "ground-speed-calculator": GroundSpeedCalculatorAbout,
    "horizontal-projectile-motion-calculator": HorizontalProjectileMotionCalculatorAbout,
    "impulse-and-momentum-calculator": ImpulseAndMomentumCalculatorAbout,
    "inclined-plane-calculator": InclinedPlaneCalculatorAbout,
    "magnitude-of-acceleration-calculator": MagnitudeOfAccelerationCalculatorAbout,
    "maximum-height-calculator": MaximumHeightCalculatorAbout,
    "momentum-calculator": MomentumCalculatorAbout,
    "muzzle-velocity-calculator": MuzzleVelocityCalculatorAbout,
    "polar-moment-of-inertia-calculator": PolarMomentOfInertiaCalculatorAbout,
    "projectile-motion-calculator": ProjectileMotionCalculatorAbout,
    "projectile-range-calculator": ProjectileRangeCalculatorAbout,
    "quarter-mile-calculator": QuarterMileCalculatorAbout,
    "resultant-velocity-calculator": ResultantVelocityCalculatorAbout,
    "rolling-resistance-calculator": RollingResistanceCalculatorAbout,
    "sled-ride-calculator": SledRideCalculatorAbout,
    "suvat-calculator": SuvatCalculatorAbout,
    "terminal-velocity-calculator": TerminalVelocityCalculatorAbout,
    "time-of-flight-calculator": TimeOfFlightCalculatorAbout,
    "trajectory-calculator": TrajectoryCalculatorAbout,
    "velocity-calculator": VelocityCalculatorAbout,
    "acceleration-calculator": AccelerationCalculatorAbout,
    "angle-of-banking-calculator": AngleOfBankingCalculatorAbout,
    "car-crash-calculator": CarCrashCalculatorAbout,
    "gravitational-force-calculator": GravitationalForceCalculatorAbout,
    "normal-force-calculator": NormalForceCalculatorAbout,
    "net-force-calculator": NetForceCalculatorAbout,
    "stopping-distance-calculator": StoppingDistanceCalculatorAbout,
    "tension-calculator": TensionCalculatorAbout,
    "car-center-of-mass-calculator": CarCenterOfMassCalculatorAbout,
    "pressure-calculator": PressureCalculatorAbout,
    "reduced-mass-calculator": ReducedMassCalculatorAbout,
    "weight-on-other-planets-calculator": WeightOnOtherPlanetsCalculatorAbout,
    "bullet-energy-calculator": BulletEnergyCalculatorAbout,
    "eirp-calculator": EirpCalculatorAbout,
    "elastic-potential-energy-calculator": ElasticPotentialEnergyCalculatorAbout,
    "impact-energy-calculator": ImpactEnergyCalculatorAbout,
    "kinetic-energy-calculator": KineticEnergyCalculatorAbout,
    "potential-energy-calculator": PotentialEnergyCalculatorAbout,
    "power-to-weight-ratio-calculator": PowerToWeightRatioCalculatorAbout,
    "recoil-energy-calculator": RecoilEnergyCalculatorAbout,
    "signal-to-noise-ratio-calculator": SignalToNoiseRatioCalculatorAbout,
    "tnt-equivalent-calculator": TntEquivalentCalculatorAbout,
    "watt-converter": WattConverterAbout,
    "work-calculator": WorkCalculatorAbout,
    "work-and-power-calculator": WorkAndPowerCalculatorAbout,
    "angular-acceleration-calculator": AngularAccelerationCalculatorAbout,
    "angular-displacement-calculator": AngularDisplacementCalculatorAbout,
    "angular-frequency-calculator": AngularFrequencyCalculatorAbout,
    "angular-momentum-calculator": AngularMomentumCalculatorAbout,
    "centripetal-force-calculator": CentripetalForceCalculatorAbout,
    "frequency-calculator": FrequencyCalculatorAbout,
    "moment-of-inertia-calculator": MomentOfInertiaCalculatorAbout,
    "period-calculator": PeriodCalculatorAbout,
    "tangential-velocity-calculator": TangentialVelocityCalculatorAbout,
    "amplitude-calculator": AmplitudeCalculatorAbout,
    "doppler-effect-calculator": DopplerEffectCalculatorAbout,
    "harmonic-oscillator-calculator": HarmonicOscillatorCalculatorAbout,
    "pendulum-calculator": PendulumCalculatorAbout,
    "wave-speed-calculator": WaveSpeedCalculatorAbout,
    "wavelength-calculator": WavelengthCalculatorAbout,
    "heat-capacity-calculator": HeatCapacityCalculatorAbout,
    "ideal-gas-law-calculator": IdealGasLawCalculatorAbout,
    "latent-heat-calculator": LatentHeatCalculatorAbout,
    "thermal-expansion-calculator": ThermalExpansionCalculatorAbout,
    "capacitance-calculator": CapacitanceCalculatorAbout,
    "electric-field-calculator": ElectricFieldCalculatorAbout,
    "electric-potential-calculator": ElectricPotentialCalculatorAbout,
    "magnetic-field-calculator": MagneticFieldCalculatorAbout,
    "power-calculator": PowerCalculatorAbout,
    "resistance-calculator": ResistanceCalculatorAbout,
    "focal-length-calculator": FocalLengthCalculatorAbout,
    "magnification-calculator": MagnificationCalculatorAbout,
    "refraction-calculator": RefractionCalculatorAbout,
    "thin-lens-calculator": ThinLensCalculatorAbout,
    "bernoulli-equation-calculator": BernoulliEquationCalculatorAbout,
    "buoyancy-calculator": BuoyancyCalculatorAbout,
    "density-calculator": DensityCalculatorAbout,
    "fluid-pressure-calculator": FluidPressureCalculatorAbout,
    "viscosity-calculator": ViscosityCalculatorAbout,
    "de-broglie-wavelength-calculator": DeBroglieWavelengthCalculatorAbout,
    "einstein-mass-energy-calculator": EinsteinMassEnergyCalculatorAbout,
    "photon-energy-calculator": PhotonEnergyCalculatorAbout,
    "relativistic-kinetic-energy-calculator": RelativisticKineticEnergyCalculatorAbout,
    "time-dilation-calculator": TimeDilationCalculatorAbout,
    "attenuation-calculator": AttenuationCalculatorAbout,
    "blast-radius-calculator": BlastRadiusCalculatorAbout,
    "g-force-calculator": GForceCalculatorAbout,
    "reaction-time-calculator": ReactionTimeCalculatorAbout,
    "surface-tension-calculator": SurfaceTensionCalculatorAbout,
    "warp-speed-calculator": WarpSpeedCalculatorAbout,
    "hookes-law-calculator": HookesLawCalculatorAbout,
  };

  return aboutComponents[toolId] || null;
};

// Function to get FAQ data by tool ID
export const getToolFaqData = (toolId: string): Array<{ question: string; answer: string }> | null => {
  const faqData: Record<string, Array<{ question: string; answer: string }>> = {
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
    "force-calculator": forcecalculatorFAQs,
    "newtons-second-law-calculator": newtonsSecondLawCalculatorFAQs,
    "newtons-third-law-calculator": newtonsThirdLawCalculatorFAQs,
    "coulombs-law-calculator": coulombsLawCalculatorFAQs,
    "ohms-law-calculator": ohmsLawCalculatorFAQs,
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
    "ballistic-coefficient-calculator": ballisticCoefficientCalculatorFAQs,
    "car-jump-distance-calculator": carJumpDistanceCalculatorFAQs,
    "conservation-of-momentum-calculator": conservationOfMomentumCalculatorFAQs,
    "displacement-calculator": displacementCalculatorFAQs,
    "free-fall-calculator": freeFallCalculatorFAQs,
    "free-fall-with-air-resistance-calculator": freeFallWithAirResistanceFAQs,
    "friction-calculator": frictionCalculatorFAQs,
    "ground-speed-calculator": groundSpeedCalculatorFAQs,
    "horizontal-projectile-motion-calculator": horizontalprojectilemotioncalculatorFAQs,
    "impulse-and-momentum-calculator": impulseAndMomentumCalculatorFAQs,
    "inclined-plane-calculator": inclinedPlaneCalculatorFAQs,
    "magnitude-of-acceleration-calculator": magneticfieldcalculatorFAQs,
    "maximum-height-calculator": maximumheightcalculatorFAQs,
    "momentum-calculator": momentumCalculatorFAQs,
    "muzzle-velocity-calculator": muzzleVelocityCalculatorFAQs,
    "polar-moment-of-inertia-calculator": polarMomentOfInertiaCalculatorFAQs,
    "projectile-motion-calculator": projectileMotionCalculatorFAQs,
    "projectile-range-calculator": projectileRangeCalculatorFAQs,
    "quarter-mile-calculator": quarterMileCalculatorFAQs,
    "resultant-velocity-calculator": resultantVelocityCalculatorFAQs,
    "rolling-resistance-calculator": rollingResistanceCalculatorFAQs,
    "sled-ride-calculator": sledridecalculatorFAQs,
    "suvat-calculator": suvatcalculatorFAQs,
    "terminal-velocity-calculator": terminalvelocitycalculatorFAQs,
    "time-of-flight-calculator": timeofflightcalculatorFAQs,
    "trajectory-calculator": trajectorycalculatorFAQs,
    "velocity-calculator": velocitycalculatorFAQs,
    "acceleration-calculator": accelerationcalculatorFAQs,
    "angle-of-banking-calculator": angleofbankingcalculatorFAQs,
    "car-crash-calculator": carcrashcalculatorFAQs,
    "gravitational-force-calculator": gravitationalforcecalculatorFAQs,
    "normal-force-calculator": normalforcecalculatorFAQs,
    "net-force-calculator": netforcecalculatorFAQs,
    "stopping-distance-calculator": stoppingdistancecalculatorFAQs,
    "tension-calculator": tensioncalculatorFAQs,
    "car-center-of-mass-calculator": carcenterofmasscalculatorFAQs,
    "pressure-calculator": pressurecalculatorFAQs,
    "reduced-mass-calculator": reducedmasscalculatorFAQs,
    "weight-on-other-planets-calculator": weightonotherplanetscalculatorFAQs,
    "bullet-energy-calculator": bulletenergycalculatorFAQs,
    "eirp-calculator": eirpcalculatorFAQs,
    "elastic-potential-energy-calculator": elasticpotentialenergycalculatorFAQs,
    "impact-energy-calculator": impactenergycalculatorFAQs,
    "kinetic-energy-calculator": kineticenergycalculatorFAQs,
    "potential-energy-calculator": potentialenergycalculatorFAQs,
    "power-to-weight-ratio-calculator": powertoweightratiocalculatorFAQs,
    "recoil-energy-calculator": recoilenergycalculatorFAQs,
    "signal-to-noise-ratio-calculator": signaltonoiseratiocalculatorFAQs,
    "tnt-equivalent-calculator": tntequivalentcalculatorFAQs,
    "watt-converter": wattconverterFAQs,
    "work-calculator": workcalculatorFAQs,
    "work-and-power-calculator": workandpowercalculatorFAQs,
    "angular-acceleration-calculator": angularaccelerationcalculatorFAQs,
    "angular-displacement-calculator": angulardisplacementcalculatorFAQs,
    "angular-frequency-calculator": angularfrequencycalculatorFAQs,
    "angular-momentum-calculator": angularmomentumcalculatorFAQs,
    "centripetal-force-calculator": centripetalforcecalculatorFAQs,
    "frequency-calculator": frequencycalculatorFAQs,
    "moment-of-inertia-calculator": momentofinertiacalculatorFAQs,
    "period-calculator": periodcalculatorFAQs,
    "tangential-velocity-calculator": tangentialvelocitycalculatorFAQs,
    "amplitude-calculator": amplitudecalculatorFAQs,
    "doppler-effect-calculator": dopplereffectcalculatorFAQs,
    "harmonic-oscillator-calculator": harmonicoscillatorcalculatorFAQs,
    "pendulum-calculator": pendulumcalculatorFAQs,
    "wave-speed-calculator": wavespeedcalculatorFAQs,
    "wavelength-calculator": wavelengthcalculatorFAQs,
    "heat-capacity-calculator": heatcapacitycalculatorFAQs,
    "ideal-gas-law-calculator": idealgaslawcalculatorFAQs,
    "latent-heat-calculator": latentheatcalculatorFAQs,
    "thermal-expansion-calculator": thermalexpansioncalculatorFAQs,
    "capacitance-calculator": capacitancecalculatorFAQs,
    "electric-field-calculator": electricfieldcalculatorFAQs,
    "electric-potential-calculator": electricpotentialcalculatorFAQs,
    "magnetic-field-calculator": magneticfieldcalculatorFAQs,
    "power-calculator": powercalculatorFAQs,
    "resistance-calculator": resistancecalculatorFAQs,
    "focal-length-calculator": focallengthcalculatorFAQs,
    "magnification-calculator": magneticfieldcalculatorFAQs,
    "refraction-calculator": refractioncalculatorFAQs,
    "thin-lens-calculator": thinlenscalculatorFAQs,
    "bernoulli-equation-calculator": bernoulliequationcalculatorFAQs,
    "buoyancy-calculator": buoyancycalculatorFAQs,
    "density-calculator": densitycalculatorFAQs,
    "fluid-pressure-calculator": fluidpressurecalculatorFAQs,
    "viscosity-calculator": viscositycalculatorFAQs,
    "de-broglie-wavelength-calculator": debrogliewavelengthcalculatorFAQs,
    "einstein-mass-energy-calculator": einsteinmassenergycalculatorFAQs,
    "photon-energy-calculator": photonenergycalculatorFAQs,
    "relativistic-kinetic-energy-calculator": relativistickineticenergycalculatorFAQs,
    "time-dilation-calculator": timedilationcalculatorFAQs,
    "attenuation-calculator": attenuationcalculatorFAQs,
    "blast-radius-calculator": blastradiuscalculatorFAQs,
    "g-force-calculator": gforcecalculatorFAQs,
    "reaction-time-calculator": reactiontimecalculatorFAQs,
    "surface-tension-calculator": surfacetensioncalculatorFAQs,
    "warp-speed-calculator": warpspeedcalculatorFAQs,
    "hookes-law-calculator": hooksLawCalculatorFaqs,
  };

  return faqData[toolId] || null;
};  