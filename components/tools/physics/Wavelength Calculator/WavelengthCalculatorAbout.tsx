import React from "react";

const WavelengthCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">The Measure of a Wave: Your Definitive Guide to Wavelength</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our universe is woven from waves. The color of a sunset, the pitch of a violin note, the invisible signals that connect your phone to a cell tower, and even the fundamental nature of matter itself are all described by the physics of waves. At the heart of this description lies a simple but profoundly important property: **Wavelength**. It is the fundamental measure of a wave's size, its spatial "footprint" in the universe.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our ultimate guide and Wavelength Calculator. This resource is designed to be your portal into the world of wave mechanics. We will demystify this core concept, explore the elegant "wave equation" that governs it, and take you on a tour across the vast spectrum of wavelengths that define everything from radio signals to gamma rays. Whether you're a student of physics, a radio enthusiast, an engineer, or a curious mind wondering why the sky is blue, this guide will provide the clarity and tools you need to master the concept of wavelength.
            </p>

            <h4 className="text-xl font-semibold mb-3">What is Wavelength? The "Distance Between the Crests"</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Imagine dropping a pebble into a calm pond. Ripples spread out in concentric circles. **Wavelength (symbolized by the Greek letter lambda, λ)** is simply the physical distance between two consecutive, identical points on a wave. The easiest way to visualize this is the distance from the top of one ripple (a crest) to the top of the next one.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While wavelength describes the wave's spatial character (how spread out it is in space), its partner concept, **frequency (f)**, describes its temporal character (how often it oscillates in time). Frequency is measured in Hertz (Hz), or cycles per second. Wavelength and frequency are intrinsically linked in an inverse relationship: if a wave has a high frequency, its crests are occurring very often, which means they must be packed closely together, resulting in a short wavelength. Conversely, a low-frequency wave has a long wavelength.
            </p>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Wavelength Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is a versatile tool based on the fundamental wave equation, allowing you to solve for wavelength, frequency, or velocity.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">To Calculate Wavelength (λ):</h5>
                <p className="text-sm text-base-content/70">
                  This is the primary function.
                </p>
                 <ul className="text-sm text-base-content/70 list-disc list-inside">
                    <li><strong>Input Wave Velocity (v):</strong> Enter the speed at which the wave is traveling through its medium (e.g., ~343 m/s for sound in air, or ~3 x 10⁸ m/s for light in a vacuum).</li>
                    <li><strong>Input Frequency (f):</strong> Enter the frequency of the wave in Hertz (Hz).</li>
                    <li><strong>Calculate:</strong> The tool will compute the wavelength in meters.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">To Calculate Frequency or Velocity:</h5>
                <p className="text-sm text-base-content/70">
                  You can also use the calculator to find one of the other variables by simply filling in the two you know and leaving the third blank. The tool will solve for the missing piece of the puzzle.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Physics Engine: The Universal Wave Equation (v = fλ)</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The relationship between these three properties is one of the most fundamental equations in all of physics:
            </p>
            <p className="text-base-content/70 font-mono bg-base-200 p-3 rounded text-center text-lg">
              Velocity (v) = Frequency (f) × Wavelength (λ)
            </p>
            <p className="text-base-content/80 leading-relaxed mt-4">
              Let's break down this elegant relationship:
            </p>
            <ul className="text-base-content/70 list-disc list-inside space-y-2 mb-4">
                <li><strong>v (Velocity):</strong> This is how fast a wave crest propagates through space. A crucial point is that the speed of a wave is determined by the properties of the **medium** it is traveling through. The speed of sound is faster in water than in air. The speed of light is fastest in a vacuum and slows down when it passes through glass or water.</li>
                <li><strong>f (Frequency):</strong> This is the number of wave crests that pass a fixed point every second. The frequency of a wave is determined by its **source** and does not change when the wave enters a new medium.</li>
                <li><strong>λ (Wavelength):</strong> This is the distance between crests. Since `f` is fixed by the source and `v` is fixed by the medium, the wavelength must adjust to satisfy the equation. This is why light bends (refracts) when entering water—its speed `v` decreases, and since its frequency `f` cannot change, its wavelength `λ` must get shorter.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">A Journey Across the Electromagnetic Spectrum</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Nowhere is the concept of wavelength more critical than in describing the electromagnetic (EM) spectrum. All EM radiation, from radio waves to gamma rays, is a form of light and travels at the same speed in a vacuum (`c ≈ 3 x 10⁸ m/s`). The only thing that distinguishes one type from another is its wavelength and frequency.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Radio Waves (λ &gt; 10 cm)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  With wavelengths from meters to many kilometers, these are the giants of the EM spectrum. They are used for AM/FM radio, broadcast television, and long-range communication.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Microwaves (λ = 1 mm to 10 cm)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  These are used in radar, satellite communications, Wi-Fi (typically around 12.5 cm), and, of course, microwave ovens, which use a specific wavelength that excites water molecules to generate heat.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Infrared (IR) (λ = 700 nm to 1 mm)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  We perceive this as heat. It's used in thermal imaging cameras, remote controls, and fiber optic communication.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Visible Light (λ ≈ 400-700 nm)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This incredibly narrow band is the only part of the spectrum our eyes can see. The wavelength of visible light determines its color: **Red** has the longest wavelength (~700 nm), and **Violet** has the shortest (~400 nm), with Orange, Yellow, Green, and Blue in between (ROYGBV).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ultraviolet (UV) (λ = 10-400 nm)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Invisible to us but visible to some insects, UV light is more energetic than visible light. It's responsible for causing sunburns but is also used for sterilization and in "black lights."
                </p>
              </div>
               <div>
                <h5 className="font-medium mb-2">X-rays &amp; Gamma Rays (λ &lt; 10 nm)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  These are the highest-energy, shortest-wavelength forms of EM radiation. Their ability to pass through soft tissue makes X-rays invaluable for medical imaging. Gamma rays, originating from nuclear reactions, are the most energetic of all.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Wavelength and Energy: A Quantum Connection</h4>
             <p className="text-base-content/80 leading-relaxed mb-4">
                The energy of a single particle of light (a photon) is directly related to its wavelength. The famous Planck-Einstein relation can be written as:
            </p>
             <p className="text-base-content/70 font-mono bg-base-200 p-3 rounded text-center text-lg">
              E = hc/λ
            </p>
            <p className="text-base-content/80 leading-relaxed mt-4">
               Where `h` is Planck's constant and `c` is the speed of light. This shows a powerful inverse relationship: **shorter wavelength means higher energy**. This is why UV light, X-rays, and gamma rays are "ionizing radiation"—their photons pack enough energy to knock electrons out of atoms, which can damage biological tissue. The long-wavelength photons of radio waves carry very little energy and are harmless.
            </p>

            <h4 className="text-xl font-semibold mb-3">Wavelength in the World of Sound</h4>
             <p className="text-base-content/80 leading-relaxed mb-4">
                The concept of wavelength is just as crucial for understanding sound, which is a mechanical wave that propagates through a medium like air.
            </p>
            <ul className="text-base-content/70 list-disc list-inside space-y-2 mb-4">
                <li><strong>Pitch and Wavelength:</strong> The pitch of a sound is determined by its frequency. A high-pitched sound has a high frequency and therefore a short wavelength. A low-pitched, deep bass sound has a low frequency and a long wavelength. A 20 Hz rumble (the lowest humanly audible sound) has a wavelength in air of over 17 meters!</li>
                <li><strong>Acoustics and Architecture:</strong> An architect designing a concert hall must understand wavelength. Long-wavelength bass sounds are difficult to absorb and can travel around corners easily, while short-wavelength treble sounds are easily blocked and reflected. The size and shape of panels and baffles are designed based on the wavelengths of sound they are meant to control.</li>
                <li><strong>Musical Instruments:</strong> The length of a musical instrument is directly related to the wavelengths of the sound it can produce. A long organ pipe or the long strings of a grand piano produce long-wavelength, low-frequency notes. Shorter instruments, like a flute or violin, produce shorter-wavelength, higher-pitched notes.</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Frequently Asked Questions (FAQ)</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Q: Why is the sky blue?</h5>
                <p className="text-sm text-base-content/70">
                  This is a classic wavelength question! It's due to a phenomenon called Rayleigh scattering. As sunlight enters the atmosphere, the molecules in the air (mostly nitrogen and oxygen) scatter the light. These molecules are much more effective at scattering short-wavelength light than long-wavelength light. Blue and violet light have the shortest wavelengths in the visible spectrum, so they are scattered all across the sky, making it appear blue. The longer-wavelength red and orange light passes through more directly, which is why sunsets appear red—you're seeing the light that *wasn't* scattered away.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Q: What is the de Broglie wavelength?</h5>
                <p className="text-sm text-base-content/70">
                  In quantum mechanics, Louis de Broglie proposed that all matter exhibits wave-like properties. The de Broglie wavelength of a particle is given by `λ = h/p`, where `h` is Planck's constant and `p` is the particle's momentum. For macroscopic objects, this wavelength is so infinitesimally small that it's undetectable. But for subatomic particles like electrons, their wavelength is significant and is the principle behind the powerful resolution of electron microscopes.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Your Window into the Wave-Filled World</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Wavelength is more than just a parameter in a physics equation; it's a fundamental property that defines the character and energy of a wave. It dictates color, pitch, and the very way energy interacts with matter. Our calculator is a simple tool, but the principle it embodies—the wave equation—is one of the most powerful and universal in all of science. We hope this guide has not only clarified the concept but also inspired you to see the world around you as a magnificent symphony of waves, each with its own unique wavelength.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WavelengthCalculatorAbout;