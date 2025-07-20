export const impactEnergyCalculatorFAQs = [
  {
    question: "What is impact energy?",
    answer: "Impact energy is the amount of energy transferred during a collision between objects. It's typically calculated as the kinetic energy of the moving object just before impact."
  },
  {
    question: "How is impact energy calculated?",
    answer: "Basic formula: E = ½mv², where E is energy (joules), m is mass (kg), and v is velocity (m/s) at impact. For rotational impacts, add rotational kinetic energy."
  },
  {
    question: "What units are used for impact energy?",
    answer: "Standard SI unit is joules (J). Other common units include foot-pounds (ft-lbs) and newton-meters (N·m). 1 ft-lb ≈ 1.3558 J."
  },
  {
    question: "How does velocity affect impact energy?",
    answer: "Energy increases with velocity squared - double the speed quadruples the impact energy (at same mass). Velocity is the dominant factor in impact calculations."
  },
  {
    question: "What is the difference between impact energy and impact force?",
    answer: "Energy is the capacity to do work (½mv²). Force is the instantaneous interaction during collision (F = Δp/Δt). Same energy can produce different forces depending on collision duration."
  },
  {
    question: "How do I calculate impact energy from a falling object?",
    answer: "E = mgh, where m is mass, g is gravity (9.81 m/s²), h is height. This equals the kinetic energy at impact (neglecting air resistance)."
  },
  {
    question: "What is the impact energy of a typical car crash?",
    answer: "At 60 km/h (37 mph): ~140,000 J for a 1500kg car. At 100 km/h: ~580,000 J. Energy increases with speed squared."
  },
  {
    question: "How does impact angle affect energy transfer?",
    answer: "Only the velocity component perpendicular to the surface contributes to normal impact energy. Glancing impacts transfer less energy than direct hits."
  },
  {
    question: "What is coefficient of restitution in impact calculations?",
    answer: "A measure of collision elasticity (0 = perfectly inelastic, 1 = perfectly elastic). Affects how much kinetic energy is conserved versus converted to other forms (heat, sound, deformation)."
  },
  {
    question: "How do I calculate impact energy with restitution?",
    answer: "For elastic collisions: E_effective = E_initial × (1 - e²), where e is restitution coefficient (0.3-0.5 for cars, ~0.9 for steel balls)."
  },
  {
    question: "What is the impact energy of a bullet?",
    answer: "Typical handgun: 500-1000 J. Rifle: 2000-4000 J. Calculated as ½mv² where v is muzzle velocity (often 300-900 m/s)."
  },
  {
    question: "How does material properties affect impact energy absorption?",
    answer: "Ductile materials absorb more energy through deformation. Brittle materials fracture with less energy absorption. Energy absorption often measured in J/m²."
  },
  {
    question: "What is the impact energy required to break concrete?",
    answer: "Depends on thickness and reinforcement - typically 10-100 J/cm² for fracture. A 1kg hammer at 5 m/s (25 J) can crack thin concrete."
  },
  {
    question: "How do I calculate impact pressure from impact energy?",
    answer: "Pressure = Energy/(Area × Deformation Distance). Requires knowing contact area and how far materials compress during impact."
  },
  {
    question: "What is the impact energy of a human punch?",
    answer: "Average untrained punch: 50-100 J. Professional boxers: 300-700 J. Depends on mass (arm+body) and speed (5-15 m/s)."
  },
  {
    question: "How does impact duration affect damage?",
    answer: "Shorter duration = higher peak force (same impulse). Crumple zones increase duration to reduce peak forces during crashes."
  },
  {
    question: "What is the impact energy of a meteorite?",
    answer: "1m diameter (∼1000kg) at 17 km/s: ∼1.4×10¹¹ J = ∼35 tons TNT. Energy scales with mass and velocity squared."
  },
  {
    question: "How do I calculate impact energy in a ballistic pendulum?",
    answer: "Measure pendulum rise height h: E = (M+m)gh, where M is pendulum mass, m is projectile mass. Conserves momentum during impact."
  },
  {
    question: "What is Charpy impact energy?",
    answer: "A standardized measure of material toughness (J or ft-lbs), determined by the energy absorbed breaking a notched sample with a swinging pendulum."
  },
  {
    question: "How does temperature affect impact energy absorption?",
    answer: "Many materials become more brittle at low temps, absorbing less impact energy before fracture. Transition temperature is critical for some metals."
  },
  {
    question: "What is the impact energy of a football tackle?",
    answer: "NFL players: 1000-1500 J (∼100kg at 4-5 m/s). Energy distributed over large contact area and absorbed by padding/technique."
  },
  {
    question: "How do I calculate energy absorption in crumple zones?",
    answer: "E_absorbed = ½mv² - ½mv'² (v' is post-crash velocity). Modern cars designed to absorb 100-300 kJ in controlled deformation."
  },
  {
    question: "What is the impact energy of a falling smartphone?",
    answer: "200g phone from 1m: ∼2 J. From pocket height (0.7m): ∼1.4 J. Modern phones withstand 5-10 J impacts to screen."
  },
  {
    question: "How does surface hardness affect impact energy?",
    answer: "Harder surfaces reduce contact time (higher peak force). Softer surfaces spread impact over time, reducing peak force but absorbing similar total energy."
  },
  {
    question: "What is the impact energy in drop tower tests?",
    answer: "Controlled tests where E = mgh is precisely known. Used for product safety testing (helmets, packaging) with typical energies 10-1000 J."
  },
  {
    question: "How do I calculate impact energy in sports?",
    answer: "Baseball hit: E = ½mv² (ball mass ∼0.145kg, pro bat speed ∼40 m/s → ∼120 J). Golf drive: Ball speed 70 m/s → ∼200 J."
  },
  {
    question: "What is the impact energy of a hammer strike?",
    answer: "1kg hammer at 5 m/s: 12.5 J. 3kg sledge at 10 m/s: 150 J. Professional pile drivers deliver 20,000-50,000 J per impact."
  },
  {
    question: "How does object shape affect impact energy distribution?",
    answer: "Sharp objects concentrate energy on small area (high pressure). Rounded shapes distribute energy over larger area (lower peak pressure)."
  },
  {
    question: "What is the impact energy in bird strikes on aircraft?",
    answer: "1kg bird at 300 m/s (jet speed): 45,000 J. Distributed over large area but can still damage engines/windshields."
  },
  {
    question: "How do I calculate impact energy for airbag deployment?",
    answer: "Crash sensors detect deceleration. Airbags deploy to absorb ∼5-10% of total crash energy (∼5-30 kJ) over controlled time."
  },
  {
    question: "What is the impact energy of a boxing glove vs bare fist?",
    answer: "Similar total energy (mass × velocity), but gloves distribute over 10× larger area and increase impact duration, reducing peak pressure."
  },
  {
    question: "How does impact energy relate to whiplash injuries?",
    answer: "Whiplash occurs at relatively low energies (50-100 J) when sudden acceleration forces neck beyond normal range of motion."
  },
  {
    question: "What is the impact energy in micrometeorite strikes on spacecraft?",
    answer: "1mm particle at 20 km/s: ∼0.1 J. Tiny but concentrated on microscopic area creates plasma and damage."
  },
  {
    question: "How do I calculate energy absorption in helmets?",
    answer: "Test standards measure energy attenuation. Good helmets absorb 150-300 J while keeping head acceleration below injury thresholds."
  },
  {
    question: "What is the impact energy of a soccer ball header?",
    answer: "Ball mass 0.43kg at 15 m/s: ∼50 J. Controlled technique spreads this over 100-200ms through neck muscles."
  },
  {
    question: "How does impact energy scale with object size?",
    answer: "For geometrically similar objects: E ∝ length³ (mass) × length² (velocity²) → E ∝ length⁵. Small size changes create large energy differences."
  },
  {
    question: "What is the impact energy in railgun projectiles?",
    answer: "Experimental military railguns: 5kg at 2500 m/s → 15 MJ (∼3.6 kg TNT equivalent). Extreme velocities make even small masses destructive."
  },
  {
    question: "How do I calculate energy loss during impact?",
    answer: "E_loss = E_initial - E_final. For inelastic collisions, most energy converts to heat/deformation. Perfectly elastic collisions conserve kinetic energy."
  },
  {
    question: "What is the impact energy of a hailstone?",
    answer: "2cm hail (∼5g) at 30 m/s: ∼2.25 J. 5cm hail (∼50g) at 50 m/s: ∼62.5 J - enough to dent cars and damage roofs."
  },
  {
    question: "How does impact energy affect fracture patterns?",
    answer: "Higher energies create more fracture branches and smaller fragments. Material scientists analyze fracture surfaces to estimate impact energy."
  },
  {
    question: "What is the impact energy in industrial hammer mills?",
    answer: "Large crushers deliver 10,000-50,000 J per impact to pulverize rock/ore. Energy carefully controlled to optimize particle size."
  },
  {
    question: "How do I calculate safe impact energies for human body parts?",
    answer: "Tolerance varies by body region: Skull fracture ∼50 J, rib fracture ∼100 J, femur ∼500 J. Safety standards derate these with factors."
  },
  {
    question: "What is the impact energy of a tennis serve?",
    answer: "Ball mass 0.058kg at 60 m/s: ∼100 J. Professional serves can exceed 200 J (70+ m/s). Racquet absorbs some energy."
  },
  {
    question: "How does impact energy affect sound production?",
    answer: "Typically 0.1-1% of impact energy converts to sound. A 10 J hammer strike might produce 0.1 J (100 dB) of acoustic energy."
  },
  {
    question: "What is the impact energy in pile driving construction?",
    answer: "Large diesel hammers deliver 50,000-400,000 J per blow to drive piles into ground. Energy adjusted for soil conditions."
  },
  {
    question: "How do I calculate cumulative impact energy?",
    answer: "Sum energies of multiple impacts: E_total = Σ½mᵢvᵢ². Important for fatigue analysis where small repeated impacts cause damage."
  },
  {
    question: "What is the impact energy of a paintball?",
    answer: "Standard paintball (3g at 90 m/s): ∼12 J. Field limits typically 10-15 J for safety. Much less than firearms but still painful."
  },
  {
    question: "How does impact energy relate to forensic analysis?",
    answer: "Crash investigators calculate energies to determine speeds. Blood spatter patterns can indicate impact energies in assaults."
  }
];