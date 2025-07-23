export const streamhealthcalculatorFAQs = [
  {
    question: "What is the Stream Health Calculator?",
    answer: "An ecological assessment tool that evaluates freshwater ecosystem conditions using biological, chemical, and physical parameters to generate stream health scores and indices."
  },
  {
    question: "How do I use this calculator?",
    answer: "Input water quality measurements, macroinvertebrate counts, habitat scores, and flow data. The calculator integrates these to produce comprehensive health assessments."
  },
  {
    question: "What units does this calculator use?",
    answer: "Standard aquatic science units: mg/L for chemistry, CFU/100mL for bacteria, organisms/m² for biota, and metrics for habitat indices."
  },
  {
    question: "What is a biotic index?",
    answer: "A numerical value derived from aquatic organism presence/absence that indicates pollution levels. Common indices include EPT, BMWP, and Hilsenhoff Biotic Index."
  },
  {
    question: "How does the calculator assess macroinvertebrates?",
    answer: "By analyzing pollution tolerance of benthic organisms - sensitive species (e.g., mayflies) indicate clean water, while tolerant species (e.g., worms) suggest impairment."
  },
  {
    question: "What is the EPT index?",
    answer: "The Ephemeroptera-Plecoptera-Trichoptera (mayfly, stonefly, caddisfly) richness metric. High EPT counts indicate good stream health as these taxa are pollution-sensitive."
  },
  {
    question: "How are habitat scores calculated?",
    answer: "Using rapid assessment protocols evaluating bank stability, riparian vegetation, substrate quality, and hydrologic characteristics on standardized scales (e.g., 0-20)."
  },
  {
    question: "What water chemistry parameters are most important?",
    answer: "Dissolved oxygen (>6 mg/L ideal), pH (6.5-8.5), temperature, nutrients (nitrates <0.1 mg/L, phosphates <0.03 mg/L), and turbidity (<10 NTU optimal)."
  },
  {
    question: "How does the calculator handle seasonal variations?",
    answer: "It can apply seasonal adjustment factors or compare results to season-specific reference conditions for accurate assessments year-round."
  },
  {
    question: "What is the QHEI index?",
    answer: "The Qualitative Habitat Evaluation Index scores physical habitat characteristics (substrate, cover, channel morphology) on a 100-point scale for warmwater streams."
  },
  {
    question: "How are fish IBI scores calculated?",
    answer: "The Index of Biotic Integrity combines metrics like species richness, trophic composition, and abundance anomalies into a 100-point scale reflecting ecological health."
  },
  {
    question: "What's the difference between point and nonpoint source pollution?",
    answer: "Point sources enter at specific locations (pipes), while nonpoint sources run off large areas (farmland). The calculator helps distinguish impacts through spatial analysis."
  },
  {
    question: "How does the calculator account for stream size?",
    answer: "By applying size-specific reference conditions and adjusting metrics for watershed area, stream order, and ecoregional expectations."
  },
  {
    question: "What is a reference condition approach?",
    answer: "Comparing assessed sites to minimally disturbed streams in similar ecoregions. The calculator includes regional reference databases for accurate benchmarking."
  },
  {
    question: "How are thermal impacts assessed?",
    answer: "By comparing measured temperatures to species tolerance thresholds and calculating thermal loading from canopy cover, groundwater inputs, and urbanization metrics."
  },
  {
    question: "What is the Hilsenhoff Biotic Index?",
    answer: "A 0-10 pollution tolerance index using weighted averages of macroinvertebrate tolerance values (<3.75 excellent, >7.25 severely degraded)."
  },
  {
    question: "How does the calculator evaluate hydrologic alteration?",
    answer: "By analyzing flow duration curves, peak flow timing, and baseflow metrics against expected natural hydrographs for the stream type."
  },
  {
    question: "What is the importance of riparian buffers?",
    answer: "Healthy buffers (30m+ native vegetation) filter pollutants, regulate temperature, and stabilize banks. The calculator deducts points for buffer degradation."
  },
  {
    question: "How are nutrient impacts calculated?",
    answer: "Using N:P ratios, chlorophyll-a levels, and algal growth potential indices to assess eutrophication risk and nutrient limitation status."
  },
  {
    question: "What is the RBP protocol?",
    answer: "EPA's Rapid Bioassessment Protocol standardizing stream evaluations through habitat, chemistry, and biological sampling methods used in this calculator."
  },
  {
    question: "How does urbanization affect stream health scores?",
    answer: "The calculator applies impairment factors for impervious surface coverage (>10% typically degrades streams) and includes urban-specific indices like the Urban Stream Index."
  },
  {
    question: "What is a stressor identification analysis?",
    answer: "A process determining probable causes of impairment. The calculator compares multiple indicators to diagnose whether pollution, habitat loss, or flow alteration is primary."
  },
  {
    question: "How are sediment impacts measured?",
    answer: "Through embeddedness metrics (% substrate covered by fines), turbidity levels, and sediment-sensitive organism declines like certain clams and insect larvae."
  },
  {
    question: "What is the importance of dissolved oxygen?",
    answer: "Critical for aquatic life. The calculator applies severity curves where <5 mg/L stresses organisms and <2 mg/L causes die-offs, especially impactful at warmer temperatures."
  },
  {
    question: "How does the calculator assess intermittent streams?",
    answer: "Using dry-phase adapted metrics including terrestrial invertebrate communities, drought-resistant species, and hydrological persistence indicators."
  },
  {
    question: "What is the LDI index?",
    answer: "The Landscape Development Intensity index quantifies watershed disturbance levels that correlate strongly with stream ecological conditions."
  },
  {
    question: "How are biological thresholds determined?",
    answer: "Using quantile analyses of reference conditions to establish protective thresholds (e.g., 10th percentile of reference sites defines impairment boundaries)."
  },
  {
    question: "What is the significance of algal biomass?",
    answer: "Measured as chlorophyll-a, ideal levels vary by stream type (typically 10-150 mg/m²). Excessive biomass indicates nutrient pollution and causes diurnal oxygen swings."
  },
  {
    question: "How does the calculator handle invasive species?",
    answer: "By deducting points for invasive dominance and calculating native:invader ratios that signal ecological imbalance when exceeding 1:3 by biomass."
  },
  {
    question: "What is the continuum concept in stream health?",
    answer: "The calculator applies river continuum principles expecting predictable downstream changes in community structure from headwaters to large rivers."
  },
  {
    question: "How are metal contaminants evaluated?",
    answer: "Through biotic ligand models that account for water hardness and pH effects on metal toxicity to aquatic life, plus accumulation factors in benthic organisms."
  },
  {
    question: "What is the P/R ratio?",
    answer: "Production/Respiration ratio measuring ecosystem energy balance. The calculator estimates this from diel oxygen curves (healthy streams ≈1, polluted often >3)."
  },
  {
    question: "How does groundwater interaction affect scores?",
    answer: "The calculator identifies gaining/losing reaches using thermal or chemical tracers, as groundwater connections typically stabilize temperatures and flows benefiting biota."
  },
  {
    question: "What is the SERCON method?",
    answer: "System for Evaluating Rivers for Conservation scoring ecological integrity across physical, biological, and water quality attributes used in this tool."
  },
  {
    question: "How are flashiness impacts calculated?",
    answer: "Using the Richards-Baker Flashiness Index quantifying flow volatility from urbanization or drainage modifications that destabilize stream communities."
  },
  {
    question: "What is the importance of woody debris?",
    answer: "The calculator awards points for large wood (>10cm diameter, >1m length) which creates habitat complexity, storing 15-25% of annual organic input in healthy streams."
  },
  {
    question: "How does the calculator assess acidification?",
    answer: "Through pH, alkalinity, and presence of acid-sensitive species like certain mollusks and ephemeropterans, with special indices for acid-mine drainage impacts."
  },
  {
    question: "What is the significance of hyporheic exchange?",
    answer: "The calculator estimates this subsurface water mixing using temperature probes or tracer tests, as healthy exchange rates (cm/day-m/day) support nutrient processing."
  },
  {
    question: "How are pesticide impacts evaluated?",
    answer: "Using SPEAR (Species at Risk) indices tracking pesticide-sensitive arthropods and applying toxic units models based on detected chemical concentrations."
  },
  {
    question: "What is the role of biofilms in assessments?",
    answer: "The calculator can incorporate algal/diatom indices (e.g., TDI) as these microbial communities respond rapidly to pollution and serve as early warning indicators."
  },
  {
    question: "How does the calculator handle dam impacts?",
    answer: "By applying fragmentation metrics, thermal stratification effects, and sediment trapping coefficients that quantify ecological discontinuities at barriers."
  },
  {
    question: "What is the importance of connectivity?",
    answer: "Longitudinal, lateral, and vertical connectivity all factor into scores, with penalties for disruptions like culverts or levees that isolate floodplains."
  },
  {
    question: "How are restoration potentials assessed?",
    answer: "By comparing current conditions to reference targets and identifying high-impact, feasible interventions based on stressor hierarchies and recovery trajectories."
  },
  {
    question: "What is the significance of baseflow index?",
    answer: "The calculator determines groundwater contribution percentages (<30% indicates hydrologic impairment) critical for maintaining flows during dry periods."
  },
  {
    question: "How does the calculator evaluate climate resilience?",
    answer: "By analyzing thermal refugia availability, hydrological buffers, and community adaptive capacity indices that predict climate change vulnerability."
  },
  {
    question: "What is the role of microbial indicators?",
    answer: "Fecal coliforms (EPA limit 200 CFU/100mL) and microbial source tracking help identify sanitation issues, while functional diversity assays assess ecosystem processes."
  },
  {
    question: "How are assessment results visualized?",
    answer: "Through multi-metric radar plots, longitudinal profile maps, and condition gradients showing spatial patterns of impairment and recovery potential."
  }
];