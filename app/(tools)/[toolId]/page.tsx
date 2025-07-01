import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getToolById, getAllToolIds, categories } from '../../components/constants';
import ToolSkeleton from '../../components/ToolSkeleton';
import JsonToCsvTool from '../../components/tools/JsonToCsvTool';
import JwtDebuggerTool from '@/app/components/tools/development/JWT Debugger/JwtDebugger';
import dynamic from 'next/dynamic';
import TextDiffTool from '@/app/components/tools/converter/Text Diff Checker/TextDiffTool';
import UuidGeneratorTool from '@/app/components/tools/development/UUID Generator/UuidGeneratorTool';
import ColorConverterTool from '@/app/components/tools/development/Color Converter/ColorConverterTool';
import UrlEncoderTool from '@/app/components/tools/development/URL Encoder/UrlEncoderTool';
import HashGeneratorTool from '@/app/components/tools/development/Hash Generator/HashGeneratorTool';
import PersonalLoanCalculator from '@/app/components/tools/finance/Personal Loan Calculator/PersonalLoanCalculator';
import StudentLoanCalculator from '@/app/components/tools/finance/Student Loan Calculator/StudentLoanCalculator';
import AutoLoanCalculator from '@/app/components/tools/finance/Auto Loan Calculator/AutoLoanCalculator';
import DebtPayoffCalculator from '@/app/components/tools/DebtPayoffCalculator';
import PaydayLoanCalculator from '@/app/components/tools/PaydayLoanCalculator';
import LoanComparisonCalculator from '@/app/components/tools/LoanComparisonCalculator';
import CreditCardPayoffCalculator from '@/app/components/tools/CreditCardPayoffCalculator';
import BusinessLoanCalculator from '@/app/components/tools/BusinessLoanCalculator';
import DebtToIncomeCalculator from '@/app/components/tools/DebtToIncomeCalculator';
import RentVsBuyCalculator from '@/app/components/tools/RentVsBuyCalculator';
import MortgageCalculator from '@/app/components/tools/finance/Mortgage Calculator/MortgageCalculator';
import HomeAffordabilityCalculator from '@/app/components/tools/HomeAffordabilityCalculator';
import PensionCalculator from '@/app/components/tools/PensionCalculator';
import EmergencyFundCalculator from '@/app/components/tools/EmergencyFundCalculator';
import SavingsGoalCalculator from '@/app/components/tools/SavingsGoalCalculator';
import SimpleBudgetCalculator from '@/app/components/tools/SimpleBudgetCalculator';
import EmiCalculator from '@/app/components/tools/EmiCalculator';
import RetirementSavingsCalculator from '@/app/components/tools/RetirementSavingsCalculator';
import ForexTradingCalculator from '@/app/components/tools/ForexTradingCalculator';
import CryptoProfitCalculator from '@/app/components/tools/CryptoProfitCalculator';
import DepreciationCalculator from '@/app/components/tools/DepreciationCalculator';
import SelfEmploymentTaxCalculator from '@/app/components/tools/SelfEmploymentTaxCalculator';
import GratuityCalculator from '@/app/components/tools/GratuityCalculator';
import VatCalculatorTool from '@/app/components/tools/VatCalculatorTool';
import CapitalGainsTaxCalculator from '@/app/components/tools/CapitalGainsTaxCalculator';
import InterestCalculator from '@/app/components/tools/finance/Interest Calculator/InterestCalculator';
import InflationAdjustedReturnCalculator from '@/app/components/tools/InflationAdjustedReturnCalculator';
import ROICalculator from '@/app/components/tools/ROICalculator';
import ReverseMortgageCalculator from '@/app/components/tools/ReverseMortgageCalculator';
import PropertyTaxCalculator from '@/app/components/tools/PropertyTaxCalculator';
import InvestmentCalculator from '@/app/components/tools/InvestmentCalculator';
import SIPCalculator from '@/app/components/tools/SIPCalculator';
import FDCalculator from '@/app/components/tools/FDCalculator';
import RDCalculator from '@/app/components/tools/RDCalculator';
import PPFCalculator from '@/app/components/tools/PPFCalculator';
import MutualFundCalculator from '@/app/components/tools/MutualFundCalculator';
import LumpsumVsSIPCalculator from '@/app/components/tools/LumpsumVsSIPCalculator';
import StockReturnCalculator from '@/app/components/tools/StockReturnCalculator';
import CAGRCalculator from '@/app/components/tools/CAGRCalculator';
import DividendReinvestmentCalculator from '@/app/components/tools/DividendReinvestmentCalculator';
import NPVCalculator from '@/app/components/tools/NPVCalculator';
import IRRCalculator from '@/app/components/tools/IRRCalculator';
import APYCalculator from '@/app/components/tools/APYCalculator';
import CreditScoreSimulator from '@/app/components/tools/CreditScoreSimulator';
import BalanceTransferCalculator from '@/app/components/tools/BalanceTransferCalculator';
import CDCalculator from '@/app/components/tools/CDCalculator';
import WhatIsMyIP from '@/app/components/tools/network/Who is IP/WhatIsMyIP';
import LocalIPFinder from '@/app/components/tools/LocalIPFinder';
import DNSLookup from '@/app/components/tools/network/DNS Lookup/DNSLookup';
import WHOISLookup from '@/app/components/tools/network/Who is Lookup/WHOISLookup';
import ReverseDNSLookup from '@/app/components/tools/network/Reverse DNS Lookup/ReverseDNSLookup';
import MXRecordChecker from '@/app/components/tools/MXRecordChecker';
import NSLookup from '@/app/components/tools/NSLookup';
import CNAMELookup from '@/app/components/tools/CNAMELookup';
import IPToHostnameLookup from '@/app/components/tools/IPToHostnameLookup';
import GeoIPLookup from '@/app/components/tools/GeoIPLookup';
import PingSimulator from '@/app/components/tools/PingSimulator';
import TracerouteVisualizer from '@/app/components/tools/TracerouteVisualizer';
import BandwidthSpeedTest from '@/app/components/tools/BandwidthSpeedTest';
import CookieInspector from '@/app/components/tools/CookieInspector';
import BMICalculator from '@/app/components/tools/Health/BMI Calculator/BMICalculator';
import BMRCalculator from '@/app/components/tools/BMRCalculator';
import BodyFatPercentageCalculator from '@/app/components/tools/Health/Body Fat Percentage Calculator/BodyFatPercentageCalculator';
import IdealBodyWeightCalculator from '@/app/components/tools/IdealBodyWeightCalculator';
import WaistToHeightRatioCalculator from '@/app/components/tools/WaistToHeightRatioCalculator';
import WaistToHipRatioCalculator from '@/app/components/tools/WaistToHipRatioCalculator';
import BinaryDecimalConverter from '@/app/components/tools/BinaryToDecimal';
import HexDecimalConverter from '@/app/components/tools/HexDecimalConverter';
import OctalConverter from '@/app/components/tools/converter/Octal Converter/OctalConverter';
import RomanNumeralConverter from '@/app/components/tools/converter/Roman Numeral Converter/RomanNumeralConverter';
import TemperatureConverter from '@/app/components/tools/converter/Temperator Converter/TemperatureConverter';
import CurrencyConverter from '@/app/components/tools/CurrencyConverter';
import LengthDistanceConverter from '@/app/components/tools/converter/Length Distance Converter/LengthDistanceConverter';
import FractionToDecimalConverter from '@/app/components/tools/converter/Fraction Decimal Converter/FractionToDecimalConverter';
import PercentageCalculator from '@/app/components/tools/converter/Percentage Calculator/PercentageCalculator';
import SpeedConverter from '@/app/components/tools/converter/Speed Converter/SpeedConverter';
import AreaConverter from '@/app/components/tools/converter/Area Converter/AreaConverter';
import RatioSimplifierConverter from '@/app/components/tools/converter/Ration Simplifier Converter/RatioSimplifierConverter';
import PressureConverter from '@/app/components/tools/converter/Pressure Converter/PressureConverter';
import ForceConverter from '@/app/components/tools/converter/Force Converter/ForceConverter';
import EnergyConverter from '@/app/components/tools/converter/Energy Converter/EnergyConverter';
import PowerConverter from '@/app/components/tools/converter/Power Converter/PowerConverter';
import FrequencyConverter from '@/app/components/tools/converter/Frequency Converter/FrequencyConverter';
import TorqueConverter from '@/app/components/tools/converter/Torque Converter/TorqueConverter';
import VoltageConverter from '@/app/components/tools/converter/Voltage Converter/VoltageConverter';
import CurrentConverter from '@/app/components/tools/converter/Current Converter/CurrentConverter';
import ResistanceConverter from '@/app/components/tools/ResistanceConverter';
import CapacitanceConverter from '@/app/components/tools/CapacitanceConverter';
import InductanceConverter from '@/app/components/tools/InductanceConverter';
import DataStorageConverter from '@/app/components/tools/DataStorageConverter';
import NumberBaseConverter from '@/app/components/tools/converter/Number Base Converter/NumberBaseConverter';
import AngleConverter from '@/app/components/tools/converter/Angle Converter/AngleConverter';
import VolumeConverter from '@/app/components/tools/converter/Volume Converter/VolumeConverter';
import WeightMassConverter from '@/app/components/tools/converter/Weight Mass Converter/WeightMassConverter';
import InterestRateConverter from '@/app/components/tools/converter/Interest Converter/InterestRateConverter';
import TimeConverter from '@/app/components/tools/converter/Time Converter/TimeConverter';
import CookingMeasurementConverter from '@/app/components/tools/converter/Cooking Measurement Converter/CookingMeasurementConverter';
// New converter tools
import CalendarWeekConverter from '@/app/components/tools/CalendarWeekConverter';
import TimezoneOffsetConverter from '@/app/components/tools/TimezoneOffsetConverter';
import DateDurationCalculator from '@/app/components/tools/DateDurationCalculator';
import AgeInDaysSecondsCalculator from '@/app/components/tools/AgeInDaysSecondsCalculator';
import FuelEfficiencyConverter from '@/app/components/tools/FuelEfficiencyConverter';
// New geometry tools
import PerimeterCalculator from '@/app/components/tools/PerimeterCalculator';
import SurfaceAreaConverter from '@/app/components/tools/SurfaceAreaConverter';
import CubeCubicUnitConverter from '@/app/components/tools/CubeCubicUnitConverter';
// New calculator and converter tools
import UnitPriceCalculator from '@/app/components/tools/UnitPriceCalculator';
import DiscountCalculator from '@/app/components/tools/DiscountCalculator';
import TipCalculator from '@/app/components/tools/TipCalculator';
import EMIAffordabilityCalculator from '@/app/components/tools/EMIAffordabilityCalculator';
import ShoeSizeConverter from '@/app/components/tools/ShoeSizeConverter';
import RingSizeConverter from '@/app/components/tools/RingSizeConverter';
import ClothingSizeConverter from '@/app/components/tools/ClothingSizeConverter';
import BodyMeasurementConverter from '@/app/components/tools/BodyMeasurementConverter';

import { toolFaqData } from '@/app/components/utils/faqMapping';
import CaloriesBurnedCalculator from '@/app/components/tools/CaloriesBurnedCalculator';
import DailyCalorieNeedsCalculator from '@/app/components/tools/DailyCalorieNeedsCalculator';
import TargetHeartRateCalculator from '@/app/components/tools/TargetHeartRateCalculator';
import MaxHeartRateCalculator from '@/app/components/tools/MaxHeartRateCalculator';
import MacroCalculator from '@/app/components/tools/MacroCalculator';
import WaterIntakeCalculator from '@/app/components/tools/WaterIntakeCalculator';
import KetoMacroCalculator from '@/app/components/tools/KetoMacroCalculator';
// New health tools
import CholesterolRatioCalculator from '@/app/components/tools/CholesterolRatioCalculator';
import HbA1cToAverageGlucoseConverter from '@/app/components/tools/HbA1cToAverageGlucoseConverter';
import BabyGrowthPercentileCalculator from '@/app/components/tools/BabyGrowthPercentileCalculator';
import OvulationCalculator from '@/app/components/tools/OvulationCalculator';
import PregnancyWeekCalculator from '@/app/components/tools/PregnancyWeekCalculator';
import ConceptionDateEstimator from '@/app/components/tools/ConceptionDateEstimator';
// New health tools
import DueDateCalculator from '@/app/components/tools/DueDateCalculator';
import AlcoholUnitCalculator from '@/app/components/tools/AlcoholUnitCalculator';
import SmokingCostCalculator from '@/app/components/tools/SmokingCostCalculator';
import CaffeineIntakeCalculator from '@/app/components/tools/CaffeineIntakeCalculator';
import StressLevelSelfAssessment from '@/app/components/tools/StressLevelSelfAssessment';
import SleepCycleCalculator from '@/app/components/tools/SleepCycleCalculator';
// New health tools
import BreastfeedingCalorieCalculator from '@/app/components/tools/BreastfeedingCalorieCalculator';
import FoodCalorieEstimator from '@/app/components/tools/FoodCalorieEstimator';
import PregnancyCalorieCalculator from '@/app/components/tools/PregnancyCalorieCalculator';
import FiberIntakeCalculator from '@/app/components/tools/FiberIntakeCalculator';
import SugarIntakeCalculator from '@/app/components/tools/SugarIntakeCalculator';
import BitwiseCalculator from '@/app/components/tools/BitwiseCalculator';
// Chemistry tools
import ActivityCoefficientCalculator from '@/app/components/tools/ActivityCoefficientCalculator';
import AFRCalculator from '@/app/components/tools/AFRCalculator';
import AlligationCalculator from '@/app/components/tools/AlligationCalculator';
import AtomCalculator from '@/app/components/tools/AtomCalculator';
import AtomEconomyCalculator from '@/app/components/tools/AtomEconomyCalculator';
import AtomicMassCalculator from '@/app/components/tools/AtomicMassCalculator';
import AverageAtomicMassCalculator from '@/app/components/tools/AverageAtomicMassCalculator';
import AvogadrosNumberCalculator from '@/app/components/tools/AvogadrosNumberCalculator';
import BleachDilutionCalculator from '@/app/components/tools/BleachDilutionCalculator';
import BondOrderCalculator from '@/app/components/tools/BondOrderCalculator';
import BufferCapacityCalculator from '@/app/components/tools/BufferCapacityCalculator';
import ChemicalNameCalculator from '@/app/components/tools/ChemicalNameCalculator';
import EffectiveNuclearChargeCalculator from '@/app/components/tools/EffectiveNuclearChargeCalculator';
import ElectronConfigurationCalculator from '@/app/components/tools/ElectronConfigurationCalculator';
import ElectronegativityCalculator from '@/app/components/tools/ElectronegativityCalculator';
import GramsToMolesCalculator from '@/app/components/tools/GramsToMolesCalculator';
import HydrogenIonConcentrationCalculator from '@/app/components/tools/HydrogenIonConcentrationCalculator';
import MolalityCalculator from '@/app/components/tools/MolalityCalculator';
import MolarMassCalculator from '@/app/components/tools/MolarMassCalculator';
import MolecularWeightCalculator from '@/app/components/tools/MolecularWeightCalculator';
import PercentCompositionCalculator from '@/app/components/tools/PercentCompositionCalculator';
import PercentIonicCharacterCalculator from '@/app/components/tools/PercentIonicCharacterCalculator';
import PeriodicTableCalculator from '@/app/components/tools/PeriodicTableCalculator';
import PHCalculator from '@/app/components/tools/PHCalculator';
import PKACalculator from '@/app/components/tools/PKACalculator';
import Base64Tool from '@/app/components/tools/development/Base64 Encoder/Base64Tool';

interface Props {
  params: Promise<{
    toolId: string;
  }>;
}

// Generate static params for all tools (for SEO and performance)
export async function generateStaticParams() {
  const toolIds = getAllToolIds();
  return toolIds.map((toolId) => ({
    toolId: toolId,
  }));
}

// Generate metadata for each tool page (for SEO)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  
  if (!tool) {
    return {
      title: 'Tool Not Found - Quick Mini Tools',
      description: 'The requested tool could not be found.',
    };
  }

  const category = categories.find(c => c.slug === tool.category);
  
  return {
    title: `${tool.name} - Free Online Tool | Quick Mini Tools`,
    description: `${tool.description} Use our free ${tool.name.toLowerCase()} tool online. Fast, secure, and easy to use.`,
    keywords: [
      tool.name.toLowerCase(),
      tool.category,
      category?.name.toLowerCase() || '',
      'online tool',
      'free tool',
      'converter',
      'generator',
      'calculator'
    ],
    openGraph: {
      title: `${tool.name} - Free Online Tool | Quick Mini Tools`,
      description: tool.description,
      url: `https://quickminitools.com/${tool.id}`,
      siteName: 'Quick Mini Tools',
      type: 'website',
    },
    alternates: {
      canonical: `/${tool.id}`,
    },
  };
}

export default async function ToolPage({ params }: Props) {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  
  if (!tool) {
    notFound();
  }

  const category = categories.find(c => c.slug === tool.category);

  // Render the appropriate tool component
  const renderToolComponent = () => {
    switch (tool.id) {
      case 'base64-encoder-decoder-online':
        return <Base64Tool />;
      case 'jwt-debugger-online':
        return <JwtDebuggerTool />;
      case 'text-diff-checker-online-tool':
        return <TextDiffTool />;
      case 'uuid-generator-online-tool':
        return <UuidGeneratorTool />;
      case 'color-converter-hex-rgb-hsl-online':
        return <ColorConverterTool />;
      case 'url-encoder-decoder-online-tool':
        return <UrlEncoderTool />;
      case 'hash-generator-md5-sha1-sha256-online':
        return <HashGeneratorTool />;
      case 'personal-loan-calculator-online':
        return <PersonalLoanCalculator />;
      case 'student-loan-calculator-online':
        return <StudentLoanCalculator />;
      case 'auto-loan-calculator-online':
        return <AutoLoanCalculator />;
      case 'debt-snowball-avalanche-calculator':
        return <DebtPayoffCalculator />;
      case 'payday-loan-calculator-online':
        return <PaydayLoanCalculator />;
      case 'loan-comparison-calculator-online':
        return <LoanComparisonCalculator />;
      case 'credit-card-payoff-calculator':
        return <CreditCardPayoffCalculator />;
      case 'business-loan-calculator-online':
        return <BusinessLoanCalculator />;
      case 'debt-to-income-ratio-calculator':
        return <DebtToIncomeCalculator />;
      case 'rent-vs-buy-calculator-online':
        return <RentVsBuyCalculator />;
      case 'mortgage-calculator-online':
        return <MortgageCalculator />;
      case 'home-affordability-calculator':
        return <HomeAffordabilityCalculator/>;
      case 'pension-calculator-online':
        return <PensionCalculator/>;
      case 'emergency-fund-calculator':
        return <EmergencyFundCalculator/>;
      case 'savings-goal-calculator-online':
        return <SavingsGoalCalculator/>;
      case 'simple-budget-calculator-online':
        return <SimpleBudgetCalculator/>;
      case 'emi-calculator-equated-monthly-installment':
        return <EmiCalculator />;
      case 'retirement-savings-calculator':
        return <RetirementSavingsCalculator />;
      case 'forex-trading-calculator':
        return <ForexTradingCalculator />;
      case 'crypto-profit-calculator-online':
        return <CryptoProfitCalculator />;
      case 'depreciation-calculator-straight-line-declining-balance':
        return <DepreciationCalculator />;
      case 'self-employment-tax-calculator':
        return <SelfEmploymentTaxCalculator />;
      case 'gratuity-calculator-online':
        return <GratuityCalculator />;
      case 'vat-calculator-online':
        return <VatCalculatorTool/>;
      case 'capital-gains-tax-calculator':
        return <CapitalGainsTaxCalculator />;
      case 'interest-calculator-simple-compound':
        return <InterestCalculator />;
      case 'inflation-adjusted-return-calculator':
        return <InflationAdjustedReturnCalculator />;
      case 'roi-calculator-return-on-investment':
        return <ROICalculator />;
      case 'reverse-mortgage-calculator':
        return <ReverseMortgageCalculator />;
      case 'property-tax-calculator-online':
        return <PropertyTaxCalculator />;
      case 'investment-calculator-online':
        return <InvestmentCalculator />;
      case 'sip-calculator-systematic-investment-plan':
        return <SIPCalculator />;
      case 'fd-calculator-fixed-deposit-online':
        return <FDCalculator />;
      case 'rd-calculator-recurring-deposit':
        return <RDCalculator />;
      case 'ppf-calculator-public-provident-fund':
        return <PPFCalculator />;
      case 'mutual-fund-calculator-online':
        return <MutualFundCalculator />;
      case 'lumpsum-vs-sip-calculator':
        return <LumpsumVsSIPCalculator />;
      case 'stock-return-calculator-online':
        return <StockReturnCalculator />;
      case 'cagr-calculator-compound-annual-growth-rate':
        return <CAGRCalculator />;
      case 'dividend-reinvestment-calculator-drip':
        return <DividendReinvestmentCalculator />;
      case 'npv-calculator-net-present-value':
        return <NPVCalculator />;
      case 'irr-calculator-internal-rate-of-return':
        return <IRRCalculator />;
      case 'apy-calculator-annual-percentage-yield':
        return <APYCalculator />;
      case 'credit-score-simulator-online':
        return <CreditScoreSimulator />;
      case 'balance-transfer-calculator':
        return <BalanceTransferCalculator />;
      case 'cd-calculator-certificate-of-deposit':
        return <CDCalculator />;
      case 'what-is-my-ip-address-checker':
        return <WhatIsMyIP />;
      case 'local-ip-finder-private-ip-detector':
        return <LocalIPFinder />;
      case 'dns-lookup-tool-online':
        return <DNSLookup />;
      case 'whois-lookup-domain-information':
        return <WHOISLookup />;
      case 'reverse-dns-lookup-ptr-records':
        return <ReverseDNSLookup />;
      case 'mx-record-checker-email-dns':
        return <MXRecordChecker />;
      case 'ns-lookup-name-server-checker':
        return <NSLookup />;
      case 'cname-lookup-canonical-name':
        return <CNAMELookup />;
      case 'ip-to-hostname-lookup-reverse':
        return <IPToHostnameLookup />;
      case 'geo-ip-lookup-location-finder':
        return <GeoIPLookup />;
      case 'ping-simulator-online-tool':
        return <PingSimulator />;
      case 'traceroute-visualizer-network-path':  
        return <TracerouteVisualizer />;
      case 'bandwidth-speed-test-online':
        return <BandwidthSpeedTest/>;
      case 'cookie-inspector-browser-tool':
        return <CookieInspector />;
      case 'bmi-calculator-body-mass-index':
        return <BMICalculator />;
      case 'bmr-calculator-basal-metabolic-rate':
        return <BMRCalculator />;
      case 'body-fat-percentage-calculator':
        return <BodyFatPercentageCalculator />;
      case 'ideal-body-weight-calculator':
        return <IdealBodyWeightCalculator />;
      case 'waist-to-height-ratio-calculator':
        return <WaistToHeightRatioCalculator />;
      case 'waist-to-hip-ratio-calculator':
        return <WaistToHipRatioCalculator />;
      case 'calories-burned-calculator':
        return <CaloriesBurnedCalculator />;
      case 'daily-calorie-needs-calculator':
        return <DailyCalorieNeedsCalculator />;
      case 'target-heart-rate-calculator':
        return <TargetHeartRateCalculator />;
      case 'max-heart-rate-calculator':
        return <MaxHeartRateCalculator />;
      case 'macro-calculator-protein-carbs-fat':
        return <MacroCalculator />;
      case 'water-intake-calculator-daily':
        return <WaterIntakeCalculator />;
      case 'keto-macro-calculator':
        return <KetoMacroCalculator />;
      case 'binary-decimal-converter':
        return <BinaryDecimalConverter />;
      case 'hex-decimal-converter':
        return <HexDecimalConverter />;
      case 'octal-converter':
        return <OctalConverter />;
      case 'roman-numeral-converter':
        return <RomanNumeralConverter />;
      case 'temperature-converter-celsius-fahrenheit-kelvin':
        return <TemperatureConverter />;
      case 'currency-converter-online':
        return <CurrencyConverter />;
      case 'length-distance-converter-m-cm-inch-feet-km-miles':
        return <LengthDistanceConverter />;
      case 'fraction-to-decimal-converter':
        return <FractionToDecimalConverter />;
      case 'percentage-calculator':
        return <PercentageCalculator />;
      case 'speed-converter-kmh-mph-ms-knots':
        return <SpeedConverter />;
      case 'area-converter-sqm-sqft-acre-hectare':
        return <AreaConverter />;
      case 'ratio-simplifier-converter':
        return <RatioSimplifierConverter />;
      case 'pressure-converter-pa-atm-psi-bar':
        return <PressureConverter />;
      case 'force-converter-newtons-dynes-pound-force':
        return <ForceConverter />;
      case 'energy-converter-joules-calories-btu-kwh':
        return <EnergyConverter />;
      case 'power-converter-watts-horsepower-btu-hr':
        return <PowerConverter />;
      case 'frequency-converter-hz-khz-mhz-ghz':
        return <FrequencyConverter />;
      case 'torque-converter-nm-ft-lb-in-lb':
        return <TorqueConverter />;
      case 'voltage-converter-volts-millivolts-kilovolts':
        return <VoltageConverter />;
      case 'current-converter-amperes-milliamps':
        return <CurrentConverter />;
      case 'resistance-converter':
        return <ResistanceConverter />;
      case 'capacitance-converter':
        return <CapacitanceConverter />;
      case 'inductance-converter':
        return <InductanceConverter />;
      case 'data-storage-converter':
        return <DataStorageConverter />;
      case 'number-base-converter':
        return <NumberBaseConverter />;
      case 'angle-converter-degrees-radians-gradians':
        return <AngleConverter />;
      case 'volume-converter-liters-ml-gallons-m3':
        return <VolumeConverter />;
      case 'kilogram-to-pound-converter':
      case 'gram-to-ounce-converter':
      case 'metric-ton-us-ton-converter':
      case 'stone-pound-converter':
      case 'carat-converter-jewelry':
        return <WeightMassConverter />;
      case 'interest-rate-converter-nominal-effective':
        return <InterestRateConverter />;
      case 'time-converter-hours-minutes-seconds':
        return <TimeConverter />;
      case 'cooking-measurement-converter':
        return <CookingMeasurementConverter />;
      case 'calendar-week-converter':
        return <CalendarWeekConverter />;
      case 'timezone-offset-converter-utc-ist-est':
        return <TimezoneOffsetConverter />;
      case 'date-duration-calculator':
        return <DateDurationCalculator />;
      case 'age-in-days-seconds-calculator':
        return <AgeInDaysSecondsCalculator />;
      case 'fuel-efficiency-converter-kml-mpg-l100km':
        return <FuelEfficiencyConverter />;
      // New geometry tools
      case 'perimeter-calculator-rectangles-circles':
        return <PerimeterCalculator />;
      case 'surface-area-converter':
        return <SurfaceAreaConverter />;
      case 'cube-cubic-unit-converter':
        return <CubeCubicUnitConverter />;
      // New calculator and converter tools
      case 'unit-price-calculator':
        return <UnitPriceCalculator />;
      case 'discount-calculator-percentage-off':
        return <DiscountCalculator />;
      case 'gst-calculator-tax-add-remove':
        return <GSTCalculator />;
      case 'tip-calculator-split-bill':
        return <TipCalculator />;
      case 'emi-affordability-calculator':
        return <EMIAffordabilityCalculator />;
      case 'shoe-size-converter-us-uk-eu-cm':
        return <ShoeSizeConverter />;
      case 'ring-size-converter-us-uk-eu':
        return <RingSizeConverter />;
      case 'clothing-size-converter':
        return <ClothingSizeConverter />;
      case 'body-measurement-converter-inches-cm':
        return <BodyMeasurementConverter />;
      // New health tools
      case 'cholesterol-ratio-calculator':
        return <CholesterolRatioCalculator />;
      case 'hba1c-to-average-glucose-converter':
        return <HbA1cToAverageGlucoseConverter />;
      case 'baby-growth-percentile-calculator':
        return <BabyGrowthPercentileCalculator />;
      case 'ovulation-calculator':
        return <OvulationCalculator />;
      case 'pregnancy-week-calculator':
        return <PregnancyWeekCalculator />;
      case 'conception-date-estimator':
        return <ConceptionDateEstimator />;
      case 'due-date-calculator-pregnancy':
        return <DueDateCalculator />;
      case 'alcohol-unit-calculator':
        return <AlcoholUnitCalculator />;
      case 'smoking-cost-calculator':
        return <SmokingCostCalculator />;
      case 'caffeine-intake-calculator':
        return <CaffeineIntakeCalculator />;
      case 'stress-level-self-assessment':
        return <StressLevelSelfAssessment />;
      case 'sleep-cycle-calculator':
        return <SleepCycleCalculator />;
      case 'breastfeeding-calorie-calculator':
        return <BreastfeedingCalorieCalculator />;
      case 'food-calorie-estimator':
        return <FoodCalorieEstimator />;
      case 'pregnancy-calorie-calculator':
        return <PregnancyCalorieCalculator />;
      case 'fiber-intake-calculator':
        return <FiberIntakeCalculator />;
      case 'sugar-intake-calculator':
        return <SugarIntakeCalculator />;
      case 'bitwise-calculator-network-tool':
        return <BitwiseCalculator />;
      // Chemistry tools
      case 'activity-coefficient-calculator':
        return <ActivityCoefficientCalculator />;
      case 'afr-calculator':
        return <AFRCalculator />;
      case 'alligation-calculator':
        return <AlligationCalculator />;
      case 'atom-calculator':
        return <AtomCalculator />;
      case 'atom-economy-calculator':
        return <AtomEconomyCalculator />;
      case 'atomic-mass-calculator':
        return <AtomicMassCalculator />;
      case 'average-atomic-mass-calculator':
        return <AverageAtomicMassCalculator />;
      case 'avogadros-number-calculator':
        return <AvogadrosNumberCalculator />;
      case 'bleach-dilution-calculator':
        return <BleachDilutionCalculator />;
      case 'bond-order-calculator':
        return <BondOrderCalculator />;
      case 'buffer-capacity-calculator':
        return <BufferCapacityCalculator />;
      case 'chemical-name-calculator':
        return <ChemicalNameCalculator />;
      case 'effective-nuclear-charge-calculator':
        return <EffectiveNuclearChargeCalculator />;
      case 'electron-configuration-calculator':
        return <ElectronConfigurationCalculator />;
      case 'electronegativity-calculator':
        return <ElectronegativityCalculator />;
      case 'grams-to-moles-calculator':
        return <GramsToMolesCalculator />;
      case 'hydrogen-ion-concentration-calculator':
        return <HydrogenIonConcentrationCalculator />;
      case 'molality-calculator':
        return <MolalityCalculator />;
      case 'molar-mass-calculator':
        return <MolarMassCalculator />;
      case 'molecular-weight-calculator':
        return <MolecularWeightCalculator />;
      case 'percent-composition-calculator':
        return <PercentCompositionCalculator />;
      case 'percent-ionic-character-calculator':
        return <PercentIonicCharacterCalculator />;
      case 'periodic-table-calculator':
        return <PeriodicTableCalculator />;
      case 'ph-calculator':
        return <PHCalculator />;
      case 'pka-calculator':
        return <PKACalculator />;
      default:
        // Default placeholder for tools that haven't been implemented yet
        return (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="text-center space-y-4">
              <div className="text-6xl">{tool.icon}</div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {tool.name} Tool
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {tool.description}
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  🚀 This is a placeholder for the {tool.name} functionality.
                  <br />
                  The actual tool implementation will be added here.
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <ToolSkeleton tool={tool} category={category} faqData={toolFaqData[tool.id]}>
      {renderToolComponent()}
    </ToolSkeleton>
  );
}