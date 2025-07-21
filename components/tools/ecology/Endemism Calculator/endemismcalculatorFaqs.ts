export const endemismcalculatorFAQs = [
  {
    question: "What is the Endemism Calculator?",
    answer: "This tool quantifies endemism rates and patterns by analyzing species distributions to identify areas with high concentrations of range-restricted species, important for conservation prioritization."
  },
  {
    question: "How do I use this calculator?",
    answer: "Input your species occurrence data (with geographic coordinates) and define your study region boundaries. The calculator will analyze spatial patterns of species restriction."
  },
  {
    question: "What units does this calculator use?",
    answer: "The calculator uses standard biogeographic units: area (km²), endemism scores (weighted or unweighted), and geographic coordinates (decimal degrees)."
  },
  {
    question: "What exactly is endemism?",
    answer: "Endemism refers to the ecological state of a species being native to and restricted to a particular geographic region, often due to evolutionary isolation or specialized habitat requirements."
  },
  {
    question: "What's the difference between paleoendemism and neoendemism?",
    answer: "Paleoendemics are ancient relict species with shrinking ranges, while neoendemics are recently evolved species that haven't dispersed beyond their origin area. The calculator can help distinguish these patterns."
  },
  {
    question: "How does the calculator measure endemism?",
    answer: "It calculates both simple endemism (species counts restricted to an area) and weighted endemism (where species with smaller ranges contribute more to the score)."
  },
  {
    question: "What is the weighted endemism index?",
    answer: "A metric where each species' contribution to an area's endemism score is weighted by the inverse of its range size, giving greater value to more narrowly endemic species."
  },
  {
    question: "How are endemic hotspots identified?",
    answer: "By mapping concentrations of species with restricted ranges, typically using grid-based analyses at resolutions appropriate to your study taxa (often 10×10 km to 100×100 km cells)."
  },
  {
    question: "What's the difference between endemism and richness?",
    answer: "Species richness counts all species present, while endemism focuses specifically on those species with restricted geographic distributions within the study area."
  },
  {
    question: "How does scale affect endemism calculations?",
    answer: "Endemism is scale-dependent - a species endemic to a continent isn't endemic to a country within it. The calculator lets you define your reference geographic scale."
  },
  {
    question: "What is phylogenetic endemism?",
    answer: "A measure incorporating evolutionary distinctiveness with geographic restriction. The calculator can compute this if phylogenetic tree data is provided."
  },
  {
    question: "How are microendemics handled?",
    answer: "Species with extremely small ranges (<100 km²) receive special weighting in calculations, as they represent both high conservation priority and vulnerability."
  },
  {
    question: "What is the correction for sampling bias?",
    answer: "The calculator can adjust for uneven sampling effort using collector curves or by rarefaction to avoid falsely identifying well-sampled areas as endemic hotspots."
  },
  {
    question: "How does the calculator handle widespread endemic species?",
    answer: "Species endemic to your defined region but widespread within it contribute to simple endemism counts but receive low weights in weighted indices."
  },
  {
    question: "What is categorical endemism?",
    answer: "Classifying species into range-size categories (e.g., local, regional, national endemics). The calculator automates this classification based on user-defined thresholds."
  },
  {
    question: "How are endemicity scores calculated for grid cells?",
    answer: "Each cell receives a score summing the inverse range sizes of all endemic species present, normalized by total species in the cell."
  },
  {
    question: "What is the range-restriction index?",
    answer: "A complementary metric measuring how much species' ranges are concentrated within your study area versus extending beyond it."
  },
  {
    question: "How does the calculator define range sizes?",
    answer: "Options include minimum convex polygons, alpha hulls, or grid-cell occupancy counts. The calculator defaults to area-of-occupancy using standard IUCN methods."
  },
  {
    question: "What's the difference between neo- and paleo-endemism?",
    answer: "The calculator can help distinguish recently evolved species (neoendemics) from ancient relict species (paleoendemics) using phylogenetic data when available."
  },
  {
    question: "How are island endemics treated differently?",
    answer: "Island systems get special consideration for single-island endemics, with automatic detection of island boundaries and separate analyses for archipelagos."
  },
  {
    question: "What is the correction for area size?",
    answer: "The calculator can normalize endemism scores by area to avoid larger regions automatically appearing more endemic simply due to their size."
  },
  {
    question: "How does habitat heterogeneity affect results?",
    answer: "The calculator can incorporate habitat diversity indices to distinguish true endemism from artifacts of environmental variation across your study area."
  },
  {
    question: "What is the endemicity significance test?",
    answer: "A randomization procedure that identifies areas with significantly high endemism compared to null expectations based on species range distributions."
  },
  {
    question: "How are political boundaries handled?",
    answer: "The calculator can analyze endemism relative to any defined boundaries - countries, ecoregions, protected areas, or user-drawn polygons."
  },
  {
    question: "What is the correction for unequal species ranges?",
    answer: "The weighted endemism index automatically accounts for this by giving greater weight to species with smaller ranges within your study area."
  },
  {
    question: "How does the calculator handle migratory species?",
    answer: "By default it considers breeding ranges for migratory species, but can be set to analyze year-round distributions or separate seasonal ranges."
  },
  {
    question: "What is the turnover in endemism?",
    answer: "Beta-endemism measures how endemic species composition changes between areas. The calculator can map these turnover zones important for reserve design."
  },
  {
    question: "How are endemic centers identified?",
    answer: "Through spatial clustering analyses of weighted endemism scores, identifying areas with statistically significant concentrations of range-restricted species."
  },
  {
    question: "What is the correction for taxon size?",
    answer: "The calculator can normalize by taxon size to compare endemism across groups with different species numbers (e.g., plants vs. mammals)."
  },
  {
    question: "How does the calculator handle cryptic species?",
    answer: "When genetic data is provided, it can distinguish cryptic endemic lineages that would otherwise be lumped as widespread species."
  },
  {
    question: "What is the relationship to IUCN Red List assessments?",
    answer: "The calculator flags endemic species with very small ranges (<100 km²) that may qualify for threatened categories based on criterion B (restricted range)."
  },
  {
    question: "How are data gaps addressed?",
    answer: "The calculator identifies areas with high predicted endemism but low sampling effort using species distribution models and collector density analyses."
  },
  {
    question: "What is the climate change vulnerability score?",
    answer: "An optional metric estimating risk to endemics based on range size, dispersal limitations, and climate velocity within their restricted ranges."
  },
  {
    question: "How does the calculator handle marine endemism?",
    answer: "With special consideration for oceanographic barriers, depth ranges, and larval dispersal distances that create different endemicity patterns than terrestrial systems."
  },
  {
    question: "What is the correction for nested ranges?",
    answer: "Algorithms account for nested distribution patterns where multiple endemics share range boundaries, avoiding overcounting of endemicity in these areas."
  },
  {
    question: "How are ancient biogeographic boundaries detected?",
    answer: "Through analysis of endemic species distribution edges that may align with historical barriers like rivers or former land connections."
  },
  {
    question: "What is the evolutionary distinctiveness score?",
    answer: "When phylogenetic data is available, the calculator combines endemism with evolutionary uniqueness to identify phylogenetically distinctive endemics."
  },
  {
    question: "How does the calculator define range edges?",
    answer: "Using kernel density estimators to identify where species occurrence densities drop below threshold levels, rather than simple minimum convex polygons."
  },
  {
    question: "What is the correction for survey completeness?",
    answer: "The calculator estimates inventory completeness for each grid cell using species accumulation curves and only analyzes cells meeting user-defined completeness thresholds."
  },
  {
    question: "How are microrefugia identified?",
    answer: "By detecting small areas with unusual concentrations of paleoendemics that may have served as climate refugia during past environmental changes."
  },
  {
    question: "What is the endemic rarity index?",
    answer: "A combined metric of taxonomic distinctiveness and geographic restriction that identifies the most unique and vulnerable endemic species."
  },
  {
    question: "How does the calculator handle introduced species?",
    answer: "By filtering out non-native occurrences that could artificially reduce apparent endemism by making native species appear more widespread."
  },
  {
    question: "What is the correction for geographic outliers?",
    answer: "The calculator can either exclude or downweight extreme range outliers that might otherwise distort range size estimates for endemic species."
  },
  {
    question: "How are temporal data incorporated?",
    answer: "For datasets with collection dates, the calculator can analyze changes in endemism patterns over time to detect range contractions or expansions."
  },
  {
    question: "What is the conservation prioritization output?",
    answer: "A ranked list of areas combining endemism scores with threat levels to identify the most critical sites for endemic species protection."
  },
  {
    question: "How does the calculator handle subspecies?",
    answer: "Optionally includes subspecies-level endemism when taxonomic data is provided, important for recognizing conservation units below the species level."
  },
  {
    question: "What is the beta-endemism turnover analysis?",
    answer: "Measures how endemic species composition changes across space, helping identify biogeographic transition zones and regionalization patterns."
  },
  {
    question: "How are edge effects minimized in analyses?",
    answer: "By using buffer zones around study areas or applying edge-correction algorithms that account for incomplete sampling near boundaries."
  },
  {
    question: "What is the output for conservation planning?",
    answer: "GIS-ready maps of endemism hotspots, tables of endemic species with their range sizes, and prioritization scores for area-based conservation."
  }
];