export const blastradiuscalculatorFAQs = [
  // --- Category 1: Fundamental Concepts ---
  {
    question: "What is a Blast Radius Calculator?",
    answer: "A Blast Radius Calculator is a physics-based simulation tool that estimates the destructive effects of an explosion at various distances from the point of detonation (Ground Zero). It calculates key physical phenomena like overpressure, blast wind, thermal radiation, and cratering based on the explosion's yield and the type of burst."
  },
  {
    question: "What is a blast wave?",
    answer: "A blast wave is a propagating disturbance characterized by a shock front—a near-instantaneous rise in pressure, density, and temperature. This wave of compressed air travels outward from the explosion's center at supersonic speeds, carrying a significant portion of the explosion's energy and causing the majority of the physical damage."
  },
  {
    question: "What is overpressure?",
    answer: "Overpressure is the pressure above the normal ambient atmospheric pressure caused by the shock front of a blast wave. It is the primary mechanism for structural damage from an explosion and is typically measured in pounds per square inch (psi) or kilopascals (kPa). Even a few psi of overpressure can shatter windows and demolish light structures."
  },
  {
    question: "What is the shock front?",
    answer: "The shock front is the leading edge of the blast wave. It represents an extremely thin region where the physical properties of the air (pressure, temperature, density) change almost instantly. The arrival of the shock front is what produces the characteristic sharp 'crack' or 'bang' of an explosion."
  },
  {
    question: "What is the difference between static and dynamic pressure in a blast?",
    answer: "Static overpressure is the crushing force exerted equally on all sides of an object by the compressed air of the shock front. Dynamic pressure is the force exerted by the subsequent high-speed blast wind, which pushes and drags objects. Both contribute to destruction, with static pressure damaging structures and dynamic pressure throwing debris."
  },
  {
    question: "Why is this tool categorized under physics?",
    answer: "This tool is fundamentally based on principles of physics, including fluid dynamics (shock wave propagation), thermodynamics (energy release), and mechanics (forces on structures). The calculations rely on well-established scaling laws and physical models that describe how energy is transferred from an explosion to its surroundings."
  },

  // --- Category 2: Key Inputs and Parameters ---
  {
    question: "What is 'yield' and how is it measured?",
    answer: "Yield is the total amount of energy released by an explosion. It is most commonly measured in terms of its TNT equivalent—the mass of Trinitrotoluene (TNT) that would release the same amount of energy. Units include tons, kilotons (kt, thousands of tons), and megatons (Mt, millions of tons) of TNT."
  },
  {
    question: "What is TNT equivalent?",
    answer: "TNT equivalent is a standard convention for quantifying the energy of explosions. One ton of TNT is defined as releasing 4.184 gigajoules of energy. Using this standard allows for the direct comparison of the destructive potential of various explosive materials and devices, from conventional bombs to nuclear weapons."
  },
  {
    question: "How do I convert the yield of other explosives to TNT equivalent?",
    answer: "You use the 'Relative Effectiveness' (RE) factor. For example, if an explosive has an RE factor of 1.5, it means 1 kg of it is equivalent to 1.5 kg of TNT. The calculator may have a built-in converter, or you can multiply the mass of your explosive by its RE factor to get the TNT equivalent yield."
  },
  {
    question: "What is 'Height of Burst' (HOB) and why is it important?",
    answer: "Height of Burst is the altitude at which the device explodes. It is a critical parameter because it drastically changes the distribution of blast energy on the ground. A higher HOB can spread less-intense effects over a wider area, while a lower HOB concentrates intense effects in a smaller area."
  },
  {
    question: "What is the difference between an air burst and a surface burst?",
    answer: "An air burst occurs when a weapon detonates in the air at an altitude where the fireball does not touch the ground. A surface burst occurs when it detonates on or very near the ground. Air bursts maximize the radius of structural damage, while surface bursts are much less efficient but create significant cratering and local radioactive fallout."
  },
  {
    question: "What is a subsurface burst?",
    answer: "A subsurface burst is an explosion that occurs underground or underwater. A large portion of the energy is used to create a massive crater and produce intense ground shock. The atmospheric blast effects are significantly muted compared to a surface or air burst of the same yield."
  },
  {
    question: "How does the type of burst affect the results?",
    answer: "Air bursts maximize blast and thermal damage over a wide area and minimize fallout. Surface bursts create a large crater, cause intense ground shock, and generate large amounts of radioactive fallout by irradiating and vaporizing soil. Subsurface bursts focus almost all energy into cratering and ground shock."
  },

  // --- Category 3: Understanding the Results ---
  {
    question: "What do different overpressure levels (in psi or kPa) mean in terms of damage?",
    answer: "Overpressure levels directly correlate to specific damage thresholds. The calculator provides radii for these levels, allowing users to visualize the extent of destruction. For example, specific psi values correspond to window breakage, wood-frame house collapse, and reinforced concrete building destruction."
  },
  {
    question: "What kind of damage does 1 psi (approx. 7 kPa) of overpressure cause?",
    answer: "At 1 psi, there is widespread breakage of glass windows, causing serious injury to people nearby. Light structural damage to homes (e.g., shingles blown off, doors broken) is expected. This is often considered the radius of 'light damage'."
  },
  {
    question: "What kind of damage does 5 psi (approx. 35 kPa) of overpressure cause?",
    answer: "This is a highly destructive level. Most standard residential buildings will be completely destroyed or heavily damaged. It causes widespread fatalities and severe injuries. This is often considered the radius of 'severe damage' for civilian structures."
  },
  {
    question: "What kind of damage does 20 psi (approx. 140 kPa) of overpressure cause?",
    answer: "At 20 psi, even heavily reinforced concrete structures are severely damaged or demolished. The probability of survival in this zone is very low. This represents a zone of near-total destruction."
  },
  {
    question: "What is dynamic pressure (blast wind)?",
    answer: "Dynamic pressure is the kinetic energy of the air molecules moving in the blast wind that follows the shock front. These winds can reach hundreds of miles per hour and are responsible for picking up and throwing debris, which then act as lethal projectiles, and for 'dragging' down structures already weakened by the overpressure."
  },
  {
    question: "How does blast wind cause damage?",
    answer: "It acts like an extreme hurricane, pushing objects and people with immense force. It can tear structures apart, uproot trees, and turn loose objects into high-speed missiles. In many cases, the damage from blast wind and flying debris is more significant than from the initial overpressure alone."
  },
  {
    question: "What is thermal radiation?",
    answer: "Thermal radiation is the intense pulse of light and heat (infrared, visible, and UV radiation) released by the fireball of an explosion, especially a nuclear one. It travels at the speed of light, arriving before the blast wave, and can cause severe burns and ignite fires at great distances."
  },
  {
    question: "What are the radii for 1st, 2nd, and 3rd-degree burns?",
    answer: "The calculator estimates the distances at which exposed skin would receive enough thermal energy to cause different levels of burns. 1st-degree burns are similar to sunburn, 2nd-degree burns cause blisters, and 3rd-degree burns destroy the full thickness of the skin, often requiring grafts. These radii are heavily influenced by weather (haze, clouds)."
  },
  {
    question: "What is prompt radiation?",
    answer: "Exclusive to nuclear explosions, prompt radiation is a burst of highly penetrating gamma rays and neutrons released within the first minute of detonation. It delivers a lethal or incapacitating dose of radiation to anyone within a specific radius, but its range is typically shorter than the severe blast and thermal effects for larger weapons."
  },
  {
    question: "What is fallout (delayed radiation)?",
    answer: "Fallout is radioactive dust and ash created when a nuclear fireball touches the ground (a surface burst), irradiating soil and debris and lifting it into the atmosphere. These particles 'fall out' of the sky downwind over hours or days, creating long-lasting and widespread radiation hazards."
  },
  {
    question: "Does this calculator estimate radiation dose?",
    answer: "The calculator typically provides the radius for a specific dose of prompt radiation (e.g., 500 rem, which is fatal to about 50% of people). It may also provide a qualitative description of fallout risk based on the burst type, but detailed fallout modeling is extremely complex and depends heavily on wind patterns."
  },
  {
    question: "How are crater dimensions calculated?",
    answer: "Crater dimensions (depth and radius) are estimated using empirical formulas derived from historical explosion tests. The calculation depends heavily on the yield and the type of soil or rock. Cratering is only a significant effect for surface and subsurface bursts."
  },
  {
    question: "What is the Mach stem effect?",
    answer: "For an air burst, the Mach stem (or Mach front) is a phenomenon where the initial shock wave reflects off the ground and merges with the incident wave above it. This creates a single, reinforced vertical shock front near the ground, significantly increasing the peak overpressure in that region compared to a free-air explosion."
  },

  // --- Category 4: The Physics Behind the Calculator ---
  {
    question: "What are scaling laws in the context of explosions?",
    answer: "Scaling laws are principles that allow physicists to predict the effects of a full-scale explosion based on data from smaller-scale tests or other known explosions. They relate parameters like distance and time to the explosion's yield, typically by using a 'scaled distance' variable."
  },
  {
    question: "What is Hopkinson-Cranz (or 'cube-root') scaling?",
    answer: "This is a fundamental scaling law for explosions. It states that similar blast effects (e.g., the same peak overpressure) will be observed at distances that scale with the cube root of the explosive yield. So, if you double the yield, the distance to a given overpressure increases by a factor of the cube root of 2 (about 1.26)."
  },
  {
    question: "How does the calculator model the propagation of a shock wave?",
    answer: "It uses semi-empirical formulas, such as the Brode equation, which combine theoretical physics with data from real-world tests. These formulas describe how peak overpressure and other blast parameters decrease as the distance from the explosion increases."
  },
  {
    question: "What are the main differences between a conventional and a nuclear explosion?",
    answer: "A nuclear explosion releases vastly more energy per unit of mass. Crucially, a significant portion of its energy is released as thermal radiation (heat) and nuclear radiation (prompt and delayed), which are negligible in conventional explosives. A conventional blast's damage is almost entirely from the blast wave."
  },
  {
    question: "How does the calculator account for thermal energy in a nuclear blast?",
    answer: "It uses formulas that calculate the thermal flux (energy per unit area) at a given distance. This flux is a function of the weapon's yield and the atmospheric transparency. The calculator then compares this flux to established thresholds for causing skin burns or igniting materials."
  },
  {
    question: "How does the atmosphere (pressure, temperature) affect the blast radius?",
    answer: "Standard calculations assume a sea-level atmosphere. At higher altitudes, the ambient air pressure is lower. A blast wave will travel farther in the thinner air, but the peak overpressure will be lower at a given distance. Temperature also affects the speed of sound, which influences shock wave dynamics."
  },
  {
    question: "Does terrain (hills, buildings) affect the blast wave?",
    answer: "Yes, significantly. Hills can block or redirect a blast wave, creating 'shadowed' areas with much lower overpressure. Urban canyons can channel the wave, potentially increasing its destructive power along streets. Standard calculators do not model complex terrain and assume a flat, unobstructed plain."
  },
  {
    question: "What is the 'inverse square law' and how does it apply to thermal radiation?",
    answer: "The inverse square law states that the intensity of radiation from a point source decreases with the square of the distance from that source. This is a primary principle used to calculate how the intensity of thermal radiation from a fireball diminishes as it travels outward, determining the range of burn injuries."
  },

  // --- Category 5: Practical Applications and Scenarios ---
  {
    question: "How is this type of calculator used for emergency planning?",
    answer: "Government agencies and first responders use more sophisticated versions of this tool to create hazard maps for potential industrial accidents or terrorist attacks. These maps help them plan evacuation routes, stage medical resources, and estimate the number of potential casualties."
  },
  {
    question: "What are the military and engineering applications of this tool?",
    answer: "Militarily, it's used for weapon design and targeting to achieve desired effects. In civil and structural engineering, it's used to design buildings and critical infrastructure (like embassies or nuclear facilities) to be resistant to specific blast threats."
  },
  {
    question: "Can this calculator be used to model industrial accidents, like the Beirut explosion?",
    answer: "Yes. By estimating the yield of the exploded material (in that case, ammonium nitrate) in TNT equivalent, the calculator can provide a reasonably accurate model of the blast wave effects, which can then be compared to the observed real-world damage."
  },
  {
    question: "How would I model a nuclear weapon like the 'Little Boy' bomb (Hiroshima)?",
    answer: "You would set the yield to approximately 15 kilotons of TNT and the burst type to 'Air Burst'. You would then input the historical height of burst, which was around 600 meters (or 1,970 feet), to see the estimated radii for various effects on the ground."
  },
  {
    question: "What is the optimal Height of Burst to maximize damage on the ground?",
    answer: "The optimal HOB is a trade-off. To maximize the area covered by a specific low overpressure (e.g., 5 psi), there is an ideal altitude. This is often chosen in military targeting to maximize destruction against 'soft' targets like city buildings. The calculator can help find this optimal height by running multiple simulations."
  },
  {
    question: "How does a surface burst affect the amount of radioactive fallout?",
    answer: "A surface burst creates the most dangerous and widespread fallout. The fireball vaporizes earth and debris, which becomes radioactive and is carried high into the atmosphere. This material then drifts with the wind and settles over a large area."
  },
  {
    question: "Why do air bursts produce less fallout than surface bursts?",
    answer: "In an air burst high enough that the fireball doesn't touch the ground, the weapon's own radioactive material is not mixed with heavy dust and soil. The resulting particles are very fine and remain in the stratosphere for a long time, leading to negligible local fallout (though it contributes to global background radiation)."
  },
  {
    question: "Can I use this to design blast-resistant buildings?",
    answer: "This calculator provides the blast load (e.g., peak overpressure) that a building would face at a certain distance. A structural engineer would then use this load information as an input for detailed engineering software to design the structural elements (beams, columns, walls) needed to withstand that force."
  },
  {
    question: "What is a 'safe distance' from an explosion?",
    answer: "There is no single 'safe distance,' only distances where the risks become progressively lower. The calculator defines radii for specific effects. 'Safe' could mean outside the window-breakage radius, outside the 3rd-degree burn radius, or outside the lethal overpressure radius, depending on the level of risk one is willing to accept."
  },

  // --- Category 6: Limitations and Accuracy ---
  {
    question: "How accurate is a blast radius calculator?",
    answer: "The calculator provides a good first-order estimate based on established physical models. However, it is an idealization. Real-world results can vary by 20% or more due to factors not included in the model, such as complex terrain, atmospheric conditions, and the specific design of the explosive device."
  },
  {
    question: "Why are the results just estimates?",
    answer: "The models assume a perfectly flat, unobstructed surface and a uniform atmosphere, which never exists in reality. Buildings, hills, weather, and the specific characteristics of the explosive all introduce complexities that simple formulas cannot fully capture."
  },
  {
    question: "What factors are NOT included in this calculator that could affect the outcome?",
    answer: "Most simple calculators do not account for: 1) Complex terrain and urban structures (channeling/shielding effects). 2) Specific weather conditions (temperature inversions, wind shear). 3) The specific design of a nuclear weapon, which can alter the partition of energy. 4) Detailed fallout patterns, which require advanced atmospheric modeling."
  },
  {
    question: "What are the primary sources of data for these models?",
    answer: "The models are built upon a vast amount of data from historical atmospheric nuclear tests conducted by the US and other countries from the 1940s to the 1960s, as well as from numerous high-explosive tests. This empirical data was used to refine the theoretical physics equations."
  },
  {
    question: "Does the calculator account for the focusing or channeling of blast waves by city streets?",
    answer: "No, this is a complex 3D effect known as 'channeling' that standard calculators cannot model. In a real city, overpressure can be guided down streets, extending the damage range in some directions while buildings block it in others. This requires sophisticated computational fluid dynamics (CFD) simulations."
  },
  {
    question: "Is it safe to rely on this calculator for personal safety decisions?",
    answer: "Absolutely not. This is an educational tool for understanding physics and should not be used for safety, survival, or emergency response planning. Official guidance from government emergency management agencies is the only reliable source for such information."
  },
  {
    question: "What is the humanitarian context of using this tool?",
    answer: "While rooted in physics, this tool models events with catastrophic humanitarian consequences. It is used by organizations like the ICRC to illustrate the indiscriminate and devastating effects of nuclear weapons, supporting arguments for disarmament and non-proliferation."
  },
  {
    question: "What unit conversions are available in the calculator?",
    answer: "A good calculator will allow you to switch between metric and imperial units, for example: yield (kt, tons), distance (meters, feet, miles, km), and pressure (psi, kPa, bar, atmospheres)."
  },
  {
    question: "What should I do if my results seem incorrect?",
    answer: "First, double-check all your inputs, especially the units (e.g., kilotons vs. tons). Ensure you have selected the correct burst type for your scenario. Understand that the results are for an idealized flat surface, which may not match a specific real-world location."
  },
  {
    question: "Does the model work for very small or very large explosions?",
    answer: "The scaling laws are robust and work remarkably well across a huge range of yields, from a few pounds of TNT to many megatons. However, at very small scales (e.g., grams of explosive), other physical effects can become more prominent, and at extreme multi-megaton scales, global atmospheric effects come into play."
  }
];