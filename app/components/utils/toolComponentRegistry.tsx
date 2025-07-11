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
import CircleCalculator from '../tools/construction/Circle Calculator/CircleCalculator';
import CircleCalculatorAbout from '../tools/construction/Circle Calculator/CircleCalculatorAbout';
import { circlecalculatorFAQs } from '../tools/construction/Circle Calculator/circlecalculatorFaqs';
import CylinderCalculator from '../tools/construction/Cylinder Calculator/CylinderCalculator';
import CylinderCalculatorAbout from '../tools/construction/Cylinder Calculator/CylinderCalculatorAbout';
import { cylindercalculatorFAQs } from '../tools/construction/Cylinder Calculator/cylindercalculatorFaqs';
import EllipseCalculator from '../tools/construction/Ellipse Calculator/EllipseCalculator';
import EllipseCalculatorAbout from '../tools/construction/Ellipse Calculator/EllipseCalculatorAbout';
import { ellipsecalculatorFAQs } from '../tools/construction/Ellipse Calculator/ellipsecalculatorFaqs';
import HexagonCalculator from '../tools/construction/Hexagon Calculator/HexagonCalculator';
import HexagonCalculatorAbout from '../tools/construction/Hexagon Calculator/HexagonCalculatorAbout';
import { hexagoncalculatorFAQs } from '../tools/construction/Hexagon Calculator/hexagoncalculatorFaqs';
import OctagonCalculator from '../tools/construction/Octagon Calculator/OctagonCalculator';
import OctagonCalculatorAbout from '../tools/construction/Octagon Calculator/OctagonCalculatorAbout';
import { octagoncalculatorFAQs } from '../tools/construction/Octagon Calculator/octagoncalculatorFaqs';
import ParallelogramCalculator from '../tools/construction/Parallelogram Calculator/ParallelogramCalculator';
import ParallelogramCalculatorAbout from '../tools/construction/Parallelogram Calculator/ParallelogramCalculatorAbout';
import { parallelogramcalculatorFAQs } from '../tools/construction/Parallelogram Calculator/parallelogramcalculatorFaqs';
import PentagonCalculator from '../tools/construction/Pentagon Calculator/PentagonCalculator';
import PentagonCalculatorAbout from '../tools/construction/Pentagon Calculator/PentagonCalculatorAbout';
import { pentagoncalculatorFAQs } from '../tools/construction/Pentagon Calculator/pentagoncalculatorFaqs';
import RectangleCalculator from '../tools/construction/Rectangle Calculator/RectangleCalculator';
import RectangleCalculatorAbout from '../tools/construction/Rectangle Calculator/RectangleCalculatorAbout';
import { rectanglecalculatorFAQs } from '../tools/construction/Rectangle Calculator/rectanglecalculatorFaqs';
import RhombusCalculator from '../tools/construction/Rhombus Calculator/RhombusCalculator';
import RhombusCalculatorAbout from '../tools/construction/Rhombus Calculator/RhombusCalculatorAbout';
import { rhombuscalculatorFAQs } from '../tools/construction/Rhombus Calculator/rhombuscalculatorFaqs';
import SphereCalculator from '../tools/construction/Sphere Calculator/SphereCalculator';
import SphereCalculatorAbout from '../tools/construction/Sphere Calculator/SphereCalculatorAbout';
import { spherecalculatorFAQs } from '../tools/construction/Sphere Calculator/spherecalculatorFaqs';
import SquareCalculator from '../tools/construction/Square Calculator/SquareCalculator';
import SquareCalculatorAbout from '../tools/construction/Square Calculator/SquareCalculatorAbout';
import { squarecalculatorFAQs } from '../tools/construction/Square Calculator/squarecalculatorFaqs';
import TrapezoidCalculator from '../tools/construction/Trapezoid Calculator/TrapezoidCalculator';
import TrapezoidCalculatorAbout from '../tools/construction/Trapezoid Calculator/TrapezoidCalculatorAbout';
import { trapezoidcalculatorFAQs } from '../tools/construction/Trapezoid Calculator/trapezoidcalculatorFaqs';
import TriangleCalculator from '../tools/construction/Triangle Calculator/TriangleCalculator';
import TriangleCalculatorAbout from '../tools/construction/Triangle Calculator/TriangleCalculatorAbout';
import { trianglecalculatorFAQs } from '../tools/construction/Triangle Calculator/trianglecalculatorFaqs';
import VolumeCalculator from '../tools/construction/Volume Calculator/VolumeCalculator';
import VolumeCalculatorAbout from '../tools/construction/Volume Calculator/VolumeCalculatorAbout';
import { volumecalculatorFAQs } from '../tools/construction/Volume Calculator/volumecalculatorFaqs';
import ConcreteCalculator from '../tools/construction/Concrete Calculator/ConcreteCalculator';
import ConcreteCalculatorAbout from '../tools/construction/Concrete Calculator/ConcreteCalculatorAbout';
import { concretecalculatorFAQs } from '../tools/construction/Concrete Calculator/concretecalculatorFaqs';
import ConcreteBlockCalculator from '../tools/construction/Concrete Block Calculator/ConcreteBlockCalculator';
import ConcreteBlockCalculatorAbout from '../tools/construction/Concrete Block Calculator/ConcreteBlockCalculatorAbout';
import { concreteblockcalculatorFAQs } from '../tools/construction/Concrete Block Calculator/concreteblockcalculatorFaqs';
import ConcreteColumnCalculator from '../tools/construction/Concrete Column Calculator/ConcreteColumnCalculator';
import ConcreteColumnCalculatorAbout from '../tools/construction/Concrete Column Calculator/ConcreteColumnCalculatorAbout';
import { concretecolumncalculatorFAQs } from '../tools/construction/Concrete Column Calculator/concretecolumncalculatorFaqs';
import ConcreteFootingCalculator from '../tools/construction/Concrete Footing Calculator/ConcreteFootingCalculator';
import ConcreteFootingCalculatorAbout from '../tools/construction/Concrete Footing Calculator/ConcreteFootingCalculatorAbout';
import { concretefootingcalculatorFAQs } from '../tools/construction/Concrete Footing Calculator/concretefootingcalculatorFaqs';
import ConcretePierCalculator from '../tools/construction/Concrete Pier Calculator/ConcretePierCalculator';
import ConcretePierCalculatorAbout from '../tools/construction/Concrete Pier Calculator/ConcretePierCalculatorAbout';
import { concretepiercalculatorFAQs } from '../tools/construction/Concrete Pier Calculator/concretepiercalculatorFaqs';
import ConcreteSlabCalculator from '../tools/construction/Concrete Slab Calculator/ConcreteSlabCalculator';
import ConcreteSlabCalculatorAbout from '../tools/construction/Concrete Slab Calculator/ConcreteSlabCalculatorAbout';
import { concreteslabcalculatorFAQs } from '../tools/construction/Concrete Slab Calculator/concreteslabcalculatorFaqs';
import ConcreteStairsCalculator from '../tools/construction/Concrete Stairs Calculator/ConcreteStairsCalculator';
import ConcreteStairsCalculatorAbout from '../tools/construction/Concrete Stairs Calculator/ConcreteStairsCalculatorAbout';
import { concretestairscalculatorFAQs } from '../tools/construction/Concrete Stairs Calculator/concretestairscalculatorFaqs';
import ConcreteWallCalculator from '../tools/construction/Concrete Wall Calculator/ConcreteWallCalculator';
import ConcreteWallCalculatorAbout from '../tools/construction/Concrete Wall Calculator/ConcreteWallCalculatorAbout';
import { concretewallcalculatorFAQs } from '../tools/construction/Concrete Wall Calculator/concretewallcalculatorFaqs';
import ReadyMixConcreteCalculator from '../tools/construction/Ready Mix Concrete Calculator/ReadyMixConcreteCalculator';
import ReadyMixConcreteCalculatorAbout from '../tools/construction/Ready Mix Concrete Calculator/ReadyMixConcreteCalculatorAbout';
import { readymixconcretecalculatorFAQs } from '../tools/construction/Ready Mix Concrete Calculator/readymixconcretecalculatorFaqs';
import CarpetCalculator from '../tools/construction/Carpet Calculator/CarpetCalculator';
import CarpetCalculatorAbout from '../tools/construction/Carpet Calculator/CarpetCalculatorAbout';
import { carpetcalculatorFAQs } from '../tools/construction/Carpet Calculator/carpetcalculatorFaqs';
import CeramicTileCalculator from '../tools/construction/Ceramic Tile Calculator/CeramicTileCalculator';
import CeramicTileCalculatorAbout from '../tools/construction/Ceramic Tile Calculator/CeramicTileCalculatorAbout';
import { ceramictilecalculatorFAQs } from '../tools/construction/Ceramic Tile Calculator/ceramictilecalculatorFaqs';
import FlooringCalculator from '../tools/construction/Flooring Calculator/FlooringCalculator';
import FlooringCalculatorAbout from '../tools/construction/Flooring Calculator/FlooringCalculatorAbout';
import { flooringcalculatorFAQs } from '../tools/construction/Flooring Calculator/flooringcalculatorFaqs';
import HardwoodFlooringCalculator from '../tools/construction/Hardwood Flooring Calculator/HardwoodFlooringCalculator';
import HardwoodFlooringCalculatorAbout from '../tools/construction/Hardwood Flooring Calculator/HardwoodFlooringCalculatorAbout';
import { hardwoodflooringcalculatorFAQs } from '../tools/construction/Hardwood Flooring Calculator/hardwoodflooringcalculatorFaqs';
import LaminateFlooringCalculator from '../tools/construction/Laminate Flooring Calculator/LaminateFlooringCalculator';
import LaminateFlooringCalculatorAbout from '../tools/construction/Laminate Flooring Calculator/LaminateFlooringCalculatorAbout';
import { laminateflooringcalculatorFAQs } from '../tools/construction/Laminate Flooring Calculator/laminateflooringcalculatorFaqs';
import MarbleTileCalculator from '../tools/construction/Marble Tile Calculator/MarbleTileCalculator';
import MarbleTileCalculatorAbout from '../tools/construction/Marble Tile Calculator/MarbleTileCalculatorAbout';
import { marbletilecalculatorFAQs } from '../tools/construction/Marble Tile Calculator/marbletilecalculatorFaqs';
import MosaicTileCalculator from '../tools/construction/Mosaic Tile Calculator/MosaicTileCalculator';
import MosaicTileCalculatorAbout from '../tools/construction/Mosaic Tile Calculator/MosaicTileCalculatorAbout';
import { mosaictilecalculatorFAQs } from '../tools/construction/Mosaic Tile Calculator/mosaictilecalculatorFaqs';
import PorcelainTileCalculator from '../tools/construction/Porcelain Tile Calculator/PorcelainTileCalculator';
import PorcelainTileCalculatorAbout from '../tools/construction/Porcelain Tile Calculator/PorcelainTileCalculatorAbout';
import { porcelaintilecalculatorFAQs } from '../tools/construction/Porcelain Tile Calculator/porcelaintilecalculatorFaqs';
import StoneTileCalculator from '../tools/construction/Stone Tile Calculator/StoneTileCalculator';
import StoneTileCalculatorAbout from '../tools/construction/Stone Tile Calculator/StoneTileCalculatorAbout';
import { stonetilecalculatorFAQs } from '../tools/construction/Stone Tile Calculator/stonetilecalculatorFaqs';
import VinylFlooringCalculator from '../tools/construction/Vinyl Flooring Calculator/VinylFlooringCalculator';
import VinylFlooringCalculatorAbout from '../tools/construction/Vinyl Flooring Calculator/VinylFlooringCalculatorAbout';
import { vinylflooringcalculatorFAQs } from '../tools/construction/Vinyl Flooring Calculator/vinylflooringcalculatorFaqs';
import AsphaltShinglesCalculator from '../tools/construction/Asphalt Shingles Calculator/AsphaltShinglesCalculator';
import AsphaltShinglesCalculatorAbout from '../tools/construction/Asphalt Shingles Calculator/AsphaltShinglesCalculatorAbout';
import { asphaltshinglescalculatorFAQs } from '../tools/construction/Asphalt Shingles Calculator/asphaltshinglescalculatorFaqs';
import MetalRoofingCalculator from '../tools/construction/Metal Roofing Calculator/MetalRoofingCalculator';
import MetalRoofingCalculatorAbout from '../tools/construction/Metal Roofing Calculator/MetalRoofingCalculatorAbout';
import { metalroofingcalculatorFAQs } from '../tools/construction/Metal Roofing Calculator/metalroofingcalculatorFaqs';
import RoofPitchCalculator from '../tools/construction/Roof Pitch Calculator/RoofPitchCalculator';
import RoofPitchCalculatorAbout from '../tools/construction/Roof Pitch Calculator/RoofPitchCalculatorAbout';
import { roofpitchcalculatorFAQs } from '../tools/construction/Roof Pitch Calculator/roofpitchcalculatorFaqs';
import RoofingCalculator from '../tools/construction/Roofing Calculator/RoofingCalculator';
import RoofingCalculatorAbout from '../tools/construction/Roofing Calculator/RoofingCalculatorAbout';
import { roofingcalculatorFAQs } from '../tools/construction/Roofing Calculator/roofingcalculatorFaqs';
import ShingleCalculator from '../tools/construction/Shingle Calculator/ShingleCalculator';
import ShingleCalculatorAbout from '../tools/construction/Shingle Calculator/ShingleCalculatorAbout';
import { shinglecalculatorFAQs } from '../tools/construction/Shingle Calculator/shinglecalculatorFaqs';
import SlateRoofingCalculator from '../tools/construction/Slate Roofing Calculator/SlateRoofingCalculator';
import SlateRoofingCalculatorAbout from '../tools/construction/Slate Roofing Calculator/SlateRoofingCalculatorAbout';
import { slateroofingcalculatorFAQs } from '../tools/construction/Slate Roofing Calculator/slateroofingcalculatorFaqs';
import TileRoofingCalculator from '../tools/construction/Tile Roofing Calculator/TileRoofingCalculator';
import TileRoofingCalculatorAbout from '../tools/construction/Tile Roofing Calculator/TileRoofingCalculatorAbout';
import { tileroofingcalculatorFAQs } from '../tools/construction/Tile Roofing Calculator/tileroofingcalculatorFaqs';
import BeamCalculator from '../tools/construction/Beam Calculator/BeamCalculator';
import BeamCalculatorAbout from '../tools/construction/Beam Calculator/BeamCalculatorAbout';
import { beamcalculatorFAQs } from '../tools/construction/Beam Calculator/beamcalculatorFaqs';
import ColumnCalculator from '../tools/construction/Column Calculator/ColumnCalculator';
import ColumnCalculatorAbout from '../tools/construction/Column Calculator/ColumnCalculatorAbout';
import { columncalculatorFAQs } from '../tools/construction/Column Calculator/columncalculatorFaqs';
import FoundationCalculator from '../tools/construction/Foundation Calculator/FoundationCalculator';
import FoundationCalculatorAbout from '../tools/construction/Foundation Calculator/FoundationCalculatorAbout';
import { foundationcalculatorFAQs } from '../tools/construction/Foundation Calculator/foundationcalculatorFaqs';
import JoistCalculator from '../tools/construction/Joist Calculator/JoistCalculator';
import JoistCalculatorAbout from '../tools/construction/Joist Calculator/JoistCalculatorAbout';
import { joistcalculatorFAQs } from '../tools/construction/Joist Calculator/joistcalculatorFaqs';
import LoadCalculator from '../tools/construction/Load Calculator/LoadCalculator';
import LoadCalculatorAbout from '../tools/construction/Load Calculator/LoadCalculatorAbout';
import { loadcalculatorFAQs } from '../tools/construction/Load Calculator/loadcalculatorFaqs';
import RetainingWallCalculator from '../tools/construction/Retaining Wall Calculator/RetainingWallCalculator';
import RetainingWallCalculatorAbout from '../tools/construction/Retaining Wall Calculator/RetainingWallCalculatorAbout';
import { retainingwallcalculatorFAQs } from '../tools/construction/Retaining Wall Calculator/retainingwallcalculatorFaqs';
import SteelBeamCalculator from '../tools/construction/Steel Beam Calculator/SteelBeamCalculator';
import SteelBeamCalculatorAbout from '../tools/construction/Steel Beam Calculator/SteelBeamCalculatorAbout';
import { steelbeamcalculatorFAQs } from '../tools/construction/Steel Beam Calculator/steelbeamcalculatorFaqs';
import TrussCalculator from '../tools/construction/Truss Calculator/TrussCalculator';
import TrussCalculatorAbout from '../tools/construction/Truss Calculator/TrussCalculatorAbout';
import { trusscalculatorFAQs } from '../tools/construction/Truss Calculator/trusscalculatorFaqs';
import WallCalculator from '../tools/construction/Wall Calculator/WallCalculator';
import WallCalculatorAbout from '../tools/construction/Wall Calculator/WallCalculatorAbout';
import { wallcalculatorFAQs } from '../tools/construction/Wall Calculator/wallcalculatorFaqs';
import ElectricalLoadCalculator from '../tools/construction/Electrical Load Calculator/ElectricalLoadCalculator';
import ElectricalLoadCalculatorAbout from '../tools/construction/Electrical Load Calculator/ElectricalLoadCalculatorAbout';
import { electricalloadcalculatorFAQs } from '../tools/construction/Electrical Load Calculator/electricalloadcalculatorFaqs';
import ElectricalWireCalculator from '../tools/construction/Electrical Wire Calculator/ElectricalWireCalculator';
import ElectricalWireCalculatorAbout from '../tools/construction/Electrical Wire Calculator/ElectricalWireCalculatorAbout';
import { electricalwirecalculatorFAQs } from '../tools/construction/Electrical Wire Calculator/electricalwirecalculatorFaqs';
import OutletCalculator from '../tools/construction/Outlet Calculator/OutletCalculator';
import OutletCalculatorAbout from '../tools/construction/Outlet Calculator/OutletCalculatorAbout';
import { outletcalculatorFAQs } from '../tools/construction/Outlet Calculator/outletcalculatorFaqs';
import PanelBoardCalculator from '../tools/construction/Panel Board Calculator/PanelBoardCalculator';
import PanelBoardCalculatorAbout from '../tools/construction/Panel Board Calculator/PanelBoardCalculatorAbout';
import { panelboardcalculatorFAQs } from '../tools/construction/Panel Board Calculator/panelboardcalculatorFaqs';
import VoltageDropCalculator from '../tools/construction/Voltage Drop Calculator/VoltageDropCalculator';
import VoltageDropCalculatorAbout from '../tools/construction/Voltage Drop Calculator/VoltageDropCalculatorAbout';
import { voltagedropcalculatorFAQs } from '../tools/construction/Voltage Drop Calculator/voltagedropcalculatorFaqs';
import DrainageCalculator from '../tools/construction/Drainage Calculator/DrainageCalculator';
import DrainageCalculatorAbout from '../tools/construction/Drainage Calculator/DrainageCalculatorAbout';
import { drainagecalculatorFAQs } from '../tools/construction/Drainage Calculator/drainagecalculatorFaqs';
import PipeCalculator from '../tools/construction/Pipe Calculator/PipeCalculator';
import PipeCalculatorAbout from '../tools/construction/Pipe Calculator/PipeCalculatorAbout';
import { pipecalculatorFAQs } from '../tools/construction/Pipe Calculator/pipecalculatorFaqs';
import PlumbingFixtureCalculator from '../tools/construction/Plumbing Fixture Calculator/PlumbingFixtureCalculator';
import PlumbingFixtureCalculatorAbout from '../tools/construction/Plumbing Fixture Calculator/PlumbingFixtureCalculatorAbout';
import { plumbingfixturecalculatorFAQs } from '../tools/construction/Plumbing Fixture Calculator/plumbingfixturecalculatorFaqs';
import SepticTankCalculator from '../tools/construction/Septic Tank Calculator/SepticTankCalculator';
import SepticTankCalculatorAbout from '../tools/construction/Septic Tank Calculator/SepticTankCalculatorAbout';
import { septictankcalculatorFAQs } from '../tools/construction/Septic Tank Calculator/septictankcalculatorFaqs';
import WaterHeaterCalculator from '../tools/construction/Water Heater Calculator/WaterHeaterCalculator';
import WaterHeaterCalculatorAbout from '../tools/construction/Water Heater Calculator/WaterHeaterCalculatorAbout';
import { waterheatercalculatorFAQs } from '../tools/construction/Water Heater Calculator/waterheatercalculatorFaqs';
import WaterSupplyCalculator from '../tools/construction/Water Supply Calculator/WaterSupplyCalculator';
import WaterSupplyCalculatorAbout from '../tools/construction/Water Supply Calculator/WaterSupplyCalculatorAbout';
import { watersupplycalculatorFAQs } from '../tools/construction/Water Supply Calculator/watersupplycalculatorFaqs';
import AirConditioningCalculator from '../tools/construction/Air Conditioning Calculator/AirConditioningCalculator';
import AirConditioningCalculatorAbout from '../tools/construction/Air Conditioning Calculator/AirConditioningCalculatorAbout';
import { airconditioningcalculatorFAQs } from '../tools/construction/Air Conditioning Calculator/airconditioningcalculatorFaqs';
import DuctCalculator from '../tools/construction/Duct Calculator/DuctCalculator';
import DuctCalculatorAbout from '../tools/construction/Duct Calculator/DuctCalculatorAbout';
import { ductcalculatorFAQs } from '../tools/construction/Duct Calculator/ductcalculatorFaqs';
import HeatingCalculator from '../tools/construction/Heating Calculator/HeatingCalculator';
import HeatingCalculatorAbout from '../tools/construction/Heating Calculator/HeatingCalculatorAbout';
import { heatingcalculatorFAQs } from '../tools/construction/Heating Calculator/heatingcalculatorFaqs';
import HvacLoadCalculator from '../tools/construction/HVAC Load Calculator/HvacLoadCalculator';
import HvacLoadCalculatorAbout from '../tools/construction/HVAC Load Calculator/HvacLoadCalculatorAbout';
import { hvacloadcalculatorFAQs } from '../tools/construction/HVAC Load Calculator/hvacloadcalculatorFaqs';
import VentilationCalculator from '../tools/construction/Ventilation Calculator/VentilationCalculator';
import VentilationCalculatorAbout from '../tools/construction/Ventilation Calculator/VentilationCalculatorAbout';
import { ventilationcalculatorFAQs } from '../tools/construction/Ventilation Calculator/ventilationcalculatorFaqs';
import DeckCalculator from '../tools/construction/Deck Calculator/DeckCalculator';
import DeckCalculatorAbout from '../tools/construction/Deck Calculator/DeckCalculatorAbout';
import { deckcalculatorFAQs } from '../tools/construction/Deck Calculator/deckcalculatorFaqs';
import DrivewayCalculator from '../tools/construction/Driveway Calculator/DrivewayCalculator';
import DrivewayCalculatorAbout from '../tools/construction/Driveway Calculator/DrivewayCalculatorAbout';
import { drivewaycalculatorFAQs } from '../tools/construction/Driveway Calculator/drivewaycalculatorFaqs';
import FenceCalculator from '../tools/construction/Fence Calculator/FenceCalculator';
import FenceCalculatorAbout from '../tools/construction/Fence Calculator/FenceCalculatorAbout';
import { fencecalculatorFAQs } from '../tools/construction/Fence Calculator/fencecalculatorFaqs';
import GardenCalculator from '../tools/construction/Garden Calculator/GardenCalculator';
import GardenCalculatorAbout from '../tools/construction/Garden Calculator/GardenCalculatorAbout';
import { gardencalculatorFAQs } from '../tools/construction/Garden Calculator/gardencalculatorFaqs';
import PatioCalculator from '../tools/construction/Patio Calculator/PatioCalculator';
import PatioCalculatorAbout from '../tools/construction/Patio Calculator/PatioCalculatorAbout';
import { patiocalculatorFAQs } from '../tools/construction/Patio Calculator/patiocalculatorFaqs';
import PavingCalculator from '../tools/construction/Paving Calculator/PavingCalculator';
import PavingCalculatorAbout from '../tools/construction/Paving Calculator/PavingCalculatorAbout';
import { pavingcalculatorFAQs } from '../tools/construction/Paving Calculator/pavingcalculatorFaqs';
import PoolCalculator from '../tools/construction/Pool Calculator/PoolCalculator';
import PoolCalculatorAbout from '../tools/construction/Pool Calculator/PoolCalculatorAbout';
import { poolcalculatorFAQs } from '../tools/construction/Pool Calculator/poolcalculatorFaqs';
import SprinklerCalculator from '../tools/construction/Sprinkler Calculator/SprinklerCalculator';
import SprinklerCalculatorAbout from '../tools/construction/Sprinkler Calculator/SprinklerCalculatorAbout';
import { sprinklercalculatorFAQs } from '../tools/construction/Sprinkler Calculator/sprinklercalculatorFaqs';
import WalkwayCalculator from '../tools/construction/Walkway Calculator/WalkwayCalculator';
import WalkwayCalculatorAbout from '../tools/construction/Walkway Calculator/WalkwayCalculatorAbout';
import { walkwaycalculatorFAQs } from '../tools/construction/Walkway Calculator/walkwaycalculatorFaqs';
import ConstructionCostCalculator from '../tools/construction/Construction Cost Calculator/ConstructionCostCalculator';
import ConstructionCostCalculatorAbout from '../tools/construction/Construction Cost Calculator/ConstructionCostCalculatorAbout';
import { constructioncostcalculatorFAQs } from '../tools/construction/Construction Cost Calculator/constructioncostcalculatorFaqs';
import LaborCostCalculator from '../tools/construction/Labor Cost Calculator/LaborCostCalculator';
import LaborCostCalculatorAbout from '../tools/construction/Labor Cost Calculator/LaborCostCalculatorAbout';
import { laborcostcalculatorFAQs } from '../tools/construction/Labor Cost Calculator/laborcostcalculatorFaqs';
import MaterialCostCalculator from '../tools/construction/Material Cost Calculator/MaterialCostCalculator';
import MaterialCostCalculatorAbout from '../tools/construction/Material Cost Calculator/MaterialCostCalculatorAbout';
import { materialcostcalculatorFAQs } from '../tools/construction/Material Cost Calculator/materialcostcalculatorFaqs';
import ProjectCostCalculator from '../tools/construction/Project Cost Calculator/ProjectCostCalculator';
import ProjectCostCalculatorAbout from '../tools/construction/Project Cost Calculator/ProjectCostCalculatorAbout';
import { projectcostcalculatorFAQs } from '../tools/construction/Project Cost Calculator/projectcostcalculatorFaqs';
import SquareFootageCalculator from '../tools/construction/Square Footage Calculator/SquareFootageCalculator';
import SquareFootageCalculatorAbout from '../tools/construction/Square Footage Calculator/SquareFootageCalculatorAbout';
import { squarefootagecalculatorFAQs } from '../tools/construction/Square Footage Calculator/squarefootagecalculatorFaqs';
import AngleCalculator from '../tools/construction/Angle Calculator/AngleCalculator';
import AngleCalculatorAbout from '../tools/construction/Angle Calculator/AngleCalculatorAbout';
import { anglecalculatorFAQs } from '../tools/construction/Angle Calculator/anglecalculatorFaqs';
import GradientCalculator from '../tools/construction/Gradient Calculator/GradientCalculator';
import GradientCalculatorAbout from '../tools/construction/Gradient Calculator/GradientCalculatorAbout';
import { gradientcalculatorFAQs } from '../tools/construction/Gradient Calculator/gradientcalculatorFaqs';
import InsulationCalculator from '../tools/construction/Insulation Calculator/InsulationCalculator';
import InsulationCalculatorAbout from '../tools/construction/Insulation Calculator/InsulationCalculatorAbout';
import { insulationcalculatorFAQs } from '../tools/construction/Insulation Calculator/insulationcalculatorFaqs';
import PaintCalculator from '../tools/construction/Paint Calculator/PaintCalculator';
import PaintCalculatorAbout from '../tools/construction/Paint Calculator/PaintCalculatorAbout';
import { paintcalculatorFAQs } from '../tools/construction/Paint Calculator/paintcalculatorFaqs';
import SidingCalculator from '../tools/construction/Siding Calculator/SidingCalculator';
import SidingCalculatorAbout from '../tools/construction/Siding Calculator/SidingCalculatorAbout';
import { sidingcalculatorFAQs } from '../tools/construction/Siding Calculator/sidingcalculatorFaqs';
import StairCalculator from '../tools/construction/Stair Calculator/StairCalculator';
import StairCalculatorAbout from '../tools/construction/Stair Calculator/StairCalculatorAbout';
import { staircalculatorFAQs } from '../tools/construction/Stair Calculator/staircalculatorFaqs';
import WindowCalculator from '../tools/construction/Window Calculator/WindowCalculator';
import WindowCalculatorAbout from '../tools/construction/Window Calculator/WindowCalculatorAbout';
import { windowcalculatorFAQs } from '../tools/construction/Window Calculator/windowcalculatorFaqs';
import AtomCalculator from '../tools/chemistry/Atom Calculator/AtomCalculator';
import AtomCalculatorAbout from '../tools/chemistry/Atom Calculator/AtomCalculatorAbout';
import { atomcalculatorFAQs } from '../tools/chemistry/Atom Calculator/atomcalculatorFaqs';
import AtomicMassCalculator from '../tools/chemistry/Atomic Mass Calculator/AtomicMassCalculator';
import AtomicMassCalculatorAbout from '../tools/chemistry/Atomic Mass Calculator/AtomicMassCalculatorAbout';
import { atomicmasscalculatorFAQs } from '../tools/chemistry/Atomic Mass Calculator/atomicmasscalculatorFaqs';
import AverageAtomicMassCalculator from '../tools/chemistry/Average Atomic Mass Calculator/AverageAtomicMassCalculator';
import AverageAtomicMassCalculatorAbout from '../tools/chemistry/Average Atomic Mass Calculator/AverageAtomicMassCalculatorAbout';
import { averageatomicmasscalculatorFAQs } from '../tools/chemistry/Average Atomic Mass Calculator/averageatomicmasscalculatorFaqs';
import BondOrderCalculator from '../tools/chemistry/Bond Order Calculator/BondOrderCalculator';
import BondOrderCalculatorAbout from '../tools/chemistry/Bond Order Calculator/BondOrderCalculatorAbout';
import { bondordercalculatorFAQs } from '../tools/chemistry/Bond Order Calculator/bondordercalculatorFaqs';
import ChemicalNameCalculator from '../tools/chemistry/Chemical Name Calculator/ChemicalNameCalculator';
import ChemicalNameCalculatorAbout from '../tools/chemistry/Chemical Name Calculator/ChemicalNameCalculatorAbout';
import { chemicalnamecalculatorFAQs } from '../tools/chemistry/Chemical Name Calculator/chemicalnamecalculatorFaqs';
import EffectiveNuclearChargeCalculator from '../tools/chemistry/Effective Nuclear Charge Calculator/EffectiveNuclearChargeCalculator';
import EffectiveNuclearChargeCalculatorAbout from '../tools/chemistry/Effective Nuclear Charge Calculator/EffectiveNuclearChargeCalculatorAbout';
import { effectivenuclearchargecalculatorFAQs } from '../tools/chemistry/Effective Nuclear Charge Calculator/effectivenuclearchargecalculatorFaqs';
import ElectronConfigurationCalculator from '../tools/chemistry/Electron Configuration Calculator/ElectronConfigurationCalculator';
import ElectronConfigurationCalculatorAbout from '../tools/chemistry/Electron Configuration Calculator/ElectronConfigurationCalculatorAbout';
import { electronconfigurationcalculatorFAQs } from '../tools/chemistry/Electron Configuration Calculator/electronconfigurationcalculatorFaqs';
import ElectronegativityCalculator from '../tools/chemistry/Electronegativity Calculator/ElectronegativityCalculator';
import ElectronegativityCalculatorAbout from '../tools/chemistry/Electronegativity Calculator/ElectronegativityCalculatorAbout';
import { electronegativitycalculatorFAQs } from '../tools/chemistry/Electronegativity Calculator/electronegativitycalculatorFaqs';
import MolarMassCalculator from '../tools/chemistry/Molar Mass Calculator/MolarMassCalculator';
import MolarMassCalculatorAbout from '../tools/chemistry/Molar Mass Calculator/MolarMassCalculatorAbout';
import { molarmasscalculatorFAQs } from '../tools/chemistry/Molar Mass Calculator/molarmasscalculatorFaqs';
import PercentCompositionCalculator from '../tools/chemistry/Percent Composition Calculator/PercentCompositionCalculator';
import PercentCompositionCalculatorAbout from '../tools/chemistry/Percent Composition Calculator/PercentCompositionCalculatorAbout';
import { percentcompositioncalculatorFAQs } from '../tools/chemistry/Percent Composition Calculator/percentcompositioncalculatorFaqs';
import PercentIonicCharacterCalculator from '../tools/chemistry/Percent Ionic Character Calculator/PercentIonicCharacterCalculator';
import PercentIonicCharacterCalculatorAbout from '../tools/chemistry/Percent Ionic Character Calculator/PercentIonicCharacterCalculatorAbout';
import { percentioniccharactercalculatorFAQs } from '../tools/chemistry/Percent Ionic Character Calculator/percentioniccharactercalculatorFaqs';
import PkaCalculator from '../tools/chemistry/PKa Calculator/PkaCalculator';
import PkaCalculatorAbout from '../tools/chemistry/PKa Calculator/PkaCalculatorAbout';
import { pkacalculatorFAQs } from '../tools/chemistry/PKa Calculator/pkacalculatorFaqs';
import AfrCalculatorAirFuelRatio from '../tools/chemistry/AFR Calculator (Air Fuel Ratio)/AfrCalculatorAirFuelRatio';
import AfrCalculatorAirFuelRatioAbout from '../tools/chemistry/AFR Calculator (Air Fuel Ratio)/AfrCalculatorAirFuelRatioAbout';
import { afrcalculatorairfuelratioFAQs } from '../tools/chemistry/AFR Calculator (Air Fuel Ratio)/afrcalculatorairfuelratioFaqs';
import AtomEconomyCalculator from '../tools/chemistry/Atom Economy Calculator/AtomEconomyCalculator';
import AtomEconomyCalculatorAbout from '../tools/chemistry/Atom Economy Calculator/AtomEconomyCalculatorAbout';
import { atomeconomycalculatorFAQs } from '../tools/chemistry/Atom Economy Calculator/atomeconomycalculatorFaqs';
import GramsToMolesCalculator from '../tools/chemistry/Grams to Moles Calculator/GramsToMolesCalculator';
import GramsToMolesCalculatorAbout from '../tools/chemistry/Grams to Moles Calculator/GramsToMolesCalculatorAbout';
import { gramstomolescalculatorFAQs } from '../tools/chemistry/Grams to Moles Calculator/gramstomolescalculatorFaqs';
import HydrogenIonConcentrationCalculator from '../tools/chemistry/Hydrogen Ion Concentration Calculator/HydrogenIonConcentrationCalculator';
import HydrogenIonConcentrationCalculatorAbout from '../tools/chemistry/Hydrogen Ion Concentration Calculator/HydrogenIonConcentrationCalculatorAbout';
import { hydrogenionconcentrationcalculatorFAQs } from '../tools/chemistry/Hydrogen Ion Concentration Calculator/hydrogenionconcentrationcalculatorFaqs';
import MolalityCalculator from '../tools/chemistry/Molality Calculator/MolalityCalculator';
import MolalityCalculatorAbout from '../tools/chemistry/Molality Calculator/MolalityCalculatorAbout';
import { molalitycalculatorFAQs } from '../tools/chemistry/Molality Calculator/molalitycalculatorFaqs';
import MolarityCalculator from '../tools/chemistry/Molarity Calculator/MolarityCalculator';
import MolarityCalculatorAbout from '../tools/chemistry/Molarity Calculator/MolarityCalculatorAbout';
import { molaritycalculatorFAQs } from '../tools/chemistry/Molarity Calculator/molaritycalculatorFaqs';
import MolarMassOfGasCalculator from '../tools/chemistry/Molar Mass of Gas Calculator/MolarMassOfGasCalculator';
import MolarMassOfGasCalculatorAbout from '../tools/chemistry/Molar Mass of Gas Calculator/MolarMassOfGasCalculatorAbout';
import { molarmassofgascalculatorFAQs } from '../tools/chemistry/Molar Mass of Gas Calculator/molarmassofgascalculatorFaqs';
import MoleCalculator from '../tools/chemistry/Mole Calculator/MoleCalculator';
import MoleCalculatorAbout from '../tools/chemistry/Mole Calculator/MoleCalculatorAbout';
import { molecalculatorFAQs } from '../tools/chemistry/Mole Calculator/molecalculatorFaqs';
import MolecularWeightCalculator from '../tools/chemistry/Molecular Weight Calculator/MolecularWeightCalculator';
import MolecularWeightCalculatorAbout from '../tools/chemistry/Molecular Weight Calculator/MolecularWeightCalculatorAbout';
import { molecularweightcalculatorFAQs } from '../tools/chemistry/Molecular Weight Calculator/molecularweightcalculatorFaqs';
import MoleFractionCalculator from '../tools/chemistry/Mole Fraction Calculator/MoleFractionCalculator';
import MoleFractionCalculatorAbout from '../tools/chemistry/Mole Fraction Calculator/MoleFractionCalculatorAbout';
import { molefractioncalculatorFAQs } from '../tools/chemistry/Mole Fraction Calculator/molefractioncalculatorFaqs';
import NormalityCalculator from '../tools/chemistry/Normality Calculator/NormalityCalculator';
import NormalityCalculatorAbout from '../tools/chemistry/Normality Calculator/NormalityCalculatorAbout';
import { normalitycalculatorFAQs } from '../tools/chemistry/Normality Calculator/normalitycalculatorFaqs';
import PpmToMolarityCalculator from '../tools/chemistry/PPM to Molarity Calculator/PpmToMolarityCalculator';
import PpmToMolarityCalculatorAbout from '../tools/chemistry/PPM to Molarity Calculator/PpmToMolarityCalculatorAbout';
import { ppmtomolaritycalculatorFAQs } from '../tools/chemistry/PPM to Molarity Calculator/ppmtomolaritycalculatorFaqs';
import ActivityCoefficientCalculator from '../tools/chemistry/Activity Coefficient Calculator/ActivityCoefficientCalculator';
import ActivityCoefficientCalculatorAbout from '../tools/chemistry/Activity Coefficient Calculator/ActivityCoefficientCalculatorAbout';
import { activitycoefficientcalculatorFAQs } from '../tools/chemistry/Activity Coefficient Calculator/activitycoefficientcalculatorFaqs';
import AlligationCalculator from '../tools/chemistry/Alligation Calculator/AlligationCalculator';
import AlligationCalculatorAbout from '../tools/chemistry/Alligation Calculator/AlligationCalculatorAbout';
import { alligationcalculatorFAQs } from '../tools/chemistry/Alligation Calculator/alligationcalculatorFaqs';
import BleachDilutionCalculator from '../tools/chemistry/Bleach Dilution Calculator/BleachDilutionCalculator';
import BleachDilutionCalculatorAbout from '../tools/chemistry/Bleach Dilution Calculator/BleachDilutionCalculatorAbout';
import { bleachdilutioncalculatorFAQs } from '../tools/chemistry/Bleach Dilution Calculator/bleachdilutioncalculatorFaqs';
import BufferCapacityCalculator from '../tools/chemistry/Buffer Capacity Calculator/BufferCapacityCalculator';
import BufferCapacityCalculatorAbout from '../tools/chemistry/Buffer Capacity Calculator/BufferCapacityCalculatorAbout';
import { buffercapacitycalculatorFAQs } from '../tools/chemistry/Buffer Capacity Calculator/buffercapacitycalculatorFaqs';
import BufferPhCalculator from '../tools/chemistry/Buffer pH Calculator/BufferPhCalculator';
import BufferPhCalculatorAbout from '../tools/chemistry/Buffer pH Calculator/BufferPhCalculatorAbout';
import { bufferphcalculatorFAQs } from '../tools/chemistry/Buffer pH Calculator/bufferphcalculatorFaqs';
import ConcentrationCalculator from '../tools/chemistry/Concentration Calculator/ConcentrationCalculator';
import ConcentrationCalculatorAbout from '../tools/chemistry/Concentration Calculator/ConcentrationCalculatorAbout';
import { concentrationcalculatorFAQs } from '../tools/chemistry/Concentration Calculator/concentrationcalculatorFaqs';
import DilutionFactorCalculator from '../tools/chemistry/Dilution Factor Calculator/DilutionFactorCalculator';
import DilutionFactorCalculatorAbout from '../tools/chemistry/Dilution Factor Calculator/DilutionFactorCalculatorAbout';
import { dilutionfactorcalculatorFAQs } from '../tools/chemistry/Dilution Factor Calculator/dilutionfactorcalculatorFaqs';
import HendersonHasselbalchCalculator from '../tools/chemistry/Henderson Hasselbalch Calculator/HendersonHasselbalchCalculator';
import HendersonHasselbalchCalculatorAbout from '../tools/chemistry/Henderson Hasselbalch Calculator/HendersonHasselbalchCalculatorAbout';
import { hendersonhasselbalchcalculatorFAQs } from '../tools/chemistry/Henderson Hasselbalch Calculator/hendersonhasselbalchcalculatorFaqs';
import MassPercentCalculator from '../tools/chemistry/Mass Percent Calculator/MassPercentCalculator';
import MassPercentCalculatorAbout from '../tools/chemistry/Mass Percent Calculator/MassPercentCalculatorAbout';
import { masspercentcalculatorFAQs } from '../tools/chemistry/Mass Percent Calculator/masspercentcalculatorFaqs';
import MixingRatioCalculator from '../tools/chemistry/Mixing Ratio Calculator/MixingRatioCalculator';
import MixingRatioCalculatorAbout from '../tools/chemistry/Mixing Ratio Calculator/MixingRatioCalculatorAbout';
import { mixingratiocalculatorFAQs } from '../tools/chemistry/Mixing Ratio Calculator/mixingratiocalculatorFaqs';
import NeutralizationCalculator from '../tools/chemistry/Neutralization Calculator/NeutralizationCalculator';
import NeutralizationCalculatorAbout from '../tools/chemistry/Neutralization Calculator/NeutralizationCalculatorAbout';
import { neutralizationcalculatorFAQs } from '../tools/chemistry/Neutralization Calculator/neutralizationcalculatorFaqs';
import PercentageConcentrationToMolarityCalculator from '../tools/chemistry/Percentage Concentration to Molarity Calculator/PercentageConcentrationToMolarityCalculator';
import PercentageConcentrationToMolarityCalculatorAbout from '../tools/chemistry/Percentage Concentration to Molarity Calculator/PercentageConcentrationToMolarityCalculatorAbout';
import { percentageconcentrationtomolaritycalculatorFAQs } from '../tools/chemistry/Percentage Concentration to Molarity Calculator/percentageconcentrationtomolaritycalculatorFaqs';
import PercentSolutionCalculator from '../tools/chemistry/Percent Solution Calculator/PercentSolutionCalculator';
import PercentSolutionCalculatorAbout from '../tools/chemistry/Percent Solution Calculator/PercentSolutionCalculatorAbout';
import { percentsolutioncalculatorFAQs } from '../tools/chemistry/Percent Solution Calculator/percentsolutioncalculatorFaqs';
import PhCalculator from '../tools/chemistry/PH Calculator/PhCalculator';
import PhCalculatorAbout from '../tools/chemistry/PH Calculator/PhCalculatorAbout';
import { phcalculatorFAQs } from '../tools/chemistry/PH Calculator/phcalculatorFaqs';
import RaoultsLawCalculator from '../tools/chemistry/Raoults Law Calculator/RaoultsLawCalculator';
import RaoultsLawCalculatorAbout from '../tools/chemistry/Raoults Law Calculator/RaoultsLawCalculatorAbout';
import { raoultslawcalculatorFAQs } from '../tools/chemistry/Raoults Law Calculator/raoultslawcalculatorFaqs';
import ReconstitutionCalculator from '../tools/chemistry/Reconstitution Calculator/ReconstitutionCalculator';
import ReconstitutionCalculatorAbout from '../tools/chemistry/Reconstitution Calculator/ReconstitutionCalculatorAbout';
import { reconstitutioncalculatorFAQs } from '../tools/chemistry/Reconstitution Calculator/reconstitutioncalculatorFaqs';
import SaponificationValueCalculator from '../tools/chemistry/Saponification Value Calculator/SaponificationValueCalculator';
import SaponificationValueCalculatorAbout from '../tools/chemistry/Saponification Value Calculator/SaponificationValueCalculatorAbout';
import { saponificationvaluecalculatorFAQs } from '../tools/chemistry/Saponification Value Calculator/saponificationvaluecalculatorFaqs';
import SerialDilutionCalculator from '../tools/chemistry/Serial Dilution Calculator/SerialDilutionCalculator';
import SerialDilutionCalculatorAbout from '../tools/chemistry/Serial Dilution Calculator/SerialDilutionCalculatorAbout';
import { serialdilutioncalculatorFAQs } from '../tools/chemistry/Serial Dilution Calculator/serialdilutioncalculatorFaqs';
import SolutionDilutionCalculator from '../tools/chemistry/Solution Dilution Calculator/SolutionDilutionCalculator';
import SolutionDilutionCalculatorAbout from '../tools/chemistry/Solution Dilution Calculator/SolutionDilutionCalculatorAbout';
import { solutiondilutioncalculatorFAQs } from '../tools/chemistry/Solution Dilution Calculator/solutiondilutioncalculatorFaqs';
import TdsCalculator from '../tools/chemistry/TDS Calculator/TdsCalculator';
import TdsCalculatorAbout from '../tools/chemistry/TDS Calculator/TdsCalculatorAbout';
import { tdscalculatorFAQs } from '../tools/chemistry/TDS Calculator/tdscalculatorFaqs';
import TitrationCalculator from '../tools/chemistry/Titration Calculator/TitrationCalculator';
import TitrationCalculatorAbout from '../tools/chemistry/Titration Calculator/TitrationCalculatorAbout';
import { titrationcalculatorFAQs } from '../tools/chemistry/Titration Calculator/titrationcalculatorFaqs';
import WaterHardnessCalculator from '../tools/chemistry/Water Hardness Calculator/WaterHardnessCalculator';
import WaterHardnessCalculatorAbout from '../tools/chemistry/Water Hardness Calculator/WaterHardnessCalculatorAbout';
import { waterhardnesscalculatorFAQs } from '../tools/chemistry/Water Hardness Calculator/waterhardnesscalculatorFaqs';
import ActivationEnergyCalculator from '../tools/chemistry/Activation Energy Calculator/ActivationEnergyCalculator';
import ActivationEnergyCalculatorAbout from '../tools/chemistry/Activation Energy Calculator/ActivationEnergyCalculatorAbout';
import { activationenergycalculatorFAQs } from '../tools/chemistry/Activation Energy Calculator/activationenergycalculatorFaqs';
import ActualYieldCalculator from '../tools/chemistry/Actual Yield Calculator/ActualYieldCalculator';
import ActualYieldCalculatorAbout from '../tools/chemistry/Actual Yield Calculator/ActualYieldCalculatorAbout';
import { actualyieldcalculatorFAQs } from '../tools/chemistry/Actual Yield Calculator/actualyieldcalculatorFaqs';
import ArrheniusEquationCalculator from '../tools/chemistry/Arrhenius Equation Calculator/ArrheniusEquationCalculator';
import ArrheniusEquationCalculatorAbout from '../tools/chemistry/Arrhenius Equation Calculator/ArrheniusEquationCalculatorAbout';
import { arrheniusequationcalculatorFAQs } from '../tools/chemistry/Arrhenius Equation Calculator/arrheniusequationcalculatorFaqs';
import EquilibriumConstantCalculator from '../tools/chemistry/Equilibrium Constant Calculator/EquilibriumConstantCalculator';
import EquilibriumConstantCalculatorAbout from '../tools/chemistry/Equilibrium Constant Calculator/EquilibriumConstantCalculatorAbout';
import { equilibriumconstantcalculatorFAQs } from '../tools/chemistry/Equilibrium Constant Calculator/equilibriumconstantcalculatorFaqs';
import KpCalculator from '../tools/chemistry/Kp Calculator/KpCalculator';
import KpCalculatorAbout from '../tools/chemistry/Kp Calculator/KpCalculatorAbout';
import { kpcalculatorFAQs } from '../tools/chemistry/Kp Calculator/kpcalculatorFaqs';
import MolarRatioCalculator from '../tools/chemistry/Molar Ratio Calculator/MolarRatioCalculator';
import MolarRatioCalculatorAbout from '../tools/chemistry/Molar Ratio Calculator/MolarRatioCalculatorAbout';
import { molarratiocalculatorFAQs } from '../tools/chemistry/Molar Ratio Calculator/molarratiocalculatorFaqs';
import PercentYieldCalculator from '../tools/chemistry/Percent Yield Calculator/PercentYieldCalculator';
import PercentYieldCalculatorAbout from '../tools/chemistry/Percent Yield Calculator/PercentYieldCalculatorAbout';
import { percentyieldcalculatorFAQs } from '../tools/chemistry/Percent Yield Calculator/percentyieldcalculatorFaqs';
import RateConstantCalculator from '../tools/chemistry/Rate Constant Calculator/RateConstantCalculator';
import RateConstantCalculatorAbout from '../tools/chemistry/Rate Constant Calculator/RateConstantCalculatorAbout';
import { rateconstantcalculatorFAQs } from '../tools/chemistry/Rate Constant Calculator/rateconstantcalculatorFaqs';
import ReactionQuotientCalculator from '../tools/chemistry/Reaction Quotient Calculator/ReactionQuotientCalculator';
import ReactionQuotientCalculatorAbout from '../tools/chemistry/Reaction Quotient Calculator/ReactionQuotientCalculatorAbout';
import { reactionquotientcalculatorFAQs } from '../tools/chemistry/Reaction Quotient Calculator/reactionquotientcalculatorFaqs';
import TheoreticalYieldCalculator from '../tools/chemistry/Theoretical Yield Calculator/TheoreticalYieldCalculator';
import TheoreticalYieldCalculatorAbout from '../tools/chemistry/Theoretical Yield Calculator/TheoreticalYieldCalculatorAbout';
import { theoreticalyieldcalculatorFAQs } from '../tools/chemistry/Theoretical Yield Calculator/theoreticalyieldcalculatorFaqs';
import BoilingPointCalculator from '../tools/chemistry/Boiling Point Calculator/BoilingPointCalculator';
import BoilingPointCalculatorAbout from '../tools/chemistry/Boiling Point Calculator/BoilingPointCalculatorAbout';
import { boilingpointcalculatorFAQs } from '../tools/chemistry/Boiling Point Calculator/boilingpointcalculatorFaqs';
import BoilingPointAtAltitudeCalculator from '../tools/chemistry/Boiling Point at Altitude Calculator/BoilingPointAtAltitudeCalculator';
import BoilingPointAtAltitudeCalculatorAbout from '../tools/chemistry/Boiling Point at Altitude Calculator/BoilingPointAtAltitudeCalculatorAbout';
import { boilingpointataltitudecalculatorFAQs } from '../tools/chemistry/Boiling Point at Altitude Calculator/boilingpointataltitudecalculatorFaqs';
import BoilingPointElevationCalculator from '../tools/chemistry/Boiling Point Elevation Calculator/BoilingPointElevationCalculator';
import BoilingPointElevationCalculatorAbout from '../tools/chemistry/Boiling Point Elevation Calculator/BoilingPointElevationCalculatorAbout';
import { boilingpointelevationcalculatorFAQs } from '../tools/chemistry/Boiling Point Elevation Calculator/boilingpointelevationcalculatorFaqs';
import EntropyCalculator from '../tools/chemistry/Entropy Calculator/EntropyCalculator';
import EntropyCalculatorAbout from '../tools/chemistry/Entropy Calculator/EntropyCalculatorAbout';
import { entropycalculatorFAQs } from '../tools/chemistry/Entropy Calculator/entropycalculatorFaqs';
import FreezingPointDepressionCalculator from '../tools/chemistry/Freezing Point Depression Calculator/FreezingPointDepressionCalculator';
import FreezingPointDepressionCalculatorAbout from '../tools/chemistry/Freezing Point Depression Calculator/FreezingPointDepressionCalculatorAbout';
import { freezingpointdepressioncalculatorFAQs } from '../tools/chemistry/Freezing Point Depression Calculator/freezingpointdepressioncalculatorFaqs';
import GibbsFreeEnergyCalculator from '../tools/chemistry/Gibbs Free Energy Calculator/GibbsFreeEnergyCalculator';
import GibbsFreeEnergyCalculatorAbout from '../tools/chemistry/Gibbs Free Energy Calculator/GibbsFreeEnergyCalculatorAbout';
import { gibbsfreeenergycalculatorFAQs } from '../tools/chemistry/Gibbs Free Energy Calculator/gibbsfreeenergycalculatorFaqs';
import GibbsPhaseRuleCalculator from '../tools/chemistry/Gibbs Phase Rule Calculator/GibbsPhaseRuleCalculator';
import GibbsPhaseRuleCalculatorAbout from '../tools/chemistry/Gibbs Phase Rule Calculator/GibbsPhaseRuleCalculatorAbout';
import { gibbsphaserulecalculatorFAQs } from '../tools/chemistry/Gibbs Phase Rule Calculator/gibbsphaserulecalculatorFaqs';
import HeatOfCombustionCalculator from '../tools/chemistry/Heat of Combustion Calculator/HeatOfCombustionCalculator';
import HeatOfCombustionCalculatorAbout from '../tools/chemistry/Heat of Combustion Calculator/HeatOfCombustionCalculatorAbout';
import { heatofcombustioncalculatorFAQs } from '../tools/chemistry/Heat of Combustion Calculator/heatofcombustioncalculatorFaqs';
import StpCalculatorStandardTemperaturePressure from '../tools/chemistry/STP Calculator (Standard Temperature and Pressure)/StpCalculatorStandardTemperaturePressure';
import StpCalculatorStandardTemperaturePressureAbout from '../tools/chemistry/STP Calculator (Standard Temperature and Pressure)/StpCalculatorStandardTemperaturePressureAbout';
import { stpcalculatorstandardtemperaturepressureFAQs } from '../tools/chemistry/STP Calculator (Standard Temperature and Pressure)/stpcalculatorstandardtemperaturepressureFaqs';
import VaporPressureCalculator from '../tools/chemistry/Vapor Pressure Calculator/VaporPressureCalculator';
import VaporPressureCalculatorAbout from '../tools/chemistry/Vapor Pressure Calculator/VaporPressureCalculatorAbout';
import { vaporpressurecalculatorFAQs } from '../tools/chemistry/Vapor Pressure Calculator/vaporpressurecalculatorFaqs';
import VaporPressureOfWaterCalculator from '../tools/chemistry/Vapor Pressure of Water Calculator/VaporPressureOfWaterCalculator';
import VaporPressureOfWaterCalculatorAbout from '../tools/chemistry/Vapor Pressure of Water Calculator/VaporPressureOfWaterCalculatorAbout';
import { vaporpressureofwatercalculatorFAQs } from '../tools/chemistry/Vapor Pressure of Water Calculator/vaporpressureofwatercalculatorFaqs';
import CellEmfCalculatorElectromotiveForce from '../tools/chemistry/Cell EMF Calculator/CellEmfCalculatorElectromotiveForce';
import CellEmfCalculatorElectromotiveForceAbout from '../tools/chemistry/Cell EMF Calculator/CellEmfCalculatorElectromotiveForceAbout';
import { cellemfcalculatorelectromotiveforceFAQs } from '../tools/chemistry/Cell EMF Calculator/cellemfcalculatorelectromotiveforceFaqs';
import ElectrolysisCalculator from '../tools/chemistry/Electrolysis Calculator/ElectrolysisCalculator';
import ElectrolysisCalculatorAbout from '../tools/chemistry/Electrolysis Calculator/ElectrolysisCalculatorAbout';
import { electrolysiscalculatorFAQs } from '../tools/chemistry/Electrolysis Calculator/electrolysiscalculatorFaqs';
import IonicStrengthCalculator from '../tools/chemistry/Ionic Strength Calculator/IonicStrengthCalculator';
import IonicStrengthCalculatorAbout from '../tools/chemistry/Ionic Strength Calculator/IonicStrengthCalculatorAbout';
import { ionicstrengthcalculatorFAQs } from '../tools/chemistry/Ionic Strength Calculator/ionicstrengthcalculatorFaqs';
import LatticeEnergyCalculator from '../tools/chemistry/Lattice Energy Calculator/LatticeEnergyCalculator';
import LatticeEnergyCalculatorAbout from '../tools/chemistry/Lattice Energy Calculator/LatticeEnergyCalculatorAbout';
import { latticeenergycalculatorFAQs } from '../tools/chemistry/Lattice Energy Calculator/latticeenergycalculatorFaqs';
import NernstEquationCalculator from '../tools/chemistry/Nernst Equation Calculator/NernstEquationCalculator';
import NernstEquationCalculatorAbout from '../tools/chemistry/Nernst Equation Calculator/NernstEquationCalculatorAbout';
import { nernstequationcalculatorFAQs } from '../tools/chemistry/Nernst Equation Calculator/nernstequationcalculatorFaqs';
import DiffusionCoefficientCalculator from '../tools/chemistry/Diffusion Coefficient Calculator/DiffusionCoefficientCalculator';
import DiffusionCoefficientCalculatorAbout from '../tools/chemistry/Diffusion Coefficient Calculator/DiffusionCoefficientCalculatorAbout';
import { diffusioncoefficientcalculatorFAQs } from '../tools/chemistry/Diffusion Coefficient Calculator/diffusioncoefficientcalculatorFaqs';
import RateOfEffusionCalculator from '../tools/chemistry/Rate of Effusion Calculator/RateOfEffusionCalculator';
import RateOfEffusionCalculatorAbout from '../tools/chemistry/Rate of Effusion Calculator/RateOfEffusionCalculatorAbout';
import { rateofeffusioncalculatorFAQs } from '../tools/chemistry/Rate of Effusion Calculator/rateofeffusioncalculatorFaqs';
import HalfLifeCalculator from '../tools/chemistry/Half Life Calculator/HalfLifeCalculator';
import HalfLifeCalculatorAbout from '../tools/chemistry/Half Life Calculator/HalfLifeCalculatorAbout';
import { halflifecalculatorFAQs } from '../tools/chemistry/Half Life Calculator/halflifecalculatorFaqs';
import LangmuirIsothermCalculator from '../tools/chemistry/Langmuir Isotherm Calculator/LangmuirIsothermCalculator';
import LangmuirIsothermCalculatorAbout from '../tools/chemistry/Langmuir Isotherm Calculator/LangmuirIsothermCalculatorAbout';
import { langmuirisothermcalculatorFAQs } from '../tools/chemistry/Langmuir Isotherm Calculator/langmuirisothermcalculatorFaqs';
import OsmoticPressureCalculator from '../tools/chemistry/Osmotic Pressure Calculator/OsmoticPressureCalculator';
import OsmoticPressureCalculatorAbout from '../tools/chemistry/Osmotic Pressure Calculator/OsmoticPressureCalculatorAbout';
import { osmoticpressurecalculatorFAQs } from '../tools/chemistry/Osmotic Pressure Calculator/osmoticpressurecalculatorFaqs';
import PartialPressureCalculator from '../tools/chemistry/Partial Pressure Calculator/PartialPressureCalculator';
import PartialPressureCalculatorAbout from '../tools/chemistry/Partial Pressure Calculator/PartialPressureCalculatorAbout';
import { partialpressurecalculatorFAQs } from '../tools/chemistry/Partial Pressure Calculator/partialpressurecalculatorFaqs';
import RadioactiveDecayCalculator from '../tools/chemistry/Radioactive Decay Calculator/RadioactiveDecayCalculator';
import RadioactiveDecayCalculatorAbout from '../tools/chemistry/Radioactive Decay Calculator/RadioactiveDecayCalculatorAbout';
import { radioactivedecaycalculatorFAQs } from '../tools/chemistry/Radioactive Decay Calculator/radioactivedecaycalculatorFaqs';
import TwoPhotonAbsorptionCalculator from '../tools/chemistry/Two Photon Absorption Calculator/TwoPhotonAbsorptionCalculator';
import TwoPhotonAbsorptionCalculatorAbout from '../tools/chemistry/Two Photon Absorption Calculator/TwoPhotonAbsorptionCalculatorAbout';
import { twophotonabsorptioncalculatorFAQs } from '../tools/chemistry/Two Photon Absorption Calculator/twophotonabsorptioncalculatorFaqs';
import YoungLaplaceEquationCalculator from '../tools/chemistry/Young Laplace Equation Calculator/YoungLaplaceEquationCalculator';
import YoungLaplaceEquationCalculatorAbout from '../tools/chemistry/Young Laplace Equation Calculator/YoungLaplaceEquationCalculatorAbout';
import { younglaplaceequationcalculatorFAQs } from '../tools/chemistry/Young Laplace Equation Calculator/younglaplaceequationcalculatorFaqs';
import ChemicalOxygenDemandCalculator from '../tools/chemistry/Chemical Oxygen Demand Calculator/ChemicalOxygenDemandCalculator';
import ChemicalOxygenDemandCalculatorAbout from '../tools/chemistry/Chemical Oxygen Demand Calculator/ChemicalOxygenDemandCalculatorAbout';
import { chemicaloxygendemandcalculatorFAQs } from '../tools/chemistry/Chemical Oxygen Demand Calculator/chemicaloxygendemandcalculatorFaqs';
import CombustionAnalysisCalculator from '../tools/chemistry/Combustion Analysis Calculator/CombustionAnalysisCalculator';
import CombustionAnalysisCalculatorAbout from '../tools/chemistry/Combustion Analysis Calculator/CombustionAnalysisCalculatorAbout';
import { combustionanalysiscalculatorFAQs } from '../tools/chemistry/Combustion Analysis Calculator/combustionanalysiscalculatorFaqs';
import CombustionReactionCalculator from '../tools/chemistry/Combustion Reaction Calculator/CombustionReactionCalculator';
import CombustionReactionCalculatorAbout from '../tools/chemistry/Combustion Reaction Calculator/CombustionReactionCalculatorAbout';
import { combustionreactioncalculatorFAQs } from '../tools/chemistry/Combustion Reaction Calculator/combustionreactioncalculatorFaqs';
import CrudeProteinCalculator from '../tools/chemistry/Crude Protein Calculator/CrudeProteinCalculator';
import CrudeProteinCalculatorAbout from '../tools/chemistry/Crude Protein Calculator/CrudeProteinCalculatorAbout';
import { crudeproteincalculatorFAQs } from '../tools/chemistry/Crude Protein Calculator/crudeproteincalculatorFaqs';
import DegreeOfUnsaturationCalculator from '../tools/chemistry/Degree of Unsaturation Calculator/DegreeOfUnsaturationCalculator';
import DegreeOfUnsaturationCalculatorAbout from '../tools/chemistry/Degree of Unsaturation Calculator/DegreeOfUnsaturationCalculatorAbout';
import { degreeofunsaturationcalculatorFAQs } from '../tools/chemistry/Degree of Unsaturation Calculator/degreeofunsaturationcalculatorFaqs';
import DoubleBondEquivalentCalculator from '../tools/chemistry/Double Bond Equivalent Calculator/DoubleBondEquivalentCalculator';
import DoubleBondEquivalentCalculatorAbout from '../tools/chemistry/Double Bond Equivalent Calculator/DoubleBondEquivalentCalculatorAbout';
import { doublebondequivalentcalculatorFAQs } from '../tools/chemistry/Double Bond Equivalent Calculator/doublebondequivalentcalculatorFaqs';
import LiquidEthyleneDensityCalculator from '../tools/chemistry/Liquid Ethylene Density Calculator/LiquidEthyleneDensityCalculator';
import LiquidEthyleneDensityCalculatorAbout from '../tools/chemistry/Liquid Ethylene Density Calculator/LiquidEthyleneDensityCalculatorAbout';
import { liquidethylenedensitycalculatorFAQs } from '../tools/chemistry/Liquid Ethylene Density Calculator/liquidethylenedensitycalculatorFaqs';
import RadiocarbonDatingCalculatorCarbon14 from '../tools/chemistry/Radiocarbon Dating Calculator/RadiocarbonDatingCalculatorCarbon14';
import RadiocarbonDatingCalculatorCarbon14About from '../tools/chemistry/Radiocarbon Dating Calculator/RadiocarbonDatingCalculatorCarbon14About';
import { radiocarbondatingcalculatorcarbon14FAQs } from '../tools/chemistry/Radiocarbon Dating Calculator/radiocarbondatingcalculatorcarbon14Faqs';
import CalibrationCurveCalculator from '../tools/chemistry/Calibration Curve Calculator/CalibrationCurveCalculator';
import CalibrationCurveCalculatorAbout from '../tools/chemistry/Calibration Curve Calculator/CalibrationCurveCalculatorAbout';
import { calibrationcurvecalculatorFAQs } from '../tools/chemistry/Calibration Curve Calculator/calibrationcurvecalculatorFaqs';
import EnzymeActivityCalculator from '../tools/chemistry/Enzyme Activity Calculator/EnzymeActivityCalculator';
import EnzymeActivityCalculatorAbout from '../tools/chemistry/Enzyme Activity Calculator/EnzymeActivityCalculatorAbout';
import { enzymeactivitycalculatorFAQs } from '../tools/chemistry/Enzyme Activity Calculator/enzymeactivitycalculatorFaqs';
import IsoelectricPointCalculator from '../tools/chemistry/Isoelectric Point Calculator/IsoelectricPointCalculator';
import IsoelectricPointCalculatorAbout from '../tools/chemistry/Isoelectric Point Calculator/IsoelectricPointCalculatorAbout';
import { isoelectricpointcalculatorFAQs } from '../tools/chemistry/Isoelectric Point Calculator/isoelectricpointcalculatorFaqs';
import MichaelisMentenEquationCalculator from '../tools/chemistry/Michaelis Menten Equation Calculator/MichaelisMentenEquationCalculator';
import MichaelisMentenEquationCalculatorAbout from '../tools/chemistry/Michaelis Menten Equation Calculator/MichaelisMentenEquationCalculatorAbout';
import { michaelismentenequationcalculatorFAQs } from '../tools/chemistry/Michaelis Menten Equation Calculator/michaelismentenequationcalculatorFaqs';
import ProteinSolubilityCalculator from '../tools/chemistry/Protein Solubility Calculator/ProteinSolubilityCalculator';
import ProteinSolubilityCalculatorAbout from '../tools/chemistry/Protein Solubility Calculator/ProteinSolubilityCalculatorAbout';
import { proteinsolubilitycalculatorFAQs } from '../tools/chemistry/Protein Solubility Calculator/proteinsolubilitycalculatorFaqs';
import ResuspensionCalculator from '../tools/chemistry/Resuspension Calculator/ResuspensionCalculator';
import ResuspensionCalculatorAbout from '../tools/chemistry/Resuspension Calculator/ResuspensionCalculatorAbout';
import { resuspensioncalculatorFAQs } from '../tools/chemistry/Resuspension Calculator/resuspensioncalculatorFaqs';
import BeerLambertLawCalculator from '../tools/chemistry/Beer Lambert Law Calculator/BeerLambertLawCalculator';
import BeerLambertLawCalculatorAbout from '../tools/chemistry/Beer Lambert Law Calculator/BeerLambertLawCalculatorAbout';
import { beerlambertlawcalculatorFAQs } from '../tools/chemistry/Beer Lambert Law Calculator/beerlambertlawcalculatorFaqs';
import CubicCellCalculator from '../tools/chemistry/Cubic Cell Calculator/CubicCellCalculator';
import CubicCellCalculatorAbout from '../tools/chemistry/Cubic Cell Calculator/CubicCellCalculatorAbout';
import { cubiccellcalculatorFAQs } from '../tools/chemistry/Cubic Cell Calculator/cubiccellcalculatorFaqs';
import DetentionTimeCalculator from '../tools/chemistry/Detention Time Calculator/DetentionTimeCalculator';
import DetentionTimeCalculatorAbout from '../tools/chemistry/Detention Time Calculator/DetentionTimeCalculatorAbout';
import { detentiontimecalculatorFAQs } from '../tools/chemistry/Detention Time Calculator/detentiontimecalculatorFaqs';
import HydraulicRetentionTimeCalculator from '../tools/chemistry/Hydraulic Retention Time Calculator/HydraulicRetentionTimeCalculator';
import HydraulicRetentionTimeCalculatorAbout from '../tools/chemistry/Hydraulic Retention Time Calculator/HydraulicRetentionTimeCalculatorAbout';
import { hydraulicretentiontimecalculatorFAQs } from '../tools/chemistry/Hydraulic Retention Time Calculator/hydraulicretentiontimecalculatorFaqs';
import MillerIndicesCalculator from '../tools/chemistry/Miller Indices Calculator/MillerIndicesCalculator';
import MillerIndicesCalculatorAbout from '../tools/chemistry/Miller Indices Calculator/MillerIndicesCalculatorAbout';
import { millerindicescalculatorFAQs } from '../tools/chemistry/Miller Indices Calculator/millerindicescalculatorFaqs';
import PopulationGrowthCalculator from '../tools/ecology/Population Growth Calculator/PopulationGrowthCalculator';
import PopulationGrowthCalculatorAbout from '../tools/ecology/Population Growth Calculator/PopulationGrowthCalculatorAbout';
import { populationgrowthcalculatorFAQs } from '../tools/ecology/Population Growth Calculator/populationgrowthcalculatorFaqs';
import LogisticGrowthCalculator from '../tools/ecology/Logistic Growth Calculator/LogisticGrowthCalculator';
import LogisticGrowthCalculatorAbout from '../tools/ecology/Logistic Growth Calculator/LogisticGrowthCalculatorAbout';
import { logisticgrowthcalculatorFAQs } from '../tools/ecology/Logistic Growth Calculator/logisticgrowthcalculatorFaqs';
import ExponentialGrowthCalculator from '../tools/ecology/Exponential Growth Calculator/ExponentialGrowthCalculator';
import ExponentialGrowthCalculatorAbout from '../tools/ecology/Exponential Growth Calculator/ExponentialGrowthCalculatorAbout';
import { exponentialgrowthcalculatorFAQs } from '../tools/ecology/Exponential Growth Calculator/exponentialgrowthcalculatorFaqs';
import PopulationDensityCalculator from '../tools/ecology/Population Density Calculator/PopulationDensityCalculator';
import PopulationDensityCalculatorAbout from '../tools/ecology/Population Density Calculator/PopulationDensityCalculatorAbout';
import { populationdensitycalculatorFAQs } from '../tools/ecology/Population Density Calculator/populationdensitycalculatorFaqs';
import DemographicTransitionCalculator from '../tools/ecology/Demographic Transition Calculator/DemographicTransitionCalculator';
import DemographicTransitionCalculatorAbout from '../tools/ecology/Demographic Transition Calculator/DemographicTransitionCalculatorAbout';
import { demographictransitioncalculatorFAQs } from '../tools/ecology/Demographic Transition Calculator/demographictransitioncalculatorFaqs';
import LifeTableCalculator from '../tools/ecology/Life Table Calculator/LifeTableCalculator';
import LifeTableCalculatorAbout from '../tools/ecology/Life Table Calculator/LifeTableCalculatorAbout';
import { lifetablecalculatorFAQs } from '../tools/ecology/Life Table Calculator/lifetablecalculatorFaqs';
import ReproductiveRateCalculator from '../tools/ecology/Reproductive Rate Calculator/ReproductiveRateCalculator';
import ReproductiveRateCalculatorAbout from '../tools/ecology/Reproductive Rate Calculator/ReproductiveRateCalculatorAbout';
import { reproductiveratecalculatorFAQs } from '../tools/ecology/Reproductive Rate Calculator/reproductiveratecalculatorFaqs';
import MigrationImpactCalculator from '../tools/ecology/Migration Impact Calculator/MigrationImpactCalculator';
import MigrationImpactCalculatorAbout from '../tools/ecology/Migration Impact Calculator/MigrationImpactCalculatorAbout';
import { migrationimpactcalculatorFAQs } from '../tools/ecology/Migration Impact Calculator/migrationimpactcalculatorFaqs';
import FoodWebCalculator from '../tools/ecology/Food Web Calculator/FoodWebCalculator';
import FoodWebCalculatorAbout from '../tools/ecology/Food Web Calculator/FoodWebCalculatorAbout';
import { foodwebcalculatorFAQs } from '../tools/ecology/Food Web Calculator/foodwebcalculatorFaqs';
import EnergyFlowCalculator from '../tools/ecology/Energy Flow Calculator/EnergyFlowCalculator';
import EnergyFlowCalculatorAbout from '../tools/ecology/Energy Flow Calculator/EnergyFlowCalculatorAbout';
import { energyflowcalculatorFAQs } from '../tools/ecology/Energy Flow Calculator/energyflowcalculatorFaqs';
import BiomassCalculator from '../tools/ecology/Biomass Calculator/BiomassCalculator';
import BiomassCalculatorAbout from '../tools/ecology/Biomass Calculator/BiomassCalculatorAbout';
import { biomasscalculatorFAQs } from '../tools/ecology/Biomass Calculator/biomasscalculatorFaqs';
import ProductivityCalculator from '../tools/ecology/Productivity Calculator/ProductivityCalculator';
import ProductivityCalculatorAbout from '../tools/ecology/Productivity Calculator/ProductivityCalculatorAbout';
import { productivitycalculatorFAQs } from '../tools/ecology/Productivity Calculator/productivitycalculatorFaqs';
import NutrientCyclingCalculator from '../tools/ecology/Nutrient Cycling Calculator/NutrientCyclingCalculator';
import NutrientCyclingCalculatorAbout from '../tools/ecology/Nutrient Cycling Calculator/NutrientCyclingCalculatorAbout';
import { nutrientcyclingcalculatorFAQs } from '../tools/ecology/Nutrient Cycling Calculator/nutrientcyclingcalculatorFaqs';
import EcosystemResilienceCalculator from '../tools/ecology/Ecosystem Resilience Calculator/EcosystemResilienceCalculator';
import EcosystemResilienceCalculatorAbout from '../tools/ecology/Ecosystem Resilience Calculator/EcosystemResilienceCalculatorAbout';
import { ecosystemresiliencecalculatorFAQs } from '../tools/ecology/Ecosystem Resilience Calculator/ecosystemresiliencecalculatorFaqs';
import SuccessionCalculator from '../tools/ecology/Succession Calculator/SuccessionCalculator';
import SuccessionCalculatorAbout from '../tools/ecology/Succession Calculator/SuccessionCalculatorAbout';
import { successioncalculatorFAQs } from '../tools/ecology/Succession Calculator/successioncalculatorFaqs';
import EcosystemServicesCalculator from '../tools/ecology/Ecosystem Services Calculator/EcosystemServicesCalculator';
import EcosystemServicesCalculatorAbout from '../tools/ecology/Ecosystem Services Calculator/EcosystemServicesCalculatorAbout';
import { ecosystemservicescalculatorFAQs } from '../tools/ecology/Ecosystem Services Calculator/ecosystemservicescalculatorFaqs';
import HabitatFragmentationCalculator from '../tools/ecology/Habitat Fragmentation Calculator/HabitatFragmentationCalculator';
import HabitatFragmentationCalculatorAbout from '../tools/ecology/Habitat Fragmentation Calculator/HabitatFragmentationCalculatorAbout';
import { habitatfragmentationcalculatorFAQs } from '../tools/ecology/Habitat Fragmentation Calculator/habitatfragmentationcalculatorFaqs';
import EcosystemMetabolismCalculator from '../tools/ecology/Ecosystem Metabolism Calculator/EcosystemMetabolismCalculator';
import EcosystemMetabolismCalculatorAbout from '../tools/ecology/Ecosystem Metabolism Calculator/EcosystemMetabolismCalculatorAbout';
import { ecosystemmetabolismcalculatorFAQs } from '../tools/ecology/Ecosystem Metabolism Calculator/ecosystemmetabolismcalculatorFaqs';
import CarbonFootprintCalculator from '../tools/ecology/Carbon Footprint Calculator/CarbonFootprintCalculator';
import CarbonFootprintCalculatorAbout from '../tools/ecology/Carbon Footprint Calculator/CarbonFootprintCalculatorAbout';
import { carbonfootprintcalculatorFAQs } from '../tools/ecology/Carbon Footprint Calculator/carbonfootprintcalculatorFaqs';
import EcologicalFootprintCalculator from '../tools/ecology/Ecological Footprint Calculator/EcologicalFootprintCalculator';
import EcologicalFootprintCalculatorAbout from '../tools/ecology/Ecological Footprint Calculator/EcologicalFootprintCalculatorAbout';
import { ecologicalfootprintcalculatorFAQs } from '../tools/ecology/Ecological Footprint Calculator/ecologicalfootprintcalculatorFaqs';
import PollutionDispersionCalculator from '../tools/ecology/Pollution Dispersion Calculator/PollutionDispersionCalculator';
import PollutionDispersionCalculatorAbout from '../tools/ecology/Pollution Dispersion Calculator/PollutionDispersionCalculatorAbout';
import { pollutiondispersioncalculatorFAQs } from '../tools/ecology/Pollution Dispersion Calculator/pollutiondispersioncalculatorFaqs';
import BioaccumulationCalculator from '../tools/ecology/Bioaccumulation Calculator/BioaccumulationCalculator';
import BioaccumulationCalculatorAbout from '../tools/ecology/Bioaccumulation Calculator/BioaccumulationCalculatorAbout';
import { bioaccumulationcalculatorFAQs } from '../tools/ecology/Bioaccumulation Calculator/bioaccumulationcalculatorFaqs';
import ToxicityAssessmentCalculator from '../tools/ecology/Toxicity Assessment Calculator/ToxicityAssessmentCalculator';
import ToxicityAssessmentCalculatorAbout from '../tools/ecology/Toxicity Assessment Calculator/ToxicityAssessmentCalculatorAbout';
import { toxicityassessmentcalculatorFAQs } from '../tools/ecology/Toxicity Assessment Calculator/toxicityassessmentcalculatorFaqs';
import EnvironmentalImpactAssessment from '../tools/ecology/Environmental Impact Assessment/EnvironmentalImpactAssessment';
import EnvironmentalImpactAssessmentAbout from '../tools/ecology/Environmental Impact Assessment/EnvironmentalImpactAssessmentAbout';
import { environmentalimpactassessmentFAQs } from '../tools/ecology/Environmental Impact Assessment/environmentalimpactassessmentFaqs';
import NoisePollutionCalculator from '../tools/ecology/Noise Pollution Calculator/NoisePollutionCalculator';
import NoisePollutionCalculatorAbout from '../tools/ecology/Noise Pollution Calculator/NoisePollutionCalculatorAbout';
import { noisepollutioncalculatorFAQs } from '../tools/ecology/Noise Pollution Calculator/noisepollutioncalculatorFaqs';
import LightPollutionCalculator from '../tools/ecology/Light Pollution Calculator/LightPollutionCalculator';
import LightPollutionCalculatorAbout from '../tools/ecology/Light Pollution Calculator/LightPollutionCalculatorAbout';
import { lightpollutioncalculatorFAQs } from '../tools/ecology/Light Pollution Calculator/lightpollutioncalculatorFaqs';
import ThermalPollutionCalculator from '../tools/ecology/Thermal Pollution Calculator/ThermalPollutionCalculator';
import ThermalPollutionCalculatorAbout from '../tools/ecology/Thermal Pollution Calculator/ThermalPollutionCalculatorAbout';
import { thermalpollutioncalculatorFAQs } from '../tools/ecology/Thermal Pollution Calculator/thermalpollutioncalculatorFaqs';
import EnvironmentalRiskCalculator from '../tools/ecology/Environmental Risk Calculator/EnvironmentalRiskCalculator';
import EnvironmentalRiskCalculatorAbout from '../tools/ecology/Environmental Risk Calculator/EnvironmentalRiskCalculatorAbout';
import { environmentalriskcalculatorFAQs } from '../tools/ecology/Environmental Risk Calculator/environmentalriskcalculatorFaqs';
import MinimumViablePopulationCalculator from '../tools/ecology/Minimum Viable Population Calculator/MinimumViablePopulationCalculator';
import MinimumViablePopulationCalculatorAbout from '../tools/ecology/Minimum Viable Population Calculator/MinimumViablePopulationCalculatorAbout';
import { minimumviablepopulationcalculatorFAQs } from '../tools/ecology/Minimum Viable Population Calculator/minimumviablepopulationcalculatorFaqs';
import ProtectedAreaCalculator from '../tools/ecology/Protected Area Calculator/ProtectedAreaCalculator';
import ProtectedAreaCalculatorAbout from '../tools/ecology/Protected Area Calculator/ProtectedAreaCalculatorAbout';
import { protectedareacalculatorFAQs } from '../tools/ecology/Protected Area Calculator/protectedareacalculatorFaqs';
import CorridorDesignCalculator from '../tools/ecology/Corridor Design Calculator/CorridorDesignCalculator';
import CorridorDesignCalculatorAbout from '../tools/ecology/Corridor Design Calculator/CorridorDesignCalculatorAbout';
import { corridordesigncalculatorFAQs } from '../tools/ecology/Corridor Design Calculator/corridordesigncalculatorFaqs';
import ExtinctionRiskCalculator from '../tools/ecology/Extinction Risk Calculator/ExtinctionRiskCalculator';
import ExtinctionRiskCalculatorAbout from '../tools/ecology/Extinction Risk Calculator/ExtinctionRiskCalculatorAbout';
import { extinctionriskcalculatorFAQs } from '../tools/ecology/Extinction Risk Calculator/extinctionriskcalculatorFaqs';
import HabitatSuitabilityCalculator from '../tools/ecology/Habitat Suitability Calculator/HabitatSuitabilityCalculator';
import HabitatSuitabilityCalculatorAbout from '../tools/ecology/Habitat Suitability Calculator/HabitatSuitabilityCalculatorAbout';
import { habitatsuitabilitycalculatorFAQs } from '../tools/ecology/Habitat Suitability Calculator/habitatsuitabilitycalculatorFaqs';
import ConservationPriorityCalculator from '../tools/ecology/Conservation Priority Calculator/ConservationPriorityCalculator';
import ConservationPriorityCalculatorAbout from '../tools/ecology/Conservation Priority Calculator/ConservationPriorityCalculatorAbout';
import { conservationprioritycalculatorFAQs } from '../tools/ecology/Conservation Priority Calculator/conservationprioritycalculatorFaqs';
import RestorationSuccessCalculator from '../tools/ecology/Restoration Success Calculator/RestorationSuccessCalculator';
import RestorationSuccessCalculatorAbout from '../tools/ecology/Restoration Success Calculator/RestorationSuccessCalculatorAbout';
import { restorationsuccesscalculatorFAQs } from '../tools/ecology/Restoration Success Calculator/restorationsuccesscalculatorFaqs';
import InvasiveSpeciesImpactCalculator from '../tools/ecology/Invasive Species Impact Calculator/InvasiveSpeciesImpactCalculator';
import InvasiveSpeciesImpactCalculatorAbout from '../tools/ecology/Invasive Species Impact Calculator/InvasiveSpeciesImpactCalculatorAbout';
import { invasivespeciesimpactcalculatorFAQs } from '../tools/ecology/Invasive Species Impact Calculator/invasivespeciesimpactcalculatorFaqs';
import ConservationGeneticsCalculator from '../tools/ecology/Conservation Genetics Calculator/ConservationGeneticsCalculator';
import ConservationGeneticsCalculatorAbout from '../tools/ecology/Conservation Genetics Calculator/ConservationGeneticsCalculatorAbout';
import { conservationgeneticscalculatorFAQs } from '../tools/ecology/Conservation Genetics Calculator/conservationgeneticscalculatorFaqs';
import EcosystemRestorationCalculator from '../tools/ecology/Ecosystem Restoration Calculator/EcosystemRestorationCalculator';
import EcosystemRestorationCalculatorAbout from '../tools/ecology/Ecosystem Restoration Calculator/EcosystemRestorationCalculatorAbout';
import { ecosystemrestorationcalculatorFAQs } from '../tools/ecology/Ecosystem Restoration Calculator/ecosystemrestorationcalculatorFaqs';
import SpeciesRichnessCalculator from '../tools/ecology/Species Richness Calculator/SpeciesRichnessCalculator';
import SpeciesRichnessCalculatorAbout from '../tools/ecology/Species Richness Calculator/SpeciesRichnessCalculatorAbout';
import { speciesrichnesscalculatorFAQs } from '../tools/ecology/Species Richness Calculator/speciesrichnesscalculatorFaqs';
import ShannonDiversityCalculator from '../tools/ecology/Shannon Diversity Calculator/ShannonDiversityCalculator';
import ShannonDiversityCalculatorAbout from '../tools/ecology/Shannon Diversity Calculator/ShannonDiversityCalculatorAbout';
import { shannondiversitycalculatorFAQs } from '../tools/ecology/Shannon Diversity Calculator/shannondiversitycalculatorFaqs';
import SimpsonDiversityCalculator from '../tools/ecology/Simpson Diversity Calculator/SimpsonDiversityCalculator';
import SimpsonDiversityCalculatorAbout from '../tools/ecology/Simpson Diversity Calculator/SimpsonDiversityCalculatorAbout';
import { simpsondiversitycalculatorFAQs } from '../tools/ecology/Simpson Diversity Calculator/simpsondiversitycalculatorFaqs';
import BetaDiversityCalculator from '../tools/ecology/Beta Diversity Calculator/BetaDiversityCalculator';
import BetaDiversityCalculatorAbout from '../tools/ecology/Beta Diversity Calculator/BetaDiversityCalculatorAbout';
import { betadiversitycalculatorFAQs } from '../tools/ecology/Beta Diversity Calculator/betadiversitycalculatorFaqs';
import SpeciesAbundanceCalculator from '../tools/ecology/Species Abundance Calculator/SpeciesAbundanceCalculator';
import SpeciesAbundanceCalculatorAbout from '../tools/ecology/Species Abundance Calculator/SpeciesAbundanceCalculatorAbout';
import { speciesabundancecalculatorFAQs } from '../tools/ecology/Species Abundance Calculator/speciesabundancecalculatorFaqs';
import BiodiversityHotspotCalculator from '../tools/ecology/Biodiversity Hotspot Calculator/BiodiversityHotspotCalculator';
import BiodiversityHotspotCalculatorAbout from '../tools/ecology/Biodiversity Hotspot Calculator/BiodiversityHotspotCalculatorAbout';
import { biodiversityhotspotcalculatorFAQs } from '../tools/ecology/Biodiversity Hotspot Calculator/biodiversityhotspotcalculatorFaqs';
import EndemismCalculator from '../tools/ecology/Endemism Calculator/EndemismCalculator';
import EndemismCalculatorAbout from '../tools/ecology/Endemism Calculator/EndemismCalculatorAbout';
import { endemismcalculatorFAQs } from '../tools/ecology/Endemism Calculator/endemismcalculatorFaqs';
import PhylogeneticDiversityCalculator from '../tools/ecology/Phylogenetic Diversity Calculator/PhylogeneticDiversityCalculator';
import PhylogeneticDiversityCalculatorAbout from '../tools/ecology/Phylogenetic Diversity Calculator/PhylogeneticDiversityCalculatorAbout';
import { phylogeneticdiversitycalculatorFAQs } from '../tools/ecology/Phylogenetic Diversity Calculator/phylogeneticdiversitycalculatorFaqs';
import FunctionalDiversityCalculator from '../tools/ecology/Functional Diversity Calculator/FunctionalDiversityCalculator';
import FunctionalDiversityCalculatorAbout from '../tools/ecology/Functional Diversity Calculator/FunctionalDiversityCalculatorAbout';
import { functionaldiversitycalculatorFAQs } from '../tools/ecology/Functional Diversity Calculator/functionaldiversitycalculatorFaqs';
import BiodiversityLossCalculator from '../tools/ecology/Biodiversity Loss Calculator/BiodiversityLossCalculator';
import BiodiversityLossCalculatorAbout from '../tools/ecology/Biodiversity Loss Calculator/BiodiversityLossCalculatorAbout';
import { biodiversitylosscalculatorFAQs } from '../tools/ecology/Biodiversity Loss Calculator/biodiversitylosscalculatorFaqs';
import ClimateChangeImpactCalculator from '../tools/ecology/Climate Change Impact Calculator/ClimateChangeImpactCalculator';
import ClimateChangeImpactCalculatorAbout from '../tools/ecology/Climate Change Impact Calculator/ClimateChangeImpactCalculatorAbout';
import { climatechangeimpactcalculatorFAQs } from '../tools/ecology/Climate Change Impact Calculator/climatechangeimpactcalculatorFaqs';
import CarbonSequestrationCalculator from '../tools/ecology/Carbon Sequestration Calculator/CarbonSequestrationCalculator';
import CarbonSequestrationCalculatorAbout from '../tools/ecology/Carbon Sequestration Calculator/CarbonSequestrationCalculatorAbout';
import { carbonsequestrationcalculatorFAQs } from '../tools/ecology/Carbon Sequestration Calculator/carbonsequestrationcalculatorFaqs';
import ClimateRefugeCalculator from '../tools/ecology/Climate Refuge Calculator/ClimateRefugeCalculator';
import ClimateRefugeCalculatorAbout from '../tools/ecology/Climate Refuge Calculator/ClimateRefugeCalculatorAbout';
import { climaterefugecalculatorFAQs } from '../tools/ecology/Climate Refuge Calculator/climaterefugecalculatorFaqs';
import PhenologyCalculator from '../tools/ecology/Phenology Calculator/PhenologyCalculator';
import PhenologyCalculatorAbout from '../tools/ecology/Phenology Calculator/PhenologyCalculatorAbout';
import { phenologycalculatorFAQs } from '../tools/ecology/Phenology Calculator/phenologycalculatorFaqs';
import RangeShiftCalculator from '../tools/ecology/Range Shift Calculator/RangeShiftCalculator';
import RangeShiftCalculatorAbout from '../tools/ecology/Range Shift Calculator/RangeShiftCalculatorAbout';
import { rangeshiftcalculatorFAQs } from '../tools/ecology/Range Shift Calculator/rangeshiftcalculatorFaqs';
import ClimateVelocityCalculator from '../tools/ecology/Climate Velocity Calculator/ClimateVelocityCalculator';
import ClimateVelocityCalculatorAbout from '../tools/ecology/Climate Velocity Calculator/ClimateVelocityCalculatorAbout';
import { climatevelocitycalculatorFAQs } from '../tools/ecology/Climate Velocity Calculator/climatevelocitycalculatorFaqs';
import AdaptationCapacityCalculator from '../tools/ecology/Adaptation Capacity Calculator/AdaptationCapacityCalculator';
import AdaptationCapacityCalculatorAbout from '../tools/ecology/Adaptation Capacity Calculator/AdaptationCapacityCalculatorAbout';
import { adaptationcapacitycalculatorFAQs } from '../tools/ecology/Adaptation Capacity Calculator/adaptationcapacitycalculatorFaqs';
import ClimateStressCalculator from '../tools/ecology/Climate Stress Calculator/ClimateStressCalculator';
import ClimateStressCalculatorAbout from '../tools/ecology/Climate Stress Calculator/ClimateStressCalculatorAbout';
import { climatestresscalculatorFAQs } from '../tools/ecology/Climate Stress Calculator/climatestresscalculatorFaqs';
import MitigationPotentialCalculator from '../tools/ecology/Mitigation Potential Calculator/MitigationPotentialCalculator';
import MitigationPotentialCalculatorAbout from '../tools/ecology/Mitigation Potential Calculator/MitigationPotentialCalculatorAbout';
import { mitigationpotentialcalculatorFAQs } from '../tools/ecology/Mitigation Potential Calculator/mitigationpotentialcalculatorFaqs';
import ClimateResilienceCalculator from '../tools/ecology/Climate Resilience Calculator/ClimateResilienceCalculator';
import ClimateResilienceCalculatorAbout from '../tools/ecology/Climate Resilience Calculator/ClimateResilienceCalculatorAbout';
import { climateresiliencecalculatorFAQs } from '../tools/ecology/Climate Resilience Calculator/climateresiliencecalculatorFaqs';
import WaterQualityIndexCalculator from '../tools/ecology/Water Quality Index Calculator/WaterQualityIndexCalculator';
import WaterQualityIndexCalculatorAbout from '../tools/ecology/Water Quality Index Calculator/WaterQualityIndexCalculatorAbout';
import { waterqualityindexcalculatorFAQs } from '../tools/ecology/Water Quality Index Calculator/waterqualityindexcalculatorFaqs';
import DissolvedOxygenCalculator from '../tools/ecology/Dissolved Oxygen Calculator/DissolvedOxygenCalculator';
import DissolvedOxygenCalculatorAbout from '../tools/ecology/Dissolved Oxygen Calculator/DissolvedOxygenCalculatorAbout';
import { dissolvedoxygencalculatorFAQs } from '../tools/ecology/Dissolved Oxygen Calculator/dissolvedoxygencalculatorFaqs';
import EutrophicationCalculator from '../tools/ecology/Eutrophication Calculator/EutrophicationCalculator';
import EutrophicationCalculatorAbout from '../tools/ecology/Eutrophication Calculator/EutrophicationCalculatorAbout';
import { eutrophicationcalculatorFAQs } from '../tools/ecology/Eutrophication Calculator/eutrophicationcalculatorFaqs';
import StreamHealthCalculator from '../tools/ecology/Stream Health Calculator/StreamHealthCalculator';
import StreamHealthCalculatorAbout from '../tools/ecology/Stream Health Calculator/StreamHealthCalculatorAbout';
import { streamhealthcalculatorFAQs } from '../tools/ecology/Stream Health Calculator/streamhealthcalculatorFaqs';
import WetlandFunctionCalculator from '../tools/ecology/Wetland Function Calculator/WetlandFunctionCalculator';
import WetlandFunctionCalculatorAbout from '../tools/ecology/Wetland Function Calculator/WetlandFunctionCalculatorAbout';
import { wetlandfunctioncalculatorFAQs } from '../tools/ecology/Wetland Function Calculator/wetlandfunctioncalculatorFaqs';
import AquaticToxicityCalculator from '../tools/ecology/Aquatic Toxicity Calculator/AquaticToxicityCalculator';
import AquaticToxicityCalculatorAbout from '../tools/ecology/Aquatic Toxicity Calculator/AquaticToxicityCalculatorAbout';
import { aquatictoxicitycalculatorFAQs } from '../tools/ecology/Aquatic Toxicity Calculator/aquatictoxicitycalculatorFaqs';
import WaterFlowCalculator from '../tools/ecology/Water Flow Calculator/WaterFlowCalculator';
import WaterFlowCalculatorAbout from '../tools/ecology/Water Flow Calculator/WaterFlowCalculatorAbout';
import { waterflowcalculatorFAQs } from '../tools/ecology/Water Flow Calculator/waterflowcalculatorFaqs';
import SedimentTransportCalculator from '../tools/ecology/Sediment Transport Calculator/SedimentTransportCalculator';
import SedimentTransportCalculatorAbout from '../tools/ecology/Sediment Transport Calculator/SedimentTransportCalculatorAbout';
import { sedimenttransportcalculatorFAQs } from '../tools/ecology/Sediment Transport Calculator/sedimenttransportcalculatorFaqs';
import RiparianBufferCalculator from '../tools/ecology/Riparian Buffer Calculator/RiparianBufferCalculator';
import RiparianBufferCalculatorAbout from '../tools/ecology/Riparian Buffer Calculator/RiparianBufferCalculatorAbout';
import { riparianbuffercalculatorFAQs } from '../tools/ecology/Riparian Buffer Calculator/riparianbuffercalculatorFaqs';
import WaterStressCalculator from '../tools/ecology/Water Stress Calculator/WaterStressCalculator';
import WaterStressCalculatorAbout from '../tools/ecology/Water Stress Calculator/WaterStressCalculatorAbout';
import { waterstresscalculatorFAQs } from '../tools/ecology/Water Stress Calculator/waterstresscalculatorFaqs';
import SoilHealthIndexCalculator from '../tools/ecology/Soil Health Index Calculator/SoilHealthIndexCalculator';
import SoilHealthIndexCalculatorAbout from '../tools/ecology/Soil Health Index Calculator/SoilHealthIndexCalculatorAbout';
import { soilhealthindexcalculatorFAQs } from '../tools/ecology/Soil Health Index Calculator/soilhealthindexcalculatorFaqs';
import SoilOrganicMatterCalculator from '../tools/ecology/Soil Organic Matter Calculator/SoilOrganicMatterCalculator';
import SoilOrganicMatterCalculatorAbout from '../tools/ecology/Soil Organic Matter Calculator/SoilOrganicMatterCalculatorAbout';
import { soilorganicmattercalculatorFAQs } from '../tools/ecology/Soil Organic Matter Calculator/soilorganicmattercalculatorFaqs';
import NutrientCyclingCalculator from '../tools/ecology/Nutrient Cycling Calculator/NutrientCyclingCalculator';
import NutrientCyclingCalculatorAbout from '../tools/ecology/Nutrient Cycling Calculator/NutrientCyclingCalculatorAbout';
import { nutrientcyclingcalculatorFAQs } from '../tools/ecology/Nutrient Cycling Calculator/nutrientcyclingcalculatorFaqs';
import SoilErosionCalculator from '../tools/ecology/Soil Erosion Calculator/SoilErosionCalculator';
import SoilErosionCalculatorAbout from '../tools/ecology/Soil Erosion Calculator/SoilErosionCalculatorAbout';
import { soilerosioncalculatorFAQs } from '../tools/ecology/Soil Erosion Calculator/soilerosioncalculatorFaqs';
import SoilCompactionCalculator from '../tools/ecology/Soil Compaction Calculator/SoilCompactionCalculator';
import SoilCompactionCalculatorAbout from '../tools/ecology/Soil Compaction Calculator/SoilCompactionCalculatorAbout';
import { soilcompactioncalculatorFAQs } from '../tools/ecology/Soil Compaction Calculator/soilcompactioncalculatorFaqs';
import SoilMoistureCalculator from '../tools/ecology/Soil Moisture Calculator/SoilMoistureCalculator';
import SoilMoistureCalculatorAbout from '../tools/ecology/Soil Moisture Calculator/SoilMoistureCalculatorAbout';
import { soilmoisturecalculatorFAQs } from '../tools/ecology/Soil Moisture Calculator/soilmoisturecalculatorFaqs';
import SoilPhCalculator from '../tools/ecology/Soil pH Calculator/SoilPhCalculator';
import SoilPhCalculatorAbout from '../tools/ecology/Soil pH Calculator/SoilPhCalculatorAbout';
import { soilphcalculatorFAQs } from '../tools/ecology/Soil pH Calculator/soilphcalculatorFaqs';
import SoilMicrobialActivityCalculator from '../tools/ecology/Soil Microbial Activity Calculator/SoilMicrobialActivityCalculator';
import SoilMicrobialActivityCalculatorAbout from '../tools/ecology/Soil Microbial Activity Calculator/SoilMicrobialActivityCalculatorAbout';
import { soilmicrobialactivitycalculatorFAQs } from '../tools/ecology/Soil Microbial Activity Calculator/soilmicrobialactivitycalculatorFaqs';
import SoilStructureCalculator from '../tools/ecology/Soil Structure Calculator/SoilStructureCalculator';
import SoilStructureCalculatorAbout from '../tools/ecology/Soil Structure Calculator/SoilStructureCalculatorAbout';
import { soilstructurecalculatorFAQs } from '../tools/ecology/Soil Structure Calculator/soilstructurecalculatorFaqs';
import SoilDegradationCalculator from '../tools/ecology/Soil Degradation Calculator/SoilDegradationCalculator';
import SoilDegradationCalculatorAbout from '../tools/ecology/Soil Degradation Calculator/SoilDegradationCalculatorAbout';
import { soildegradationcalculatorFAQs } from '../tools/ecology/Soil Degradation Calculator/soildegradationcalculatorFaqs';
import WasteGenerationCalculator from '../tools/ecology/Waste Generation Calculator/WasteGenerationCalculator';
import WasteGenerationCalculatorAbout from '../tools/ecology/Waste Generation Calculator/WasteGenerationCalculatorAbout';
import { wastegenerationcalculatorFAQs } from '../tools/ecology/Waste Generation Calculator/wastegenerationcalculatorFaqs';
import WasteReductionCalculator from '../tools/ecology/Waste Reduction Calculator/WasteReductionCalculator';
import WasteReductionCalculatorAbout from '../tools/ecology/Waste Reduction Calculator/WasteReductionCalculatorAbout';
import { wastereductioncalculatorFAQs } from '../tools/ecology/Waste Reduction Calculator/wastereductioncalculatorFaqs';
import RecyclingEfficiencyCalculator from '../tools/ecology/Recycling Efficiency Calculator/RecyclingEfficiencyCalculator';
import RecyclingEfficiencyCalculatorAbout from '../tools/ecology/Recycling Efficiency Calculator/RecyclingEfficiencyCalculatorAbout';
import { recyclingefficiencycalculatorFAQs } from '../tools/ecology/Recycling Efficiency Calculator/recyclingefficiencycalculatorFaqs';
import CompostingCalculator from '../tools/ecology/Composting Calculator/CompostingCalculator';
import CompostingCalculatorAbout from '../tools/ecology/Composting Calculator/CompostingCalculatorAbout';
import { compostingcalculatorFAQs } from '../tools/ecology/Composting Calculator/compostingcalculatorFaqs';
import LandfillImpactCalculator from '../tools/ecology/Landfill Impact Calculator/LandfillImpactCalculator';
import LandfillImpactCalculatorAbout from '../tools/ecology/Landfill Impact Calculator/LandfillImpactCalculatorAbout';
import { landfillimpactcalculatorFAQs } from '../tools/ecology/Landfill Impact Calculator/landfillimpactcalculatorFaqs';
import WasteToEnergyCalculator from '../tools/ecology/Waste To Energy Calculator/WasteToEnergyCalculator';
import WasteToEnergyCalculatorAbout from '../tools/ecology/Waste To Energy Calculator/WasteToEnergyCalculatorAbout';
import { wastetoenergycalculatorFAQs } from '../tools/ecology/Waste To Energy Calculator/wastetoenergycalculatorFaqs';
import CircularEconomyCalculator from '../tools/ecology/Circular Economy Calculator/CircularEconomyCalculator';
import CircularEconomyCalculatorAbout from '../tools/ecology/Circular Economy Calculator/CircularEconomyCalculatorAbout';
import { circulareconomycalculatorFAQs } from '../tools/ecology/Circular Economy Calculator/circulareconomycalculatorFaqs';
import WasteFootprintCalculator from '../tools/ecology/Waste Footprint Calculator/WasteFootprintCalculator';
import WasteFootprintCalculatorAbout from '../tools/ecology/Waste Footprint Calculator/WasteFootprintCalculatorAbout';
import { wastefootprintcalculatorFAQs } from '../tools/ecology/Waste Footprint Calculator/wastefootprintcalculatorFaqs';
import WasteHierarchyCalculator from '../tools/ecology/Waste Hierarchy Calculator/WasteHierarchyCalculator';
import WasteHierarchyCalculatorAbout from '../tools/ecology/Waste Hierarchy Calculator/WasteHierarchyCalculatorAbout';
import { wastehierarchycalculatorFAQs } from '../tools/ecology/Waste Hierarchy Calculator/wastehierarchycalculatorFaqs';
import WastePreventionCalculator from '../tools/ecology/Waste Prevention Calculator/WastePreventionCalculator';
import WastePreventionCalculatorAbout from '../tools/ecology/Waste Prevention Calculator/WastePreventionCalculatorAbout';
import { wastepreventioncalculatorFAQs } from '../tools/ecology/Waste Prevention Calculator/wastepreventioncalculatorFaqs';
import EnergyEfficiencyCalculator from '../tools/ecology/Energy Efficiency Calculator/EnergyEfficiencyCalculator';
import EnergyEfficiencyCalculatorAbout from '../tools/ecology/Energy Efficiency Calculator/EnergyEfficiencyCalculatorAbout';
import { energyefficiencycalculatorFAQs } from '../tools/ecology/Energy Efficiency Calculator/energyefficiencycalculatorFaqs';
import RenewableEnergyPotentialCalculator from '../tools/ecology/Renewable Energy Potential Calculator/RenewableEnergyPotentialCalculator';
import RenewableEnergyPotentialCalculatorAbout from '../tools/ecology/Renewable Energy Potential Calculator/RenewableEnergyPotentialCalculatorAbout';
import { renewableenergypotentialcalculatorFAQs } from '../tools/ecology/Renewable Energy Potential Calculator/renewableenergypotentialcalculatorFaqs';
import EnergyFootprintCalculator from '../tools/ecology/Energy Footprint Calculator/EnergyFootprintCalculator';
import EnergyFootprintCalculatorAbout from '../tools/ecology/Energy Footprint Calculator/EnergyFootprintCalculatorAbout';
import { energyfootprintcalculatorFAQs } from '../tools/ecology/Energy Footprint Calculator/energyfootprintcalculatorFaqs';
import BioenergyCalculator from '../tools/ecology/Bioenergy Calculator/BioenergyCalculator';
import BioenergyCalculatorAbout from '../tools/ecology/Bioenergy Calculator/BioenergyCalculatorAbout';
import { bioenergycalculatorFAQs } from '../tools/ecology/Bioenergy Calculator/bioenergycalculatorFaqs';
import EnergyStorageCalculator from '../tools/ecology/Energy Storage Calculator/EnergyStorageCalculator';
import EnergyStorageCalculatorAbout from '../tools/ecology/Energy Storage Calculator/EnergyStorageCalculatorAbout';
import { energystoragecalculatorFAQs } from '../tools/ecology/Energy Storage Calculator/energystoragecalculatorFaqs';
import EnergyTransportCalculator from '../tools/ecology/Energy Transport Calculator/EnergyTransportCalculator';
import EnergyTransportCalculatorAbout from '../tools/ecology/Energy Transport Calculator/EnergyTransportCalculatorAbout';
import { energytransportcalculatorFAQs } from '../tools/ecology/Energy Transport Calculator/energytransportcalculatorFaqs';
import EnergyDemandCalculator from '../tools/ecology/Energy Demand Calculator/EnergyDemandCalculator';
import EnergyDemandCalculatorAbout from '../tools/ecology/Energy Demand Calculator/EnergyDemandCalculatorAbout';
import { energydemandcalculatorFAQs } from '../tools/ecology/Energy Demand Calculator/energydemandcalculatorFaqs';
import EnergyBalanceCalculator from '../tools/ecology/Energy Balance Calculator/EnergyBalanceCalculator';
import EnergyBalanceCalculatorAbout from '../tools/ecology/Energy Balance Calculator/EnergyBalanceCalculatorAbout';
import { energybalancecalculatorFAQs } from '../tools/ecology/Energy Balance Calculator/energybalancecalculatorFaqs';
import EnergyReturnCalculator from '../tools/ecology/Energy Return Calculator/EnergyReturnCalculator';
import EnergyReturnCalculatorAbout from '../tools/ecology/Energy Return Calculator/EnergyReturnCalculatorAbout';
import { energyreturncalculatorFAQs } from '../tools/ecology/Energy Return Calculator/energyreturncalculatorFaqs';
import EnergyTransitionCalculator from '../tools/ecology/Energy Transition Calculator/EnergyTransitionCalculator';
import EnergyTransitionCalculatorAbout from '../tools/ecology/Energy Transition Calculator/EnergyTransitionCalculatorAbout';
import { energytransitioncalculatorFAQs } from '../tools/ecology/Energy Transition Calculator/energytransitioncalculatorFaqs';
import AnnealingTemperatureCalculator from '../tools/biology/Annealing Temperature Calculator/AnnealingTemperatureCalculator';
import AnnealingTemperatureCalculatorAbout from '../tools/biology/Annealing Temperature Calculator/AnnealingTemperatureCalculatorAbout';
import { annealingtemperaturecalculatorFAQs } from '../tools/biology/Annealing Temperature Calculator/annealingtemperaturecalculatorFaqs';
import GenerationTimeCalculator from '../tools/biology/Generation Time Calculator/GenerationTimeCalculator';
import GenerationTimeCalculatorAbout from '../tools/biology/Generation Time Calculator/GenerationTimeCalculatorAbout';
import { generationtimecalculatorFAQs } from '../tools/biology/Generation Time Calculator/generationtimecalculatorFaqs';
import CellDilutionCalculator from '../tools/biology/Cell Dilution Calculator/CellDilutionCalculator';
import CellDilutionCalculatorAbout from '../tools/biology/Cell Dilution Calculator/CellDilutionCalculatorAbout';
import { celldilutioncalculatorFAQs } from '../tools/biology/Cell Dilution Calculator/celldilutioncalculatorFaqs';
import CellDoublingTimeCalculator from '../tools/biology/Cell Doubling Time Calculator/CellDoublingTimeCalculator';
import CellDoublingTimeCalculatorAbout from '../tools/biology/Cell Doubling Time Calculator/CellDoublingTimeCalculatorAbout';
import { celldoublingtimecalculatorFAQs } from '../tools/biology/Cell Doubling Time Calculator/celldoublingtimecalculatorFaqs';
import DnaConcentrationCalculator from '../tools/biology/DNA Concentration Calculator/DnaConcentrationCalculator';
import DnaConcentrationCalculatorAbout from '../tools/biology/DNA Concentration Calculator/DnaConcentrationCalculatorAbout';
import { dnaconcentrationcalculatorFAQs } from '../tools/biology/DNA Concentration Calculator/dnaconcentrationcalculatorFaqs';
import LigationCalculator from '../tools/biology/Ligation Calculator/LigationCalculator';
import LigationCalculatorAbout from '../tools/biology/Ligation Calculator/LigationCalculatorAbout';
import { ligationcalculatorFAQs } from '../tools/biology/Ligation Calculator/ligationcalculatorFaqs';
import LogReductionCalculator from '../tools/biology/Log Reduction Calculator/LogReductionCalculator';
import LogReductionCalculatorAbout from '../tools/biology/Log Reduction Calculator/LogReductionCalculatorAbout';
import { logreductioncalculatorFAQs } from '../tools/biology/Log Reduction Calculator/logreductioncalculatorFaqs';
import ProteinConcentrationCalculator from '../tools/biology/Protein Concentration Calculator/ProteinConcentrationCalculator';
import ProteinConcentrationCalculatorAbout from '../tools/biology/Protein Concentration Calculator/ProteinConcentrationCalculatorAbout';
import { proteinconcentrationcalculatorFAQs } from '../tools/biology/Protein Concentration Calculator/proteinconcentrationcalculatorFaqs';
import AlleleFrequencyCalculator from '../tools/biology/Allele Frequency Calculator/AlleleFrequencyCalculator';
import AlleleFrequencyCalculatorAbout from '../tools/biology/Allele Frequency Calculator/AlleleFrequencyCalculatorAbout';
import { allelefrequencycalculatorFAQs } from '../tools/biology/Allele Frequency Calculator/allelefrequencycalculatorFaqs';
import DihybridCrossCalculatorPunnettSquare from '../tools/biology/Dihybrid Cross Calculator   Punnett Square/DihybridCrossCalculatorPunnettSquare';
import DihybridCrossCalculatorPunnettSquareAbout from '../tools/biology/Dihybrid Cross Calculator   Punnett Square/DihybridCrossCalculatorPunnettSquareAbout';
import { dihybridcrosscalculatorpunnettsquareFAQs } from '../tools/biology/Dihybrid Cross Calculator   Punnett Square/dihybridcrosscalculatorpunnettsquareFaqs';
import DnaCopyNumberCalculator from '../tools/biology/DNA Copy Number Calculator/DnaCopyNumberCalculator';
import DnaCopyNumberCalculatorAbout from '../tools/biology/DNA Copy Number Calculator/DnaCopyNumberCalculatorAbout';
import { dnacopynumbercalculatorFAQs } from '../tools/biology/DNA Copy Number Calculator/dnacopynumbercalculatorFaqs';
import PunnettSquareCalculator from '../tools/biology/Punnett Square Calculator/PunnettSquareCalculator';
import PunnettSquareCalculatorAbout from '../tools/biology/Punnett Square Calculator/PunnettSquareCalculatorAbout';
import { punnettsquarecalculatorFAQs } from '../tools/biology/Punnett Square Calculator/punnettsquarecalculatorFaqs';
import QpcrEfficiencyCalculator from '../tools/biology/QPCR Efficiency Calculator/QpcrEfficiencyCalculator';
import QpcrEfficiencyCalculatorAbout from '../tools/biology/QPCR Efficiency Calculator/QpcrEfficiencyCalculatorAbout';
import { qpcrefficiencycalculatorFAQs } from '../tools/biology/QPCR Efficiency Calculator/qpcrefficiencycalculatorFaqs';
import TrihybridCrossCalculatorPunnettSquare from '../tools/biology/Trihybrid Cross Calculator   Punnett Square/TrihybridCrossCalculatorPunnettSquare';
import TrihybridCrossCalculatorPunnettSquareAbout from '../tools/biology/Trihybrid Cross Calculator   Punnett Square/TrihybridCrossCalculatorPunnettSquareAbout';
import { trihybridcrosscalculatorpunnettsquareFAQs } from '../tools/biology/Trihybrid Cross Calculator   Punnett Square/trihybridcrosscalculatorpunnettsquareFaqs';
import CatPregnancyCalculator from '../tools/biology/Cat Pregnancy Calculator/CatPregnancyCalculator';
import CatPregnancyCalculatorAbout from '../tools/biology/Cat Pregnancy Calculator/CatPregnancyCalculatorAbout';
import { catpregnancycalculatorFAQs } from '../tools/biology/Cat Pregnancy Calculator/catpregnancycalculatorFaqs';
import CowGestationCalculator from '../tools/biology/Cow Gestation Calculator/CowGestationCalculator';
import CowGestationCalculatorAbout from '../tools/biology/Cow Gestation Calculator/CowGestationCalculatorAbout';
import { cowgestationcalculatorFAQs } from '../tools/biology/Cow Gestation Calculator/cowgestationcalculatorFaqs';
import DogPregnancyCalculator from '../tools/biology/Dog Pregnancy Calculator/DogPregnancyCalculator';
import DogPregnancyCalculatorAbout from '../tools/biology/Dog Pregnancy Calculator/DogPregnancyCalculatorAbout';
import { dogpregnancycalculatorFAQs } from '../tools/biology/Dog Pregnancy Calculator/dogpregnancycalculatorFaqs';
import GoatGestationCalculator from '../tools/biology/Goat Gestation Calculator/GoatGestationCalculator';
import GoatGestationCalculatorAbout from '../tools/biology/Goat Gestation Calculator/GoatGestationCalculatorAbout';
import { goatgestationcalculatorFAQs } from '../tools/biology/Goat Gestation Calculator/goatgestationcalculatorFaqs';
import GuineaPigPregnancyCalculator from '../tools/biology/Guinea Pig Pregnancy Calculator/GuineaPigPregnancyCalculator';
import GuineaPigPregnancyCalculatorAbout from '../tools/biology/Guinea Pig Pregnancy Calculator/GuineaPigPregnancyCalculatorAbout';
import { guineapigpregnancycalculatorFAQs } from '../tools/biology/Guinea Pig Pregnancy Calculator/guineapigpregnancycalculatorFaqs';
import MareGestationCalculatorHorseGestation from '../tools/biology/Mare Gestation Calculator   Horse Gestation/MareGestationCalculatorHorseGestation';
import MareGestationCalculatorHorseGestationAbout from '../tools/biology/Mare Gestation Calculator   Horse Gestation/MareGestationCalculatorHorseGestationAbout';
import { maregestationcalculatorhorsegestationFAQs } from '../tools/biology/Mare Gestation Calculator   Horse Gestation/maregestationcalculatorhorsegestationFaqs';
import LlamaCalculator from '../tools/biology/Llama Calculator/LlamaCalculator';
import LlamaCalculatorAbout from '../tools/biology/Llama Calculator/LlamaCalculatorAbout';
import { llamacalculatorFAQs } from '../tools/biology/Llama Calculator/llamacalculatorFaqs';
import RabbitGestationCalculator from '../tools/biology/Rabbit Gestation Calculator/RabbitGestationCalculator';
import RabbitGestationCalculatorAbout from '../tools/biology/Rabbit Gestation Calculator/RabbitGestationCalculatorAbout';
import { rabbitgestationcalculatorFAQs } from '../tools/biology/Rabbit Gestation Calculator/rabbitgestationcalculatorFaqs';
import SheepGestationCalculator from '../tools/biology/Sheep Gestation Calculator/SheepGestationCalculator';
import SheepGestationCalculatorAbout from '../tools/biology/Sheep Gestation Calculator/SheepGestationCalculatorAbout';
import { sheepgestationcalculatorFAQs } from '../tools/biology/Sheep Gestation Calculator/sheepgestationcalculatorFaqs';
import SwineGestationCalculator from '../tools/biology/Swine Gestation Calculator/SwineGestationCalculator';
import SwineGestationCalculatorAbout from '../tools/biology/Swine Gestation Calculator/SwineGestationCalculatorAbout';
import { swinegestationcalculatorFAQs } from '../tools/biology/Swine Gestation Calculator/swinegestationcalculatorFaqs';
import BenadrylDosageCalculatorForDogs from '../tools/biology/Benadryl Dosage Calculator for Dogs/BenadrylDosageCalculatorForDogs';
import BenadrylDosageCalculatorForDogsAbout from '../tools/biology/Benadryl Dosage Calculator for Dogs/BenadrylDosageCalculatorForDogsAbout';
import { benadryldosagecalculatorfordogsFAQs } from '../tools/biology/Benadryl Dosage Calculator for Dogs/benadryldosagecalculatorfordogsFaqs';
import CephalexinForDogsDosageCalculator from '../tools/biology/Cephalexin For Dogs Dosage Calculator/CephalexinForDogsDosageCalculator';
import CephalexinForDogsDosageCalculatorAbout from '../tools/biology/Cephalexin For Dogs Dosage Calculator/CephalexinForDogsDosageCalculatorAbout';
import { cephalexinfordogsdosagecalculatorFAQs } from '../tools/biology/Cephalexin For Dogs Dosage Calculator/cephalexinfordogsdosagecalculatorFaqs';
import CostOfOwningADogCalculator from '../tools/biology/Cost of Owning a Dog Calculator/CostOfOwningADogCalculator';
import CostOfOwningADogCalculatorAbout from '../tools/biology/Cost of Owning a Dog Calculator/CostOfOwningADogCalculatorAbout';
import { costofowningadogcalculatorFAQs } from '../tools/biology/Cost of Owning a Dog Calculator/costofowningadogcalculatorFaqs';
import DogAgeCalculator from '../tools/biology/Dog Age Calculator/DogAgeCalculator';
import DogAgeCalculatorAbout from '../tools/biology/Dog Age Calculator/DogAgeCalculatorAbout';
import { dogagecalculatorFAQs } from '../tools/biology/Dog Age Calculator/dogagecalculatorFaqs';
import DogBmiCalculator from '../tools/biology/Dog BMI Calculator/DogBmiCalculator';
import DogBmiCalculatorAbout from '../tools/biology/Dog BMI Calculator/DogBmiCalculatorAbout';
import { dogbmicalculatorFAQs } from '../tools/biology/Dog BMI Calculator/dogbmicalculatorFaqs';
import DogNutritionCalculator from '../tools/biology/Dog Nutrition Calculator/DogNutritionCalculator';
import DogNutritionCalculatorAbout from '../tools/biology/Dog Nutrition Calculator/DogNutritionCalculatorAbout';
import { dognutritioncalculatorFAQs } from '../tools/biology/Dog Nutrition Calculator/dognutritioncalculatorFaqs';
import DogChocolateToxicityCalculator from '../tools/biology/Dog Chocolate Toxicity Calculator/DogChocolateToxicityCalculator';
import DogChocolateToxicityCalculatorAbout from '../tools/biology/Dog Chocolate Toxicity Calculator/DogChocolateToxicityCalculatorAbout';
import { dogchocolatetoxicitycalculatorFAQs } from '../tools/biology/Dog Chocolate Toxicity Calculator/dogchocolatetoxicitycalculatorFaqs';
import DogCrateSizeCalculator from '../tools/biology/Dog Crate Size Calculator/DogCrateSizeCalculator';
import DogCrateSizeCalculatorAbout from '../tools/biology/Dog Crate Size Calculator/DogCrateSizeCalculatorAbout';
import { dogcratesizecalculatorFAQs } from '../tools/biology/Dog Crate Size Calculator/dogcratesizecalculatorFaqs';
import DogFoodCalculator from '../tools/biology/Dog Food Calculator/DogFoodCalculator';
import DogFoodCalculatorAbout from '../tools/biology/Dog Food Calculator/DogFoodCalculatorAbout';
import { dogfoodcalculatorFAQs } from '../tools/biology/Dog Food Calculator/dogfoodcalculatorFaqs';
import DogHarnessSizeCalculator from '../tools/biology/Dog Harness Size Calculator/DogHarnessSizeCalculator';
import DogHarnessSizeCalculatorAbout from '../tools/biology/Dog Harness Size Calculator/DogHarnessSizeCalculatorAbout';
import { dogharnesssizecalculatorFAQs } from '../tools/biology/Dog Harness Size Calculator/dogharnesssizecalculatorFaqs';
import DogHeatCycleCalculator from '../tools/biology/Dog Heat Cycle Calculator/DogHeatCycleCalculator';
import DogHeatCycleCalculatorAbout from '../tools/biology/Dog Heat Cycle Calculator/DogHeatCycleCalculatorAbout';
import { dogheatcyclecalculatorFAQs } from '../tools/biology/Dog Heat Cycle Calculator/dogheatcyclecalculatorFaqs';
import DogLifeExpectancyCalculator from '../tools/biology/Dog Life Expectancy Calculator/DogLifeExpectancyCalculator';
import DogLifeExpectancyCalculatorAbout from '../tools/biology/Dog Life Expectancy Calculator/DogLifeExpectancyCalculatorAbout';
import { doglifeexpectancycalculatorFAQs } from '../tools/biology/Dog Life Expectancy Calculator/doglifeexpectancycalculatorFaqs';
import MetacamDosageCalculatorForDogs from '../tools/biology/Metacam Dosage Calculator for Dogs/MetacamDosageCalculatorForDogs';
import MetacamDosageCalculatorForDogsAbout from '../tools/biology/Metacam Dosage Calculator for Dogs/MetacamDosageCalculatorForDogsAbout';
import { metacamdosagecalculatorfordogsFAQs } from '../tools/biology/Metacam Dosage Calculator for Dogs/metacamdosagecalculatorfordogsFaqs';
import DogOnionToxicityCalculator from '../tools/biology/Dog Onion Toxicity Calculator/DogOnionToxicityCalculator';
import DogOnionToxicityCalculatorAbout from '../tools/biology/Dog Onion Toxicity Calculator/DogOnionToxicityCalculatorAbout';
import { dogoniontoxicitycalculatorFAQs } from '../tools/biology/Dog Onion Toxicity Calculator/dogoniontoxicitycalculatorFaqs';
import DogQualityOfLifeCalculator from '../tools/biology/Dog Quality of Life Calculator/DogQualityOfLifeCalculator';
import DogQualityOfLifeCalculatorAbout from '../tools/biology/Dog Quality of Life Calculator/DogQualityOfLifeCalculatorAbout';
import { dogqualityoflifecalculatorFAQs } from '../tools/biology/Dog Quality of Life Calculator/dogqualityoflifecalculatorFaqs';
import DogRaisinToxicityCalculator from '../tools/biology/Dog Raisin Toxicity Calculator/DogRaisinToxicityCalculator';
import DogRaisinToxicityCalculatorAbout from '../tools/biology/Dog Raisin Toxicity Calculator/DogRaisinToxicityCalculatorAbout';
import { dograisintoxicitycalculatorFAQs } from '../tools/biology/Dog Raisin Toxicity Calculator/dograisintoxicitycalculatorFaqs';
import DogSizeCalculator from '../tools/biology/Dog Size Calculator/DogSizeCalculator';
import DogSizeCalculatorAbout from '../tools/biology/Dog Size Calculator/DogSizeCalculatorAbout';
import { dogsizecalculatorFAQs } from '../tools/biology/Dog Size Calculator/dogsizecalculatorFaqs';
import DogWaterIntakeCalculator from '../tools/biology/Dog Water Intake Calculator/DogWaterIntakeCalculator';
import DogWaterIntakeCalculatorAbout from '../tools/biology/Dog Water Intake Calculator/DogWaterIntakeCalculatorAbout';
import { dogwaterintakecalculatorFAQs } from '../tools/biology/Dog Water Intake Calculator/dogwaterintakecalculatorFaqs';
import Omega3ForDogsCalculator from '../tools/biology/Omega 3 For Dogs Calculator/Omega3ForDogsCalculator';
import Omega3ForDogsCalculatorAbout from '../tools/biology/Omega 3 For Dogs Calculator/Omega3ForDogsCalculatorAbout';
import { omega3fordogscalculatorFAQs } from '../tools/biology/Omega 3 For Dogs Calculator/omega3fordogscalculatorFaqs';
import RawDogFoodCalculator from '../tools/biology/Raw Dog Food Calculator/RawDogFoodCalculator';
import RawDogFoodCalculatorAbout from '../tools/biology/Raw Dog Food Calculator/RawDogFoodCalculatorAbout';
import { rawdogfoodcalculatorFAQs } from '../tools/biology/Raw Dog Food Calculator/rawdogfoodcalculatorFaqs';
import TramadolForDogsCalculator from '../tools/biology/Tramadol For Dogs Calculator/TramadolForDogsCalculator';
import TramadolForDogsCalculatorAbout from '../tools/biology/Tramadol For Dogs Calculator/TramadolForDogsCalculatorAbout';
import { tramadolfordogscalculatorFAQs } from '../tools/biology/Tramadol For Dogs Calculator/tramadolfordogscalculatorFaqs';
import CatAgeCalculator from '../tools/biology/Cat Age Calculator/CatAgeCalculator';
import CatAgeCalculatorAbout from '../tools/biology/Cat Age Calculator/CatAgeCalculatorAbout';
import { catagecalculatorFAQs } from '../tools/biology/Cat Age Calculator/catagecalculatorFaqs';
import CatBenadrylDosageCalculator from '../tools/biology/Cat Benadryl Dosage Calculator/CatBenadrylDosageCalculator';
import CatBenadrylDosageCalculatorAbout from '../tools/biology/Cat Benadryl Dosage Calculator/CatBenadrylDosageCalculatorAbout';
import { catbenadryldosagecalculatorFAQs } from '../tools/biology/Cat Benadryl Dosage Calculator/catbenadryldosagecalculatorFaqs';
import CatBmiCalculator from '../tools/biology/Cat BMI Calculator/CatBmiCalculator';
import CatBmiCalculatorAbout from '../tools/biology/Cat BMI Calculator/CatBmiCalculatorAbout';
import { catbmicalculatorFAQs } from '../tools/biology/Cat BMI Calculator/catbmicalculatorFaqs';
import CatCalorieCalculator from '../tools/biology/Cat Calorie Calculator/CatCalorieCalculator';
import CatCalorieCalculatorAbout from '../tools/biology/Cat Calorie Calculator/CatCalorieCalculatorAbout';
import { catcaloriecalculatorFAQs } from '../tools/biology/Cat Calorie Calculator/catcaloriecalculatorFaqs';
import CatChocolateToxicityCalculator from '../tools/biology/Cat Chocolate Toxicity Calculator/CatChocolateToxicityCalculator';
import CatChocolateToxicityCalculatorAbout from '../tools/biology/Cat Chocolate Toxicity Calculator/CatChocolateToxicityCalculatorAbout';
import { catchocolatetoxicitycalculatorFAQs } from '../tools/biology/Cat Chocolate Toxicity Calculator/catchocolatetoxicitycalculatorFaqs';
import Catculator from '../tools/biology/Catculator/Catculator';
import CatculatorAbout from '../tools/biology/Catculator/CatculatorAbout';
import { catculatorFAQs } from '../tools/biology/Catculator/catculatorFaqs';
import CatQualityOfLifeCalculator from '../tools/biology/Cat Quality of Life Calculator/CatQualityOfLifeCalculator';
import CatQualityOfLifeCalculatorAbout from '../tools/biology/Cat Quality of Life Calculator/CatQualityOfLifeCalculatorAbout';
import { catqualityoflifecalculatorFAQs } from '../tools/biology/Cat Quality of Life Calculator/catqualityoflifecalculatorFaqs';
import CephalexinForCatsDosageCalculator from '../tools/biology/Cephalexin For Cats Dosage Calculator/CephalexinForCatsDosageCalculator';
import CephalexinForCatsDosageCalculatorAbout from '../tools/biology/Cephalexin For Cats Dosage Calculator/CephalexinForCatsDosageCalculatorAbout';
import { cephalexinforcatsdosagecalculatorFAQs } from '../tools/biology/Cephalexin For Cats Dosage Calculator/cephalexinforcatsdosagecalculatorFaqs';
import FishOilDosageCalculatorForCats from '../tools/biology/Fish Oil Dosage Calculator For Cats/FishOilDosageCalculatorForCats';
import FishOilDosageCalculatorForCatsAbout from '../tools/biology/Fish Oil Dosage Calculator For Cats/FishOilDosageCalculatorForCatsAbout';
import { fishoildosagecalculatorforcatsFAQs } from '../tools/biology/Fish Oil Dosage Calculator For Cats/fishoildosagecalculatorforcatsFaqs';
import HowBigWillMyCatGetCalculator from '../tools/biology/How Big Will My Cat Get Calculator 🐱/HowBigWillMyCatGetCalculator';
import HowBigWillMyCatGetCalculatorAbout from '../tools/biology/How Big Will My Cat Get Calculator 🐱/HowBigWillMyCatGetCalculatorAbout';
import { howbigwillmycatgetcalculatorFAQs } from '../tools/biology/How Big Will My Cat Get Calculator 🐱/howbigwillmycatgetcalculatorFaqs';
import MetacamDosageCalculatorForCats from '../tools/biology/Metacam Dosage Calculator for Cats/MetacamDosageCalculatorForCats';
import MetacamDosageCalculatorForCatsAbout from '../tools/biology/Metacam Dosage Calculator for Cats/MetacamDosageCalculatorForCatsAbout';
import { metacamdosagecalculatorforcatsFAQs } from '../tools/biology/Metacam Dosage Calculator for Cats/metacamdosagecalculatorforcatsFaqs';
import BirdAgeCalculator from '../tools/biology/Bird Age Calculator/BirdAgeCalculator';
import BirdAgeCalculatorAbout from '../tools/biology/Bird Age Calculator/BirdAgeCalculatorAbout';
import { birdagecalculatorFAQs } from '../tools/biology/Bird Age Calculator/birdagecalculatorFaqs';
import CricketsChirpingThermometer from '../tools/biology/Crickets Chirping Thermometer/CricketsChirpingThermometer';
import CricketsChirpingThermometerAbout from '../tools/biology/Crickets Chirping Thermometer/CricketsChirpingThermometerAbout';
import { cricketschirpingthermometerFAQs } from '../tools/biology/Crickets Chirping Thermometer/cricketschirpingthermometerFaqs';
import DryMatterCalculator from '../tools/biology/Dry Matter Calculator/DryMatterCalculator';
import DryMatterCalculatorAbout from '../tools/biology/Dry Matter Calculator/DryMatterCalculatorAbout';
import { drymattercalculatorFAQs } from '../tools/biology/Dry Matter Calculator/drymattercalculatorFaqs';
import GuineaPigYearsToHumanYearsCalculator from '../tools/biology/Guinea Pig Years to Human Years Calculator/GuineaPigYearsToHumanYearsCalculator';
import GuineaPigYearsToHumanYearsCalculatorAbout from '../tools/biology/Guinea Pig Years to Human Years Calculator/GuineaPigYearsToHumanYearsCalculatorAbout';
import { guineapigyearstohumanyearscalculatorFAQs } from '../tools/biology/Guinea Pig Years to Human Years Calculator/guineapigyearstohumanyearscalculatorFaqs';
import HamsterAgeCalculator from '../tools/biology/Hamster Age Calculator/HamsterAgeCalculator';
import HamsterAgeCalculatorAbout from '../tools/biology/Hamster Age Calculator/HamsterAgeCalculatorAbout';
import { hamsteragecalculatorFAQs } from '../tools/biology/Hamster Age Calculator/hamsteragecalculatorFaqs';
import HorseWeightCalculator from '../tools/biology/Horse Weight Calculator/HorseWeightCalculator';
import HorseWeightCalculatorAbout from '../tools/biology/Horse Weight Calculator/HorseWeightCalculatorAbout';
import { horseweightcalculatorFAQs } from '../tools/biology/Horse Weight Calculator/horseweightcalculatorFaqs';
import RabbitCageSizeCalculator from '../tools/biology/Rabbit Cage Size Calculator/RabbitCageSizeCalculator';
import RabbitCageSizeCalculatorAbout from '../tools/biology/Rabbit Cage Size Calculator/RabbitCageSizeCalculatorAbout';
import { rabbitcagesizecalculatorFAQs } from '../tools/biology/Rabbit Cage Size Calculator/rabbitcagesizecalculatorFaqs';
import RabbitColorCalculator from '../tools/biology/Rabbit Color Calculator/RabbitColorCalculator';
import RabbitColorCalculatorAbout from '../tools/biology/Rabbit Color Calculator/RabbitColorCalculatorAbout';
import { rabbitcolorcalculatorFAQs } from '../tools/biology/Rabbit Color Calculator/rabbitcolorcalculatorFaqs';
import RatCageCalculator from '../tools/biology/Rat Cage Calculator/RatCageCalculator';
import RatCageCalculatorAbout from '../tools/biology/Rat Cage Calculator/RatCageCalculatorAbout';
import { ratcagecalculatorFAQs } from '../tools/biology/Rat Cage Calculator/ratcagecalculatorFaqs';
import TurtleTankSizeCalculator from '../tools/biology/Turtle Tank Size Calculator/TurtleTankSizeCalculator';
import TurtleTankSizeCalculatorAbout from '../tools/biology/Turtle Tank Size Calculator/TurtleTankSizeCalculatorAbout';
import { turtletanksizecalculatorFAQs } from '../tools/biology/Turtle Tank Size Calculator/turtletanksizecalculatorFaqs';
import AnimalMortalityRateCalculator from '../tools/biology/Animal Mortality Rate Calculator/AnimalMortalityRateCalculator';
import AnimalMortalityRateCalculatorAbout from '../tools/biology/Animal Mortality Rate Calculator/AnimalMortalityRateCalculatorAbout';
import { animalmortalityratecalculatorFAQs } from '../tools/biology/Animal Mortality Rate Calculator/animalmortalityratecalculatorFaqs';
import CattlePerAcreCalculator from '../tools/biology/Cattle per Acre Calculator/CattlePerAcreCalculator';
import CattlePerAcreCalculatorAbout from '../tools/biology/Cattle per Acre Calculator/CattlePerAcreCalculatorAbout';
import { cattleperacrecalculatorFAQs } from '../tools/biology/Cattle per Acre Calculator/cattleperacrecalculatorFaqs';
import FeedConversionRatioCalculator from '../tools/biology/Feed Conversion Ratio Calculator/FeedConversionRatioCalculator';
import FeedConversionRatioCalculatorAbout from '../tools/biology/Feed Conversion Ratio Calculator/FeedConversionRatioCalculatorAbout';
import { feedconversionratiocalculatorFAQs } from '../tools/biology/Feed Conversion Ratio Calculator/feedconversionratiocalculatorFaqs';
import GrainBinCalculator from '../tools/biology/Grain Bin Calculator/GrainBinCalculator';
import GrainBinCalculatorAbout from '../tools/biology/Grain Bin Calculator/GrainBinCalculatorAbout';
import { grainbincalculatorFAQs } from '../tools/biology/Grain Bin Calculator/grainbincalculatorFaqs';
import LivestockFenceCostCalculator from '../tools/biology/Livestock Fence Cost Calculator/LivestockFenceCostCalculator';
import LivestockFenceCostCalculatorAbout from '../tools/biology/Livestock Fence Cost Calculator/LivestockFenceCostCalculatorAbout';
import { livestockfencecostcalculatorFAQs } from '../tools/biology/Livestock Fence Cost Calculator/livestockfencecostcalculatorFaqs';
import AcresPerHourCalculator from '../tools/biology/Acres Per Hour Calculator/AcresPerHourCalculator';
import AcresPerHourCalculatorAbout from '../tools/biology/Acres Per Hour Calculator/AcresPerHourCalculatorAbout';
import { acresperhourcalculatorFAQs } from '../tools/biology/Acres Per Hour Calculator/acresperhourcalculatorFaqs';
import BulbSpacingCalculator from '../tools/biology/Bulb Spacing Calculator/BulbSpacingCalculator';
import BulbSpacingCalculatorAbout from '../tools/biology/Bulb Spacing Calculator/BulbSpacingCalculatorAbout';
import { bulbspacingcalculatorFAQs } from '../tools/biology/Bulb Spacing Calculator/bulbspacingcalculatorFaqs';
import Co2GrowRoomCalculator from '../tools/biology/CO₂ Grow Room Calculator/Co2GrowRoomCalculator';
import Co2GrowRoomCalculatorAbout from '../tools/biology/CO₂ Grow Room Calculator/Co2GrowRoomCalculatorAbout';
import { co2growroomcalculatorFAQs } from '../tools/biology/CO₂ Grow Room Calculator/co2growroomcalculatorFaqs';
import CompostCalculator from '../tools/biology/Compost Calculator/CompostCalculator';
import CompostCalculatorAbout from '../tools/biology/Compost Calculator/CompostCalculatorAbout';
import { compostcalculatorFAQs } from '../tools/biology/Compost Calculator/compostcalculatorFaqs';
import CornYieldCalculator from '../tools/biology/Corn Yield Calculator/CornYieldCalculator';
import CornYieldCalculatorAbout from '../tools/biology/Corn Yield Calculator/CornYieldCalculatorAbout';
import { cornyieldcalculatorFAQs } from '../tools/biology/Corn Yield Calculator/cornyieldcalculatorFaqs';
import DailyLightIntegralCalculator from '../tools/biology/Daily Light Integral Calculator/DailyLightIntegralCalculator';
import DailyLightIntegralCalculatorAbout from '../tools/biology/Daily Light Integral Calculator/DailyLightIntegralCalculatorAbout';
import { dailylightintegralcalculatorFAQs } from '../tools/biology/Daily Light Integral Calculator/dailylightintegralcalculatorFaqs';
import FertilizerCalculator from '../tools/biology/Fertilizer Calculator/FertilizerCalculator';
import FertilizerCalculatorAbout from '../tools/biology/Fertilizer Calculator/FertilizerCalculatorAbout';
import { fertilizercalculatorFAQs } from '../tools/biology/Fertilizer Calculator/fertilizercalculatorFaqs';
import GduCalculatorGrowingDegreeUnits from '../tools/biology/GDU Calculator — Growing Degree Units/GduCalculatorGrowingDegreeUnits';
import GduCalculatorGrowingDegreeUnitsAbout from '../tools/biology/GDU Calculator — Growing Degree Units/GduCalculatorGrowingDegreeUnitsAbout';
import { gducalculatorgrowingdegreeunitsFAQs } from '../tools/biology/GDU Calculator — Growing Degree Units/gducalculatorgrowingdegreeunitsFaqs';
import GrainConversionCalculator from '../tools/biology/Grain Conversion Calculator/GrainConversionCalculator';
import GrainConversionCalculatorAbout from '../tools/biology/Grain Conversion Calculator/GrainConversionCalculatorAbout';
import { grainconversioncalculatorFAQs } from '../tools/biology/Grain Conversion Calculator/grainconversioncalculatorFaqs';
import GrassSeedCalculator from '../tools/biology/Grass Seed Calculator/GrassSeedCalculator';
import GrassSeedCalculatorAbout from '../tools/biology/Grass Seed Calculator/GrassSeedCalculatorAbout';
import { grassseedcalculatorFAQs } from '../tools/biology/Grass Seed Calculator/grassseedcalculatorFaqs';
import LawnMowingCostCalculator from '../tools/biology/Lawn Mowing Cost Calculator/LawnMowingCostCalculator';
import LawnMowingCostCalculatorAbout from '../tools/biology/Lawn Mowing Cost Calculator/LawnMowingCostCalculatorAbout';
import { lawnmowingcostcalculatorFAQs } from '../tools/biology/Lawn Mowing Cost Calculator/lawnmowingcostcalculatorFaqs';
import MulchCalculator from '../tools/biology/Mulch Calculator/MulchCalculator';
import MulchCalculatorAbout from '../tools/biology/Mulch Calculator/MulchCalculatorAbout';
import { mulchcalculatorFAQs } from '../tools/biology/Mulch Calculator/mulchcalculatorFaqs';
import PlantPopulationCalculator from '../tools/biology/Plant Population Calculator/PlantPopulationCalculator';
import PlantPopulationCalculatorAbout from '../tools/biology/Plant Population Calculator/PlantPopulationCalculatorAbout';
import { plantpopulationcalculatorFAQs } from '../tools/biology/Plant Population Calculator/plantpopulationcalculatorFaqs';
import PlantSpacingCalculator from '../tools/biology/Plant Spacing Calculator/PlantSpacingCalculator';
import PlantSpacingCalculatorAbout from '../tools/biology/Plant Spacing Calculator/PlantSpacingCalculatorAbout';
import { plantspacingcalculatorFAQs } from '../tools/biology/Plant Spacing Calculator/plantspacingcalculatorFaqs';
import PottingSoilCalculator from '../tools/biology/Potting Soil Calculator/PottingSoilCalculator';
import PottingSoilCalculatorAbout from '../tools/biology/Potting Soil Calculator/PottingSoilCalculatorAbout';
import { pottingsoilcalculatorFAQs } from '../tools/biology/Potting Soil Calculator/pottingsoilcalculatorFaqs';
import SodCalculator from '../tools/biology/Sod Calculator/SodCalculator';
import SodCalculatorAbout from '../tools/biology/Sod Calculator/SodCalculatorAbout';
import { sodcalculatorFAQs } from '../tools/biology/Sod Calculator/sodcalculatorFaqs';
import SoilCalculator from '../tools/biology/Soil Calculator/SoilCalculator';
import SoilCalculatorAbout from '../tools/biology/Soil Calculator/SoilCalculatorAbout';
import { soilcalculatorFAQs } from '../tools/biology/Soil Calculator/soilcalculatorFaqs';
import VpdCalculatorChartVaporPressureDeficit from '../tools/biology/VPD Calculator & Chart (Vapor Pressure Deficit)/VpdCalculatorChartVaporPressureDeficit';
import VpdCalculatorChartVaporPressureDeficitAbout from '../tools/biology/VPD Calculator & Chart (Vapor Pressure Deficit)/VpdCalculatorChartVaporPressureDeficitAbout';
import { vpdcalculatorchartvaporpressuredeficitFAQs } from '../tools/biology/VPD Calculator & Chart (Vapor Pressure Deficit)/vpdcalculatorchartvaporpressuredeficitFaqs';
import VegetableSeedCalculator from '../tools/biology/Vegetable Seed Calculator/VegetableSeedCalculator';
import VegetableSeedCalculatorAbout from '../tools/biology/Vegetable Seed Calculator/VegetableSeedCalculatorAbout';
import { vegetableseedcalculatorFAQs } from '../tools/biology/Vegetable Seed Calculator/vegetableseedcalculatorFaqs';
import VegetableYieldCalculator from '../tools/biology/Vegetable Yield Calculator/VegetableYieldCalculator';
import VegetableYieldCalculatorAbout from '../tools/biology/Vegetable Yield Calculator/VegetableYieldCalculatorAbout';
import { vegetableyieldcalculatorFAQs } from '../tools/biology/Vegetable Yield Calculator/vegetableyieldcalculatorFaqs';
import WaterPotentialCalculator from '../tools/biology/Water Potential Calculator/WaterPotentialCalculator';
import WaterPotentialCalculatorAbout from '../tools/biology/Water Potential Calculator/WaterPotentialCalculatorAbout';
import { waterpotentialcalculatorFAQs } from '../tools/biology/Water Potential Calculator/waterpotentialcalculatorFaqs';
import WaterSolubleFertilizerCalculator from '../tools/biology/Water Soluble Fertilizer Calculator/WaterSolubleFertilizerCalculator';
import WaterSolubleFertilizerCalculatorAbout from '../tools/biology/Water Soluble Fertilizer Calculator/WaterSolubleFertilizerCalculatorAbout';
import { watersolublefertilizercalculatorFAQs } from '../tools/biology/Water Soluble Fertilizer Calculator/watersolublefertilizercalculatorFaqs';
import BasalAreaCalculator from '../tools/biology/Basal Area Calculator/BasalAreaCalculator';
import BasalAreaCalculatorAbout from '../tools/biology/Basal Area Calculator/BasalAreaCalculatorAbout';
import { basalareacalculatorFAQs } from '../tools/biology/Basal Area Calculator/basalareacalculatorFaqs';
import TreeLeavesCalculator from '../tools/biology/Tree Leaves Calculator/TreeLeavesCalculator';
import TreeLeavesCalculatorAbout from '../tools/biology/Tree Leaves Calculator/TreeLeavesCalculatorAbout';
import { treeleavescalculatorFAQs } from '../tools/biology/Tree Leaves Calculator/treeleavescalculatorFaqs';
import TreeAgeCalculator from '../tools/biology/Tree Age Calculator/TreeAgeCalculator';
import TreeAgeCalculatorAbout from '../tools/biology/Tree Age Calculator/TreeAgeCalculatorAbout';
import { treeagecalculatorFAQs } from '../tools/biology/Tree Age Calculator/treeagecalculatorFaqs';
import TreeDiameterCalculator from '../tools/biology/Tree Diameter Calculator/TreeDiameterCalculator';
import TreeDiameterCalculatorAbout from '../tools/biology/Tree Diameter Calculator/TreeDiameterCalculatorAbout';
import { treediametercalculatorFAQs } from '../tools/biology/Tree Diameter Calculator/treediametercalculatorFaqs';
import TreeHeightCalculator from '../tools/biology/Tree Height Calculator/TreeHeightCalculator';
import TreeHeightCalculatorAbout from '../tools/biology/Tree Height Calculator/TreeHeightCalculatorAbout';
import { treeheightcalculatorFAQs } from '../tools/biology/Tree Height Calculator/treeheightcalculatorFaqs';
import TreeSpacingCalculator from '../tools/biology/Tree Spacing Calculator/TreeSpacingCalculator';
import TreeSpacingCalculatorAbout from '../tools/biology/Tree Spacing Calculator/TreeSpacingCalculatorAbout';
import { treespacingcalculatorFAQs } from '../tools/biology/Tree Spacing Calculator/treespacingcalculatorFaqs';
import TreeValueCalculator from '../tools/biology/Tree Value Calculator/TreeValueCalculator';
import TreeValueCalculatorAbout from '../tools/biology/Tree Value Calculator/TreeValueCalculatorAbout';
import { treevaluecalculatorFAQs } from '../tools/biology/Tree Value Calculator/treevaluecalculatorFaqs';
import MlvssCalculator from '../tools/biology/MLVSS Calculator/MlvssCalculator';
import MlvssCalculatorAbout from '../tools/biology/MLVSS Calculator/MlvssCalculatorAbout';
import { mlvsscalculatorFAQs } from '../tools/biology/MLVSS Calculator/mlvsscalculatorFaqs';
import PetSitterRatesCalculator from '../tools/biology/Pet Sitter Rates Calculator/PetSitterRatesCalculator';
import PetSitterRatesCalculatorAbout from '../tools/biology/Pet Sitter Rates Calculator/PetSitterRatesCalculatorAbout';
import { petsitterratescalculatorFAQs } from '../tools/biology/Pet Sitter Rates Calculator/petsitterratescalculatorFaqs';
import ProteinMolecularWeightCalculator from '../tools/biology/Protein Molecular Weight Calculator/ProteinMolecularWeightCalculator';
import ProteinMolecularWeightCalculatorAbout from '../tools/biology/Protein Molecular Weight Calculator/ProteinMolecularWeightCalculatorAbout';
import { proteinmolecularweightcalculatorFAQs } from '../tools/biology/Protein Molecular Weight Calculator/proteinmolecularweightcalculatorFaqs';
import WastewaterCalculator from '../tools/biology/Wastewater Calculator/WastewaterCalculator';
import WastewaterCalculatorAbout from '../tools/biology/Wastewater Calculator/WastewaterCalculatorAbout';
import { wastewatercalculatorFAQs } from '../tools/biology/Wastewater Calculator/wastewatercalculatorFaqs';
import TextDiffCheckerOnlineTool from '../tools/text-tools/Text Diff Checker/TextDiffCheckerOnlineTool';
import TextDiffCheckerOnlineToolAbout from '../tools/text-tools/Text Diff Checker/TextDiffCheckerOnlineToolAbout';
import { textdiffcheckeronlinetoolFAQs } from '../tools/text-tools/Text Diff Checker/textdiffcheckeronlinetoolFaqs';
import TextCaseConverter from '../tools/text-tools/Text Case Converter/TextCaseConverter';
import TextCaseConverterAbout from '../tools/text-tools/Text Case Converter/TextCaseConverterAbout';
import { textcaseconverterFAQs } from '../tools/text-tools/Text Case Converter/textcaseconverterFaqs';
import TextCounterCharacterWordLine from '../tools/text-tools/Text Counter/TextCounterCharacterWordLine';
import TextCounterCharacterWordLineAbout from '../tools/text-tools/Text Counter/TextCounterCharacterWordLineAbout';
import { textcountercharacterwordlineFAQs } from '../tools/text-tools/Text Counter/textcountercharacterwordlineFaqs';
import TextReverserOnline from '../tools/text-tools/Text Reverser/TextReverserOnline';
import TextReverserOnlineAbout from '../tools/text-tools/Text Reverser/TextReverserOnlineAbout';
import { textreverseronlineFAQs } from '../tools/text-tools/Text Reverser/textreverseronlineFaqs';
import JsonFormatterValidatorOnlineTool from '../tools/text-tools/JSON Formatter & Validator/JsonFormatterValidatorOnlineTool';
import JsonFormatterValidatorOnlineToolAbout from '../tools/text-tools/JSON Formatter & Validator/JsonFormatterValidatorOnlineToolAbout';
import { jsonformattervalidatoronlinetoolFAQs } from '../tools/text-tools/JSON Formatter & Validator/jsonformattervalidatoronlinetoolFaqs';
import XmlFormatterValidator from '../tools/text-tools/XML Formatter & Validator/XmlFormatterValidator';
import XmlFormatterValidatorAbout from '../tools/text-tools/XML Formatter & Validator/XmlFormatterValidatorAbout';
import { xmlformattervalidatorFAQs } from '../tools/text-tools/XML Formatter & Validator/xmlformattervalidatorFaqs';
import SqlFormatterBeautifier from '../tools/text-tools/SQL Formatter & Beautifier/SqlFormatterBeautifier';
import SqlFormatterBeautifierAbout from '../tools/text-tools/SQL Formatter & Beautifier/SqlFormatterBeautifierAbout';
import { sqlformatterbeautifierFAQs } from '../tools/text-tools/SQL Formatter & Beautifier/sqlformatterbeautifierFaqs';
import CssFormatterBeautifier from '../tools/text-tools/CSS Formatter & Beautifier/CssFormatterBeautifier';
import CssFormatterBeautifierAbout from '../tools/text-tools/CSS Formatter & Beautifier/CssFormatterBeautifierAbout';
import { cssformatterbeautifierFAQs } from '../tools/text-tools/CSS Formatter & Beautifier/cssformatterbeautifierFaqs';
import Base64EncoderDecoderOnline from '../tools/text-tools/Base64 Encoder/Decoder/Base64EncoderDecoderOnline';
import Base64EncoderDecoderOnlineAbout from '../tools/text-tools/Base64 Encoder/Decoder/Base64EncoderDecoderOnlineAbout';
import { base64encoderdecoderonlineFAQs } from '../tools/text-tools/Base64 Encoder/Decoder/base64encoderdecoderonlineFaqs';
import HashGeneratorMd5Sha1Sha256Online from '../tools/text-tools/Hash Generator/HashGeneratorMd5Sha1Sha256Online';
import HashGeneratorMd5Sha1Sha256OnlineAbout from '../tools/text-tools/Hash Generator/HashGeneratorMd5Sha1Sha256OnlineAbout';
import { hashgeneratormd5sha1sha256onlineFAQs } from '../tools/text-tools/Hash Generator/hashgeneratormd5sha1sha256onlineFaqs';
import UrlEncoderDecoderOnlineTool from '../tools/text-tools/URL Encoder/Decoder/UrlEncoderDecoderOnlineTool';
import UrlEncoderDecoderOnlineToolAbout from '../tools/text-tools/URL Encoder/Decoder/UrlEncoderDecoderOnlineToolAbout';
import { urlencoderdecoderonlinetoolFAQs } from '../tools/text-tools/URL Encoder/Decoder/urlencoderdecoderonlinetoolFaqs';
import JwtDebuggerOnline from '../tools/text-tools/JWT Debugger/JwtDebuggerOnline';
import JwtDebuggerOnlineAbout from '../tools/text-tools/JWT Debugger/JwtDebuggerOnlineAbout';
import { jwtdebuggeronlineFAQs } from '../tools/text-tools/JWT Debugger/jwtdebuggeronlineFaqs';
import UuidGeneratorOnlineTool from '../tools/text-tools/UUID Generator/UuidGeneratorOnlineTool';
import UuidGeneratorOnlineToolAbout from '../tools/text-tools/UUID Generator/UuidGeneratorOnlineToolAbout';
import { uuidgeneratoronlinetoolFAQs } from '../tools/text-tools/UUID Generator/uuidgeneratoronlinetoolFaqs';
import LoremIpsumGenerator from '../tools/text-tools/Lorem Ipsum Generator/LoremIpsumGenerator';
import LoremIpsumGeneratorAbout from '../tools/text-tools/Lorem Ipsum Generator/LoremIpsumGeneratorAbout';
import { loremipsumgeneratorFAQs } from '../tools/text-tools/Lorem Ipsum Generator/loremipsumgeneratorFaqs';
import PasswordGeneratorOnline from '../tools/text-tools/Password Generator/PasswordGeneratorOnline';
import PasswordGeneratorOnlineAbout from '../tools/text-tools/Password Generator/PasswordGeneratorOnlineAbout';
import { passwordgeneratoronlineFAQs } from '../tools/text-tools/Password Generator/passwordgeneratoronlineFaqs';
import RandomTextGenerator from '../tools/text-tools/Random Text Generator/RandomTextGenerator';
import RandomTextGeneratorAbout from '../tools/text-tools/Random Text Generator/RandomTextGeneratorAbout';
import { randomtextgeneratorFAQs } from '../tools/text-tools/Random Text Generator/randomtextgeneratorFaqs';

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
  "text-diff-checker-online-tool": TextDiffCheckerOnlineTool,
  "text-case-converter": TextCaseConverter,
  "text-counter-character-word-line": TextCounterCharacterWordLine,
  "text-reverser-online": TextReverserOnline,
  "json-formatter-validator-online-tool": JsonFormatterValidatorOnlineTool,
  "xml-formatter-validator": XmlFormatterValidator,
  "sql-formatter-beautifier": SqlFormatterBeautifier,
  "css-formatter-beautifier": CssFormatterBeautifier,
  "base64-encoder-decoder-online": Base64EncoderDecoderOnline,
  "hash-generator-md5-sha1-sha256-online": HashGeneratorMd5Sha1Sha256Online,
  "url-encoder-decoder-online-tool": UrlEncoderDecoderOnlineTool,
  "jwt-debugger-online": JwtDebuggerOnline,
  "uuid-generator-online-tool": UuidGeneratorOnlineTool,
  "lorem-ipsum-generator": LoremIpsumGenerator,
  "password-generator-online": PasswordGeneratorOnline,
  "random-text-generator": RandomTextGenerator,
  "annealing-temperature-calculator": AnnealingTemperatureCalculator,
  "generation-time-calculator": GenerationTimeCalculator,
  "cell-dilution-calculator": CellDilutionCalculator,
  "cell-doubling-time-calculator": CellDoublingTimeCalculator,
  "dna-concentration-calculator": DnaConcentrationCalculator,
  "ligation-calculator": LigationCalculator,
  "log-reduction-calculator": LogReductionCalculator,
  "protein-concentration-calculator": ProteinConcentrationCalculator,
  "allele-frequency-calculator": AlleleFrequencyCalculator,
  "dihybrid-cross-calculator-punnett-square": DihybridCrossCalculatorPunnettSquare,
  "dna-copy-number-calculator": DnaCopyNumberCalculator,
  "punnett-square-calculator": PunnettSquareCalculator,
  "qpcr-efficiency-calculator": QpcrEfficiencyCalculator,
  "trihybrid-cross-calculator-punnett-square": TrihybridCrossCalculatorPunnettSquare,
  "cat-pregnancy-calculator": CatPregnancyCalculator,
  "cow-gestation-calculator": CowGestationCalculator,
  "dog-pregnancy-calculator": DogPregnancyCalculator,
  "goat-gestation-calculator": GoatGestationCalculator,
  "guinea-pig-pregnancy-calculator": GuineaPigPregnancyCalculator,
  "mare-gestation-calculator-horse-gestation": MareGestationCalculatorHorseGestation,
  "llama-calculator": LlamaCalculator,
  "rabbit-gestation-calculator": RabbitGestationCalculator,
  "sheep-gestation-calculator": SheepGestationCalculator,
  "swine-gestation-calculator": SwineGestationCalculator,
  "benadryl-dosage-calculator-for-dogs": BenadrylDosageCalculatorForDogs,
  "cephalexin-for-dogs-dosage-calculator": CephalexinForDogsDosageCalculator,
  "cost-of-owning-a-dog-calculator": CostOfOwningADogCalculator,
  "dog-age-calculator": DogAgeCalculator,
  "dog-bmi-calculator": DogBmiCalculator,
  "dog-nutrition-calculator": DogNutritionCalculator,
  "dog-chocolate-toxicity-calculator": DogChocolateToxicityCalculator,
  "dog-crate-size-calculator": DogCrateSizeCalculator,
  "dog-food-calculator": DogFoodCalculator,
  "dog-harness-size-calculator": DogHarnessSizeCalculator,
  "dog-heat-cycle-calculator": DogHeatCycleCalculator,
  "dog-life-expectancy-calculator": DogLifeExpectancyCalculator,
  "metacam-dosage-calculator-for-dogs": MetacamDosageCalculatorForDogs,
  "dog-onion-toxicity-calculator": DogOnionToxicityCalculator,
  "dog-quality-of-life-calculator": DogQualityOfLifeCalculator,
  "dog-raisin-toxicity-calculator": DogRaisinToxicityCalculator,
  "dog-size-calculator": DogSizeCalculator,
  "dog-water-intake-calculator": DogWaterIntakeCalculator,
  "omega-3-for-dogs-calculator": Omega3ForDogsCalculator,
  "raw-dog-food-calculator": RawDogFoodCalculator,
  "tramadol-for-dogs-calculator": TramadolForDogsCalculator,
  "cat-age-calculator": CatAgeCalculator,
  "cat-benadryl-dosage-calculator": CatBenadrylDosageCalculator,
  "cat-bmi-calculator": CatBmiCalculator,
  "cat-calorie-calculator": CatCalorieCalculator,
  "cat-chocolate-toxicity-calculator": CatChocolateToxicityCalculator,
  "catculator": Catculator,
  "cat-quality-of-life-calculator": CatQualityOfLifeCalculator,
  "cephalexin-for-cats-dosage-calculator": CephalexinForCatsDosageCalculator,
  "fish-oil-dosage-calculator-for-cats": FishOilDosageCalculatorForCats,
  "how-big-will-my-cat-get-calculator": HowBigWillMyCatGetCalculator,
  "metacam-dosage-calculator-for-cats": MetacamDosageCalculatorForCats,
  "bird-age-calculator": BirdAgeCalculator,
  "crickets-chirping-thermometer": CricketsChirpingThermometer,
  "dry-matter-calculator": DryMatterCalculator,
  "guinea-pig-years-to-human-years-calculator": GuineaPigYearsToHumanYearsCalculator,
  "hamster-age-calculator": HamsterAgeCalculator,
  "horse-weight-calculator": HorseWeightCalculator,
  "rabbit-cage-size-calculator": RabbitCageSizeCalculator,
  "rabbit-color-calculator": RabbitColorCalculator,
  "rat-cage-calculator": RatCageCalculator,
  "turtle-tank-size-calculator": TurtleTankSizeCalculator,
  "animal-mortality-rate-calculator": AnimalMortalityRateCalculator,
  "cattle-per-acre-calculator": CattlePerAcreCalculator,
  "feed-conversion-ratio-calculator": FeedConversionRatioCalculator,
  "grain-bin-calculator": GrainBinCalculator,
  "livestock-fence-cost-calculator": LivestockFenceCostCalculator,
  "acres-per-hour-calculator": AcresPerHourCalculator,
  "bulb-spacing-calculator": BulbSpacingCalculator,
  "co2-grow-room-calculator": Co2GrowRoomCalculator,
  "compost-calculator": CompostCalculator,
  "corn-yield-calculator": CornYieldCalculator,
  "daily-light-integral-calculator": DailyLightIntegralCalculator,
  "fertilizer-calculator": FertilizerCalculator,
  "gdu-calculator-growing-degree-units": GduCalculatorGrowingDegreeUnits,
  "grain-conversion-calculator": GrainConversionCalculator,
  "grass-seed-calculator": GrassSeedCalculator,
  "lawn-mowing-cost-calculator": LawnMowingCostCalculator,
  "mulch-calculator": MulchCalculator,
  "plant-population-calculator": PlantPopulationCalculator,
  "plant-spacing-calculator": PlantSpacingCalculator,
  "potting-soil-calculator": PottingSoilCalculator,
  "sod-calculator": SodCalculator,
  "soil-calculator": SoilCalculator,
  "vpd-calculator-chart-vapor-pressure-deficit": VpdCalculatorChartVaporPressureDeficit,
  "vegetable-seed-calculator": VegetableSeedCalculator,
  "vegetable-yield-calculator": VegetableYieldCalculator,
  "water-potential-calculator": WaterPotentialCalculator,
  "water-soluble-fertilizer-calculator": WaterSolubleFertilizerCalculator,
  "basal-area-calculator": BasalAreaCalculator,
  "tree-leaves-calculator": TreeLeavesCalculator,
  "tree-age-calculator": TreeAgeCalculator,
  "tree-diameter-calculator": TreeDiameterCalculator,
  "tree-height-calculator": TreeHeightCalculator,
  "tree-spacing-calculator": TreeSpacingCalculator,
  "tree-value-calculator": TreeValueCalculator,
  "mlvss-calculator": MlvssCalculator,
  "pet-sitter-rates-calculator": PetSitterRatesCalculator,
  "protein-molecular-weight-calculator": ProteinMolecularWeightCalculator,
  "wastewater-calculator": WastewaterCalculator,
  "population-growth-calculator": PopulationGrowthCalculator,
  "logistic-growth-calculator": LogisticGrowthCalculator,
  "exponential-growth-calculator": ExponentialGrowthCalculator,
  "population-density-calculator": PopulationDensityCalculator,
  "demographic-transition-calculator": DemographicTransitionCalculator,
  "life-table-calculator": LifeTableCalculator,
  "reproductive-rate-calculator": ReproductiveRateCalculator,
  "migration-impact-calculator": MigrationImpactCalculator,
  "food-web-calculator": FoodWebCalculator,
  "energy-flow-calculator": EnergyFlowCalculator,
  "biomass-calculator": BiomassCalculator,
  "productivity-calculator": ProductivityCalculator,
  "nutrient-cycling-calculator": NutrientCyclingCalculator,
  "ecosystem-resilience-calculator": EcosystemResilienceCalculator,
  "succession-calculator": SuccessionCalculator,
  "ecosystem-services-calculator": EcosystemServicesCalculator,
  "habitat-fragmentation-calculator": HabitatFragmentationCalculator,
  "ecosystem-metabolism-calculator": EcosystemMetabolismCalculator,
  "carbon-footprint-calculator": CarbonFootprintCalculator,
  "ecological-footprint-calculator": EcologicalFootprintCalculator,
  "pollution-dispersion-calculator": PollutionDispersionCalculator,
  "bioaccumulation-calculator": BioaccumulationCalculator,
  "toxicity-assessment-calculator": ToxicityAssessmentCalculator,
  "environmental-impact-assessment": EnvironmentalImpactAssessment,
  "noise-pollution-calculator": NoisePollutionCalculator,
  "light-pollution-calculator": LightPollutionCalculator,
  "thermal-pollution-calculator": ThermalPollutionCalculator,
  "environmental-risk-calculator": EnvironmentalRiskCalculator,
  "minimum-viable-population-calculator": MinimumViablePopulationCalculator,
  "protected-area-calculator": ProtectedAreaCalculator,
  "corridor-design-calculator": CorridorDesignCalculator,
  "extinction-risk-calculator": ExtinctionRiskCalculator,
  "habitat-suitability-calculator": HabitatSuitabilityCalculator,
  "conservation-priority-calculator": ConservationPriorityCalculator,
  "restoration-success-calculator": RestorationSuccessCalculator,
  "invasive-species-impact-calculator": InvasiveSpeciesImpactCalculator,
  "conservation-genetics-calculator": ConservationGeneticsCalculator,
  "ecosystem-restoration-calculator": EcosystemRestorationCalculator,
  "species-richness-calculator": SpeciesRichnessCalculator,
  "shannon-diversity-calculator": ShannonDiversityCalculator,
  "simpson-diversity-calculator": SimpsonDiversityCalculator,
  "beta-diversity-calculator": BetaDiversityCalculator,
  "species-abundance-calculator": SpeciesAbundanceCalculator,
  "biodiversity-hotspot-calculator": BiodiversityHotspotCalculator,
  "endemism-calculator": EndemismCalculator,
  "phylogenetic-diversity-calculator": PhylogeneticDiversityCalculator,
  "functional-diversity-calculator": FunctionalDiversityCalculator,
  "biodiversity-loss-calculator": BiodiversityLossCalculator,
  "climate-change-impact-calculator": ClimateChangeImpactCalculator,
  "carbon-sequestration-calculator": CarbonSequestrationCalculator,
  "climate-refuge-calculator": ClimateRefugeCalculator,
  "phenology-calculator": PhenologyCalculator,
  "range-shift-calculator": RangeShiftCalculator,
  "climate-velocity-calculator": ClimateVelocityCalculator,
  "adaptation-capacity-calculator": AdaptationCapacityCalculator,
  "climate-stress-calculator": ClimateStressCalculator,
  "mitigation-potential-calculator": MitigationPotentialCalculator,
  "climate-resilience-calculator": ClimateResilienceCalculator,
  "water-quality-index-calculator": WaterQualityIndexCalculator,
  "dissolved-oxygen-calculator": DissolvedOxygenCalculator,
  "eutrophication-calculator": EutrophicationCalculator,
  "stream-health-calculator": StreamHealthCalculator,
  "wetland-function-calculator": WetlandFunctionCalculator,
  "aquatic-toxicity-calculator": AquaticToxicityCalculator,
  "water-flow-calculator": WaterFlowCalculator,
  "sediment-transport-calculator": SedimentTransportCalculator,
  "riparian-buffer-calculator": RiparianBufferCalculator,
  "water-stress-calculator": WaterStressCalculator,
  "soil-health-index-calculator": SoilHealthIndexCalculator,
  "soil-organic-matter-calculator": SoilOrganicMatterCalculator,
  "nutrient-cycling-calculator": NutrientCyclingCalculator,
  "soil-erosion-calculator": SoilErosionCalculator,
  "soil-compaction-calculator": SoilCompactionCalculator,
  "soil-moisture-calculator": SoilMoistureCalculator,
  "soil-ph-calculator": SoilPhCalculator,
  "soil-microbial-activity-calculator": SoilMicrobialActivityCalculator,
  "soil-structure-calculator": SoilStructureCalculator,
  "soil-degradation-calculator": SoilDegradationCalculator,
  "waste-generation-calculator": WasteGenerationCalculator,
  "waste-reduction-calculator": WasteReductionCalculator,
  "recycling-efficiency-calculator": RecyclingEfficiencyCalculator,
  "composting-calculator": CompostingCalculator,
  "landfill-impact-calculator": LandfillImpactCalculator,
  "waste-to-energy-calculator": WasteToEnergyCalculator,
  "circular-economy-calculator": CircularEconomyCalculator,
  "waste-footprint-calculator": WasteFootprintCalculator,
  "waste-hierarchy-calculator": WasteHierarchyCalculator,
  "waste-prevention-calculator": WastePreventionCalculator,
  "energy-efficiency-calculator": EnergyEfficiencyCalculator,
  "renewable-energy-potential-calculator": RenewableEnergyPotentialCalculator,
  "energy-footprint-calculator": EnergyFootprintCalculator,
  "bioenergy-calculator": BioenergyCalculator,
  "energy-storage-calculator": EnergyStorageCalculator,
  "energy-transport-calculator": EnergyTransportCalculator,
  "energy-demand-calculator": EnergyDemandCalculator,
  "energy-balance-calculator": EnergyBalanceCalculator,
  "energy-return-calculator": EnergyReturnCalculator,
  "energy-transition-calculator": EnergyTransitionCalculator,
  "atom-calculator": AtomCalculator,
  "atomic-mass-calculator": AtomicMassCalculator,
  "average-atomic-mass-calculator": AverageAtomicMassCalculator,
  "bond-order-calculator": BondOrderCalculator,
  "chemical-name-calculator": ChemicalNameCalculator,
  "effective-nuclear-charge-calculator": EffectiveNuclearChargeCalculator,
  "electron-configuration-calculator": ElectronConfigurationCalculator,
  "electronegativity-calculator": ElectronegativityCalculator,
  "molar-mass-calculator": MolarMassCalculator,
  "percent-composition-calculator": PercentCompositionCalculator,
  "percent-ionic-character-calculator": PercentIonicCharacterCalculator,
  "pka-calculator": PkaCalculator,
  "afr-calculator-air-fuel-ratio": AfrCalculatorAirFuelRatio,
  "atom-economy-calculator": AtomEconomyCalculator,
  "avogadros-number-calculator": AvogadrosNumberCalculator,
  "grams-to-moles-calculator": GramsToMolesCalculator,
  "hydrogen-ion-concentration-calculator": HydrogenIonConcentrationCalculator,
  "molality-calculator": MolalityCalculator,
  "molarity-calculator": MolarityCalculator,
  "molar-mass-of-gas-calculator": MolarMassOfGasCalculator,
  "mole-calculator": MoleCalculator,
  "molecular-weight-calculator": MolecularWeightCalculator,
  "mole-fraction-calculator": MoleFractionCalculator,
  "normality-calculator": NormalityCalculator,
  "ppm-to-molarity-calculator": PpmToMolarityCalculator,
  "activity-coefficient-calculator": ActivityCoefficientCalculator,
  "alligation-calculator": AlligationCalculator,
  "bleach-dilution-calculator": BleachDilutionCalculator,
  "buffer-capacity-calculator": BufferCapacityCalculator,
  "buffer-ph-calculator": BufferPhCalculator,
  "concentration-calculator": ConcentrationCalculator,
  "dilution-factor-calculator": DilutionFactorCalculator,
  "henderson-hasselbalch-calculator": HendersonHasselbalchCalculator,
  "mass-percent-calculator": MassPercentCalculator,
  "mixing-ratio-calculator": MixingRatioCalculator,
  "neutralization-calculator": NeutralizationCalculator,
  "percentage-concentration-to-molarity-calculator": PercentageConcentrationToMolarityCalculator,
  "percent-solution-calculator": PercentSolutionCalculator,
  "ph-calculator": PhCalculator,
  "raoults-law-calculator": RaoultsLawCalculator,
  "reconstitution-calculator": ReconstitutionCalculator,
  "saponification-value-calculator": SaponificationValueCalculator,
  "serial-dilution-calculator": SerialDilutionCalculator,
  "solution-dilution-calculator": SolutionDilutionCalculator,
  "tds-calculator": TdsCalculator,
  "titration-calculator": TitrationCalculator,
  "water-hardness-calculator": WaterHardnessCalculator,
  "activation-energy-calculator": ActivationEnergyCalculator,
  "actual-yield-calculator": ActualYieldCalculator,
  "arrhenius-equation-calculator": ArrheniusEquationCalculator,
  "equilibrium-constant-calculator": EquilibriumConstantCalculator,
  "kp-calculator": KpCalculator,
  "molar-ratio-calculator": MolarRatioCalculator,
  "percent-yield-calculator": PercentYieldCalculator,
  "rate-constant-calculator": RateConstantCalculator,
  "reaction-quotient-calculator": ReactionQuotientCalculator,
  "theoretical-yield-calculator": TheoreticalYieldCalculator,
  "boiling-point-calculator": BoilingPointCalculator,
  "boiling-point-at-altitude-calculator": BoilingPointAtAltitudeCalculator,
  "boiling-point-elevation-calculator": BoilingPointElevationCalculator,
  "entropy-calculator": EntropyCalculator,
  "freezing-point-depression-calculator": FreezingPointDepressionCalculator,
  "gibbs-free-energy-calculator": GibbsFreeEnergyCalculator,
  "gibbs-phase-rule-calculator": GibbsPhaseRuleCalculator,
  "heat-of-combustion-calculator": HeatOfCombustionCalculator,
  "stp-calculator-standard-temperature-pressure": StpCalculatorStandardTemperaturePressure,
  "vapor-pressure-calculator": VaporPressureCalculator,
  "vapor-pressure-of-water-calculator": VaporPressureOfWaterCalculator,
  "cell-emf-calculator-electromotive-force": CellEmfCalculatorElectromotiveForce,
  "electrolysis-calculator": ElectrolysisCalculator,
  "ionic-strength-calculator": IonicStrengthCalculator,
  "lattice-energy-calculator": LatticeEnergyCalculator,
  "nernst-equation-calculator": NernstEquationCalculator,
  "diffusion-coefficient-calculator": DiffusionCoefficientCalculator,
  "rate-of-effusion-calculator": RateOfEffusionCalculator,
  "half-life-calculator": HalfLifeCalculator,
  "langmuir-isotherm-calculator": LangmuirIsothermCalculator,
  "osmotic-pressure-calculator": OsmoticPressureCalculator,
  "partial-pressure-calculator": PartialPressureCalculator,
  "radioactive-decay-calculator": RadioactiveDecayCalculator,
  "two-photon-absorption-calculator": TwoPhotonAbsorptionCalculator,
  "young-laplace-equation-calculator": YoungLaplaceEquationCalculator,
  "chemical-oxygen-demand-calculator": ChemicalOxygenDemandCalculator,
  "combustion-analysis-calculator": CombustionAnalysisCalculator,
  "combustion-reaction-calculator": CombustionReactionCalculator,
  "crude-protein-calculator": CrudeProteinCalculator,
  "degree-of-unsaturation-calculator": DegreeOfUnsaturationCalculator,
  "double-bond-equivalent-calculator": DoubleBondEquivalentCalculator,
  "liquid-ethylene-density-calculator": LiquidEthyleneDensityCalculator,
  "radiocarbon-dating-calculator-carbon-14": RadiocarbonDatingCalculatorCarbon14,
  "calibration-curve-calculator": CalibrationCurveCalculator,
  "enzyme-activity-calculator": EnzymeActivityCalculator,
  "isoelectric-point-calculator": IsoelectricPointCalculator,
  "michaelis-menten-equation-calculator": MichaelisMentenEquationCalculator,
  "protein-solubility-calculator": ProteinSolubilityCalculator,
  "resuspension-calculator": ResuspensionCalculator,
  "beer-lambert-law-calculator": BeerLambertLawCalculator,
  "cubic-cell-calculator": CubicCellCalculator,
  "detention-time-calculator": DetentionTimeCalculator,
  "hydraulic-retention-time-calculator": HydraulicRetentionTimeCalculator,
  "miller-indices-calculator": MillerIndicesCalculator,
  "circle-calculator": CircleCalculator,
  "cylinder-calculator": CylinderCalculator,
  "ellipse-calculator": EllipseCalculator,
  "hexagon-calculator": HexagonCalculator,
  "octagon-calculator": OctagonCalculator,
  "parallelogram-calculator": ParallelogramCalculator,
  "pentagon-calculator": PentagonCalculator,
  "rectangle-calculator": RectangleCalculator,
  "rhombus-calculator": RhombusCalculator,
  "sphere-calculator": SphereCalculator,
  "square-calculator": SquareCalculator,
  "trapezoid-calculator": TrapezoidCalculator,
  "triangle-calculator": TriangleCalculator,
  "volume-calculator": VolumeCalculator,
  "concrete-calculator": ConcreteCalculator,
  "concrete-block-calculator": ConcreteBlockCalculator,
  "concrete-column-calculator": ConcreteColumnCalculator,
  "concrete-footing-calculator": ConcreteFootingCalculator,
  "concrete-pier-calculator": ConcretePierCalculator,
  "concrete-slab-calculator": ConcreteSlabCalculator,
  "concrete-stairs-calculator": ConcreteStairsCalculator,
  "concrete-wall-calculator": ConcreteWallCalculator,
  "ready-mix-concrete-calculator": ReadyMixConcreteCalculator,
  "carpet-calculator": CarpetCalculator,
  "ceramic-tile-calculator": CeramicTileCalculator,
  "flooring-calculator": FlooringCalculator,
  "hardwood-flooring-calculator": HardwoodFlooringCalculator,
  "laminate-flooring-calculator": LaminateFlooringCalculator,
  "marble-tile-calculator": MarbleTileCalculator,
  "mosaic-tile-calculator": MosaicTileCalculator,
  "porcelain-tile-calculator": PorcelainTileCalculator,
  "stone-tile-calculator": StoneTileCalculator,
  "vinyl-flooring-calculator": VinylFlooringCalculator,
  "asphalt-shingles-calculator": AsphaltShinglesCalculator,
  "metal-roofing-calculator": MetalRoofingCalculator,
  "roof-pitch-calculator": RoofPitchCalculator,
  "roofing-calculator": RoofingCalculator,
  "shingle-calculator": ShingleCalculator,
  "slate-roofing-calculator": SlateRoofingCalculator,
  "tile-roofing-calculator": TileRoofingCalculator,
  "beam-calculator": BeamCalculator,
  "column-calculator": ColumnCalculator,
  "foundation-calculator": FoundationCalculator,
  "joist-calculator": JoistCalculator,
  "load-calculator": LoadCalculator,
  "retaining-wall-calculator": RetainingWallCalculator,
  "steel-beam-calculator": SteelBeamCalculator,
  "truss-calculator": TrussCalculator,
  "wall-calculator": WallCalculator,
  "electrical-load-calculator": ElectricalLoadCalculator,
  "electrical-wire-calculator": ElectricalWireCalculator,
  "outlet-calculator": OutletCalculator,
  "panel-board-calculator": PanelBoardCalculator,
  "voltage-drop-calculator": VoltageDropCalculator,
  "drainage-calculator": DrainageCalculator,
  "pipe-calculator": PipeCalculator,
  "plumbing-fixture-calculator": PlumbingFixtureCalculator,
  "septic-tank-calculator": SepticTankCalculator,
  "water-heater-calculator": WaterHeaterCalculator,
  "water-supply-calculator": WaterSupplyCalculator,
  "air-conditioning-calculator": AirConditioningCalculator,
  "duct-calculator": DuctCalculator,
  "heating-calculator": HeatingCalculator,
  "hvac-load-calculator": HvacLoadCalculator,
  "ventilation-calculator": VentilationCalculator,
  "deck-calculator": DeckCalculator,
  "driveway-calculator": DrivewayCalculator,
  "fence-calculator": FenceCalculator,
  "garden-calculator": GardenCalculator,
  "patio-calculator": PatioCalculator,
  "paving-calculator": PavingCalculator,
  "pool-calculator": PoolCalculator,
  "sprinkler-calculator": SprinklerCalculator,
  "walkway-calculator": WalkwayCalculator,
  "construction-cost-calculator": ConstructionCostCalculator,
  "labor-cost-calculator": LaborCostCalculator,
  "material-cost-calculator": MaterialCostCalculator,
  "project-cost-calculator": ProjectCostCalculator,
  "square-footage-calculator": SquareFootageCalculator,
  "angle-calculator": AngleCalculator,
  "gradient-calculator": GradientCalculator,
  "insulation-calculator": InsulationCalculator,
  "paint-calculator": PaintCalculator,
  "siding-calculator": SidingCalculator,
  "stair-calculator": StairCalculator,
  "window-calculator": WindowCalculator,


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
    "text-diff-checker-online-tool": TextDiffCheckerOnlineToolAbout,
    "text-case-converter": TextCaseConverterAbout,
    "text-counter-character-word-line": TextCounterCharacterWordLineAbout,
    "text-reverser-online": TextReverserOnlineAbout,
    "json-formatter-validator-online-tool": JsonFormatterValidatorOnlineToolAbout,
    "xml-formatter-validator": XmlFormatterValidatorAbout,
    "sql-formatter-beautifier": SqlFormatterBeautifierAbout,
    "css-formatter-beautifier": CssFormatterBeautifierAbout,
    "base64-encoder-decoder-online": Base64EncoderDecoderOnlineAbout,
    "hash-generator-md5-sha1-sha256-online": HashGeneratorMd5Sha1Sha256OnlineAbout,
    "url-encoder-decoder-online-tool": UrlEncoderDecoderOnlineToolAbout,
    "jwt-debugger-online": JwtDebuggerOnlineAbout,
    "uuid-generator-online-tool": UuidGeneratorOnlineToolAbout,
    "lorem-ipsum-generator": LoremIpsumGeneratorAbout,
    "password-generator-online": PasswordGeneratorOnlineAbout,
    "random-text-generator": RandomTextGeneratorAbout,
    "annealing-temperature-calculator": AnnealingTemperatureCalculatorAbout,
    "generation-time-calculator": GenerationTimeCalculatorAbout,
    "cell-dilution-calculator": CellDilutionCalculatorAbout,
    "cell-doubling-time-calculator": CellDoublingTimeCalculatorAbout,
    "dna-concentration-calculator": DnaConcentrationCalculatorAbout,
    "ligation-calculator": LigationCalculatorAbout,
    "log-reduction-calculator": LogReductionCalculatorAbout,
    "protein-concentration-calculator": ProteinConcentrationCalculatorAbout,
    "allele-frequency-calculator": AlleleFrequencyCalculatorAbout,
    "dihybrid-cross-calculator-punnett-square": DihybridCrossCalculatorPunnettSquareAbout,
    "dna-copy-number-calculator": DnaCopyNumberCalculatorAbout,
    "punnett-square-calculator": PunnettSquareCalculatorAbout,
    "qpcr-efficiency-calculator": QpcrEfficiencyCalculatorAbout,
    "trihybrid-cross-calculator-punnett-square": TrihybridCrossCalculatorPunnettSquareAbout,
    "cat-pregnancy-calculator": CatPregnancyCalculatorAbout,
    "cow-gestation-calculator": CowGestationCalculatorAbout,
    "dog-pregnancy-calculator": DogPregnancyCalculatorAbout,
    "goat-gestation-calculator": GoatGestationCalculatorAbout,
    "guinea-pig-pregnancy-calculator": GuineaPigPregnancyCalculatorAbout,
    "mare-gestation-calculator-horse-gestation": MareGestationCalculatorHorseGestationAbout,
    "llama-calculator": LlamaCalculatorAbout,
    "rabbit-gestation-calculator": RabbitGestationCalculatorAbout,
    "sheep-gestation-calculator": SheepGestationCalculatorAbout,
    "swine-gestation-calculator": SwineGestationCalculatorAbout,
    "benadryl-dosage-calculator-for-dogs": BenadrylDosageCalculatorForDogsAbout,
    "cephalexin-for-dogs-dosage-calculator": CephalexinForDogsDosageCalculatorAbout,
    "cost-of-owning-a-dog-calculator": CostOfOwningADogCalculatorAbout,
    "dog-age-calculator": DogAgeCalculatorAbout,
    "dog-bmi-calculator": DogBmiCalculatorAbout,
    "dog-nutrition-calculator": DogNutritionCalculatorAbout,
    "dog-chocolate-toxicity-calculator": DogChocolateToxicityCalculatorAbout,
    "dog-crate-size-calculator": DogCrateSizeCalculatorAbout,
    "dog-food-calculator": DogFoodCalculatorAbout,
    "dog-harness-size-calculator": DogHarnessSizeCalculatorAbout,
    "dog-heat-cycle-calculator": DogHeatCycleCalculatorAbout,
    "dog-life-expectancy-calculator": DogLifeExpectancyCalculatorAbout,
    "metacam-dosage-calculator-for-dogs": MetacamDosageCalculatorForDogsAbout,
    "dog-onion-toxicity-calculator": DogOnionToxicityCalculatorAbout,
    "dog-quality-of-life-calculator": DogQualityOfLifeCalculatorAbout,
    "dog-raisin-toxicity-calculator": DogRaisinToxicityCalculatorAbout,
    "dog-size-calculator": DogSizeCalculatorAbout,
    "dog-water-intake-calculator": DogWaterIntakeCalculatorAbout,
    "omega-3-for-dogs-calculator": Omega3ForDogsCalculatorAbout,
    "raw-dog-food-calculator": RawDogFoodCalculatorAbout,
    "tramadol-for-dogs-calculator": TramadolForDogsCalculatorAbout,
    "cat-age-calculator": CatAgeCalculatorAbout,
    "cat-benadryl-dosage-calculator": CatBenadrylDosageCalculatorAbout,
    "cat-bmi-calculator": CatBmiCalculatorAbout,
    "cat-calorie-calculator": CatCalorieCalculatorAbout,
    "cat-chocolate-toxicity-calculator": CatChocolateToxicityCalculatorAbout,
    "catculator": CatculatorAbout,
    "cat-quality-of-life-calculator": CatQualityOfLifeCalculatorAbout,
    "cephalexin-for-cats-dosage-calculator": CephalexinForCatsDosageCalculatorAbout,
    "fish-oil-dosage-calculator-for-cats": FishOilDosageCalculatorForCatsAbout,
    "how-big-will-my-cat-get-calculator": HowBigWillMyCatGetCalculatorAbout,
    "metacam-dosage-calculator-for-cats": MetacamDosageCalculatorForCatsAbout,
    "bird-age-calculator": BirdAgeCalculatorAbout,
    "crickets-chirping-thermometer": CricketsChirpingThermometerAbout,
    "dry-matter-calculator": DryMatterCalculatorAbout,
    "guinea-pig-years-to-human-years-calculator": GuineaPigYearsToHumanYearsCalculatorAbout,
    "hamster-age-calculator": HamsterAgeCalculatorAbout,
    "horse-weight-calculator": HorseWeightCalculatorAbout,
    "rabbit-cage-size-calculator": RabbitCageSizeCalculatorAbout,
    "rabbit-color-calculator": RabbitColorCalculatorAbout,
    "rat-cage-calculator": RatCageCalculatorAbout,
    "turtle-tank-size-calculator": TurtleTankSizeCalculatorAbout,
    "animal-mortality-rate-calculator": AnimalMortalityRateCalculatorAbout,
    "cattle-per-acre-calculator": CattlePerAcreCalculatorAbout,
    "feed-conversion-ratio-calculator": FeedConversionRatioCalculatorAbout,
    "grain-bin-calculator": GrainBinCalculatorAbout,
    "livestock-fence-cost-calculator": LivestockFenceCostCalculatorAbout,
    "acres-per-hour-calculator": AcresPerHourCalculatorAbout,
    "bulb-spacing-calculator": BulbSpacingCalculatorAbout,
    "co2-grow-room-calculator": Co2GrowRoomCalculatorAbout,
    "compost-calculator": CompostCalculatorAbout,
    "corn-yield-calculator": CornYieldCalculatorAbout,
    "daily-light-integral-calculator": DailyLightIntegralCalculatorAbout,
    "fertilizer-calculator": FertilizerCalculatorAbout,
    "gdu-calculator-growing-degree-units": GduCalculatorGrowingDegreeUnitsAbout,
    "grain-conversion-calculator": GrainConversionCalculatorAbout,
    "grass-seed-calculator": GrassSeedCalculatorAbout,
    "lawn-mowing-cost-calculator": LawnMowingCostCalculatorAbout,
    "mulch-calculator": MulchCalculatorAbout,
    "plant-population-calculator": PlantPopulationCalculatorAbout,
    "plant-spacing-calculator": PlantSpacingCalculatorAbout,
    "potting-soil-calculator": PottingSoilCalculatorAbout,
    "sod-calculator": SodCalculatorAbout,
    "soil-calculator": SoilCalculatorAbout,
    "vpd-calculator-chart-vapor-pressure-deficit": VpdCalculatorChartVaporPressureDeficitAbout,
    "vegetable-seed-calculator": VegetableSeedCalculatorAbout,
    "vegetable-yield-calculator": VegetableYieldCalculatorAbout,
    "water-potential-calculator": WaterPotentialCalculatorAbout,
    "water-soluble-fertilizer-calculator": WaterSolubleFertilizerCalculatorAbout,
    "basal-area-calculator": BasalAreaCalculatorAbout,
    "tree-leaves-calculator": TreeLeavesCalculatorAbout,
    "tree-age-calculator": TreeAgeCalculatorAbout,
    "tree-diameter-calculator": TreeDiameterCalculatorAbout,
    "tree-height-calculator": TreeHeightCalculatorAbout,
    "tree-spacing-calculator": TreeSpacingCalculatorAbout,
    "tree-value-calculator": TreeValueCalculatorAbout,
    "mlvss-calculator": MlvssCalculatorAbout,
    "pet-sitter-rates-calculator": PetSitterRatesCalculatorAbout,
    "protein-molecular-weight-calculator": ProteinMolecularWeightCalculatorAbout,
    "wastewater-calculator": WastewaterCalculatorAbout,
    "population-growth-calculator": PopulationGrowthCalculatorAbout,
    "logistic-growth-calculator": LogisticGrowthCalculatorAbout,
    "exponential-growth-calculator": ExponentialGrowthCalculatorAbout,
    "population-density-calculator": PopulationDensityCalculatorAbout,
    "demographic-transition-calculator": DemographicTransitionCalculatorAbout,
    "life-table-calculator": LifeTableCalculatorAbout,
    "reproductive-rate-calculator": ReproductiveRateCalculatorAbout,
    "migration-impact-calculator": MigrationImpactCalculatorAbout,
    "food-web-calculator": FoodWebCalculatorAbout,
    "energy-flow-calculator": EnergyFlowCalculatorAbout,
    "biomass-calculator": BiomassCalculatorAbout,
    "productivity-calculator": ProductivityCalculatorAbout,
    "nutrient-cycling-calculator": NutrientCyclingCalculatorAbout,
    "ecosystem-resilience-calculator": EcosystemResilienceCalculatorAbout,
    "succession-calculator": SuccessionCalculatorAbout,
    "ecosystem-services-calculator": EcosystemServicesCalculatorAbout,
    "habitat-fragmentation-calculator": HabitatFragmentationCalculatorAbout,
    "ecosystem-metabolism-calculator": EcosystemMetabolismCalculatorAbout,
    "carbon-footprint-calculator": CarbonFootprintCalculatorAbout,
    "ecological-footprint-calculator": EcologicalFootprintCalculatorAbout,
    "pollution-dispersion-calculator": PollutionDispersionCalculatorAbout,
    "bioaccumulation-calculator": BioaccumulationCalculatorAbout,
    "toxicity-assessment-calculator": ToxicityAssessmentCalculatorAbout,
    "environmental-impact-assessment": EnvironmentalImpactAssessmentAbout,
    "noise-pollution-calculator": NoisePollutionCalculatorAbout,
    "light-pollution-calculator": LightPollutionCalculatorAbout,
    "thermal-pollution-calculator": ThermalPollutionCalculatorAbout,
    "environmental-risk-calculator": EnvironmentalRiskCalculatorAbout,
    "minimum-viable-population-calculator": MinimumViablePopulationCalculatorAbout,
    "protected-area-calculator": ProtectedAreaCalculatorAbout,
    "corridor-design-calculator": CorridorDesignCalculatorAbout,
    "extinction-risk-calculator": ExtinctionRiskCalculatorAbout,
    "habitat-suitability-calculator": HabitatSuitabilityCalculatorAbout,
    "conservation-priority-calculator": ConservationPriorityCalculatorAbout,
    "restoration-success-calculator": RestorationSuccessCalculatorAbout,
    "invasive-species-impact-calculator": InvasiveSpeciesImpactCalculatorAbout,
    "conservation-genetics-calculator": ConservationGeneticsCalculatorAbout,
    "ecosystem-restoration-calculator": EcosystemRestorationCalculatorAbout,
    "species-richness-calculator": SpeciesRichnessCalculatorAbout,
    "shannon-diversity-calculator": ShannonDiversityCalculatorAbout,
    "simpson-diversity-calculator": SimpsonDiversityCalculatorAbout,
    "beta-diversity-calculator": BetaDiversityCalculatorAbout,
    "species-abundance-calculator": SpeciesAbundanceCalculatorAbout,
    "biodiversity-hotspot-calculator": BiodiversityHotspotCalculatorAbout,
    "endemism-calculator": EndemismCalculatorAbout,
    "phylogenetic-diversity-calculator": PhylogeneticDiversityCalculatorAbout,
    "functional-diversity-calculator": FunctionalDiversityCalculatorAbout,
    "biodiversity-loss-calculator": BiodiversityLossCalculatorAbout,
    "climate-change-impact-calculator": ClimateChangeImpactCalculatorAbout,
    "carbon-sequestration-calculator": CarbonSequestrationCalculatorAbout,
    "climate-refuge-calculator": ClimateRefugeCalculatorAbout,
    "phenology-calculator": PhenologyCalculatorAbout,
    "range-shift-calculator": RangeShiftCalculatorAbout,
    "climate-velocity-calculator": ClimateVelocityCalculatorAbout,
    "adaptation-capacity-calculator": AdaptationCapacityCalculatorAbout,
    "climate-stress-calculator": ClimateStressCalculatorAbout,
    "mitigation-potential-calculator": MitigationPotentialCalculatorAbout,
    "climate-resilience-calculator": ClimateResilienceCalculatorAbout,
    "water-quality-index-calculator": WaterQualityIndexCalculatorAbout,
    "dissolved-oxygen-calculator": DissolvedOxygenCalculatorAbout,
    "eutrophication-calculator": EutrophicationCalculatorAbout,
    "stream-health-calculator": StreamHealthCalculatorAbout,
    "wetland-function-calculator": WetlandFunctionCalculatorAbout,
    "aquatic-toxicity-calculator": AquaticToxicityCalculatorAbout,
    "water-flow-calculator": WaterFlowCalculatorAbout,
    "sediment-transport-calculator": SedimentTransportCalculatorAbout,
    "riparian-buffer-calculator": RiparianBufferCalculatorAbout,
    "water-stress-calculator": WaterStressCalculatorAbout,
    "soil-health-index-calculator": SoilHealthIndexCalculatorAbout,
    "soil-organic-matter-calculator": SoilOrganicMatterCalculatorAbout,
    "nutrient-cycling-calculator": NutrientCyclingCalculatorAbout,
    "soil-erosion-calculator": SoilErosionCalculatorAbout,
    "soil-compaction-calculator": SoilCompactionCalculatorAbout,
    "soil-moisture-calculator": SoilMoistureCalculatorAbout,
    "soil-ph-calculator": SoilPhCalculatorAbout,
    "soil-microbial-activity-calculator": SoilMicrobialActivityCalculatorAbout,
    "soil-structure-calculator": SoilStructureCalculatorAbout,
    "soil-degradation-calculator": SoilDegradationCalculatorAbout,
    "waste-generation-calculator": WasteGenerationCalculatorAbout,
    "waste-reduction-calculator": WasteReductionCalculatorAbout,
    "recycling-efficiency-calculator": RecyclingEfficiencyCalculatorAbout,
    "composting-calculator": CompostingCalculatorAbout,
    "landfill-impact-calculator": LandfillImpactCalculatorAbout,
    "waste-to-energy-calculator": WasteToEnergyCalculatorAbout,
    "circular-economy-calculator": CircularEconomyCalculatorAbout,
    "waste-footprint-calculator": WasteFootprintCalculatorAbout,
    "waste-hierarchy-calculator": WasteHierarchyCalculatorAbout,
    "waste-prevention-calculator": WastePreventionCalculatorAbout,
    "energy-efficiency-calculator": EnergyEfficiencyCalculatorAbout,
    "renewable-energy-potential-calculator": RenewableEnergyPotentialCalculatorAbout,
    "energy-footprint-calculator": EnergyFootprintCalculatorAbout,
    "bioenergy-calculator": BioenergyCalculatorAbout,
    "energy-storage-calculator": EnergyStorageCalculatorAbout,
    "energy-transport-calculator": EnergyTransportCalculatorAbout,
    "energy-demand-calculator": EnergyDemandCalculatorAbout,
    "energy-balance-calculator": EnergyBalanceCalculatorAbout,
    "energy-return-calculator": EnergyReturnCalculatorAbout,
    "energy-transition-calculator": EnergyTransitionCalculatorAbout,
    "atom-calculator": AtomCalculatorAbout,
    "atomic-mass-calculator": AtomicMassCalculatorAbout,
    "average-atomic-mass-calculator": AverageAtomicMassCalculatorAbout,
    "bond-order-calculator": BondOrderCalculatorAbout,
    "chemical-name-calculator": ChemicalNameCalculatorAbout,
    "effective-nuclear-charge-calculator": EffectiveNuclearChargeCalculatorAbout,
    "electron-configuration-calculator": ElectronConfigurationCalculatorAbout,
    "electronegativity-calculator": ElectronegativityCalculatorAbout,
    "molar-mass-calculator": MolarMassCalculatorAbout,
    "percent-composition-calculator": PercentCompositionCalculatorAbout,
    "percent-ionic-character-calculator": PercentIonicCharacterCalculatorAbout,
    "pka-calculator": PkaCalculatorAbout,
    "afr-calculator-air-fuel-ratio": AfrCalculatorAirFuelRatioAbout,
    "atom-economy-calculator": AtomEconomyCalculatorAbout,
    "avogadros-number-calculator": AvogadrosNumberCalculatorAbout,
    "grams-to-moles-calculator": GramsToMolesCalculatorAbout,
    "hydrogen-ion-concentration-calculator": HydrogenIonConcentrationCalculatorAbout,
    "molality-calculator": MolalityCalculatorAbout,
    "molarity-calculator": MolarityCalculatorAbout,
    "molar-mass-of-gas-calculator": MolarMassOfGasCalculatorAbout,
    "mole-calculator": MoleCalculatorAbout,
    "molecular-weight-calculator": MolecularWeightCalculatorAbout,
    "mole-fraction-calculator": MoleFractionCalculatorAbout,
    "normality-calculator": NormalityCalculatorAbout,
    "ppm-to-molarity-calculator": PpmToMolarityCalculatorAbout,
    "activity-coefficient-calculator": ActivityCoefficientCalculatorAbout,
    "alligation-calculator": AlligationCalculatorAbout,
    "bleach-dilution-calculator": BleachDilutionCalculatorAbout,
    "buffer-capacity-calculator": BufferCapacityCalculatorAbout,
    "buffer-ph-calculator": BufferPhCalculatorAbout,
    "concentration-calculator": ConcentrationCalculatorAbout,
    "dilution-factor-calculator": DilutionFactorCalculatorAbout,
    "henderson-hasselbalch-calculator": HendersonHasselbalchCalculatorAbout,
    "mass-percent-calculator": MassPercentCalculatorAbout,
    "mixing-ratio-calculator": MixingRatioCalculatorAbout,
    "neutralization-calculator": NeutralizationCalculatorAbout,
    "percentage-concentration-to-molarity-calculator": PercentageConcentrationToMolarityCalculatorAbout,
    "percent-solution-calculator": PercentSolutionCalculatorAbout,
    "ph-calculator": PhCalculatorAbout,
    "raoults-law-calculator": RaoultsLawCalculatorAbout,
    "reconstitution-calculator": ReconstitutionCalculatorAbout,
    "saponification-value-calculator": SaponificationValueCalculatorAbout,
    "serial-dilution-calculator": SerialDilutionCalculatorAbout,
    "solution-dilution-calculator": SolutionDilutionCalculatorAbout,
    "tds-calculator": TdsCalculatorAbout,
    "titration-calculator": TitrationCalculatorAbout,
    "water-hardness-calculator": WaterHardnessCalculatorAbout,
    "activation-energy-calculator": ActivationEnergyCalculatorAbout,
    "actual-yield-calculator": ActualYieldCalculatorAbout,
    "arrhenius-equation-calculator": ArrheniusEquationCalculatorAbout,
    "equilibrium-constant-calculator": EquilibriumConstantCalculatorAbout,
    "kp-calculator": KpCalculatorAbout,
    "molar-ratio-calculator": MolarRatioCalculatorAbout,
    "percent-yield-calculator": PercentYieldCalculatorAbout,
    "rate-constant-calculator": RateConstantCalculatorAbout,
    "reaction-quotient-calculator": ReactionQuotientCalculatorAbout,
    "theoretical-yield-calculator": TheoreticalYieldCalculatorAbout,
    "boiling-point-calculator": BoilingPointCalculatorAbout,
    "boiling-point-at-altitude-calculator": BoilingPointAtAltitudeCalculatorAbout,
    "boiling-point-elevation-calculator": BoilingPointElevationCalculatorAbout,
    "entropy-calculator": EntropyCalculatorAbout,
    "freezing-point-depression-calculator": FreezingPointDepressionCalculatorAbout,
    "gibbs-free-energy-calculator": GibbsFreeEnergyCalculatorAbout,
    "gibbs-phase-rule-calculator": GibbsPhaseRuleCalculatorAbout,
    "heat-of-combustion-calculator": HeatOfCombustionCalculatorAbout,
    "stp-calculator-standard-temperature-pressure": StpCalculatorStandardTemperaturePressureAbout,
    "vapor-pressure-calculator": VaporPressureCalculatorAbout,
    "vapor-pressure-of-water-calculator": VaporPressureOfWaterCalculatorAbout,
    "cell-emf-calculator-electromotive-force": CellEmfCalculatorElectromotiveForceAbout,
    "electrolysis-calculator": ElectrolysisCalculatorAbout,
    "ionic-strength-calculator": IonicStrengthCalculatorAbout,
    "lattice-energy-calculator": LatticeEnergyCalculatorAbout,
    "nernst-equation-calculator": NernstEquationCalculatorAbout,
    "diffusion-coefficient-calculator": DiffusionCoefficientCalculatorAbout,
    "rate-of-effusion-calculator": RateOfEffusionCalculatorAbout,
    "half-life-calculator": HalfLifeCalculatorAbout,
    "langmuir-isotherm-calculator": LangmuirIsothermCalculatorAbout,
    "osmotic-pressure-calculator": OsmoticPressureCalculatorAbout,
    "partial-pressure-calculator": PartialPressureCalculatorAbout,
    "radioactive-decay-calculator": RadioactiveDecayCalculatorAbout,
    "two-photon-absorption-calculator": TwoPhotonAbsorptionCalculatorAbout,
    "young-laplace-equation-calculator": YoungLaplaceEquationCalculatorAbout,
    "chemical-oxygen-demand-calculator": ChemicalOxygenDemandCalculatorAbout,
    "combustion-analysis-calculator": CombustionAnalysisCalculatorAbout,
    "combustion-reaction-calculator": CombustionReactionCalculatorAbout,
    "crude-protein-calculator": CrudeProteinCalculatorAbout,
    "degree-of-unsaturation-calculator": DegreeOfUnsaturationCalculatorAbout,
    "double-bond-equivalent-calculator": DoubleBondEquivalentCalculatorAbout,
    "liquid-ethylene-density-calculator": LiquidEthyleneDensityCalculatorAbout,
    "radiocarbon-dating-calculator-carbon-14": RadiocarbonDatingCalculatorCarbon14About,
    "calibration-curve-calculator": CalibrationCurveCalculatorAbout,
    "enzyme-activity-calculator": EnzymeActivityCalculatorAbout,
    "isoelectric-point-calculator": IsoelectricPointCalculatorAbout,
    "michaelis-menten-equation-calculator": MichaelisMentenEquationCalculatorAbout,
    "protein-solubility-calculator": ProteinSolubilityCalculatorAbout,
    "resuspension-calculator": ResuspensionCalculatorAbout,
    "beer-lambert-law-calculator": BeerLambertLawCalculatorAbout,
    "cubic-cell-calculator": CubicCellCalculatorAbout,
    "detention-time-calculator": DetentionTimeCalculatorAbout,
    "hydraulic-retention-time-calculator": HydraulicRetentionTimeCalculatorAbout,
    "miller-indices-calculator": MillerIndicesCalculatorAbout,
    "circle-calculator": CircleCalculatorAbout,
    "cylinder-calculator": CylinderCalculatorAbout,
    "ellipse-calculator": EllipseCalculatorAbout,
    "hexagon-calculator": HexagonCalculatorAbout,
    "octagon-calculator": OctagonCalculatorAbout,
    "parallelogram-calculator": ParallelogramCalculatorAbout,
    "pentagon-calculator": PentagonCalculatorAbout,
    "rectangle-calculator": RectangleCalculatorAbout,
    "rhombus-calculator": RhombusCalculatorAbout,
    "sphere-calculator": SphereCalculatorAbout,
    "square-calculator": SquareCalculatorAbout,
    "trapezoid-calculator": TrapezoidCalculatorAbout,
    "triangle-calculator": TriangleCalculatorAbout,
    "volume-calculator": VolumeCalculatorAbout,
    "concrete-calculator": ConcreteCalculatorAbout,
    "concrete-block-calculator": ConcreteBlockCalculatorAbout,
    "concrete-column-calculator": ConcreteColumnCalculatorAbout,
    "concrete-footing-calculator": ConcreteFootingCalculatorAbout,
    "concrete-pier-calculator": ConcretePierCalculatorAbout,
    "concrete-slab-calculator": ConcreteSlabCalculatorAbout,
    "concrete-stairs-calculator": ConcreteStairsCalculatorAbout,
    "concrete-wall-calculator": ConcreteWallCalculatorAbout,
    "ready-mix-concrete-calculator": ReadyMixConcreteCalculatorAbout,
    "carpet-calculator": CarpetCalculatorAbout,
    "ceramic-tile-calculator": CeramicTileCalculatorAbout,
    "flooring-calculator": FlooringCalculatorAbout,
    "hardwood-flooring-calculator": HardwoodFlooringCalculatorAbout,
    "laminate-flooring-calculator": LaminateFlooringCalculatorAbout,
    "marble-tile-calculator": MarbleTileCalculatorAbout,
    "mosaic-tile-calculator": MosaicTileCalculatorAbout,
    "porcelain-tile-calculator": PorcelainTileCalculatorAbout,
    "stone-tile-calculator": StoneTileCalculatorAbout,
    "vinyl-flooring-calculator": VinylFlooringCalculatorAbout,
    "asphalt-shingles-calculator": AsphaltShinglesCalculatorAbout,
    "metal-roofing-calculator": MetalRoofingCalculatorAbout,
    "roof-pitch-calculator": RoofPitchCalculatorAbout,
    "roofing-calculator": RoofingCalculatorAbout,
    "shingle-calculator": ShingleCalculatorAbout,
    "slate-roofing-calculator": SlateRoofingCalculatorAbout,
    "tile-roofing-calculator": TileRoofingCalculatorAbout,
    "beam-calculator": BeamCalculatorAbout,
    "column-calculator": ColumnCalculatorAbout,
    "foundation-calculator": FoundationCalculatorAbout,
    "joist-calculator": JoistCalculatorAbout,
    "load-calculator": LoadCalculatorAbout,
    "retaining-wall-calculator": RetainingWallCalculatorAbout,
    "steel-beam-calculator": SteelBeamCalculatorAbout,
    "truss-calculator": TrussCalculatorAbout,
    "wall-calculator": WallCalculatorAbout,
    "electrical-load-calculator": ElectricalLoadCalculatorAbout,
    "electrical-wire-calculator": ElectricalWireCalculatorAbout,
    "outlet-calculator": OutletCalculatorAbout,
    "panel-board-calculator": PanelBoardCalculatorAbout,
    "voltage-drop-calculator": VoltageDropCalculatorAbout,
    "drainage-calculator": DrainageCalculatorAbout,
    "pipe-calculator": PipeCalculatorAbout,
    "plumbing-fixture-calculator": PlumbingFixtureCalculatorAbout,
    "septic-tank-calculator": SepticTankCalculatorAbout,
    "water-heater-calculator": WaterHeaterCalculatorAbout,
    "water-supply-calculator": WaterSupplyCalculatorAbout,
    "air-conditioning-calculator": AirConditioningCalculatorAbout,
    "duct-calculator": DuctCalculatorAbout,
    "heating-calculator": HeatingCalculatorAbout,
    "hvac-load-calculator": HvacLoadCalculatorAbout,
    "ventilation-calculator": VentilationCalculatorAbout,
    "deck-calculator": DeckCalculatorAbout,
    "driveway-calculator": DrivewayCalculatorAbout,
    "fence-calculator": FenceCalculatorAbout,
    "garden-calculator": GardenCalculatorAbout,
    "patio-calculator": PatioCalculatorAbout,
    "paving-calculator": PavingCalculatorAbout,
    "pool-calculator": PoolCalculatorAbout,
    "sprinkler-calculator": SprinklerCalculatorAbout,
    "walkway-calculator": WalkwayCalculatorAbout,
    "construction-cost-calculator": ConstructionCostCalculatorAbout,
    "labor-cost-calculator": LaborCostCalculatorAbout,
    "material-cost-calculator": MaterialCostCalculatorAbout,
    "project-cost-calculator": ProjectCostCalculatorAbout,
    "square-footage-calculator": SquareFootageCalculatorAbout,
    "angle-calculator": AngleCalculatorAbout,
    "gradient-calculator": GradientCalculatorAbout,
    "insulation-calculator": InsulationCalculatorAbout,
    "paint-calculator": PaintCalculatorAbout,
    "siding-calculator": SidingCalculatorAbout,
    "stair-calculator": StairCalculatorAbout,
    "window-calculator": WindowCalculatorAbout,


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
    "text-diff-checker-online-tool": textdiffcheckeronlinetoolFAQs,
    "text-case-converter": textcaseconverterFAQs,
    "text-counter-character-word-line": textcountercharacterwordlineFAQs,
    "text-reverser-online": textreverseronlineFAQs,
    "json-formatter-validator-online-tool": jsonformattervalidatoronlinetoolFAQs,
    "xml-formatter-validator": xmlformattervalidatorFAQs,
    "sql-formatter-beautifier": sqlformatterbeautifierFAQs,
    "css-formatter-beautifier": cssformatterbeautifierFAQs,
    "base64-encoder-decoder-online": base64encoderdecoderonlineFAQs,
    "hash-generator-md5-sha1-sha256-online": hashgeneratormd5sha1sha256onlineFAQs,
    "url-encoder-decoder-online-tool": urlencoderdecoderonlinetoolFAQs,
    "jwt-debugger-online": jwtdebuggeronlineFAQs,
    "uuid-generator-online-tool": uuidgeneratoronlinetoolFAQs,
    "lorem-ipsum-generator": loremipsumgeneratorFAQs,
    "password-generator-online": passwordgeneratoronlineFAQs,
    "random-text-generator": randomtextgeneratorFAQs,
    "annealing-temperature-calculator": annealingtemperaturecalculatorFAQs,
    "generation-time-calculator": generationtimecalculatorFAQs,
    "cell-dilution-calculator": celldilutioncalculatorFAQs,
    "cell-doubling-time-calculator": celldoublingtimecalculatorFAQs,
    "dna-concentration-calculator": dnaconcentrationcalculatorFAQs,
    "ligation-calculator": ligationcalculatorFAQs,
    "log-reduction-calculator": logreductioncalculatorFAQs,
    "protein-concentration-calculator": proteinconcentrationcalculatorFAQs,
    "allele-frequency-calculator": allelefrequencycalculatorFAQs,
    "dihybrid-cross-calculator-punnett-square": dihybridcrosscalculatorpunnettsquareFAQs,
    "dna-copy-number-calculator": dnacopynumbercalculatorFAQs,
    "punnett-square-calculator": punnettsquarecalculatorFAQs,
    "qpcr-efficiency-calculator": qpcrefficiencycalculatorFAQs,
    "trihybrid-cross-calculator-punnett-square": trihybridcrosscalculatorpunnettsquareFAQs,
    "cat-pregnancy-calculator": catpregnancycalculatorFAQs,
    "cow-gestation-calculator": cowgestationcalculatorFAQs,
    "dog-pregnancy-calculator": dogpregnancycalculatorFAQs,
    "goat-gestation-calculator": goatgestationcalculatorFAQs,
    "guinea-pig-pregnancy-calculator": guineapigpregnancycalculatorFAQs,
    "mare-gestation-calculator-horse-gestation": maregestationcalculatorhorsegestationFAQs,
    "llama-calculator": llamacalculatorFAQs,
    "rabbit-gestation-calculator": rabbitgestationcalculatorFAQs,
    "sheep-gestation-calculator": sheepgestationcalculatorFAQs,
    "swine-gestation-calculator": swinegestationcalculatorFAQs,
    "benadryl-dosage-calculator-for-dogs": benadryldosagecalculatorfordogsFAQs,
    "cephalexin-for-dogs-dosage-calculator": cephalexinfordogsdosagecalculatorFAQs,
    "cost-of-owning-a-dog-calculator": costofowningadogcalculatorFAQs,
    "dog-age-calculator": dogagecalculatorFAQs,
    "dog-bmi-calculator": dogbmicalculatorFAQs,
    "dog-nutrition-calculator": dognutritioncalculatorFAQs,
    "dog-chocolate-toxicity-calculator": dogchocolatetoxicitycalculatorFAQs,
    "dog-crate-size-calculator": dogcratesizecalculatorFAQs,
    "dog-food-calculator": dogfoodcalculatorFAQs,
    "dog-harness-size-calculator": dogharnesssizecalculatorFAQs,
    "dog-heat-cycle-calculator": dogheatcyclecalculatorFAQs,
    "dog-life-expectancy-calculator": doglifeexpectancycalculatorFAQs,
    "metacam-dosage-calculator-for-dogs": metacamdosagecalculatorfordogsFAQs,
    "dog-onion-toxicity-calculator": dogoniontoxicitycalculatorFAQs,
    "dog-quality-of-life-calculator": dogqualityoflifecalculatorFAQs,
    "dog-raisin-toxicity-calculator": dograisintoxicitycalculatorFAQs,
    "dog-size-calculator": dogsizecalculatorFAQs,
    "dog-water-intake-calculator": dogwaterintakecalculatorFAQs,
    "omega-3-for-dogs-calculator": omega3fordogscalculatorFAQs,
    "raw-dog-food-calculator": rawdogfoodcalculatorFAQs,
    "tramadol-for-dogs-calculator": tramadolfordogscalculatorFAQs,
    "cat-age-calculator": catagecalculatorFAQs,
    "cat-benadryl-dosage-calculator": catbenadryldosagecalculatorFAQs,
    "cat-bmi-calculator": catbmicalculatorFAQs,
    "cat-calorie-calculator": catcaloriecalculatorFAQs,
    "cat-chocolate-toxicity-calculator": catchocolatetoxicitycalculatorFAQs,
    "catculator": catculatorFAQs,
    "cat-quality-of-life-calculator": catqualityoflifecalculatorFAQs,
    "cephalexin-for-cats-dosage-calculator": cephalexinforcatsdosagecalculatorFAQs,
    "fish-oil-dosage-calculator-for-cats": fishoildosagecalculatorforcatsFAQs,
    "how-big-will-my-cat-get-calculator": howbigwillmycatgetcalculatorFAQs,
    "metacam-dosage-calculator-for-cats": metacamdosagecalculatorforcatsFAQs,
    "bird-age-calculator": birdagecalculatorFAQs,
    "crickets-chirping-thermometer": cricketschirpingthermometerFAQs,
    "dry-matter-calculator": drymattercalculatorFAQs,
    "guinea-pig-years-to-human-years-calculator": guineapigyearstohumanyearscalculatorFAQs,
    "hamster-age-calculator": hamsteragecalculatorFAQs,
    "horse-weight-calculator": horseweightcalculatorFAQs,
    "rabbit-cage-size-calculator": rabbitcagesizecalculatorFAQs,
    "rabbit-color-calculator": rabbitcolorcalculatorFAQs,
    "rat-cage-calculator": ratcagecalculatorFAQs,
    "turtle-tank-size-calculator": turtletanksizecalculatorFAQs,
    "animal-mortality-rate-calculator": animalmortalityratecalculatorFAQs,
    "cattle-per-acre-calculator": cattleperacrecalculatorFAQs,
    "feed-conversion-ratio-calculator": feedconversionratiocalculatorFAQs,
    "grain-bin-calculator": grainbincalculatorFAQs,
    "livestock-fence-cost-calculator": livestockfencecostcalculatorFAQs,
    "acres-per-hour-calculator": acresperhourcalculatorFAQs,
    "bulb-spacing-calculator": bulbspacingcalculatorFAQs,
    "co2-grow-room-calculator": co2growroomcalculatorFAQs,
    "compost-calculator": compostcalculatorFAQs,
    "corn-yield-calculator": cornyieldcalculatorFAQs,
    "daily-light-integral-calculator": dailylightintegralcalculatorFAQs,
    "fertilizer-calculator": fertilizercalculatorFAQs,
    "gdu-calculator-growing-degree-units": gducalculatorgrowingdegreeunitsFAQs,
    "grain-conversion-calculator": grainconversioncalculatorFAQs,
    "grass-seed-calculator": grassseedcalculatorFAQs,
    "lawn-mowing-cost-calculator": lawnmowingcostcalculatorFAQs,
    "mulch-calculator": mulchcalculatorFAQs,
    "plant-population-calculator": plantpopulationcalculatorFAQs,
    "plant-spacing-calculator": plantspacingcalculatorFAQs,
    "potting-soil-calculator": pottingsoilcalculatorFAQs,
    "sod-calculator": sodcalculatorFAQs,
    "soil-calculator": soilcalculatorFAQs,
    "vpd-calculator-chart-vapor-pressure-deficit": vpdcalculatorchartvaporpressuredeficitFAQs,
    "vegetable-seed-calculator": vegetableseedcalculatorFAQs,
    "vegetable-yield-calculator": vegetableyieldcalculatorFAQs,
    "water-potential-calculator": waterpotentialcalculatorFAQs,
    "water-soluble-fertilizer-calculator": watersolublefertilizercalculatorFAQs,
    "basal-area-calculator": basalareacalculatorFAQs,
    "tree-leaves-calculator": treeleavescalculatorFAQs,
    "tree-age-calculator": treeagecalculatorFAQs,
    "tree-diameter-calculator": treediametercalculatorFAQs,
    "tree-height-calculator": treeheightcalculatorFAQs,
    "tree-spacing-calculator": treespacingcalculatorFAQs,
    "tree-value-calculator": treevaluecalculatorFAQs,
    "mlvss-calculator": mlvsscalculatorFAQs,
    "pet-sitter-rates-calculator": petsitterratescalculatorFAQs,
    "protein-molecular-weight-calculator": proteinmolecularweightcalculatorFAQs,
    "wastewater-calculator": wastewatercalculatorFAQs,
    "population-growth-calculator": populationgrowthcalculatorFAQs,
    "logistic-growth-calculator": logisticgrowthcalculatorFAQs,
    "exponential-growth-calculator": exponentialgrowthcalculatorFAQs,
    "population-density-calculator": populationdensitycalculatorFAQs,
    "demographic-transition-calculator": demographictransitioncalculatorFAQs,
    "life-table-calculator": lifetablecalculatorFAQs,
    "reproductive-rate-calculator": reproductiveratecalculatorFAQs,
    "migration-impact-calculator": migrationimpactcalculatorFAQs,
    "food-web-calculator": foodwebcalculatorFAQs,
    "energy-flow-calculator": energyflowcalculatorFAQs,
    "biomass-calculator": biomasscalculatorFAQs,
    "productivity-calculator": productivitycalculatorFAQs,
    "nutrient-cycling-calculator": nutrientcyclingcalculatorFAQs,
    "ecosystem-resilience-calculator": ecosystemresiliencecalculatorFAQs,
    "succession-calculator": successioncalculatorFAQs,
    "ecosystem-services-calculator": ecosystemservicescalculatorFAQs,
    "habitat-fragmentation-calculator": habitatfragmentationcalculatorFAQs,
    "ecosystem-metabolism-calculator": ecosystemmetabolismcalculatorFAQs,
    "carbon-footprint-calculator": carbonfootprintcalculatorFAQs,
    "ecological-footprint-calculator": ecologicalfootprintcalculatorFAQs,
    "pollution-dispersion-calculator": pollutiondispersioncalculatorFAQs,
    "bioaccumulation-calculator": bioaccumulationcalculatorFAQs,
    "toxicity-assessment-calculator": toxicityassessmentcalculatorFAQs,
    "environmental-impact-assessment": environmentalimpactassessmentFAQs,
    "noise-pollution-calculator": noisepollutioncalculatorFAQs,
    "light-pollution-calculator": lightpollutioncalculatorFAQs,
    "thermal-pollution-calculator": thermalpollutioncalculatorFAQs,
    "environmental-risk-calculator": environmentalriskcalculatorFAQs,
    "minimum-viable-population-calculator": minimumviablepopulationcalculatorFAQs,
    "protected-area-calculator": protectedareacalculatorFAQs,
    "corridor-design-calculator": corridordesigncalculatorFAQs,
    "extinction-risk-calculator": extinctionriskcalculatorFAQs,
    "habitat-suitability-calculator": habitatsuitabilitycalculatorFAQs,
    "conservation-priority-calculator": conservationprioritycalculatorFAQs,
    "restoration-success-calculator": restorationsuccesscalculatorFAQs,
    "invasive-species-impact-calculator": invasivespeciesimpactcalculatorFAQs,
    "conservation-genetics-calculator": conservationgeneticscalculatorFAQs,
    "ecosystem-restoration-calculator": ecosystemrestorationcalculatorFAQs,
    "species-richness-calculator": speciesrichnesscalculatorFAQs,
    "shannon-diversity-calculator": shannondiversitycalculatorFAQs,
    "simpson-diversity-calculator": simpsondiversitycalculatorFAQs,
    "beta-diversity-calculator": betadiversitycalculatorFAQs,
    "species-abundance-calculator": speciesabundancecalculatorFAQs,
    "biodiversity-hotspot-calculator": biodiversityhotspotcalculatorFAQs,
    "endemism-calculator": endemismcalculatorFAQs,
    "phylogenetic-diversity-calculator": phylogeneticdiversitycalculatorFAQs,
    "functional-diversity-calculator": functionaldiversitycalculatorFAQs,
    "biodiversity-loss-calculator": biodiversitylosscalculatorFAQs,
    "climate-change-impact-calculator": climatechangeimpactcalculatorFAQs,
    "carbon-sequestration-calculator": carbonsequestrationcalculatorFAQs,
    "climate-refuge-calculator": climaterefugecalculatorFAQs,
    "phenology-calculator": phenologycalculatorFAQs,
    "range-shift-calculator": rangeshiftcalculatorFAQs,
    "climate-velocity-calculator": climatevelocitycalculatorFAQs,
    "adaptation-capacity-calculator": adaptationcapacitycalculatorFAQs,
    "climate-stress-calculator": climatestresscalculatorFAQs,
    "mitigation-potential-calculator": mitigationpotentialcalculatorFAQs,
    "climate-resilience-calculator": climateresiliencecalculatorFAQs,
    "water-quality-index-calculator": waterqualityindexcalculatorFAQs,
    "dissolved-oxygen-calculator": dissolvedoxygencalculatorFAQs,
    "eutrophication-calculator": eutrophicationcalculatorFAQs,
    "stream-health-calculator": streamhealthcalculatorFAQs,
    "wetland-function-calculator": wetlandfunctioncalculatorFAQs,
    "aquatic-toxicity-calculator": aquatictoxicitycalculatorFAQs,
    "water-flow-calculator": waterflowcalculatorFAQs,
    "sediment-transport-calculator": sedimenttransportcalculatorFAQs,
    "riparian-buffer-calculator": riparianbuffercalculatorFAQs,
    "water-stress-calculator": waterstresscalculatorFAQs,
    "soil-health-index-calculator": soilhealthindexcalculatorFAQs,
    "soil-organic-matter-calculator": soilorganicmattercalculatorFAQs,
    "nutrient-cycling-calculator": nutrientcyclingcalculatorFAQs,
    "soil-erosion-calculator": soilerosioncalculatorFAQs,
    "soil-compaction-calculator": soilcompactioncalculatorFAQs,
    "soil-moisture-calculator": soilmoisturecalculatorFAQs,
    "soil-ph-calculator": soilphcalculatorFAQs,
    "soil-microbial-activity-calculator": soilmicrobialactivitycalculatorFAQs,
    "soil-structure-calculator": soilstructurecalculatorFAQs,
    "soil-degradation-calculator": soildegradationcalculatorFAQs,
    "waste-generation-calculator": wastegenerationcalculatorFAQs,
    "waste-reduction-calculator": wastereductioncalculatorFAQs,
    "recycling-efficiency-calculator": recyclingefficiencycalculatorFAQs,
    "composting-calculator": compostingcalculatorFAQs,
    "landfill-impact-calculator": landfillimpactcalculatorFAQs,
    "waste-to-energy-calculator": wastetoenergycalculatorFAQs,
    "circular-economy-calculator": circulareconomycalculatorFAQs,
    "waste-footprint-calculator": wastefootprintcalculatorFAQs,
    "waste-hierarchy-calculator": wastehierarchycalculatorFAQs,
    "waste-prevention-calculator": wastepreventioncalculatorFAQs,
    "energy-efficiency-calculator": energyefficiencycalculatorFAQs,
    "renewable-energy-potential-calculator": renewableenergypotentialcalculatorFAQs,
    "energy-footprint-calculator": energyfootprintcalculatorFAQs,
    "bioenergy-calculator": bioenergycalculatorFAQs,
    "energy-storage-calculator": energystoragecalculatorFAQs,
    "energy-transport-calculator": energytransportcalculatorFAQs,
    "energy-demand-calculator": energydemandcalculatorFAQs,
    "energy-balance-calculator": energybalancecalculatorFAQs,
    "energy-return-calculator": energyreturncalculatorFAQs,
    "energy-transition-calculator": energytransitioncalculatorFAQs,
    "atom-calculator": atomcalculatorFAQs,
    "atomic-mass-calculator": atomicmasscalculatorFAQs,
    "average-atomic-mass-calculator": averageatomicmasscalculatorFAQs,
    "bond-order-calculator": bondordercalculatorFAQs,
    "chemical-name-calculator": chemicalnamecalculatorFAQs,
    "effective-nuclear-charge-calculator": effectivenuclearchargecalculatorFAQs,
    "electron-configuration-calculator": electronconfigurationcalculatorFAQs,
    "electronegativity-calculator": electronegativitycalculatorFAQs,
    "molar-mass-calculator": molarmasscalculatorFAQs,
    "percent-composition-calculator": percentcompositioncalculatorFAQs,
    "percent-ionic-character-calculator": percentioniccharactercalculatorFAQs,
    "pka-calculator": pkacalculatorFAQs,
    "afr-calculator-air-fuel-ratio": afrcalculatorairfuelratioFAQs,
    "atom-economy-calculator": atomeconomycalculatorFAQs,
    "avogadros-number-calculator": avogadrosnumbercalculatorFAQs,
    "grams-to-moles-calculator": gramstomolescalculatorFAQs,
    "hydrogen-ion-concentration-calculator": hydrogenionconcentrationcalculatorFAQs,
    "molality-calculator": molalitycalculatorFAQs,
    "molarity-calculator": molaritycalculatorFAQs,
    "molar-mass-of-gas-calculator": molarmassofgascalculatorFAQs,
    "mole-calculator": molecalculatorFAQs,
    "molecular-weight-calculator": molecularweightcalculatorFAQs,
    "mole-fraction-calculator": molefractioncalculatorFAQs,
    "normality-calculator": normalitycalculatorFAQs,
    "ppm-to-molarity-calculator": ppmtomolaritycalculatorFAQs,
    "activity-coefficient-calculator": activitycoefficientcalculatorFAQs,
    "alligation-calculator": alligationcalculatorFAQs,
    "bleach-dilution-calculator": bleachdilutioncalculatorFAQs,
    "buffer-capacity-calculator": buffercapacitycalculatorFAQs,
    "buffer-ph-calculator": bufferphcalculatorFAQs,
    "concentration-calculator": concentrationcalculatorFAQs,
    "dilution-factor-calculator": dilutionfactorcalculatorFAQs,
    "henderson-hasselbalch-calculator": hendersonhasselbalchcalculatorFAQs,
    "mass-percent-calculator": masspercentcalculatorFAQs,
    "mixing-ratio-calculator": mixingratiocalculatorFAQs,
    "neutralization-calculator": neutralizationcalculatorFAQs,
    "percentage-concentration-to-molarity-calculator": percentageconcentrationtomolaritycalculatorFAQs,
    "percent-solution-calculator": percentsolutioncalculatorFAQs,
    "ph-calculator": phcalculatorFAQs,
    "raoults-law-calculator": raoultslawcalculatorFAQs,
    "reconstitution-calculator": reconstitutioncalculatorFAQs,
    "saponification-value-calculator": saponificationvaluecalculatorFAQs,
    "serial-dilution-calculator": serialdilutioncalculatorFAQs,
    "solution-dilution-calculator": solutiondilutioncalculatorFAQs,
    "tds-calculator": tdscalculatorFAQs,
    "titration-calculator": titrationcalculatorFAQs,
    "water-hardness-calculator": waterhardnesscalculatorFAQs,
    "activation-energy-calculator": activationenergycalculatorFAQs,
    "actual-yield-calculator": actualyieldcalculatorFAQs,
    "arrhenius-equation-calculator": arrheniusequationcalculatorFAQs,
    "equilibrium-constant-calculator": equilibriumconstantcalculatorFAQs,
    "kp-calculator": kpcalculatorFAQs,
    "molar-ratio-calculator": molarratiocalculatorFAQs,
    "percent-yield-calculator": percentyieldcalculatorFAQs,
    "rate-constant-calculator": rateconstantcalculatorFAQs,
    "reaction-quotient-calculator": reactionquotientcalculatorFAQs,
    "theoretical-yield-calculator": theoreticalyieldcalculatorFAQs,
    "boiling-point-calculator": boilingpointcalculatorFAQs,
    "boiling-point-at-altitude-calculator": boilingpointataltitudecalculatorFAQs,
    "boiling-point-elevation-calculator": boilingpointelevationcalculatorFAQs,
    "entropy-calculator": entropycalculatorFAQs,
    "freezing-point-depression-calculator": freezingpointdepressioncalculatorFAQs,
    "gibbs-free-energy-calculator": gibbsfreeenergycalculatorFAQs,
    "gibbs-phase-rule-calculator": gibbsphaserulecalculatorFAQs,
    "heat-of-combustion-calculator": heatofcombustioncalculatorFAQs,
    "stp-calculator-standard-temperature-pressure": stpcalculatorstandardtemperaturepressureFAQs,
    "vapor-pressure-calculator": vaporpressurecalculatorFAQs,
    "vapor-pressure-of-water-calculator": vaporpressureofwatercalculatorFAQs,
    "cell-emf-calculator-electromotive-force": cellemfcalculatorelectromotiveforceFAQs,
    "electrolysis-calculator": electrolysiscalculatorFAQs,
    "ionic-strength-calculator": ionicstrengthcalculatorFAQs,
    "lattice-energy-calculator": latticeenergycalculatorFAQs,
    "nernst-equation-calculator": nernstequationcalculatorFAQs,
    "diffusion-coefficient-calculator": diffusioncoefficientcalculatorFAQs,
    "rate-of-effusion-calculator": rateofeffusioncalculatorFAQs,
    "half-life-calculator": halflifecalculatorFAQs,
    "langmuir-isotherm-calculator": langmuirisothermcalculatorFAQs,
    "osmotic-pressure-calculator": osmoticpressurecalculatorFAQs,
    "partial-pressure-calculator": partialpressurecalculatorFAQs,
    "radioactive-decay-calculator": radioactivedecaycalculatorFAQs,
    "two-photon-absorption-calculator": twophotonabsorptioncalculatorFAQs,
    "young-laplace-equation-calculator": younglaplaceequationcalculatorFAQs,
    "chemical-oxygen-demand-calculator": chemicaloxygendemandcalculatorFAQs,
    "combustion-analysis-calculator": combustionanalysiscalculatorFAQs,
    "combustion-reaction-calculator": combustionreactioncalculatorFAQs,
    "crude-protein-calculator": crudeproteincalculatorFAQs,
    "degree-of-unsaturation-calculator": degreeofunsaturationcalculatorFAQs,
    "double-bond-equivalent-calculator": doublebondequivalentcalculatorFAQs,
    "liquid-ethylene-density-calculator": liquidethylenedensitycalculatorFAQs,
    "radiocarbon-dating-calculator-carbon-14": radiocarbondatingcalculatorcarbon14FAQs,
    "calibration-curve-calculator": calibrationcurvecalculatorFAQs,
    "enzyme-activity-calculator": enzymeactivitycalculatorFAQs,
    "isoelectric-point-calculator": isoelectricpointcalculatorFAQs,
    "michaelis-menten-equation-calculator": michaelismentenequationcalculatorFAQs,
    "protein-solubility-calculator": proteinsolubilitycalculatorFAQs,
    "resuspension-calculator": resuspensioncalculatorFAQs,
    "beer-lambert-law-calculator": beerlambertlawcalculatorFAQs,
    "cubic-cell-calculator": cubiccellcalculatorFAQs,
    "detention-time-calculator": detentiontimecalculatorFAQs,
    "hydraulic-retention-time-calculator": hydraulicretentiontimecalculatorFAQs,
    "miller-indices-calculator": millerindicescalculatorFAQs,
    "circle-calculator": circlecalculatorFAQs,
    "cylinder-calculator": cylindercalculatorFAQs,
    "ellipse-calculator": ellipsecalculatorFAQs,
    "hexagon-calculator": hexagoncalculatorFAQs,
    "octagon-calculator": octagoncalculatorFAQs,
    "parallelogram-calculator": parallelogramcalculatorFAQs,
    "pentagon-calculator": pentagoncalculatorFAQs,
    "rectangle-calculator": rectanglecalculatorFAQs,
    "rhombus-calculator": rhombuscalculatorFAQs,
    "sphere-calculator": spherecalculatorFAQs,
    "square-calculator": squarecalculatorFAQs,
    "trapezoid-calculator": trapezoidcalculatorFAQs,
    "triangle-calculator": trianglecalculatorFAQs,
    "volume-calculator": volumecalculatorFAQs,
    "concrete-calculator": concretecalculatorFAQs,
    "concrete-block-calculator": concreteblockcalculatorFAQs,
    "concrete-column-calculator": concretecolumncalculatorFAQs,
    "concrete-footing-calculator": concretefootingcalculatorFAQs,
    "concrete-pier-calculator": concretepiercalculatorFAQs,
    "concrete-slab-calculator": concreteslabcalculatorFAQs,
    "concrete-stairs-calculator": concretestairscalculatorFAQs,
    "concrete-wall-calculator": concretewallcalculatorFAQs,
    "ready-mix-concrete-calculator": readymixconcretecalculatorFAQs,
    "carpet-calculator": carpetcalculatorFAQs,
    "ceramic-tile-calculator": ceramictilecalculatorFAQs,
    "flooring-calculator": flooringcalculatorFAQs,
    "hardwood-flooring-calculator": hardwoodflooringcalculatorFAQs,
    "laminate-flooring-calculator": laminateflooringcalculatorFAQs,
    "marble-tile-calculator": marbletilecalculatorFAQs,
    "mosaic-tile-calculator": mosaictilecalculatorFAQs,
    "porcelain-tile-calculator": porcelaintilecalculatorFAQs,
    "stone-tile-calculator": stonetilecalculatorFAQs,
    "vinyl-flooring-calculator": vinylflooringcalculatorFAQs,
    "asphalt-shingles-calculator": asphaltshinglescalculatorFAQs,
    "metal-roofing-calculator": metalroofingcalculatorFAQs,
    "roof-pitch-calculator": roofpitchcalculatorFAQs,
    "roofing-calculator": roofingcalculatorFAQs,
    "shingle-calculator": shinglecalculatorFAQs,
    "slate-roofing-calculator": slateroofingcalculatorFAQs,
    "tile-roofing-calculator": tileroofingcalculatorFAQs,
    "beam-calculator": beamcalculatorFAQs,
    "column-calculator": columncalculatorFAQs,
    "foundation-calculator": foundationcalculatorFAQs,
    "joist-calculator": joistcalculatorFAQs,
    "load-calculator": loadcalculatorFAQs,
    "retaining-wall-calculator": retainingwallcalculatorFAQs,
    "steel-beam-calculator": steelbeamcalculatorFAQs,
    "truss-calculator": trusscalculatorFAQs,
    "wall-calculator": wallcalculatorFAQs,
    "electrical-load-calculator": electricalloadcalculatorFAQs,
    "electrical-wire-calculator": electricalwirecalculatorFAQs,
    "outlet-calculator": outletcalculatorFAQs,
    "panel-board-calculator": panelboardcalculatorFAQs,
    "voltage-drop-calculator": voltagedropcalculatorFAQs,
    "drainage-calculator": drainagecalculatorFAQs,
    "pipe-calculator": pipecalculatorFAQs,
    "plumbing-fixture-calculator": plumbingfixturecalculatorFAQs,
    "septic-tank-calculator": septictankcalculatorFAQs,
    "water-heater-calculator": waterheatercalculatorFAQs,
    "water-supply-calculator": watersupplycalculatorFAQs,
    "air-conditioning-calculator": airconditioningcalculatorFAQs,
    "duct-calculator": ductcalculatorFAQs,
    "heating-calculator": heatingcalculatorFAQs,
    "hvac-load-calculator": hvacloadcalculatorFAQs,
    "ventilation-calculator": ventilationcalculatorFAQs,
    "deck-calculator": deckcalculatorFAQs,
    "driveway-calculator": drivewaycalculatorFAQs,
    "fence-calculator": fencecalculatorFAQs,
    "garden-calculator": gardencalculatorFAQs,
    "patio-calculator": patiocalculatorFAQs,
    "paving-calculator": pavingcalculatorFAQs,
    "pool-calculator": poolcalculatorFAQs,
    "sprinkler-calculator": sprinklercalculatorFAQs,
    "walkway-calculator": walkwaycalculatorFAQs,
    "construction-cost-calculator": constructioncostcalculatorFAQs,
    "labor-cost-calculator": laborcostcalculatorFAQs,
    "material-cost-calculator": materialcostcalculatorFAQs,
    "project-cost-calculator": projectcostcalculatorFAQs,
    "square-footage-calculator": squarefootagecalculatorFAQs,
    "angle-calculator": anglecalculatorFAQs,
    "gradient-calculator": gradientcalculatorFAQs,
    "insulation-calculator": insulationcalculatorFAQs,
    "paint-calculator": paintcalculatorFAQs,
    "siding-calculator": sidingcalculatorFAQs,
    "stair-calculator": staircalculatorFAQs,
    "window-calculator": windowcalculatorFAQs,


  return faqData[toolId] || null;
};  