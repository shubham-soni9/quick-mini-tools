export const warpspeedcalculatorFAQs = [
  // --- Category 1: Fundamental Concepts ---
  {
    question: "What is a Warp Speed Calculator?",
    answer: "A Warp Speed Calculator is a theoretical tool based on the science fiction concept, primarily from Star Trek, used to calculate travel times between cosmic distances. It translates a given 'Warp Factor' into a tangible speed (usually a multiple of the speed of light) and determines how long it would take to travel to a specific destination."
  },
  {
    question: "Is warp speed real?",
    answer: "No, warp speed as depicted in science fiction is not a real, achievable technology. However, it is based on a real, albeit highly speculative, concept in theoretical physics known as the Alcubierre drive, which explores solutions within Einstein's General Relativity for faster-than-light (FTL) travel."
  },
  {
    question: "Why is this tool in the physics category if it's fictional?",
    answer: "Because it directly addresses a fundamental problem in physics: the universal speed limit of light. The calculator explores the hypothetical consequences of a proposed solution (a warp drive) that is rooted in real theoretical physics, specifically Einstein's field equations and concepts like the curvature of spacetime."
  },
  {
    question: "What is 'Warp Factor'?",
    answer: "Warp Factor is a dimensionless number on a non-linear scale that represents a specific faster-than-light velocity. For example, Warp 2 is much more than twice as fast as Warp 1. The scale is designed so that higher warp factors represent exponentially greater speeds."
  },
  {
    question: "How does warp drive supposedly work?",
    answer: "A warp drive doesn't propel a ship *through* space. Instead, it creates a 'warp bubble' of spacetime around the vessel. It works by contracting spacetime in front of the bubble and expanding it behind. The ship itself remains stationary within this bubble, which is then moved, carrying the ship along with it at FTL speeds."
  },
  {
    question: "How is warp speed different from conventional (impulse) speed?",
    answer: "Conventional 'impulse' speed is sublight (slower than the speed of light) and involves moving the ship *through* space, subject to Einstein's Special Relativity. Warp speed is a faster-than-light method that works by moving a bubble of space *itself*, thus bypassing the limitations of Special Relativity."
  },
  {
    question: "What is a light-year?",
    answer: "A light-year is a unit of distance, not time. It is the distance that light travels in a vacuum in one Julian year, which is approximately 9.46 trillion kilometers or 5.88 trillion miles. It's the standard unit for measuring distances between stars and galaxies."
  },

  // --- Category 2: The Physics (Real and Fictional) ---
  {
    question: "Why can't we just accelerate past the speed of light?",
    answer: "According to Einstein's theory of Special Relativity, as an object with mass approaches the speed of light, its relativistic mass increases. To reach the speed of light, its mass would become infinite, requiring an infinite amount of energy to accelerate it further. This makes FTL travel via conventional acceleration physically impossible."
  },
  {
    question: "How does warp drive 'cheat' the laws of physics?",
    answer: "It doesn't break the laws of physics; it exploits a loophole in General Relativity. The ship inside the warp bubble never locally breaks the speed of light. Nothing is moving faster than light *within* its local reference frame. It's the reference frame itself (the bubble) that is moving. This is a crucial distinction."
  },
  {
    question: "What is the Alcubierre Drive?",
    answer: "The Alcubierre Drive is a theoretical concept proposed by physicist Miguel Alcubierre in 1994. It is a valid mathematical solution to Einstein's field equations that describes how a warp bubble could be formed. It is the closest real-world scientific model to Star Trek's warp drive."
  },
  {
    question: "What is the 'catch' with the Alcubierre Drive?",
    answer: "The major catch is that creating the warp bubble requires 'exotic matter'—a theoretical substance with negative mass or negative energy density. We have never observed such matter, and we don't know if it can exist in the quantities needed. This is the primary barrier that makes warp drive purely theoretical."
  },
  {
    question: "What are the energy requirements for a warp drive?",
    answer: "The energy requirements are astronomical. Early models suggested needing the mass-energy equivalent of the planet Jupiter. While later refinements to the theory have reduced this number significantly, it would still require incomprehensible amounts of energy, far beyond any current or foreseeable technology."
  },
  {
    question: "What is the Warp Scale? (TNG Scale)",
    answer: "The most commonly used scale (from Star Trek: The Next Generation) is asymptotic. From Warp 1 to 9, the speed is calculated as (Warp Factor)^(10/3) times the speed of light (c). Above Warp 9, the exponent increases sharply, so tiny increments (e.g., Warp 9.9 to 9.99) represent enormous increases in speed."
  },
  {
    question: "What is the formula for calculating speed from Warp Factor?",
    answer: "For Warp Factors (W) less than 9, the speed is approximately W^(10/3) * c. For W between 9 and 10, a much more complex exponential formula is used. The calculator uses these standard formulas to translate your input."
  },
  {
    question: "What about the original series (TOS) Warp Scale?",
    answer: "The original 1960s series used a simpler cubic scale, where Speed = W³ * c. This was later retconned because it didn't allow for the dramatic travel times needed for later series. A good calculator may offer a choice between the 'TOS' and 'TNG' scales."
  },
  {
    question: "What is Warp 10?",
    answer: "In the TNG scale, Warp 10 is defined as infinite velocity. It is a theoretical and unattainable limit, representing a point where you would occupy all points in the universe simultaneously. Reaching it is considered a physical impossibility, as shown in the Star Trek: Voyager episode 'Threshold'."
  },
  {
    question: "What is causality and how does FTL travel affect it?",
    answer: "Causality is the principle that a cause must precede its effect. Faster-than-light travel can theoretically violate this, allowing you to receive information about an event before it happens, leading to logical paradoxes (e.g., the grandfather paradox). Fictional universes often invent reasons to ignore or prevent this."
  },
  {
    question: "What is General Relativity and how does it relate?",
    answer: "General Relativity describes gravity as the curvature of spacetime caused by mass and energy. The Alcubierre drive is a direct application of this theory, proposing a way to manipulate spacetime curvature on a local level to produce the desired FTL effect."
  },

  // --- Category 3: Using the Calculator and Understanding Results ---
  {
    question: "How do I use the Warp Speed Calculator?",
    answer: "Typically, you enter a destination distance (in light-years, parsecs, or km) and a desired Warp Factor. The calculator then computes the effective speed (as a multiple of 'c') and calculates the total travel time."
  },
  {
    question: "Can I calculate the required Warp Factor for a given travel time?",
    answer: "Yes, a versatile calculator will allow you to work backward. You can input the distance and a desired travel time (e.g., 1 week), and it will solve for the minimum Warp Factor required to make the journey."
  },
  {
    question: "What does the result '1,024c' mean?",
    answer: "This means the effective speed is 1,024 times the speed of light. At this speed, you could travel 1,024 light-years in just one year."
  },
  {
    question: "How do I calculate travel time to Alpha Centauri?",
    answer: "Alpha Centauri is about 4.37 light-years away. Input this distance and a Warp Factor (e.g., Warp 7, which is ~656c). The calculator would compute: Time = 4.37 light-years / 656c ≈ 0.00666 years, which is about 2.4 days."
  },
  {
    question: "How long would it take to cross the Milky Way galaxy?",
    answer: "The Milky Way is about 100,000 light-years across. Even at a very high velocity like Warp 9.9 (~3,053c), it would take 100,000 / 3,053 ≈ 32.75 years. This shows the immense scale of our galaxy."
  },
  {
    question: "Why is there such a big jump in speed between Warp 9 and Warp 10?",
    answer: "The TNG scale is asymptotic, meaning it approaches the infinite speed of Warp 10 but never reaches it. To reflect this, the formula becomes highly exponential after Warp 9. This was a narrative device to create tension and make high warp speeds feel more special and dangerous."
  },
  {
    question: "What is Transwarp or Slipstream Drive?",
    answer: "These are other, even faster, FTL methods from the Star Trek universe. They are not based on the standard warp scale and use different physical principles, such as creating stable wormholes or quantum tunnels. They are orders of magnitude faster than conventional warp drive."
  },

  // --- Category 4: Limitations and Real-World Problems ---
  {
    question: "If warp drive were real, could you see out the window?",
    answer: "The view would be strange. Light from stars in front would be intensely blueshifted into high-energy radiation, while light from behind would be extremely redshifted into low-energy radio waves. You likely wouldn't 'see' stars streaking by in the traditional sense."
  },
  {
    question: "What is the 'deadly front' problem of the Alcubierre drive?",
    answer: "A major theoretical problem is that the front of the warp bubble would accumulate interstellar particles. Upon arrival and deactivation of the drive, these particles would be released as a blast of extremely high-energy radiation, potentially vaporizing anything at the destination."
  },
  {
    question: "Could a warp-driven ship be steered?",
    answer: "Theoretically, no. Since the ship is causally disconnected from the spacetime outside its bubble, it would be impossible for the crew to see where they are going or send signals to steer the bubble. It would be a 'blind' ride."
  },
  {
    question: "What about Hawking radiation in the warp bubble?",
    answer: "Some models suggest that the intense curvature of spacetime would create a bubble of intense Hawking radiation, which could cook the occupants of the ship. This is another major theoretical hurdle."
  },
  {
    question: "Is anyone at NASA actually researching this?",
    answer: "NASA's 'Eagleworks Laboratories' and physicist Harold White have done theoretical work exploring the Alcubierre metric, primarily focusing on ways to reduce the immense energy requirements. However, this is highly speculative theoretical physics, not engineering a physical drive."
  },
  {
    question: "Does the calculator account for acceleration and deceleration?",
    answer: "No, a simple calculator typically assumes instantaneous acceleration to the target warp factor. In reality, there would be a period of acceleration and deceleration, which would add to the total trip time."
  },
  {
    question: "Can I use this calculator for scientific research?",
    answer: "No. This is an educational and entertainment tool for exploring a science fiction concept. The inputs and outputs are based on fictional rules and should not be used for any formal scientific calculations."
  },
  {
    question: "What are some of the other challenges to FTL travel?",
    answer: "Beyond the energy and exotic matter problems, challenges include navigation through interstellar dust and debris (which would be catastrophic at such speeds), shielding from cosmic radiation, and developing the technology to create and sustain such a precise spacetime geometry."
  },
  {
    question: "What is a parsec?",
    answer: "A parsec is another unit of astronomical distance, equal to about 3.26 light-years. It's based on the method of trigonometric parallax. A good calculator should allow you to input distances in either light-years or parsecs."
  },
  {
    question: "Why did the Warp Scale change between TV series?",
    answer: "The scale was changed by the writers to serve narrative purposes. The original scale made crossing the galaxy seem too easy. The TNG scale was developed to make distances feel vast again and to create more dramatic storytelling opportunities where travel time was a significant factor."
  },
  {
    question: "What is 'subspace'?",
    answer: "In Star Trek, subspace is a domain of spacetime with different physical laws that allows for FTL travel and communication. The warp drive is said to function by generating a subspace field. It's a key piece of technobabble that helps explain how the technology works within the fictional universe."
  },
  {
    question: "What happens if a warp bubble collapses?",
    answer: "The show never explicitly details this, but it's implied to be catastrophic. Depending on the speed, the ship would likely be destroyed either by reverting to normal space at an impossible velocity or by the uncontrolled release of the energy contained within the warp field."
  },
  {
    question: "Can this calculator model other fictional FTL drives (like from Star Wars)?",
    answer: "Not directly. Other sci-fi universes, like Star Wars' 'hyperdrive,' use different rules and concepts. Hyperdrive often involves jumping into an alternate dimension ('hyperspace') and doesn't use a 'factor' scale like warp drive. It would require a different calculator."
  },
  {
    question: "Is 'negative mass' the same as antimatter?",
    answer: "No. Antimatter has positive mass and positive energy, just with an opposite charge. It would annihilate with normal matter, releasing energy. Negative mass/energy, required for a warp drive, is a theoretical substance that would have gravitational repulsion—it would 'fall up'."
  }
];