export const signaltonoiseratiocalculatorFAQs = [
  {
    question: "What is Signal-to-Noise Ratio (SNR)?",
    answer: "SNR is a measure comparing the level of a desired signal to the level of background noise, expressed in decibels (dB). It quantifies how much a signal stands out from noise."
  },
  {
    question: "How is SNR calculated?",
    answer: "Basic formula: SNR = 10 log₁₀(Psignal/Pnoise) dB, where P is power. For amplitudes: SNR = 20 log₁₀(Asignal/Anoise) dB."
  },
  {
    question: "What is a good SNR value?",
    answer: "Generally: >20dB (excellent), 10-20dB (good), <10dB (poor). Audio needs >60dB, WiFi >25dB, cellular >15dB for clear communication."
  },
  {
    question: "How do I calculate SNR from voltage measurements?",
    answer: "SNR = 20 log₁₀(Vsignal/Vnoise). Measure RMS voltage of signal and noise separately, then apply the formula."
  },
  {
    question: "What's the difference between SNR and SINAD?",
    answer: "SINAD includes both noise and distortion, while SNR only considers noise. SINAD = (Signal)/(Noise + Distortion)."
  },
  {
    question: "How does SNR affect image quality?",
    answer: "Higher SNR means less grain/noise. Digital cameras: SNR drops in low light (higher ISO increases sensor noise). Medical imaging needs high SNR for clarity."
  },
  {
    question: "What is SNR in audio systems?",
    answer: "The ratio between audio signal level and system noise (hiss/buzz). CD quality: >90dB, professional audio: >100dB, phone calls: ~30dB."
  },
  {
    question: "How do I improve SNR in measurements?",
    answer: "1) Increase signal strength 2) Reduce bandwidth 3) Average multiple measurements 4) Use shielding 5) Cool components to reduce thermal noise."
  },
  {
    question: "What is the noise floor?",
    answer: "The baseline level of noise in a system. SNR is the difference between signal level and noise floor. Lower noise floor = better SNR for same signal."
  },
  {
    question: "How does bandwidth affect SNR?",
    answer: "Wider bandwidth admits more noise (noise power ∝ bandwidth). SNR ∝ 1/√(BW). Narrowband systems often have better SNR."
  },
  {
    question: "What is SNR in digital communications?",
    answer: "Determines bit error rate (BER). Higher SNR allows higher data rates. LTE needs ~1dB SNR for QPSK, ~16dB for 64-QAM modulation."
  },
  {
    question: "How do I calculate SNR from FFT data?",
    answer: "1) Take FFT 2) Identify signal peak power (Ps) 3) Calculate average noise power (Pn) in non-signal bins 4) SNR = 10 log₁₀(Ps/Pn)."
  },
  {
    question: "What is processing gain in SNR?",
    answer: "SNR improvement from signal processing like spread spectrum or averaging. For N samples averaged: processing gain = 10 log₁₀(N) dB."
  },
  {
    question: "How does SNR relate to dynamic range?",
    answer: "Dynamic range is the ratio between largest and smallest detectable signals. SNR sets the lower limit (smallest detectable signal above noise)."
  },
  {
    question: "What is SNR in radar systems?",
    answer: "Critical for detection probability. Radar range equation shows SNR ∝ 1/R⁴. Doubling distance requires 16× power for same SNR."
  },
  {
    question: "How do I measure SNR of an audio recording?",
    answer: "1) Record silence for noise floor 2) Record test tone 3) Compare RMS levels: SNR = 20 log₁₀(RMStone/RMSsilence)."
  },
  {
    question: "What is the 3dB SNR rule?",
    answer: "A 3dB SNR increase requires doubling signal power (or halving noise). 10dB increase = 10× power ratio."
  },
  {
    question: "How does SNR affect analog vs digital?",
    answer: "Analog degrades gradually with SNR. Digital has a 'cliff effect' - works perfectly above threshold SNR, fails completely below it."
  },
  {
    question: "What is SNR in optical fibers?",
    answer: "Ratio of optical signal power to noise (shot, thermal, amplifier noise). Critical for determining maximum repeaterless transmission distance."
  },
  {
    question: "How do I calculate SNR for an ADC?",
    answer: "SNR = 6.02N + 1.76 dB (theoretical max for N-bit ADC). Real ADCs have lower SNR due to quantization noise and other factors."
  },
  {
    question: "What is SNR in control systems?",
    answer: "Determines measurement reliability. Low SNR causes poor control performance. Often improved with Kalman filtering or other estimation techniques."
  },
  {
    question: "How does SNR affect Shannon capacity?",
    answer: "Channel capacity C = B log₂(1+SNR) bits/sec. Higher SNR enables higher data rates within same bandwidth B."
  },
  {
    question: "What is SNR in astronomy?",
    answer: "Critical for detecting faint objects. Long exposures increase SNR as signal adds linearly while noise adds as √N (N=exposure time)."
  },
  {
    question: "How do I calculate SNR for a sensor?",
    answer: "SNR = (Responsivity × Signal)/(Noise Equivalent Power). Check datasheet for noise specs (thermal, dark current, read noise etc)."
  },
  {
    question: "What is SNR in MRI imaging?",
    answer: "Affects image clarity. Improved by: stronger magnets, better coils, more averages, optimized pulse sequences. Typical research MRI: 20-100 SNR."
  },
  {
    question: "How does SNR affect compression?",
    answer: "Lossy compression removes 'masked' data where noise dominates. Higher SNR content often compresses less efficiently as more data is meaningful."
  },
  {
    question: "What is SNR in quantum computing?",
    answer: "Critical for qubit readout. Low SNR causes measurement errors. State-of-the-art superconducting qubits achieve ~20dB SNR for single-shot readout."
  },
  {
    question: "How do I calculate SNR for a microphone?",
    answer: "SNR = Sensitivity (dBV/Pa) - Self-noise (dB). Example: Mic with -38dBV/Pa sensitivity and 12dB self-noise has SNR = 38-12 = 26dB."
  },
  {
    question: "What is SNR in EEG measurements?",
    answer: "Typically very low (<10dB) due to small brain signals and strong interference. Improved with averaging, filtering, and advanced signal processing."
  },
  {
    question: "How does SNR affect modulation choice?",
    answer: "Low SNR favors robust modulations (BPSK, QPSK). High SNR enables efficient modulations (16-QAM, 64-QAM) for higher data rates."
  },
  {
    question: "What is SNR in LiDAR systems?",
    answer: "Determines maximum range and detection probability. Affected by: laser power, target reflectivity, detector sensitivity, and ambient light."
  },
  {
    question: "How do I calculate SNR for a camera?",
    answer: "SNR = (Signal electrons)/(√(Read noise² + Dark current + Signal)). Full well capacity sets maximum signal (dynamic range)."
  },
  {
    question: "What is SNR in sonar systems?",
    answer: "Critical for detection range. Active sonar SNR follows: SNR ∝ (Source Level - TL - NL + DI), where TL=transmission loss, NL=noise level, DI=directivity index."
  },
  {
    question: "How does SNR affect error correction?",
    answer: "Lower SNR requires more error correction overhead (redundancy). Modern codes (LDPC, Turbo) operate close to Shannon limit at various SNRs."
  },
  {
    question: "What is SNR in GNSS/GPS?",
    answer: "Typical C/N₀ (carrier-to-noise density) of 40-50dB-Hz. Lower SNR causes position errors. Assisted GPS improves SNR using cellular networks."
  },
  {
    question: "How do I calculate SNR for an amplifier?",
    answer: "SNR = Input SNR - NF (noise figure). Example: Input SNR=30dB, NF=3dB → Output SNR=27dB. Lower NF preserves SNR better."
  },
  {
    question: "What is SNR in ultrasound imaging?",
    answer: "Affected by frequency, power, and tissue properties. Higher frequencies give better resolution but lower SNR due to increased attenuation."
  },
  {
    question: "How does SNR affect neural networks?",
    answer: "Low SNR input data requires more training samples and deeper networks to learn meaningful patterns. Data augmentation can artificially improve SNR."
  },
  {
    question: "What is SNR in radio astronomy?",
    answer: "Extremely low for faint cosmic signals. Improved by: large dishes, cryogenic cooling, long integration times, and interferometry combining multiple telescopes."
  },
  {
    question: "How do I calculate SNR for a communication system?",
    answer: "SNR = (Eₛ/N₀) × (B/R), where Eₛ=energy per symbol, N₀=noise density, B=bandwidth, R=data rate. Often expressed as Eb/N₀ (energy per bit)."
  },
  {
    question: "What is SNR in spectroscopy?",
    answer: "Determines detection limits for weak spectral lines. Improved by: brighter sources, longer integration, cooled detectors, and optimized optical paths."
  },
  {
    question: "How does SNR affect beamforming?",
    answer: "Beamforming improves SNR by coherently combining signals from multiple antennas. Gain ∝ 10 log₁₀(N) dB for N antennas (theoretical maximum)."
  },
  {
    question: "What is SNR in IoT devices?",
    answer: "Often constrained by low-power requirements. LPWAN technologies like LoRa achieve ~20dB SNR with spread spectrum techniques for long-range low-power links."
  },
  {
    question: "How do I calculate SNR for a photodiode?",
    answer: "SNR = (Iph²)/(2q(Iph+Id)B + 4kTB/Rn), where Iph=photocurrent, Id=dark current, B=bandwidth, Rn=load resistance, q=electron charge, k=Boltzmann constant."
  },
  {
    question: "What is SNR in MIMO systems?",
    answer: "Multiple antennas provide spatial diversity to improve SNR. Maximum ratio combining (MRC) gives best SNR improvement among combining techniques."
  },
  {
    question: "How does SNR affect phase noise?",
    answer: "Phase noise degrades SNR in oscillators. Close-in phase noise particularly harmful as it can't be filtered out. Good oscillators have <-100dBc/Hz phase noise at 1kHz offset."
  },
  {
    question: "What is SNR in seismic measurements?",
    answer: "Critical for detecting weak seismic waves. Improved by: better sensors, array processing, and advanced filtering to remove cultural noise."
  },
  {
    question: "How do I calculate SNR for a wireless link?",
    answer: "Use link budget: SNR = TxPower - Losses + Gains - NoiseFloor. Losses include path loss, fading. Gains include antenna gains. NoiseFloor = -174 + 10log₁₀(BW) + NF."
  }
];