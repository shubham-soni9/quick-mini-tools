export const eirpcalculatorFAQs = [
  {
    question: "What is an EIRP calculator?",
    answer: "A tool that computes Effective Isotropic Radiated Power by accounting for transmitter power, cable losses, and antenna gain."
  },
  {
    question: "What is the basic EIRP formula?",
    answer: "EIRP (dBm) = Transmitter Power (dBm) - Cable Losses (dB) + Antenna Gain (dBi)"
  },
  {
    question: "Why is EIRP important in RF systems?",
    answer: "It quantifies the total radiated power for regulatory compliance, interference analysis, and link budget calculations."
  },
  {
    question: "How does EIRP differ from ERP?",
    answer: "EIRP references an isotropic antenna (dBi), while ERP references a dipole antenna (dBd). EIRP = ERP + 2.15 dB."
  },
  {
    question: "What are typical EIRP limits for WiFi?",
    answer: "FCC: 4W (36 dBm) @ 2.4GHz, 1W (30 dBm) @ 5GHz. EU: 100mW (20 dBm) @ 2.4GHz, 200mW (23 dBm) @ 5GHz."
  },
  {
    question: "How do you calculate EIRP in watts from dBm?",
    answer: "P(W) = 10^((EIRP(dBm)-30)/10)"
  },
  {
    question: "What is the maximum EIRP for 5G NR?",
    answer: "Up to 75 dBm (32 kW) for mmWave base stations, typically 43-55 dBm for sub-6GHz."
  },
  {
    question: "How does antenna beamwidth affect EIRP?",
    answer: "Narrower beamwidth concentrates power (higher EIRP in main lobe) while reducing sidelobe radiation."
  },
  {
    question: "What is the EIRP limit for satellite uplinks?",
    answer: "ITU regulates by band and service; typical VSAT terminals are limited to 45-75 dBW depending on frequency band."
  },
  {
    question: "How do you calculate EIRP for a phased array?",
    answer: "EIRP = P_t + G_element + 10log10(N) where N is number of elements (assuming coherent combining)."
  },
  {
    question: "What is the EIRP of a typical cell tower?",
    answer: "40-60 dBm (10-1000W) per sector, depending on frequency band and deployment scenario."
  },
  {
    question: "How does EIRP relate to power density?",
    answer: "Power density (W/m²) = EIRP/(4πr²) at distance r, neglecting atmospheric effects."
  },
  {
    question: "What is the FCC's EIRP limit for Part 15 devices?",
    answer: "1W (30 dBm) for most unlicensed bands, with lower limits in certain frequencies (e.g., 24 GHz ISM)."
  },
  {
    question: "How do you calculate EIRP from field strength?",
    answer: "EIRP = (E×d)²/30 where E is field strength in V/m and d is distance in meters (far-field assumption)."
  },
  {
    question: "What is the typical EIRP for GPS satellites?",
    answer: "Approx 27 dBW (500W) with 12-15 dBi antenna gain, resulting in -125 dBm received power on Earth."
  },
  {
    question: "How does EIRP affect link budget?",
    answer: "Higher EIRP increases received signal strength, improving SNR and possible data rates."
  },
  {
    question: "What is the EIRP limit for LoRaWAN devices?",
    answer: "FCC: 30 dBm (1W), EU: 14 dBm (25mW) for 868 MHz band duty-cycle restricted operation."
  },
  {
    question: "How do you calculate EIRP for a parabolic antenna?",
    answer: "EIRP = P_t - L_c + 10log10(η×(πD/λ)²) where η is efficiency, D is diameter, λ is wavelength."
  },
  {
    question: "What is the EIRP of a typical FM radio station?",
    answer: "50-100 kW (77-80 dBm) for commercial stations, with directional patterns to limit interference."
  },
  {
    question: "How does EIRP relate to PD (Power Density) for safety?",
    answer: "PD = EIRP/(4πr²) must comply with RF exposure limits (e.g., FCC 1mW/cm² for public areas)."
  },
  {
    question: "What is the EIRP limit for 60 GHz unlicensed?",
    answer: "40 dBm (10W) in US (FCC), with additional 43 dBm/MHz PSD limit for indoor systems."
  },
  {
    question: "How do you calculate EIRP for MIMO systems?",
    answer: "Per-port EIRP remains standard, but total radiated power sums across all antennas (with specific regulatory rules)."
  },
  {
    question: "What is the EIRP of a Starlink user terminal?",
    answer: "Approx 38 dBm (6W) with electronically steered phased array (FCC filing specifies 1.5° beamwidth)."
  },
  {
    question: "How does EIRP affect radar range?",
    answer: "Radar range ∝ (EIRP×σ)^(1/4) where σ is target RCS (higher EIRP increases detection distance)."
  },
  {
    question: "What is the EIRP limit for CB radio?",
    answer: "4W (36 dBm) for AM, 12W PEP (40.8 dBm) for SSB in US (FCC Part 95)."
  },
  {
    question: "How do you calculate EIRP from TRP?",
    answer: "EIRP ≈ TRP + D where D is directivity (TRP = Total Radiated Power measured in anechoic chamber)."
  },
  {
    question: "What is the typical EIRP for IoT devices?",
    answer: "10-20 dBm (10-100mW) for LPWAN, Bluetooth/WiFi typically <20 dBm to comply with unlicensed rules."
  },
  {
    question: "How does EIRP vary with frequency?",
    answer: "For same physical antenna size, gain (and thus EIRP potential) increases with frequency (G ∝ f²)."
  },
  {
    question: "What is the EIRP limit for amateur radio?",
    answer: "1500W (61.8 dBm) PEP in US (FCC Part 97), but many bands have lower recommendations to minimize interference."
  },
  {
    question: "How do you calculate EIRP compliance margin?",
    answer: "Margin = EIRP_limit - Calculated_EIRP (must be ≥0 dB for compliance)."
  },
  {
    question: "What is the EIRP of a typical microwave link?",
    answer: "30-50 dBm (1-100W) with 0.3-3m dishes providing 30-50 dBi gain at 6-38 GHz frequencies."
  },
  {
    question: "How does EIRP affect satellite interference?",
    answer: "ITU coordinates orbital slots based on EIRP density to prevent adjacent satellite interference."
  },
  {
    question: "What is the EIRP limit for UWB devices?",
    answer: "FCC: -41.3 dBm/MHz EIRP (Part 15), EU: -50 dBm/MHz below 3.1 GHz, -41.3 dBm/MHz above."
  },
  {
    question: "How do you calculate EIRP for an omnidirectional antenna?",
    answer: "EIRP = P_t - L_c + G_ant where G_ant is typically 2-5 dBi for real omnidirectional antennas."
  },
  {
    question: "What is the EIRP of a DTV transmitter?",
    answer: "10-1000 kW (70-90 dBm) with directional patterns to optimize coverage while minimizing interference."
  },
  {
    question: "How does EIRP relate to EMC testing?",
    answer: "Radiated emissions tests compare measured field strength to limits derived from equivalent EIRP values."
  },
  {
    question: "What is the EIRP limit for RFID readers?",
    answer: "FCC: 4W (36 dBm) @ 902-928 MHz, EU: 2W (33 dBm) EIRP @ 865-868 MHz with LBT requirements."
  },
  {
    question: "How do you calculate EIRP for beamforming systems?",
    answer: "EIRP = P_t - L_c + G_element + 10log10(N) + BF_gain where BF_gain depends on array factor."
  },
  {
    question: "What is the EIRP of a maritime radar?",
    answer: "Typically 25-50 kW (74-77 dBm) with 3-30° beamwidth antennas for ship navigation."
  },
  {
    question: "How does EIRP affect spectrum sharing?",
    answer: "Regulators set EIRP limits for shared bands (e.g., CBRS) to enable coexistence between services."
  },
  {
    question: "What is the EIRP limit for medical implants?",
    answer: "MICS band: 25 μW (-16 dBm) EIRP, WMTS bands allow higher (typically 100 mW max)."
  },
  {
    question: "How do you calculate EIRP for leaky feeder systems?",
    answer: "Per-section EIRP = P_in - L_cable + G_leaky where G_leaky is coupling loss (typically negative in dB)."
  },
  {
    question: "What is the EIRP of a weather radar?",
    answer: "500 kW-1 MW (87-90 dBm) with <1° beamwidth for atmospheric monitoring."
  },
  {
    question: "How does EIRP relate to NIR (Non-Ionizing Radiation) limits?",
    answer: "Safety assessments convert EIRP to power density at accessible distances per IEEE C95.1 or ICNIRP guidelines."
  },
  {
    question: "What is the EIRP limit for drone FPV systems?",
    answer: "FCC: <1W (30 dBm) in amateur bands, <25mW (14 dBm) in Part 15 bands (e.g., 5.8 GHz)."
  },
  {
    question: "How do you calculate EIRP for distributed antenna systems (DAS)?",
    answer: "Per-antenna EIRP must comply with limits, with total system power managed to avoid aggregate violations."
  },
  {
    question: "What is the EIRP of a typical police radar gun?",
    answer: "10-100 mW (10-20 dBm) with highly directional antennas for accurate speed measurement."
  },
  {
    question: "How does EIRP affect moonbounce communication?",
    answer: "Requires extremely high EIRP (70+ dBW) to overcome 252 dB path loss to moon and back."
  },
  {
    question: "What is the EIRP limit for wireless microphones?",
    answer: "50 mW (17 dBm) in VHF, 250 mW (24 dBm) in UHF (FCC Part 74), with lower limits in some bands."
  }
];