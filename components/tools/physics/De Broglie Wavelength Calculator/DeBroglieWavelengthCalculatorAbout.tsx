import React from "react";

const DeBroglieWavelengthCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">The Universe is a Wave: A Guide to the De Broglie Wavelength</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to one of the strangest and most profound corners of the physical world. For centuries, we neatly sorted reality into two boxes: particles (like tiny billiard balls) and waves (like ripples on a pond). Then, at the dawn of the 20th century, quantum mechanics smashed those boxes. First, it revealed that light, long thought to be a wave, could also act like a particle (a photon). This bizarre concept inspired a young French physicist, Louis de Broglie, to ask a revolutionary question in 1924: if waves can be particles, can particles also be waves?
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              His audacious answer was yes. He proposed that <strong>all matter</strong>—every electron, every atom, every baseball, and even you—has a wave-like nature. This is the principle of wave-particle duality, a foundational pillar of quantum mechanics. Our <strong>De Broglie Wavelength Calculator</strong> is a tool that allows you to step into this mind-bending reality, to calculate the wavelength of any moving object, and to understand why this concept, while deeply counter-intuitive, is essential for modern technology.
            </p>

            <h4 className="text-xl font-semibold mb-3">What is the De Broglie Wavelength?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The De Broglie wavelength (represented by the Greek letter lambda, λ) is the wavelength associated with any object in motion. It's not a physical wave you can see rippling in the air; it's a "matter wave," a wave of probability that describes the likelihood of finding the particle at a particular point in space. The more momentum an object has, the shorter and less significant its wavelength becomes.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This concept is described by one of the most elegant and powerful equations in physics:
              <br />
              <strong>λ = h / p</strong>
              <br />
              Where `λ` is the de Broglie wavelength, `h` is Planck's constant (a fundamental constant of nature), and `p` is the momentum of the object (mass times velocity). This simple relation connects a particle property (momentum) to a wave property (wavelength), unifying two worlds that were once thought to be completely separate.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why This Wild Idea is Critically Important</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              De Broglie's hypothesis wasn't just a philosophical curiosity; it had world-changing consequences and provided solutions to long-standing physics puzzles.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Electron Microscopes</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the most significant practical application. The resolving power of any microscope is limited by the wavelength of the illumination it uses. Because visible light has a relatively long wavelength, light microscopes can't see things smaller than a few hundred nanometers. By accelerating electrons to high velocities, we can give them an extremely short de Broglie wavelength—thousands of times shorter than visible light. This allows electron microscopes to image individual atoms, revolutionizing biology, medicine, and materials science.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Understanding Atomic Structure</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Why do electrons in an atom only occupy specific, quantized energy levels? De Broglie's idea provided the answer. An electron's orbit around a nucleus can only be stable if it forms a standing wave, meaning a whole number of its wavelengths must fit perfectly into the circumference of the orbit. Any other orbit would result in destructive interference, and the electron could not exist there. It's like a guitar string, which can only vibrate at specific frequencies to produce a clear note.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Foundation of Quantum Mechanics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  De Broglie's work was the direct inspiration for Erwin Schrödinger's famous wave equation. This equation is the master equation of non-relativistic quantum mechanics, describing how the matter wave of any system evolves over time. Without de Broglie's initial insight, our entire modern quantum framework would be unimaginable.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Experimental Proof</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  In 1927, physicists Clinton Davisson and Lester Germer confirmed de Broglie's hypothesis. They fired a beam of electrons at a nickel crystal and observed that the electrons diffracted, creating an interference pattern. Diffraction and interference are hallmark behaviors of waves, providing the first direct experimental proof that particles like electrons truly do behave as waves.
                </p>
              </div>
            </div>
            
            <h4 className="text-xl font-semibold mb-3">The Physics Behind the Calculation (λ = h / mv)</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Let's break down the components of this profound equation to understand how it works.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">λ (Lambda): The De Broglie Wavelength</h5>
                <p className="text-sm text-base-content/70">
                  This is the value we want to find, measured in meters. It represents the spatial period of the matter wave.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">h: Planck's Constant</h5>
                <p className="text-sm text-base-content/70">
                  A cornerstone of quantum physics, `h` is an incredibly small number (approximately 6.626 x 10⁻³⁴ Joule-seconds). It represents the fundamental "granularity" of the universe at the quantum level. Its smallness is the reason why quantum effects are not noticeable in our large-scale macroscopic world.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">p: Momentum (mass × velocity)</h5>
                <p className="text-sm text-base-content/70">
                  Momentum is a measure of an object's "quantity of motion." The formula shows an inverse relationship: the <strong>higher</strong> the momentum of an object (the heavier it is or the faster it's moving), the <strong>shorter</strong> its de Broglie wavelength. This is the key to understanding why we don't see the wave nature of a thrown baseball.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use Our De Broglie Wavelength Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This calculator makes it easy to explore the quantum nature of matter.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Input the Mass</h5>
                <p className="text-sm text-base-content/70">
                  Enter the mass of your particle in kilograms (kg). For reference, the mass of an electron is about 9.11 x 10⁻³¹ kg.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Input the Velocity</h5>
                <p className="text-sm text-base-content/70">
                  Enter the particle's velocity in meters per second (m/s). This is its speed in a specific direction.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Calculate</h5>
                <p className="text-sm text-base-content/70">
                  The calculator will instantly compute the momentum (`p = m * v`) and then divide Planck's constant (`h`) by this momentum to give you the de Broglie wavelength in meters.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Example: Baseball vs. Electron</h5>
                <p className="text-sm text-base-content/70">
                  Try calculating the wavelength for a 0.15 kg baseball traveling at 40 m/s. The result is on the order of 10⁻³⁴ meters—impossibly small to ever detect. Now, calculate it for an electron moving at 1% the speed of light. The wavelength is on the order of 10⁻¹⁰ meters, comparable to the size of an atom and easily usable in an electron microscope. This contrast is why quantum mechanics governs the small, while classical mechanics works for the large.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">A Tool for Quantum Exploration</h4>
            <p className="text-base-content/80 leading-relaxed">
              The de Broglie hypothesis forever changed our perception of reality. It tells us that the universe is far more interconnected and bizarre than our everyday intuition suggests. Every moving thing is both a particle and a wave simultaneously.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Use this calculator to peel back the veil of the classical world. See for yourself the scale at which wave-particle duality becomes not just a theory, but a measurable and technologically vital reality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeBroglieWavelengthCalculatorAbout;