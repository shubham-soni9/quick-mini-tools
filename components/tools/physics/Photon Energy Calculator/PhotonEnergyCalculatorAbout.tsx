import React from "react";

const PhotonEnergyCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">Unpacking the Quantum of Light: A Guide to Photon Energy</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For centuries, light was understood as a continuous wave, a smooth and endlessly divisible ripple in the electromagnetic field. This classical view worked beautifully to explain phenomena like reflection, refraction, and diffraction. But at the turn of the 20th century, new experiments began to reveal a reality that was far stranger and more granular. Scientists found that light energy wasn't smooth at all; it arrived in discrete, indivisible packets. Max Planck first proposed this idea, and Albert Einstein later solidified it, giving these packets a name: <strong>photons</strong>.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the fundamental unit of light. This guide, designed to be a companion to our <strong>Photon Energy Calculator</strong>, will delve into the quantum nature of light. We'll explore the groundbreaking equations that govern the energy of a single photon, understand how this energy relates to color and frequency, and see why this concept is the bedrock of countless modern technologies, from solar panels to lasers. Our calculator is your window into this quantum world, allowing you to quantify the energy of a single particle of light.
            </p>

            <h4 className="text-xl font-semibold mb-3">What is a Photon? The Particle of Light</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A photon is the elementary particle, or "quantum," of the electromagnetic field. It is the fundamental particle that carries all forms of electromagnetic radiation, including radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays. Photons have some very peculiar properties:
            </p>
            <ul className="space-y-2 text-base-content/80 mb-4">
              <li><strong>They have no rest mass.</strong> A photon can never be at rest; it is always moving.</li>
              <li><strong>They always travel at the speed of light (`c`)</strong> in a vacuum.</li>
              <li><strong>They carry energy and momentum.</strong> The amount of energy a photon carries is directly proportional to its frequency.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The idea that light comes in these discrete packets, rather than a continuous stream, is a core tenet of quantum mechanics and is known as wave-particle duality. Light behaves as a wave when it propagates through space, but it behaves as a particle when it interacts with matter.
            </p>
            
            <h4 className="text-xl font-semibold mb-3">The Equations That Define Photon Energy</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The energy of a single photon is determined by its position on the electromagnetic spectrum. This relationship is described by two simple but profoundly important equations.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">The Planck-Einstein Relation</h5>
                <p className="text-sm text-base-content/70">
                  This is the primary formula, relating a photon's energy (E) to its frequency (f).
                  <br />
                  <strong>E = hf</strong>
                  <br />
                  Here, `h` is Planck's constant (≈ 6.626 x 10⁻³⁴ J·s), a fundamental constant of nature that sets the scale of the quantum world. This equation tells us that higher-frequency waves (like blue light or X-rays) have more energetic photons than lower-frequency waves (like red light or radio waves).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">The Wavelength Relation</h5>
                <p className="text-sm text-base-content/70">
                  For any wave traveling at the speed of light (`c`), its frequency (`f`) and wavelength (`λ`) are inversely related by the equation `c = fλ`. We can rearrange this to `f = c/λ` and substitute it into the Planck-Einstein relation to get a formula for energy based on wavelength:
                  <br />
                  <strong>E = hc / λ</strong>
                  <br />
                  This version is often more convenient, as wavelength is easier to measure for light. It shows that shorter-wavelength photons are more energetic. This is why ultraviolet (short wavelength) photons can cause sunburn, while infrared (long wavelength) photons just feel warm.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Why Calculating Photon Energy Matters</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding and calculating the energy of individual photons is not just an academic exercise; it's the foundation of much of modern science and technology.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">The Photoelectric Effect</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the phenomenon that won Einstein his Nobel Prize and proved the existence of photons. When light shines on a metal, it can knock electrons loose. Critically, whether an electron is ejected depends only on the *frequency* (color) of the light, not its intensity (brightness). This is because it takes a certain minimum energy to free an electron, and only a single photon with enough energy (a high enough frequency) can do the job. This principle is the basis for solar panels and light sensors in digital cameras.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Lasers</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A laser (Light Amplification by Stimulated Emission of Radiation) works by exciting atoms to a high energy state and then stimulating them with a photon of a specific energy. This causes the atoms to release identical photons—all with the exact same energy, frequency, and wavelength. The result is a coherent, monochromatic beam of light.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Medical Imaging & Therapy</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  X-ray machines produce very high-energy photons that can pass through soft tissue but are absorbed by denser materials like bone, creating an image. In radiation therapy, beams of extremely high-energy gamma ray photons are used to target and destroy cancer cells.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Spectroscopy</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Atoms and molecules can only absorb or emit photons of very specific energies, corresponding to the energy gaps between their electron orbitals. By analyzing the "spectrum" of light that a substance absorbs or emits, scientists can identify its chemical composition. This is how we know what distant stars are made of.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Photon Energy Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator provides a simple interface to explore the energy of light.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Choose Your Input</h5>
                <p className="text-sm text-base-content/70">
                  Decide whether you know the photon's frequency (in Hertz) or its wavelength (in nanometers, meters, etc.). Select the appropriate tab on the calculator.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Enter the Value</h5>
                <p className="text-sm text-base-content/70">
                  Input the known value into the field. For example, the wavelength of green light is around 550 nanometers (nm).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Analyze the Results</h5>
                <p className="text-sm text-base-content/70">
                  The calculator will instantly compute the photon's energy. The result is typically given in Joules (J), which is the standard SI unit, and also in electronvolts (eV), a much smaller and more convenient unit for dealing with the tiny energies of single particles. It will also calculate the other property (frequency if you entered wavelength, and vice-versa).
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">A Universe Built on Quanta</h4>
            <p className="text-base-content/80 leading-relaxed">
              The discovery that energy is quantized—that it comes in discrete packets—was the spark that ignited the quantum revolution. It revealed a universe that is fundamentally granular and probabilistic at its smallest scales. The humble photon, a single particle of light, carries the secrets of this quantum world.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Use our calculator to connect the color you see with the energy it carries. Explore the vast electromagnetic spectrum, from the low-energy photons of radio waves to the incredibly powerful photons of gamma rays, and gain a deeper appreciation for the quantum fabric of reality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotonEnergyCalculatorAbout;