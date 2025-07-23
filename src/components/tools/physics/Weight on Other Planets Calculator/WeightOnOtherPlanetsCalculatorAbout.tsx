import React from "react";

const WeightOnOtherPlanetsCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">The Cosmic Scale: Your Definitive Guide to Weight Across the Solar System</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Have you ever stared up at the night sky and wondered? What would it feel like to leap through the low gravity of the Moon, your single bound covering the length of a car? Or to feel the immense, crushing pull of Jupiter, a force that would make every step a monumental effort? The number on your bathroom scale is not a universal constant; it's a local measurement, a conversation solely between you and the planet Earth. Change the planet, and you change that number entirely.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our Weight on Other Planets Calculator, your personal portal to the solar system. This tool is far more than a novelty. It's an interactive lesson in one of the most fundamental concepts in physics: the profound difference between **mass** and **weight**. This comprehensive guide will walk you through the science, from Newton's groundbreaking laws to the unique gravitational fingerprint of each world. Whether you're a student aiming to solidify your understanding of gravity, a teacher looking for an engaging classroom tool, or a space enthusiast with a curious mind, prepare to embark on a journey of cosmic perspective.
            </p>

            <h4 className="text-xl font-semibold mb-3">Mass vs. Weight: The Most Important Distinction in Physics</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Before we can journey to other worlds, we must first understand the ground beneath our feet. In everyday language, we use the terms "mass" and "weight" interchangeably, but in physics, they are worlds apart. Grasping this difference is the single most important step to understanding the calculator's results.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <h5 className="font-medium mb-2">Mass (The "Stuff")</h5>
                    <p className="text-sm text-base-content/70 mb-3">
                    Mass is the measure of how much matter—how many atoms and molecules—an object contains. It is an intrinsic, fundamental property of an object. Your mass is the same whether you are on Earth, on the Moon, or floating in the vacuum of deep space. It's a measure of your inertia, or your resistance to being accelerated. It is measured in kilograms (kg).
                    </p>
                </div>
                <div>
                    <h5 className="font-medium mb-2">Weight (The "Pull")</h5>
                    <p className="text-sm text-base-content/70 mb-3">
                    Weight, on the other hand, is a force. Specifically, it is the force of gravity pulling on an object's mass. It is entirely dependent on your location in the universe. Since it's a force, its proper unit is the Newton (N), though we often express it in pounds (lbs) or even kilograms-force for convenience.
                    </p>
                </div>
            </div>
            <p className="text-base-content/80 leading-relaxed font-semibold mb-4 text-center text-lg">
                Your mass is constant. Your weight is variable.
            </p>

            <h4 className="text-xl font-semibold mb-3">How Our Calculator Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator uses the fundamental relationship between mass, weight, and gravity. It's a simple, two-step process:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Input Your Weight on Earth</h5>
                <p className="text-sm text-base-content/70">
                  Enter your weight as you know it. Our calculator first uses this number and Earth's known surface gravity to calculate your *mass*. This is the crucial intermediate step. It essentially answers the question: "Given this weight on Earth, how much 'stuff' is this person made of?"
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Select a Celestial Body</h5>
                <p className="text-sm text-base-content/70">
                  Choose any planet, dwarf planet, or moon from our list. Each celestial body has its own unique mass and radius, which results in a unique gravitational pull at its surface.
                </p>
              </div>
               <div>
                <h5 className="font-medium mb-2">Step 3: See Your Cosmic Weight</h5>
                <p className="text-sm text-base-content/70">
                  The calculator then takes your constant mass and multiplies it by the surface gravity of the world you selected. The result is your weight on that world, displayed in the same unit you originally entered.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Physics Engine: Gravity's Universal Law</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The force of gravity is described by Sir Isaac Newton's Law of Universal Gravitation. This elegant equation, formulated in 1687, states that every particle of matter in the universe attracts every other particle with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers.
            </p>
             <p className="text-base-content/70 font-mono bg-base-200 p-3 rounded text-center text-lg">
              F = G × (m₁m₂) / r²
            </p>
             <ul className="text-sm text-base-content/70 list-disc list-inside mt-4 space-y-1">
                <li><strong>F</strong> is the gravitational force (your weight).</li>
                <li><strong>G</strong> is the universal gravitational constant, a tiny number that scales the force.</li>
                <li><strong>m₁</strong> is the mass of the first object (e.g., a planet).</li>
                <li><strong>m₂</strong> is the mass of the second object (e.g., you).</li>
                <li><strong>r</strong> is the distance between the centers of the two objects (the planet's radius).</li>
            </ul>
             <p className="text-base-content/80 leading-relaxed my-4">
               The key takeaways here are that a planet's gravitational pull gets stronger as its mass (m₁) increases, but it gets weaker very quickly as its radius (r) increases, due to the "square" in the denominator. This is why a massive but very large planet can have a surprisingly low surface gravity. For simplicity, physicists combine `G`, `m₁`, and `r²` for a given planet into a single value called **surface gravity (g)**. The formula then simplifies to the familiar:
            </p>
             <p className="text-base-content/70 font-mono bg-base-200 p-3 rounded text-center text-lg">
              Weight = Mass × g
            </p>
            <p className="text-base-content/80 leading-relaxed mt-4">
                Our calculator has the value of `g` for every major body in our solar system stored and ready to use.
            </p>

            <h4 className="text-xl font-semibold mb-3">A Gravitational Tour of the Solar System</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Let's put on our space suits and see how your weight would change as we hop from world to world.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Mercury</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The smallest planet is also very dense. Your weight here would be about <strong>38%</strong> of your Earth weight. You'd feel light and nimble on this sun-scorched, airless world.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Venus</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Often called Earth's "sister planet" due to its similar size and mass, the surface gravity is very close to ours. You'd weigh about <strong>91%</strong> of your Earth weight. However, with crushing atmospheric pressure and lead-melting temperatures, you wouldn't be standing for long.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Earth's Moon</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The classic example of low gravity. With only about <strong>16.6%</strong> (or 1/6th) of Earth's pull, you could perform incredible leaps and bound across the dusty lunar surface, just like the Apollo astronauts.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Mars</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The Red Planet has a surface gravity similar to Mercury's. You'd weigh just <strong>38%</strong> of your Earth weight. This lower gravity is a serious consideration for the long-term health of future Martian colonists, as it could lead to muscle and bone density loss.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Jupiter</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The king of planets. As a gas giant, it has no solid surface. But if you could stand at the cloud tops where the atmospheric pressure is the same as Earth's, you would feel a pull <strong>2.5 times</strong> stronger than what you're used to. Every movement would be a struggle.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Saturn</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Though immense in size, Saturn is the least dense planet in our solar system—it would float in water! This low density means its surface gravity is surprisingly close to Earth's, at about <strong>106%</strong>. You'd weigh just a little more than you do at home.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Uranus</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This tilted ice giant has a surface gravity slightly less than Earth's. You would weigh about <strong>89%</strong> of your Earth weight, feeling a bit lighter as you float through its frigid, blue-green atmosphere.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Neptune</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The most distant major planet is denser than Uranus. Its gravity is slightly stronger than Earth's, and you would weigh about <strong>112%</strong> of your Earth weight.
                </p>
              </div>
               <div>
                <h5 className="font-medium mb-2">Pluto</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  On this distant, icy dwarf planet, gravity is incredibly weak. You'd weigh a mere <strong>7%</strong> of your Earth weight. A gentle push-off would send you soaring gracefully for a long, slow-motion arc.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Frequently Asked Questions (FAQ)</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Q: Why do I feel "weightless" in space if gravity is everywhere?</h5>
                <p className="text-sm text-base-content/70">
                  This is an excellent question! Astronauts on the International Space Station are not weightless because there is no gravity. In fact, the gravity at that altitude is still about 90% as strong as it is on the surface. They feel weightless because they are in a constant state of **freefall**. The station and everything in it are perpetually falling towards Earth, but they are also moving sideways so fast that they constantly "miss" it. This state of continuous falling is what creates the sensation of weightlessness.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Q: How do scientists determine the mass of a planet?</h5>
                <p className="text-sm text-base-content/70">
                  They use Newton's laws in reverse! By observing a moon orbiting a planet, they can measure the moon's orbital period and distance. Using these values in Kepler's and Newton's formulas, they can precisely calculate the mass of the parent planet that must be providing the gravitational force to keep the moon in that orbit.
                </p>
              </div>
               <div>
                <h5 className="font-medium mb-2">Q: What would my weight be on the Sun?</h5>
                <p className="text-sm text-base-content/70">
                  The Sun's gravity is immense. At its visible surface (the photosphere), the gravitational pull is about **28 times** stronger than Earth's. A 150-pound person would weigh over 4,200 pounds! You would be instantly crushed by your own weight, long before you were vaporized by the heat.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">A Universe of Perspective</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding your weight on other planets does more than satisfy a simple curiosity. It fundamentally reframes your connection to the universe. It demonstrates that you are not just a number on a scale, but a collection of mass interacting with the grand gravitational field of a celestial body. It underscores the unique, life-sustaining conditions of our home planet, where the gravity is just right—strong enough to hold our atmosphere, but gentle enough for us to thrive.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              We invite you to explore, to experiment, and to share this tool with others. Let it be a launchpad for your imagination and a solid ground for your understanding of physics. The next time you look at the stars, you'll know that each one represents a different scale, a different pull, a different way to weigh the matter that makes you, you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeightOnOtherPlanetsCalculatorAbout;