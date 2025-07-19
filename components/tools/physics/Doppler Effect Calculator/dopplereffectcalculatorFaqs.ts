export const dopplerEffectCalculatorFAQs = [
  {
    question: "What is the Doppler effect?",
    answer: "The Doppler effect is the change in frequency or wavelength of a wave in relation to an observer moving relative to the wave source."
  },
  {
    question: "How does the Doppler effect calculator work?",
    answer: "The calculator uses the Doppler formula to determine the observed frequency based on the source frequency, velocities of the source and observer, and the speed of sound/light."
  },
  {
    question: "What is the formula for the Doppler effect?",
    answer: "For sound: f' = f(v ± vo)/(v ∓ vs) where f' is observed frequency, f is source frequency, v is wave speed, vo is observer velocity, vs is source velocity (+/- depends on direction)."
  },
  {
    question: "What units should I use in the Doppler calculator?",
    answer: "Use consistent units: Hz for frequencies, m/s for velocities. The calculator typically uses SI units (m/s for speed, Hz for frequency)."
  },
  {
    question: "Can this calculator be used for both sound and light?",
    answer: "Yes, but different formulas apply. Sound waves require medium, while light uses relativistic Doppler formulas."
  },
  {
    question: "Why is the Doppler effect different for light and sound?",
    answer: "Light doesn't require a medium and follows relativistic physics, while sound waves are mechanical vibrations in a medium."
  },
  {
    question: "How do I calculate Doppler shift for moving source and observer?",
    answer: "Use the general formula: f' = f(v + vo)/(v - vs) where approaching velocities are positive, receding are negative."
  },
  {
    question: "What is redshift and blueshift?",
    answer: "Redshift is frequency decrease (objects moving away), blueshift is frequency increase (objects approaching), primarily used for light waves."
  },
  {
    question: "How accurate is the Doppler effect calculator?",
    answer: "It's mathematically precise for classical scenarios. For relativistic speeds (significant fraction of light speed), use special relativistic formulas."
  },
  {
    question: "Can I calculate velocity using Doppler shift?",
    answer: "Yes, rearrange the formula to solve for velocity when you know the frequency shift."
  },
  {
    question: "What is the speed of sound in air?",
    answer: "Approximately 343 m/s at 20°C (68°F). It varies with temperature: v = 331 + (0.6 × T°C) m/s."
  },
  {
    question: "How does temperature affect Doppler calculations for sound?",
    answer: "Temperature changes sound speed, which affects results. Always use correct sound speed for the medium's temperature."
  },
  {
    question: "What is the relativistic Doppler effect?",
    answer: "For objects moving at significant fractions of light speed, use: f' = f√[(1+β)/(1-β)] where β = v/c."
  },
  {
    question: "How is Doppler effect used in radar?",
    answer: "Police radar and weather radar use Doppler shift to measure vehicle speeds or storm movements by analyzing frequency changes in reflected radio waves."
  },
  {
    question: "What is the Doppler effect in ultrasound?",
    answer: "Medical Doppler ultrasound measures blood flow velocity by detecting frequency shifts in sound waves reflected from moving blood cells."
  },
  {
    question: "How do astronomers use the Doppler effect?",
    answer: "They measure redshift/blueshift of stellar spectra to determine star/galaxy velocities and distances (Hubble's law for cosmic expansion)."
  },
  {
    question: "What is the transverse Doppler effect?",
    answer: "A purely relativistic effect occurring when motion is perpendicular to the line of sight, causing time dilation frequency shift."
  },
  {
    question: "How does wind affect Doppler calculations?",
    answer: "Wind adds to sound speed if blowing from source to observer, subtracts if opposite. Adjust effective sound speed accordingly."
  },
  {
    question: "What is the maximum Doppler shift possible?",
    answer: "For sound, when source approaches at sound speed (infinite frequency). For light, infinite blueshift as v→c approaching, zero frequency as v→c receding."
  },
  {
    question: "How do I calculate Doppler shift for an angle?",
    answer: "Use: f' = f(v + vocosθ)/(v - vscosθ) where θ is angle between velocity and source-observer line."
  },
  {
    question: "What is the difference between Doppler shift and Doppler broadening?",
    answer: "Shift is frequency change from motion; broadening is frequency spread from random motions of particles (e.g., in hot gas)."
  },
  {
    question: "How is Doppler effect used in weather forecasting?",
    answer: "Doppler radar detects precipitation motion and intensity by measuring frequency shifts in reflected radio waves from rain/snow particles."
  },
  {
    question: "Can the Doppler effect be observed with light?",
    answer: "Yes, as redshift/blueshift of spectral lines. Used to measure star velocities, galaxy rotations, and cosmic expansion."
  },
  {
    question: "What is the Doppler effect in satellite communications?",
    answer: "Satellite motion causes frequency shifts that must be compensated for in ground station receivers (especially for LEO satellites)."
  },
  {
    question: "How does the medium affect Doppler calculations?",
    answer: "Sound speed varies by medium (water: ~1480 m/s, steel: ~5000 m/s). Light speed changes in materials cause optical Doppler effects."
  },
  {
    question: "What is the binary Doppler effect?",
    answer: "Frequency variations in binary star systems as stars orbit, causing periodic redshift/blueshift detectable in spectra."
  },
  {
    question: "How is Doppler used in medical imaging?",
    answer: "Doppler echocardiography and vascular ultrasound visualize blood flow by color-coding frequency shifts from moving blood cells."
  },
  {
    question: "What is the Mössbauer effect?",
    answer: "A recoil-free nuclear resonance that enables extremely precise Doppler shift measurements (used to test gravitational redshift)."
  },
  {
    question: "How does the Doppler effect help in aviation?",
    answer: "Doppler navigation systems (now largely replaced by GPS) measured ground speed by radar reflection. Doppler weather radar detects wind shear."
  },
  {
    question: "What is the cosmological redshift?",
    answer: "Redshift from cosmic expansion (not exactly Doppler effect), where space itself stretches light wavelengths as it expands."
  },
  {
    question: "How is Doppler used in speed cameras?",
    answer: "Radar or lidar speed guns measure vehicle speed by frequency shift of reflected radio/laser waves (true Doppler for radar, time-of-flight for lidar)."
  },
  {
    question: "What is the gravitational redshift?",
    answer: "Frequency shift from gravity, not motion. Often confused with Doppler but arises from general relativistic time dilation in gravity wells."
  },
  {
    question: "How do submarines use Doppler effect?",
    answer: "Active sonar detects target motion through frequency shifts in reflected sound waves. Passive sonar analyzes frequency shifts in target noise."
  },
  {
    question: "What is the difference between classical and relativistic Doppler?",
    answer: "Classical ignores time dilation/length contraction. Relativistic accounts for these at high speeds and works in all directions (including transverse)."
  },
  {
    question: "How is Doppler effect used in astronomy?",
    answer: "To measure: star rotation (line broadening), exoplanets (stellar wobble), galaxy rotation curves, cosmic expansion (Hubble's law), and more."
  },
  {
    question: "What is the proper motion Doppler shift?",
    answer: "Tangential motion causes negligible frequency shift but proper motion (angular movement on sky) combined with radial motion gives true space velocity."
  },
  {
    question: "How does the Doppler effect explain siren pitch changes?",
    answer: "As emergency vehicle approaches, sound waves compress (higher pitch); as it passes, waves stretch (lower pitch). The sudden change is the 'passing note'."
  },
  {
    question: "What is the kinematic Doppler effect?",
    answer: "Standard Doppler shift from relative motion, as opposed to gravitational or cosmological redshift effects."
  },
  {
    question: "How is Doppler used in flow measurement?",
    answer: "Ultrasonic flow meters measure fluid velocity by comparing upstream/downstream Doppler shifts of sound waves through the flowing medium."
  },
  {
    question: "What is the saturation Doppler effect?",
    answer: "In spectroscopy, when intense light saturates transitions, Doppler broadening can still be observed in the wings of absorption lines."
  },
  {
    question: "How does the Doppler effect affect GPS?",
    answer: "Satellite motion causes frequency shifts that receivers must compensate for (relativistic effects also corrected in GPS timing)."
  },
  {
    question: "What is the inverse Doppler effect?",
    answer: "In some metamaterials, frequency decreases when source and observer approach each other - opposite of normal Doppler behavior."
  },
  {
    question: "How is Doppler used in lidar?",
    answer: "Doppler lidar measures wind speeds by frequency shifts in backscattered laser light from atmospheric particles."
  },
  {
    question: "What is the rotational Doppler effect?",
    answer: "Frequency shift from rotating systems, observed in spinning molecules or light beams carrying orbital angular momentum."
  },
  {
    question: "How does the Doppler effect help study exoplanets?",
    answer: "Planet's gravity causes star to wobble, creating detectable Doppler shifts in stellar spectra (radial velocity method for exoplanet detection)."
  },
  {
    question: "What is the nonlinear Doppler effect?",
    answer: "In nonlinear media, Doppler shifts can have additional harmonics or unusual behaviors beyond the linear prediction."
  },
  {
    question: "How is Doppler effect used in vibration analysis?",
    answer: "Laser Doppler vibrometers measure vibration frequencies and amplitudes by detecting Doppler shifts in light reflected from vibrating surfaces."
  }
];