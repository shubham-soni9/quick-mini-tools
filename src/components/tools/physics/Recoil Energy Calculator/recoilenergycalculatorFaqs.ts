export const recoilenergycalculatorFAQs = [
  {
    question: "What is a Recoil Energy Calculator?",
    answer: "A tool that calculates the backward momentum and energy of a firearm when discharged, based on bullet properties and firearm weight."
  },
  {
    question: "What is the basic formula for recoil energy?",
    answer: "Recoil Energy (E) ≈ (Bullet Mass × Bullet Velocity + Powder Charge Mass × Muzzle Velocity)² / (2 × Firearm Mass)"
  },
  {
    question: "What units does this calculator use?",
    answer: "Standard units: joules (J) for energy, grams (g) for bullet/powder mass, m/s for velocity, and kg for firearm mass."
  },
  {
    question: "How do I convert recoil energy from joules to foot-pounds?",
    answer: "1 joule ≈ 0.7376 ft-lbs. Multiply joules by 0.7376 for foot-pounds."
  },
  {
    question: "Why does recoil happen?",
    answer: "Due to Newton's Third Law - the forward momentum of the bullet and gases creates equal backward momentum on the firearm."
  },
  {
    question: "What factors affect recoil energy?",
    answer: "Bullet mass, muzzle velocity, powder charge mass, firearm weight, and action type (e.g., semi-auto absorbs some energy)."
  },
  {
    question: "How does firearm weight impact recoil?",
    answer: "Heavier firearms have less recoil because the same momentum is distributed over more mass (E = p²/2m)."
  },
  {
    question: "What's the difference between recoil energy and recoil velocity?",
    answer: "Energy (joules) measures the 'kick', while velocity (m/s) measures how fast the firearm moves backward."
  },
  {
    question: "How do I calculate recoil for a shotgun?",
    answer: "Include the mass of all shot pellets + wad + powder charge. Formula remains the same but with multiple projectiles."
  },
  {
    question: "What's typical recoil energy for handguns?",
    answer: "9mm: ~3-5 J (2-4 ft-lbs), .45 ACP: ~8-12 J (6-9 ft-lbs), .44 Magnum: ~15-20 J (11-15 ft-lbs)."
  },
  {
    question: "What's typical recoil energy for rifles?",
    answer: ".223 Rem: ~4-6 J (3-4.5 ft-lbs), .308 Win: ~15-20 J (11-15 ft-lbs), .50 BMG: ~80-120 J (60-90 ft-lbs)."
  },
  {
    question: "How does barrel length affect recoil?",
    answer: "Longer barrels increase muzzle velocity (more energy) but also firearm weight (less recoil). Net effect depends on design."
  },
  {
    question: "What is free recoil vs. felt recoil?",
    answer: "Free recoil is the physical energy calculated; felt recoil is subjective perception affected by stock design, pads, etc."
  },
  {
    question: "How do muzzle brakes reduce recoil?",
    answer: "They redirect propellant gases backward, creating forward thrust that counters recoil (typically 30-50% reduction)."
  },
  {
    question: "What's the recoil energy of a 12-gauge shotgun?",
    answer: "Typical 2¾\" load: ~20-30 J (15-22 ft-lbs); 3\" magnum: ~35-50 J (26-37 ft-lbs)."
  },
  {
    question: "How do I calculate recoil without powder charge data?",
    answer: "Estimate powder mass as ~30% of bullet mass for rifles, ~15% for handguns, or use simplified formula: E ≈ (mv)²/(2M)."
  },
  {
    question: "Why do revolvers have more felt recoil than semi-autos?",
    answer: "Semi-autos absorb energy cycling the action; revolvers transfer all recoil directly to the shooter's hands."
  },
  {
    question: "What's the recoil energy of a .50 BMG rifle?",
    answer: "~80-120 J (60-90 ft-lbs) - comparable to a 20 lb weight dropped from 3-4 feet onto your shoulder."
  },
  {
    question: "How does bullet shape affect recoil?",
    answer: "Minimal effect on energy (depends on mass/velocity), but aerodynamics change velocity which impacts recoil."
  },
  {
    question: "What's the recoil energy of a .22 LR?",
    answer: "~0.5-1 J (0.4-0.7 ft-lbs) - very mild due to small bullet (2-3g) and low velocity (~300-500 m/s)."
  },
  {
    question: "How do suppressors affect recoil?",
    answer: "They increase firearm weight (reducing recoil) but may slightly increase backpressure (adding recoil). Net effect is usually ~10% reduction."
  },
  {
    question: "What's the recoil energy formula in imperial units?",
    answer: "E (ft-lbs) = [Bullet Weight (grains) × Velocity (fps) + 4700 × Powder Weight (grains)]² / (64.348 × Firearm Weight (lbs))."
  },
  {
    question: "How does stock design affect felt recoil?",
    answer: "Curved buttstocks, rubber pads, and proper length-of-pull distribute force over more area/time, reducing perceived kick."
  },
  {
    question: "What's the recoil of an AR-15 platform?",
    answer: "~4-6 J (3-4.5 ft-lbs) for .223 Rem - mild due to gas operation absorbing energy and lightweight reciprocating parts."
  },
  {
    question: "How do I calculate recoil for a muzzleloader?",
    answer: "Treat like modern firearms but estimate powder mass as projectile mass × (0.5-1.0) depending on load."
  },
  {
    question: "What's the recoil energy of a 7.62x39mm (AK-47)?",
    answer: "~6-9 J (4.5-7 ft-lbs) - moderate due to mid-weight bullet (7-10g) at ~700 m/s in a heavy firearm (~3.5 kg)."
  },
  {
    question: "How does shooting position affect recoil?",
    answer: "Proper stance (leaning forward) lets your body absorb energy; poor stance (leaning back) increases felt recoil."
  },
  {
    question: "What's the recoil energy of a .300 Win Mag?",
    answer: "~25-35 J (18-26 ft-lbs) - significant due to heavy bullets (10-14g) at high velocity (~900-1000 m/s)."
  },
  {
    question: "How do I calculate recoil for multi-projectile rounds?",
    answer: "Sum the momentum of all projectiles (e.g., shotgun pellets: total mass = pellet mass × pellet count)."
  },
  {
    question: "What's the recoil energy of a .357 Magnum?",
    answer: "~10-15 J (7-11 ft-lbs) - substantial for a handgun due to high-pressure load pushing 8-10g bullets at ~450 m/s."
  },
  {
    question: "How does bullet seating depth affect recoil?",
    answer: "Deeper seating increases pressure/velocity (more recoil), but effect is usually minor (<5% change)."
  },
  {
    question: "What's the recoil energy of a 5.56 NATO?",
    answer: "~5-7 J (4-5 ft-lbs) - similar to .223 Rem but slightly higher due to military-spec pressures."
  },
  {
    question: "How do recoil springs affect perceived recoil?",
    answer: "Stiffer springs slow rearward motion (spreading energy over time), reducing peak force felt by the shooter."
  },
  {
    question: "What's the recoil energy of a .45-70 Government?",
    answer: "~30-45 J (22-33 ft-lbs) - heavy due to large bullets (20-26g) at moderate velocities (~500-600 m/s)."
  },
  {
    question: "How does ammunition temperature affect recoil?",
    answer: "Hotter ammo burns powder faster, increasing velocity (and recoil) by ~1-2% per 10°C temperature rise."
  },
  {
    question: "What's the recoil energy of a 9mm pistol?",
    answer: "~3-5 J (2-4 ft-lbs) - manageable due to light bullets (7-9g) at moderate velocities (~350-400 m/s)."
  },
  {
    question: "How do I calculate recoil for a bullpup rifle?",
    answer: "Same formulas apply, but felt recoil may differ due to weight distribution (more mass near shooter's shoulder)."
  },
  {
    question: "What's the recoil energy of a .30-06 Springfield?",
    answer: "~20-25 J (15-18 ft-lbs) - substantial due to 10-12g bullets at ~800-900 m/s in a typical 3.5-4 kg rifle."
  },
  {
    question: "How does gas system tuning affect recoil?",
    answer: "Overgassed systems cycle faster (more rearward impulse); properly tuned systems smooth out recoil pulses."
  },
  {
    question: "What's the recoil energy of a .410 shotgun?",
    answer: "~5-10 J (4-7 ft-lbs) - mild due to small shot payloads (14-19g) at low velocities (~300-400 m/s)."
  },
  {
    question: "How do compensators differ from muzzle brakes?",
    answer: "Both redirect gases, but compensators focus on reducing muzzle rise while brakes focus on reducing rearward thrust."
  },
  {
    question: "What's the recoil energy of a .338 Lapua Magnum?",
    answer: "~35-45 J (26-33 ft-lbs) - significant due to 16-19g bullets at ~900-950 m/s in a ~6-7 kg rifle."
  },
  {
    question: "How does firearm material (steel vs. polymer) affect recoil?",
    answer: "Steel frames are heavier (less recoil), while polymer frames are lighter (more recoil) but may flex to absorb energy."
  },
  {
    question: "What's the recoil energy of a .40 S&W?",
    answer: "~6-9 J (4.5-7 ft-lbs) - sharper than 9mm due to heavier bullets (10-12g) at similar velocities (~300-350 m/s)."
  },
  {
    question: "How do I calculate recoil for a belt-fed machine gun?",
    answer: "Same principles apply, but cyclic rate spreads recoil impulses over time, reducing perceived kick."
  },
  {
    question: "What's the recoil energy of a .243 Winchester?",
    answer: "~10-15 J (7-11 ft-lbs) - moderate due to light bullets (4-6g) at high velocities (~900-1000 m/s)."
  },
  {
    question: "How does bullet material (lead vs. copper) affect recoil?",
    answer: "Minimal effect if masses are equal, but copper bullets may be longer for same weight, potentially affecting burn efficiency."
  },
  {
    question: "What's the recoil energy of a 10mm Auto?",
    answer: "~12-18 J (9-13 ft-lbs) - powerful for a handgun due to 10-12g bullets at ~400-500 m/s."
  },
  {
    question: "How do I reduce recoil when handloading?",
    answer: "Use lighter bullets, slower powders (for longer pressure curve), or reduced charges (while maintaining safe pressures)."
  },
  {
    question: "What's the recoil energy of a .454 Casull?",
    answer: "~25-35 J (18-26 ft-lbs) - extremely powerful for a revolver due to 20-26g bullets at ~500-600 m/s."
  }
];