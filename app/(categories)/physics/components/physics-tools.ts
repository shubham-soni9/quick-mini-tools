import { Tool } from '../constants';

export const physicsTools: Tool[] = [
  // Kinematics calculators — How things move ⏱️
  {
    id: 'arrow-speed-calculator',
    name: 'Arrow Speed Calculator',
    description: 'Calculate the real speed of an arrow for a bow with custom parameters',
    icon: '🏹',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'ballistic-coefficient-calculator',
    name: 'Ballistic Coefficient Calculator',
    description: 'Determine the ballistic coefficient for projectiles',
    icon: '🎯',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'car-jump-distance-calculator',
    name: 'Car Jump Distance Calculator',
    description: 'Simulate car jumping with air drag force and car rotation included',
    icon: '🚗',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'conservation-of-momentum-calculator',
    name: 'Conservation of Momentum Calculator',
    description: 'Calculate initial and final speed of two colliding objects',
    icon: '⚡',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'displacement-calculator',
    name: 'Displacement Calculator',
    description: 'Find displacement using constant speed, acceleration, or different velocities',
    icon: '📏',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'free-fall-calculator',
    name: 'Free Fall Calculator',
    description: 'Find the velocity of a falling object and the height it drops from',
    icon: '⬇️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'free-fall-with-air-resistance-calculator',
    name: 'Free Fall with Air Resistance Calculator',
    description: 'Calculate time of fall, maximum and terminal velocity with air resistance',
    icon: '💨',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'friction-calculator',
    name: 'Friction Calculator',
    description: 'Find the force of friction between any object and the ground',
    icon: '🛑',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'ground-speed-calculator',
    name: 'Ground Speed Calculator',
    description: 'Find wind correction angle, heading, and ground speed of an aircraft',
    icon: '✈️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'horizontal-projectile-motion-calculator',
    name: 'Horizontal Projectile Motion Calculator',
    description: 'Find trajectory, time of flight, and projectile range',
    icon: '🎯',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'impulse-and-momentum-calculator',
    name: 'Impulse and Momentum Calculator',
    description: 'Find the impulse of an object that changes its velocity',
    icon: '💥',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'inclined-plane-calculator',
    name: 'Inclined Plane Calculator',
    description: 'Solve exercises about objects sliding down an inclined plane with friction',
    icon: '📐',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'magnitude-of-acceleration-calculator',
    name: 'Magnitude of Acceleration Calculator',
    description: 'Estimate acceleration using mass and force, components, or velocity difference',
    icon: '📈',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'maximum-height-calculator',
    name: 'Maximum Height Calculator – Projectile Motion',
    description: 'Calculate the maximum vertical position of an object in projectile motion',
    icon: '⬆️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'momentum-calculator',
    name: 'Momentum Calculator',
    description: 'Calculate the linear momentum of an object based on mass and velocity',
    icon: '⚡',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'muzzle-velocity-calculator',
    name: 'Muzzle Velocity Calculator',
    description: 'Find the speed of a bullet based on three different methods',
    icon: '🔫',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'polar-moment-of-inertia-calculator',
    name: 'Polar Moment of Inertia Calculator',
    description: 'Calculate the polar moment of inertia of a solid or hollow circular section',
    icon: '⚙️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'projectile-motion-calculator',
    name: 'Projectile Motion Calculator',
    description: 'Analyze a projectile in parabolic motion',
    icon: '🎯',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'projectile-range-calculator',
    name: 'Projectile Range Calculator',
    description: 'Find out how far an object can fly',
    icon: '📏',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'quarter-mile-calculator',
    name: 'Quarter Mile Calculator',
    description: 'Estimate elapsed time and final speed over a 1/4-mile distance',
    icon: '🏁',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'resultant-velocity-calculator',
    name: 'Resultant Velocity Calculator',
    description: 'Add up to five different velocity vectors and find resultant velocity',
    icon: '➡️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'rolling-resistance-calculator',
    name: 'Rolling Resistance Calculator',
    description: 'Estimate the rolling resistance of any vehicle',
    icon: '🚗',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'sled-ride-calculator',
    name: 'Sled Ride Calculator',
    description: 'Find out if a slope is safe to sled on',
    icon: '🛷️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'suvat-calculator',
    name: 'SUVAT Calculator',
    description: 'Calculate motion for objects with constant acceleration',
    icon: '📊',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'terminal-velocity-calculator',
    name: 'Terminal Velocity Calculator',
    description: 'Determine the maximum velocity achievable by a falling object',
    icon: '⬇️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'time-of-flight-calculator',
    name: 'Time of Flight Calculator – Projectile Motion',
    description: 'Calculate how long a projectile remains in the air',
    icon: '⏱️',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'trajectory-calculator',
    name: 'Trajectory Calculator',
    description: 'Visualize the flight path of an object',
    icon: '📈',
    category: 'physics',
    subcategory: 'kinematics'
  },
  {
    id: 'velocity-calculator',
    name: 'Velocity Calculator',
    description: 'Calculate how fast an object moves given distance and time',
    icon: '🏃',
    category: 'physics',
    subcategory: 'kinematics'
  },

  // Dynamics calculators — Why things move ➡️
  {
    id: 'acceleration-calculator',
    name: 'Acceleration Calculator',
    description: 'Estimate acceleration using velocity difference, distance over time, or force vs mass',
    icon: '📈',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'angle-of-banking-calculator',
    name: 'Angle of Banking Calculator',
    description: 'Design the perfect road with proper banking angles',
    icon: '🛣️',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'car-crash-calculator',
    name: 'Car Crash Calculator',
    description: 'Find out how dangerous car crashes are',
    icon: '💥',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'force-calculator',
    name: 'Force Calculator',
    description: 'Calculate force from Newton\'s second law of motion',
    icon: '💪',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'gravitational-force-calculator',
    name: 'Gravitational Force Calculator',
    description: 'Calculate the force between two masses',
    icon: '🌍',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'hookes-law-calculator',
    name: 'Hooke\'s Law Calculator',
    description: 'Calculate the force in a spring',
    icon: '🔄',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'newtons-second-law-calculator',
    name: 'Newton\'s Second Law Calculator',
    description: 'Explore the famous second law of motion',
    icon: '⚖️',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'newtons-third-law-calculator',
    name: 'Newton\'s Third Law Calculator',
    description: 'Explore reaction forces and law of motion',
    icon: '⚡',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'normal-force-calculator',
    name: 'Normal Force Calculator',
    description: 'Find the normal force value on flat and inclined surfaces',
    icon: '📐',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'net-force-calculator',
    name: 'Net Force Calculator',
    description: 'Find the resultant force on a body',
    icon: '⚡',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'stopping-distance-calculator',
    name: 'Stopping Distance Calculator',
    description: 'Find the distance your car travels before stopping',
    icon: '🛑',
    category: 'physics',
    subcategory: 'dynamics'
  },
  {
    id: 'tension-calculator',
    name: 'Tension Calculator',
    description: 'Calculate tension in ropes and strings for various physics problems',
    icon: '🪢',
    category: 'physics',
    subcategory: 'dynamics'
  },

  // Statics calculators — When things don't move ⚖️
  {
    id: 'car-center-of-mass-calculator',
    name: 'Car Center of Mass Calculator',
    description: 'Find the exact position of the center of gravity of your car',
    icon: '🚗',
    category: 'physics',
    subcategory: 'statics'
  },
  {
    id: 'pressure-calculator',
    name: 'Pressure Calculator',
    description: 'Find the pressure exerted by a force on a specific area',
    icon: '📊',
    category: 'physics',
    subcategory: 'statics'
  },
  {
    id: 'reduced-mass-calculator',
    name: 'Reduced Mass Calculator',
    description: 'Calculate the reduced mass in a two-body problem',
    icon: '⚖️',
    category: 'physics',
    subcategory: 'statics'
  },
  {
    id: 'weight-on-other-planets-calculator',
    name: 'Weight on Other Planets Calculator',
    description: 'Check how much you\'d weigh on other planets in our Solar system',
    icon: '🪐',
    category: 'physics',
    subcategory: 'statics'
  },

  // Energy, work, and power calculators ⚡
  {
    id: 'bullet-energy-calculator',
    name: 'Bullet Energy Calculator',
    description: 'Find out how much energy a bullet fired from a weapon carries',
    icon: '🔫',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'eirp-calculator',
    name: 'EIRP Calculator — Effective Isotropic Radiated Power',
    description: 'Determine the effective isotropic radiated power from an antenna',
    icon: '📡',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'elastic-potential-energy-calculator',
    name: 'Elastic Potential Energy Calculator',
    description: 'Determine the potential energy of a spring',
    icon: '🔄',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'impact-energy-calculator',
    name: 'Impact Energy Calculator',
    description: 'Calculate the force and energy involved with impact loads',
    icon: '💥',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'kinetic-energy-calculator',
    name: 'Kinetic Energy Calculator',
    description: 'Find the energy of an object in movement from mass and velocity',
    icon: '🏃',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'potential-energy-calculator',
    name: 'Potential Energy Calculator',
    description: 'Find how much energy is stored in an object raised off the ground',
    icon: '⬆️',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'power-to-weight-ratio-calculator',
    name: 'Power-to-Weight Ratio Calculator',
    description: 'Compare the performance of different motor vehicles',
    icon: '🏎️',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'recoil-energy-calculator',
    name: 'Recoil Energy Calculator',
    description: 'Calculate the recoil of firearms',
    icon: '🔫',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'signal-to-noise-ratio-calculator',
    name: 'Signal-to-Noise Ratio Calculator',
    description: 'Compute the ratio of desired signal to background noise level',
    icon: '📶',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'tnt-equivalent-calculator',
    name: 'TNT Equivalent Calculator',
    description: 'Determine the TNT factor and compare different explosives',
    icon: '💣',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'watt-converter',
    name: 'Watt Converter',
    description: 'Convert between watts and any other power unit',
    icon: '⚡',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'work-calculator',
    name: 'Work Calculator',
    description: 'Calculate work (physics) with very little effort',
    icon: '💪',
    category: 'physics',
    subcategory: 'energy-work-power'
  },
  {
    id: 'work-and-power-calculator',
    name: 'Work and Power Calculator',
    description: 'Determine how much energy you need to perform a given amount of work',
    icon: '⚡',
    category: 'physics',
    subcategory: 'energy-work-power'
  },

  // Rotational and periodic motion calculators 🌎
  {
    id: 'angular-acceleration-calculator',
    name: 'Angular Acceleration Calculator',
    description: 'Compute angular acceleration of an object in circular motion',
    icon: '🔄',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'angular-displacement-calculator',
    name: 'Angular Displacement Calculator',
    description: 'Calculate angular displacement using three different formulas',
    icon: '📐',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'angular-frequency-calculator',
    name: 'Angular Frequency Calculator',
    description: 'Find the angular frequency of rotating and oscillating objects',
    icon: '🔄',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'angular-momentum-calculator',
    name: 'Angular Momentum Calculator',
    description: 'Calculate the angular momentum of an object using moment of inertia',
    icon: '⚙️',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'centripetal-force-calculator',
    name: 'Centripetal Force Calculator',
    description: 'Calculate the centripetal force acting on an object in circular motion',
    icon: '🔄',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'frequency-calculator',
    name: 'Frequency Calculator',
    description: 'Calculate frequency from period, wavelength, or angular frequency',
    icon: '📊',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'moment-of-inertia-calculator',
    name: 'Moment of Inertia Calculator',
    description: 'Calculate the moment of inertia for various shapes',
    icon: '⚙️',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'period-calculator',
    name: 'Period Calculator',
    description: 'Calculate the period of oscillation or rotation',
    icon: '⏱️',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },
  {
    id: 'tangential-velocity-calculator',
    name: 'Tangential Velocity Calculator',
    description: 'Calculate the tangential velocity of an object in circular motion',
    icon: '🔄',
    category: 'physics',
    subcategory: 'rotational-periodic-motion'
  },

  // Wave and oscillation calculators 🌊
  {
    id: 'amplitude-calculator',
    name: 'Amplitude Calculator',
    description: 'Calculate the amplitude of a wave or oscillation',
    icon: '🌊',
    category: 'physics',
    subcategory: 'wave-oscillation'
  },
  {
    id: 'doppler-effect-calculator',
    name: 'Doppler Effect Calculator',
    description: 'Calculate the Doppler effect for sound and light waves',
    icon: '🚗',
    category: 'physics',
    subcategory: 'wave-oscillation'
  },
  {
    id: 'harmonic-oscillator-calculator',
    name: 'Harmonic Oscillator Calculator',
    description: 'Calculate properties of simple harmonic motion',
    icon: '🔄',
    category: 'physics',
    subcategory: 'wave-oscillation'
  },
  {
    id: 'pendulum-calculator',
    name: 'Pendulum Calculator',
    description: 'Calculate the period and frequency of a simple pendulum',
    icon: '⏰',
    category: 'physics',
    subcategory: 'wave-oscillation'
  },
  {
    id: 'wave-speed-calculator',
    name: 'Wave Speed Calculator',
    description: 'Calculate the speed of waves using frequency and wavelength',
    icon: '🌊',
    category: 'physics',
    subcategory: 'wave-oscillation'
  },
  {
    id: 'wavelength-calculator',
    name: 'Wavelength Calculator',
    description: 'Calculate wavelength from frequency and wave speed',
    icon: '📏',
    category: 'physics',
    subcategory: 'wave-oscillation'
  },

  // Thermodynamics calculators 🌡️
  {
    id: 'heat-capacity-calculator',
    name: 'Heat Capacity Calculator',
    description: 'Calculate the heat capacity of materials',
    icon: '🌡️',
    category: 'physics',
    subcategory: 'thermodynamics'
  },
  {
    id: 'ideal-gas-law-calculator',
    name: 'Ideal Gas Law Calculator',
    description: 'Calculate pressure, volume, temperature, and moles using the ideal gas law',
    icon: '💨',
    category: 'physics',
    subcategory: 'thermodynamics'
  },
  {
    id: 'latent-heat-calculator',
    name: 'Latent Heat Calculator',
    description: 'Calculate the heat required for phase changes',
    icon: '🔥',
    category: 'physics',
    subcategory: 'thermodynamics'
  },
  {
    id: 'thermal-expansion-calculator',
    name: 'Thermal Expansion Calculator',
    description: 'Calculate the expansion of materials due to temperature changes',
    icon: '📏',
    category: 'physics',
    subcategory: 'thermodynamics'
  },

  // Electromagnetism calculators ⚡
  {
    id: 'capacitance-calculator',
    name: 'Capacitance Calculator',
    description: 'Calculate the capacitance of capacitors',
    icon: '⚡',
    category: 'physics',
    subcategory: 'electromagnetism'
  },
  {
    id: 'coulombs-law-calculator',
    name: 'Coulomb\'s Law Calculator',
    description: 'Calculate the electrostatic force between charged particles',
    icon: '⚡',
    category: 'physics',
    subcategory: 'electromagnetism'
  },
  {
    id: 'electric-field-calculator',
    name: 'Electric Field Calculator',
    description: 'Calculate the electric field strength',
    icon: '⚡',
    category: 'physics',
    subcategory: 'electromagnetism'
  },
  {
    id: 'electric-potential-calculator',
    name: 'Electric Potential Calculator',
    description: 'Calculate the electric potential energy',
    icon: '⚡',
    category: 'physics',
    subcategory: 'electromagnetism'
  },
  {
    id: 'magnetic-field-calculator',
    name: 'Magnetic Field Calculator',
    description: 'Calculate magnetic field strength and direction',
    icon: '🧲',
    category: 'physics',
    subcategory: 'electromagnetism'
  },
  {
    id: 'ohms-law-calculator',
    name: 'Ohm\'s Law Calculator',
    description: 'Calculate voltage, current, and resistance using Ohm\'s law',
    icon: '⚡',
    category: 'physics',
    subcategory: 'electromagnetism'
  },
  {
    id: 'power-calculator',
    name: 'Power Calculator',
    description: 'Calculate electrical power from voltage and current',
    icon: '⚡',
    category: 'physics',
    subcategory: 'electromagnetism'
  },
  {
    id: 'resistance-calculator',
    name: 'Resistance Calculator',
    description: 'Calculate electrical resistance',
    icon: '⚡',
    category: 'physics',
    subcategory: 'electromagnetism'
  },

  // Optics calculators 👁️
  {
    id: 'focal-length-calculator',
    name: 'Focal Length Calculator',
    description: 'Calculate the focal length of lenses and mirrors',
    icon: '🔍',
    category: 'physics',
    subcategory: 'optics'
  },
  {
    id: 'magnification-calculator',
    name: 'Magnification Calculator',
    description: 'Calculate the magnification of optical systems',
    icon: '🔍',
    category: 'physics',
    subcategory: 'optics'
  },
  {
    id: 'refraction-calculator',
    name: 'Refraction Calculator',
    description: 'Calculate the angle of refraction using Snell\'s law',
    icon: '💎',
    category: 'physics',
    subcategory: 'optics'
  },
  {
    id: 'thin-lens-calculator',
    name: 'Thin Lens Calculator',
    description: 'Calculate image distance and magnification for thin lenses',
    icon: '🔍',
    category: 'physics',
    subcategory: 'optics'
  },

  // Fluid mechanics calculators 💧
  {
    id: 'bernoulli-equation-calculator',
    name: 'Bernoulli Equation Calculator',
    description: 'Calculate fluid pressure, velocity, and height using Bernoulli\'s principle',
    icon: '💧',
    category: 'physics',
    subcategory: 'fluid-mechanics'
  },
  {
    id: 'buoyancy-calculator',
    name: 'Buoyancy Calculator',
    description: 'Calculate the buoyant force on submerged objects',
    icon: '🏊',
    category: 'physics',
    subcategory: 'fluid-mechanics'
  },
  {
    id: 'density-calculator',
    name: 'Density Calculator',
    description: 'Calculate the density of materials',
    icon: '⚖️',
    category: 'physics',
    subcategory: 'fluid-mechanics'
  },
  {
    id: 'fluid-pressure-calculator',
    name: 'Fluid Pressure Calculator',
    description: 'Calculate pressure in fluids at different depths',
    icon: '💧',
    category: 'physics',
    subcategory: 'fluid-mechanics'
  },
  {
    id: 'viscosity-calculator',
    name: 'Viscosity Calculator',
    description: 'Calculate the viscosity of fluids',
    icon: '🍯',
    category: 'physics',
    subcategory: 'fluid-mechanics'
  },

  // Modern physics calculators ⚛️
  {
    id: 'de-broglie-wavelength-calculator',
    name: 'De Broglie Wavelength Calculator',
    description: 'Calculate the wavelength of matter waves',
    icon: '⚛️',
    category: 'physics',
    subcategory: 'modern-physics'
  },
  {
    id: 'einstein-mass-energy-calculator',
    name: 'Einstein Mass-Energy Calculator',
    description: 'Calculate the energy equivalent of mass using E=mc²',
    icon: '⚛️',
    category: 'physics',
    subcategory: 'modern-physics'
  },
  {
    id: 'photon-energy-calculator',
    name: 'Photon Energy Calculator',
    description: 'Calculate the energy of photons from wavelength or frequency',
    icon: '💡',
    category: 'physics',
    subcategory: 'modern-physics'
  },
  {
    id: 'relativistic-kinetic-energy-calculator',
    name: 'Relativistic Kinetic Energy Calculator',
    description: 'Calculate kinetic energy at relativistic speeds',
    icon: '⚛️',
    category: 'physics',
    subcategory: 'modern-physics'
  },
  {
    id: 'time-dilation-calculator',
    name: 'Time Dilation Calculator',
    description: 'Calculate time dilation effects in special relativity',
    icon: '⏰',
    category: 'physics',
    subcategory: 'modern-physics'
  },

  // Other physics calculators 🔬
  {
    id: 'attenuation-calculator',
    name: 'Attenuation Calculator',
    description: 'Measure decibel changes in voltage',
    icon: '📊',
    category: 'physics',
    subcategory: 'other-physics'
  },
  {
    id: 'blast-radius-calculator',
    name: 'Blast Radius Calculator',
    description: 'Estimate non-fragment flying distance for explosions',
    icon: '💥',
    category: 'physics',
    subcategory: 'other-physics'
  },
  {
    id: 'g-force-calculator',
    name: 'G Force Calculator',
    description: 'Calculate the g force acting on an object in motion',
    icon: '🚀',
    category: 'physics',
    subcategory: 'other-physics'
  },
  {
    id: 'reaction-time-calculator',
    name: 'Reaction Time Calculator',
    description: 'Measure your reflexes with physics',
    icon: '⚡',
    category: 'physics',
    subcategory: 'other-physics'
  },
  {
    id: 'surface-tension-calculator',
    name: 'Surface Tension Calculator',
    description: 'Determine surface tension for liquids',
    icon: '💧',
    category: 'physics',
    subcategory: 'other-physics'
  },
  {
    id: 'warp-speed-calculator',
    name: 'Warp Speed Calculator',
    description: 'Find Star Trek ship velocity, distance, and time travel based on warp factor',
    icon: '🚀',
    category: 'physics',
    subcategory: 'other-physics'
  }
]; 
