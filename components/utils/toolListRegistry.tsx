import React from 'react';
import Base64Tool from '@/components/tools/development/Base64 Encoder/Base64Tool';
import UuidGeneratorTool from '@/components/tools/development/UUID Generator/UuidGeneratorTool';
import JwtDebuggerTool from '@/components/tools/development/JWT Debugger/JwtDebugger';
import HashGenerator from '@/components/tools/development/Hash Generator/HashGenerator';
import TextDiffChecker from '@/components/tools/development/Text Diff Checker/TextDiffChecker';
import ColorConverterTool from '@/components/tools/development/Color Converter/ColorConverterTool';
import JsonFormatter from '@/components/tools/development/Json Formatter/JsonFormatter';
import UrlEncoder from '@/components/tools/development/URL Encoder/UrlEncoder';

// Finance Tools
import AutoLoanCalculator from '@/components/tools/finance/Auto Loan Calculator/AutoLoanCalculator';
import CreditCardPayoffCalculator from '@/components/tools/finance/Credit Card Payoff Calculator/CreditCardPayoffCalculator';
import BusinessLoanCalculator from '@/components/tools/finance/Business Loan Calculator/BusinessLoanCalculator';
import CAGRCalculator from '@/components/tools/finance/CAGR Calculator/CAGRCalculator';
import CapitalGainsTaxCalculator from '@/components/tools/finance/Capital Gain Tax Calculator/CapitalGainsTaxCalculator';
import BalanceTransferCalculator from '@/components/tools/finance/Balance Transfer Calculator/BalanceTransferCalculator';
import AFRCalculator from '@/components/tools/finance/AFR Calculator/AFRCalculator';
import APYCalculator from '@/components/tools/finance/APY Calculator/APYCalculator';
import CDCalculator from '@/components/tools/finance/CD Calculator/CDCalculator';
import CreditScoreSimulator from '@/components/tools/finance/Credit Score Simulator/CreditScoreSimulator';
import PersonalLoanCalculator from '../tools/finance/Personal Loan Calculator/PersonalLoanCalculator';

// Physics Tools
import ArrowSpeedCalculator from '../tools/physics/Arrow Speed Calculator/ArrowSpeedCalculator';
import AccelerationCalculator from '../tools/physics/Acceleration Calculator/AccelerationCalculator';
import AmplitudeCalculator from '../tools/physics/Amplitude Calculator/AmplitudeCalculator';
import AngleOfBankingCalculator from '../tools/physics/Angle of Banking Calculator/AngleOfBankingCalculator';
import AngularAccelerationCalculator from '../tools/physics/Angular Acceleration Calculator/AngularAccelerationCalculator';
import AngularDisplacementCalculator from '../tools/physics/Angular Displacement Calculator/AngularDisplacementCalculator';
import AngularFrequencyCalculator from '../tools/physics/Angular Frequency Calculator/AngularFrequencyCalculator';
import AngularMomentumCalculator from '../tools/physics/Angular Momentum Calculator/AngularMomentumCalculator';
import AttenuationCalculator from '../tools/physics/Attenuation Calculator/AttenuationCalculator';
import BallisticCoefficientCalculator from '../tools/physics/Ballistic Coefficient Calculator/BallisticCoefficientCalculator';
import BernoulliEquationCalculator from '../tools/physics/Bernoulli Equation Calculator/BernoulliEquationCalculator';
import BlastRadiusCalculator from '../tools/physics/Blast Radius Calculator/BlastRadiusCalculator';
import BulletEnergyCalculator from '../tools/physics/Bullet Energy Calculator/BulletEnergyCalculator';
import BuoyancyCalculator from '../tools/physics/Buoyancy Calculator/BuoyancyCalculator';
import CapacitanceCalculator from '../tools/physics/Capacitance Calculator/CapacitanceCalculator';
import CarCenterOfMassCalculator from '../tools/physics/Car Center of Mass Calculator/CarCenterOfMassCalculator';
import CarCrashCalculator from '../tools/physics/Car Crash Calculator/CarCrashCalculator';
import CarJumpDistanceCalculator from '../tools/physics/Car Jump Distance Calculator/CarJumpDistanceCalculator';
import CentripetalForceCalculator from '../tools/physics/Centripetal Force Calculator/CentripetalForceCalculator';
import ConservationOfMomentumCalculator from '../tools/physics/Conservation of Momentum Calculator/ConservationOfMomentumCalculator';
import CoulombsLawCalculator from '../tools/physics/Coulombs Law Calculator/CoulombsLawCalculator';
import DeBroglieWavelengthCalculator from '../tools/physics/De Broglie Wavelength Calculator/DeBroglieWavelengthCalculator';
import DensityCalculator from '../tools/physics/Density Calculator/DensityCalculator';
import DisplacementCalculator from '../tools/physics/Displacement Calculator/DisplacementCalculator';
import DopplerEffectCalculator from '../tools/physics/Doppler Effect Calculator/DopplerEffectCalculator';
import EinsteinMassEnergyCalculator from '../tools/physics/Einstein Mass Energy Calculator/EinsteinMassEnergyCalculator';
import EirpCalculator from '../tools/physics/EIRP Calculator/EirpCalculator';
import ElasticPotentialEnergyCalculator from '../tools/physics/Elastic Potential Energy Calculator/ElasticPotentialEnergyCalculator';
import ElectricFieldCalculator from '../tools/physics/Electric Field Calculator/ElectricFieldCalculator';
import ElectricPotentialCalculator from '../tools/physics/Electric Potential Calculator/ElectricPotentialCalculator';
import FluidPressureCalculator from '../tools/physics/Fluid Pressure Calculator/FluidPressureCalculator';
import FocalLengthCalculator from '../tools/physics/Focal Length Calculator/FocalLengthCalculator';
import ForceCalculator from '../tools/physics/Force Calculator/ForceCalculator';
import FreeFallCalculator from '../tools/physics/Free Fall Calculator/FreeFallCalculator';
import FreeFallWithAirResistanceCalculator from '../tools/physics/Free Fall with Air Resistance Calculator/FreeFallWithAirResistanceCalculator';
import FrequencyCalculator from '../tools/physics/Frequency Calculator/FrequencyCalculator';
import FrictionCalculator from '../tools/physics/Friction Calculator/FrictionCalculator';
import GForceCalculator from '../tools/physics/G Force Calculator/GForceCalculator';
import GravitationalForceCalculator from '../tools/physics/Gravitational Force Calculator/GravitationalForceCalculator';
import GroundSpeedCalculator from '../tools/physics/Ground Speed Calculator/GroundSpeedCalculator';
import HarmonicOscillatorCalculator from '../tools/physics/Harmonic Oscillator Calculator/HarmonicOscillatorCalculator';
import HeatCapacityCalculator from '../tools/physics/Heat Capacity Calculator/HeatCapacityCalculator';
import HooksLawCalculator from '../tools/physics/Hooks Law Calculator/HooksLawCalculator';
import HorizontalProjectileMotionCalculator from '../tools/physics/Horizontal Projectile Motion Calculator/HorizontalProjectileMotionCalculator';
import IdealGasLawCalculator from '../tools/physics/Ideal Gas Law Calculator/IdealGasLawCalculator';
import ImpactEnergyCalculator from '../tools/physics/Impact Energy Calculator/ImpactEnergyCalculator';
import ImpulseAndMomentumCalculator from '../tools/physics/Impulse and Momentum Calculator/ImpulseAndMomentumCalculator';
import InclinedPlaneCalculator from '../tools/physics/Inclined Plane Calculator/InclinedPlaneCalculator';
import KineticEnergyCalculator from '../tools/physics/Kinetic Energy Calculator/KineticEnergyCalculator';
import LatentHeatCalculator from '../tools/physics/Latent Heat Calculator/LatentHeatCalculator';
import MagneticFieldCalculator from '../tools/physics/Magnetic Field Calculator/MagneticFieldCalculator';
import MagnificationCalculator from '../tools/physics/Magnification Calculator/MagnificationCalculator';
import MagnitudeOfAccelerationCalculator from '../tools/physics/Magnitude of Acceleration Calculator/MagnitudeOfAccelerationCalculator';
import MaximumHeightCalculator from '../tools/physics/Maximum Height Calculator/MaximumHeightCalculator';
import MomentOfInertiaCalculator from '../tools/physics/Moment of Inertia Calculator/MomentOfInertiaCalculator';
import MomentumCalculator from '../tools/physics/Momentum Calculator/MomentumCalculator';
import MuzzleVelocityCalculator from '../tools/physics/Muzzle Velocity Calculator/MuzzleVelocityCalculator';
import NetForceCalculator from '../tools/physics/Net Force Calculator/NetForceCalculator';
import NewtonsSecondLawCalculator from '../tools/physics/Newtons Second Law Calculator/NewtonsSecondLawCalculator';
import NewtonsThirdLawCalculator from '../tools/physics/Newtons Third Law Calculator/NewtonsThirdLawCalculator';
import NormalForceCalculator from '../tools/physics/Normal Force Calculator/NormalForceCalculator';
import OhmsLawCalculator from '../tools/physics/Ohms Law Calculator/OhmsLawCalculator';
import PendulumCalculator from '../tools/physics/Pendulum Calculator/PendulumCalculator';
import PeriodCalculator from '../tools/physics/Period Calculator/PeriodCalculator';
import PhotonEnergyCalculator from '../tools/physics/Photon Energy Calculator/PhotonEnergyCalculator';
import PolarMomentOfInertiaCalculator from '../tools/physics/Polar Moment of Inertia Calculator/PolarMomentOfInertiaCalculator';
import PotentialEnergyCalculator from '../tools/physics/Potential Energy Calculator/PotentialEnergyCalculator';
import PowerCalculator from '../tools/physics/Power Calculator/PowerCalculator';
import PowerToWeightRatioCalculator from '../tools/physics/Power To Weight Ratio Calculator/PowerToWeightRatioCalculator';
import PressureCalculator from '../tools/physics/Pressure Calculator/PressureCalculator';
import ProjectileMotionCalculator from '../tools/physics/Projectile Motion Calculator/ProjectileMotionCalculator';
import ProjectileRangeCalculator from '../tools/physics/Projectile Range Calculator/ProjectileRangeCalculator';
import QuarterMileCalculator from '../tools/physics/Quarter Mile Calculator/QuarterMileCalculator';
import ReactionTimeCalculator from '../tools/physics/Reaction Time Calculator/ReactionTimeCalculator';
import RecoilEnergyCalculator from '../tools/physics/Recoil Energy Calculator/RecoilEnergyCalculator';
import ReducedMassCalculator from '../tools/physics/Reduced Mass Calculator/ReducedMassCalculator';
import RefractionCalculator from '../tools/physics/Refraction Calculator/RefractionCalculator';
import RelativisticKineticEnergyCalculator from '../tools/physics/Relativistic Kinetic Energy Calculator/RelativisticKineticEnergyCalculator';
import ResistanceCalculator from '../tools/physics/Resistance Calculator/ResistanceCalculator';
import ResultantVelocityCalculator from '../tools/physics/Resultant Velocity Calculator/ResultantVelocityCalculator';
import RollingResistanceCalculator from '../tools/physics/Rolling Resistance Calculator/RollingResistanceCalculator';
import SurfaceTensionCalculator from '../tools/physics/Surface Tension Calculator/SurfaceTensionCalculator';
import TangentialVelocityCalculator from '../tools/physics/Tangential Velocity Calculator/TangentialVelocityCalculator';
import TensionCalculator from '../tools/physics/Tension Calculator/TensionCalculator';
import TerminalVelocityCalculator from '../tools/physics/Terminal Velocity Calculator/TerminalVelocityCalculator';
import ThermalExpansionCalculator from '../tools/physics/Thermal Expansion Calculator/ThermalExpansionCalculator';
import ThinLensCalculator from '../tools/physics/Thin Lens Calculator/ThinLensCalculator';
import TimeDilationCalculator from '../tools/physics/Time Dilation Calculator/TimeDilationCalculator';
import TimeOfFlightCalculator from '../tools/physics/Time of Flight Calculator/TimeOfFlightCalculator';
import TntEquivalentCalculator from '../tools/physics/TNT Equivalent Calculator/TntEquivalentCalculator';
import TrajectoryCalculator from '../tools/physics/Trajectory Calculator/TrajectoryCalculator';
import VelocityCalculator from '../tools/physics/Velocity Calculator/VelocityCalculator';
import ViscosityCalculator from '../tools/physics/Viscosity Calculator/ViscosityCalculator';
import WarpSpeedCalculator from '../tools/physics/Warp Speed Calculator/WarpSpeedCalculator';
import WattConverter from '../tools/physics/Watt Converter/WattConverter';
import WaveSpeedCalculator from '../tools/physics/Wave Speed Calculator/WaveSpeedCalculator';
import WavelengthCalculator from '../tools/physics/Wavelength Calculator/WavelengthCalculator';
import WeightOnOtherPlanetsCalculator from '../tools/physics/Weight on Other Planets Calculator/WeightOnOtherPlanetsCalculator';
import WorkCalculator from '../tools/physics/Work Calculator/WorkCalculator';
import WorkAndPowerCalculator from '../tools/physics/Work and Power Calculator/WorkAndPowerCalculator';
import SledRideCalculator from '../tools/physics/Sled Ride Calculator/SledRideCalculator';
import SuvatCalculator from '../tools/physics/SUVAT Calculator/SuvatCalculator';
import StoppingDistanceCalculator from '../tools/physics/Stopping Distance Calculator/StoppingDistanceCalculator';
import SignalToNoiseRatioCalculator from '../tools/physics/Signal To Noise Ratio Calculator/SignalToNoiseRatioCalculator';

// Ecology Tools
import PopulationGrowthCalculator from '../tools/ecology/Population Growth Calculator/PopulationGrowthCalculator';
import LogisticGrowthCalculator from '../tools/ecology/Logistic Growth Calculator/LogisticGrowthCalculator';
import ExponentialGrowthCalculator from '../tools/ecology/Exponential Growth Calculator/ExponentialGrowthCalculator';
import PopulationDensityCalculator from '../tools/ecology/Population Density Calculator/PopulationDensityCalculator';
import DemographicTransitionCalculator from '../tools/ecology/Demographic Transition Calculator/DemographicTransitionCalculator';
import LifeTableCalculator from '../tools/ecology/Life Table Calculator/LifeTableCalculator';
import ReproductiveRateCalculator from '../tools/ecology/Reproductive Rate Calculator/ReproductiveRateCalculator';
import MigrationImpactCalculator from '../tools/ecology/Migration Impact Calculator/MigrationImpactCalculator';
import FoodWebCalculator from '../tools/ecology/Food Web Calculator/FoodWebCalculator';
import EnergyFlowCalculator from '../tools/ecology/Energy Flow Calculator/EnergyFlowCalculator';
import BiomassCalculator from '../tools/ecology/Biomass Calculator/BiomassCalculator';
import ProductivityCalculator from '../tools/ecology/Productivity Calculator/ProductivityCalculator';
import NutrientCyclingCalculator from '../tools/ecology/Nutrient Cycling Calculator/NutrientCyclingCalculator';
import EcosystemResilienceCalculator from '../tools/ecology/Ecosystem Resilience Calculator/EcosystemResilienceCalculator';
import SuccessionCalculator from '../tools/ecology/Succession Calculator/SuccessionCalculator';
import EcosystemServicesCalculator from '../tools/ecology/Ecosystem Services Calculator/EcosystemServicesCalculator';
import HabitatFragmentationCalculator from '../tools/ecology/Habitat Fragmentation Calculator/HabitatFragmentationCalculator';
import EcosystemMetabolismCalculator from '../tools/ecology/Ecosystem Metabolism Calculator/EcosystemMetabolismCalculator';
import CarbonFootprintCalculator from '../tools/ecology/Carbon Footprint Calculator/CarbonFootprintCalculator';
import EcologicalFootprintCalculator from '../tools/ecology/Ecological Footprint Calculator/EcologicalFootprintCalculator';
import PollutionDispersionCalculator from '../tools/ecology/Pollution Dispersion Calculator/PollutionDispersionCalculator';
import BioaccumulationCalculator from '../tools/ecology/Bioaccumulation Calculator/BioaccumulationCalculator';
import ToxicityAssessmentCalculator from '../tools/ecology/Toxicity Assessment Calculator/ToxicityAssessmentCalculator';
import EnvironmentalImpactAssessment from '../tools/ecology/Environmental Impact Assessment/EnvironmentalImpactAssessment';
import NoisePollutionCalculator from '../tools/ecology/Noise Pollution Calculator/NoisePollutionCalculator';
import LightPollutionCalculator from '../tools/ecology/Light Pollution Calculator/LightPollutionCalculator';
import ThermalPollutionCalculator from '../tools/ecology/Thermal Pollution Calculator/ThermalPollutionCalculator';
import EnvironmentalRiskCalculator from '../tools/ecology/Environmental Risk Calculator/EnvironmentalRiskCalculator';
import MinimumViablePopulationCalculator from '../tools/ecology/Minimum Viable Population Calculator/MinimumViablePopulationCalculator';
import ProtectedAreaCalculator from '../tools/ecology/Protected Area Calculator/ProtectedAreaCalculator';
import CorridorDesignCalculator from '../tools/ecology/Corridor Design Calculator/CorridorDesignCalculator';
import ExtinctionRiskCalculator from '../tools/ecology/Extinction Risk Calculator/ExtinctionRiskCalculator';
import HabitatSuitabilityCalculator from '../tools/ecology/Habitat Suitability Calculator/HabitatSuitabilityCalculator';
import ConservationPriorityCalculator from '../tools/ecology/Conservation Priority Calculator/ConservationPriorityCalculator';
import RestorationSuccessCalculator from '../tools/ecology/Restoration Success Calculator/RestorationSuccessCalculator';
import InvasiveSpeciesImpactCalculator from '../tools/ecology/Invasive Species Impact Calculator/InvasiveSpeciesImpactCalculator';
import ConservationGeneticsCalculator from '../tools/ecology/Conservation Genetics Calculator/ConservationGeneticsCalculator';
import EcosystemRestorationCalculator from '../tools/ecology/Ecosystem Restoration Calculator/EcosystemRestorationCalculator';
import SpeciesRichnessCalculator from '../tools/ecology/Species Richness Calculator/SpeciesRichnessCalculator';
import ShannonDiversityCalculator from '../tools/ecology/Shannon Diversity Calculator/ShannonDiversityCalculator';
import SimpsonDiversityCalculator from '../tools/ecology/Simpson Diversity Calculator/SimpsonDiversityCalculator';
import BetaDiversityCalculator from '../tools/ecology/Beta Diversity Calculator/BetaDiversityCalculator';
import SpeciesAbundanceCalculator from '../tools/ecology/Species Abundance Calculator/SpeciesAbundanceCalculator';
import BiodiversityHotspotCalculator from '../tools/ecology/Biodiversity Hotspot Calculator/BiodiversityHotspotCalculator';
import EndemismCalculator from '../tools/ecology/Endemism Calculator/EndemismCalculator';
import PhylogeneticDiversityCalculator from '../tools/ecology/Phylogenetic Diversity Calculator/PhylogeneticDiversityCalculator';
import FunctionalDiversityCalculator from '../tools/ecology/Functional Diversity Calculator/FunctionalDiversityCalculator';
import BiodiversityLossCalculator from '../tools/ecology/Biodiversity Loss Calculator/BiodiversityLossCalculator';
import ClimateChangeImpactCalculator from '../tools/ecology/Climate Change Impact Calculator/ClimateChangeImpactCalculator';
import CarbonSequestrationCalculator from '../tools/ecology/Carbon Sequestration Calculator/CarbonSequestrationCalculator';
import ClimateRefugeCalculator from '../tools/ecology/Climate Refuge Calculator/ClimateRefugeCalculator';
import PhenologyCalculator from '../tools/ecology/Phenology Calculator/PhenologyCalculator';
import RangeShiftCalculator from '../tools/ecology/Range Shift Calculator/RangeShiftCalculator';
import ClimateVelocityCalculator from '../tools/ecology/Climate Velocity Calculator/ClimateVelocityCalculator';
import AdaptationCapacityCalculator from '../tools/ecology/Adaptation Capacity Calculator/AdaptationCapacityCalculator';
import ClimateStressCalculator from '../tools/ecology/Climate Stress Calculator/ClimateStressCalculator';
import MitigationPotentialCalculator from '../tools/ecology/Mitigation Potential Calculator/MitigationPotentialCalculator';
import ClimateResilienceCalculator from '../tools/ecology/Climate Resilience Calculator/ClimateResilienceCalculator';
import WaterQualityIndexCalculator from '../tools/ecology/Water Quality Index Calculator/WaterQualityIndexCalculator';
import DissolvedOxygenCalculator from '../tools/ecology/Dissolved Oxygen Calculator/DissolvedOxygenCalculator';
import EutrophicationCalculator from '../tools/ecology/Eutrophication Calculator/EutrophicationCalculator';
import StreamHealthCalculator from '../tools/ecology/Stream Health Calculator/StreamHealthCalculator';
import WetlandFunctionCalculator from '../tools/ecology/Wetland Function Calculator/WetlandFunctionCalculator';
import AquaticToxicityCalculator from '../tools/ecology/Aquatic Toxicity Calculator/AquaticToxicityCalculator';
import WaterFlowCalculator from '../tools/ecology/Water Flow Calculator/WaterFlowCalculator';
import SedimentTransportCalculator from '../tools/ecology/Sediment Transport Calculator/SedimentTransportCalculator';
import RiparianBufferCalculator from '../tools/ecology/Riparian Buffer Calculator/RiparianBufferCalculator';
import WaterStressCalculator from '../tools/ecology/Water Stress Calculator/WaterStressCalculator';
import SoilHealthIndexCalculator from '../tools/ecology/Soil Health Index Calculator/SoilHealthIndexCalculator';
import SoilOrganicMatterCalculator from '../tools/ecology/Soil Organic Matter Calculator/SoilOrganicMatterCalculator';
import SoilErosionCalculator from '../tools/ecology/Soil Erosion Calculator/SoilErosionCalculator';
import SoilCompactionCalculator from '../tools/ecology/Soil Compaction Calculator/SoilCompactionCalculator';
import SoilMoistureCalculator from '../tools/ecology/Soil Moisture Calculator/SoilMoistureCalculator';
import SoilPhCalculator from '../tools/ecology/Soil pH Calculator/SoilPhCalculator';
import SoilMicrobialActivityCalculator from '../tools/ecology/Soil Microbial Activity Calculator/SoilMicrobialActivityCalculator';
import SoilStructureCalculator from '../tools/ecology/Soil Structure Calculator/SoilStructureCalculator';
import SoilDegradationCalculator from '../tools/ecology/Soil Degradation Calculator/SoilDegradationCalculator';
import WasteGenerationCalculator from '../tools/ecology/Waste Generation Calculator/WasteGenerationCalculator';
import WasteReductionCalculator from '../tools/ecology/Waste Reduction Calculator/WasteReductionCalculator';
import RecyclingEfficiencyCalculator from '../tools/ecology/Recycling Efficiency Calculator/RecyclingEfficiencyCalculator';
import CompostingCalculator from '../tools/ecology/Composting Calculator/CompostingCalculator';
import LandfillImpactCalculator from '../tools/ecology/Landfill Impact Calculator/LandfillImpactCalculator';
import WasteToEnergyCalculator from '../tools/ecology/Waste To Energy Calculator/WasteToEnergyCalculator';
import CircularEconomyCalculator from '../tools/ecology/Circular Economy Calculator/CircularEconomyCalculator';
import WasteFootprintCalculator from '../tools/ecology/Waste Footprint Calculator/WasteFootprintCalculator';
import WasteHierarchyCalculator from '../tools/ecology/Waste Hierarchy Calculator/WasteHierarchyCalculator';
import WastePreventionCalculator from '../tools/ecology/Waste Prevention Calculator/WastePreventionCalculator';
import EnergyEfficiencyCalculator from '../tools/ecology/Energy Efficiency Calculator/EnergyEfficiencyCalculator';
import RenewableEnergyPotentialCalculator from '../tools/ecology/Renewable Energy Potential Calculator/RenewableEnergyPotentialCalculator';
import EnergyFootprintCalculator from '../tools/ecology/Energy Footprint Calculator/EnergyFootprintCalculator';
import BioenergyCalculator from '../tools/ecology/Bioenergy Calculator/BioenergyCalculator';
import EnergyStorageCalculator from '../tools/ecology/Energy Storage Calculator/EnergyStorageCalculator';
import EnergyTransportCalculator from '../tools/ecology/Energy Transport Calculator/EnergyTransportCalculator';
import EnergyDemandCalculator from '../tools/ecology/Energy Demand Calculator/EnergyDemandCalculator';
import EnergyBalanceCalculator from '../tools/ecology/Energy Balance Calculator/EnergyBalanceCalculator';
import EnergyReturnCalculator from '../tools/ecology/Energy Return Calculator/EnergyReturnCalculator';
import EnergyTransitionCalculator from '../tools/ecology/Energy Transition Calculator/EnergyTransitionCalculator';

const toolListRegistry: Record<string, React.ComponentType> = {
  "base64-encoder-decoder": Base64Tool,
  "uuid-generator": UuidGeneratorTool,
  "jwt-debugger": JwtDebuggerTool,
  "hash-generator": HashGenerator,
  "text-diff-checker": TextDiffChecker,
  "color-converter": ColorConverterTool,
  "json-formatter": JsonFormatter,
  "url-encoder-decoder": UrlEncoder,
  
  // Finance Tools
  "auto-loan-calculator": AutoLoanCalculator,
  "credit-card-payoff-calculator": CreditCardPayoffCalculator,
  "business-loan-calculator": BusinessLoanCalculator,
  "cagr-calculator": CAGRCalculator,
  "capital-gain-tax-calculator": CapitalGainsTaxCalculator,
  "balance-transfer-calculator": BalanceTransferCalculator,
  "applicable-federal-rate-calculator": AFRCalculator,
  "annual-percentage-yield-calculator": APYCalculator,
  "certificate-of-deposit-calculator": CDCalculator,
  "credit-score-simulator": CreditScoreSimulator,
  "personal-loan-calculator": PersonalLoanCalculator,
  
  // Physics Tools
  "arrow-speed-calculator": ArrowSpeedCalculator,
  "acceleration-calculator": AccelerationCalculator,
  "amplitude-calculator": AmplitudeCalculator,
  "angle-of-banking-calculator": AngleOfBankingCalculator,
  "angular-acceleration-calculator": AngularAccelerationCalculator,
  "angular-displacement-calculator": AngularDisplacementCalculator,
  "angular-frequency-calculator": AngularFrequencyCalculator,
  "angular-momentum-calculator": AngularMomentumCalculator,
  "attenuation-calculator": AttenuationCalculator,
  "ballistic-coefficient-calculator": BallisticCoefficientCalculator,
  "bernoulli-equation-calculator": BernoulliEquationCalculator,
  "blast-radius-calculator": BlastRadiusCalculator,
  "bullet-energy-calculator": BulletEnergyCalculator,
  "buoyancy-calculator": BuoyancyCalculator,
  "capacitance-calculator": CapacitanceCalculator,
  "car-center-of-mass-calculator": CarCenterOfMassCalculator,
  "car-crash-calculator": CarCrashCalculator,
  "car-jump-distance-calculator": CarJumpDistanceCalculator,
  "centripetal-force-calculator": CentripetalForceCalculator,
  "conservation-of-momentum-calculator": ConservationOfMomentumCalculator,
  "coulombs-law-calculator": CoulombsLawCalculator,
  "de-broglie-wavelength-calculator": DeBroglieWavelengthCalculator,
  "density-calculator": DensityCalculator,
  "displacement-calculator": DisplacementCalculator,
  "doppler-effect-calculator": DopplerEffectCalculator,
  "einstein-mass-energy-calculator": EinsteinMassEnergyCalculator,
  "eirp-calculator": EirpCalculator,
  "elastic-potential-energy-calculator": ElasticPotentialEnergyCalculator,
  "electric-field-calculator": ElectricFieldCalculator,
  "electric-potential-calculator": ElectricPotentialCalculator,
  "fluid-pressure-calculator": FluidPressureCalculator,
  "focal-length-calculator": FocalLengthCalculator,
  "force-calculator": ForceCalculator,
  "free-fall-calculator": FreeFallCalculator,
  "free-fall-with-air-resistance-calculator": FreeFallWithAirResistanceCalculator,
  "frequency-calculator": FrequencyCalculator,
  "friction-calculator": FrictionCalculator,
  "g-force-calculator": GForceCalculator,
  "gravitational-force-calculator": GravitationalForceCalculator,
  "ground-speed-calculator": GroundSpeedCalculator,
  "harmonic-oscillator-calculator": HarmonicOscillatorCalculator,
  "heat-capacity-calculator": HeatCapacityCalculator,
  "hookes-law-calculator": HooksLawCalculator,
  "horizontal-projectile-motion-calculator": HorizontalProjectileMotionCalculator,
  "ideal-gas-law-calculator": IdealGasLawCalculator,
  "impact-energy-calculator": ImpactEnergyCalculator,
  "impulse-and-momentum-calculator": ImpulseAndMomentumCalculator,
  "inclined-plane-calculator": InclinedPlaneCalculator,
  "kinetic-energy-calculator": KineticEnergyCalculator,
  "latent-heat-calculator": LatentHeatCalculator,
  "magnetic-field-calculator": MagneticFieldCalculator,
  "magnification-calculator": MagnificationCalculator,
  "magnitude-of-acceleration-calculator": MagnitudeOfAccelerationCalculator,
  "maximum-height-calculator": MaximumHeightCalculator,
  "moment-of-inertia-calculator": MomentOfInertiaCalculator,
  "momentum-calculator": MomentumCalculator,
  "muzzle-velocity-calculator": MuzzleVelocityCalculator,
  "net-force-calculator": NetForceCalculator,
  "newtons-second-law-calculator": NewtonsSecondLawCalculator,
  "newtons-third-law-calculator": NewtonsThirdLawCalculator,
  "normal-force-calculator": NormalForceCalculator,
  "ohms-law-calculator": OhmsLawCalculator,
  "pendulum-calculator": PendulumCalculator,
  "period-calculator": PeriodCalculator,
  "photon-energy-calculator": PhotonEnergyCalculator,
  "polar-moment-of-inertia-calculator": PolarMomentOfInertiaCalculator,
  "potential-energy-calculator": PotentialEnergyCalculator,
  "power-calculator": PowerCalculator,
  "power-to-weight-ratio-calculator": PowerToWeightRatioCalculator,
  "pressure-calculator": PressureCalculator,
  "projectile-motion-calculator": ProjectileMotionCalculator,
  "projectile-range-calculator": ProjectileRangeCalculator,
  "quarter-mile-calculator": QuarterMileCalculator,
  "reaction-time-calculator": ReactionTimeCalculator,
  "recoil-energy-calculator": RecoilEnergyCalculator,
  "reduced-mass-calculator": ReducedMassCalculator,
  "refraction-calculator": RefractionCalculator,
  "relativistic-kinetic-energy-calculator": RelativisticKineticEnergyCalculator,
  "resistance-calculator": ResistanceCalculator,
  "resultant-velocity-calculator": ResultantVelocityCalculator,
  "rolling-resistance-calculator": RollingResistanceCalculator,
  "surface-tension-calculator": SurfaceTensionCalculator,
  "sled-ride-calculator": SledRideCalculator,
  "suvat-calculator": SuvatCalculator,
  "stopping-distance-calculator": StoppingDistanceCalculator,
  "signal-to-noise-ratio-calculator": SignalToNoiseRatioCalculator,
  "tangential-velocity-calculator": TangentialVelocityCalculator,
  "tension-calculator": TensionCalculator,
  "terminal-velocity-calculator": TerminalVelocityCalculator,
  "thermal-expansion-calculator": ThermalExpansionCalculator,
  "thin-lens-calculator": ThinLensCalculator,
  "time-dilation-calculator": TimeDilationCalculator,
  "time-of-flight-calculator": TimeOfFlightCalculator,
  "tnt-equivalent-calculator": TntEquivalentCalculator,
  "trajectory-calculator": TrajectoryCalculator,
  "velocity-calculator": VelocityCalculator,
  "viscosity-calculator": ViscosityCalculator,
  "warp-speed-calculator": WarpSpeedCalculator,
  "watt-converter": WattConverter,
  "wave-speed-calculator": WaveSpeedCalculator,
  "wavelength-calculator": WavelengthCalculator,
  "weight-on-other-planets-calculator": WeightOnOtherPlanetsCalculator,
  "work-calculator": WorkCalculator,
  "work-and-power-calculator": WorkAndPowerCalculator,
  
  // Ecology Tools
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
};

export const getToolComponent = (toolId: string): React.ComponentType | null => {
  return toolListRegistry[toolId] || null;
};
