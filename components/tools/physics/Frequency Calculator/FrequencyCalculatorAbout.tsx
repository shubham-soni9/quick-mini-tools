import React from "react";

const FrequencyCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h1 className="text-3xl font-bold mb-4">The Pulse of the Universe: The Ultimate Guide to Our Frequency Calculator</h1>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our universe is alive with rhythm and repetition. From the steady beat of a human heart to the regular swing of a pendulum, from the vibrations of a guitar string creating a musical note to the oscillating electromagnetic fields that constitute light itself—the world is filled with phenomena that repeat in predictable cycles. The fundamental measure of this repetition, the "how often" of any periodic event, is its **Frequency**.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Frequency is one of the most essential concepts in all of science. It is the language we use to describe sound, light, radio waves, alternating electrical currents, and the vibrations that hold matter together. Understanding frequency is key to unlocking the principles of acoustics, optics, electronics, and even quantum mechanics.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the definitive guide to this vital concept. Our Frequency Calculator is a versatile tool designed to help you navigate the simple but powerful relationships between frequency, period, and wavelength. This comprehensive article will not only guide you through the calculator's use but will also take you on a journey through the physics of waves and oscillations, revealing the simple math that governs the pulse of our universe.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">What is Frequency? Counting the Cycles</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              In physics, **Frequency (f)** is defined as the number of occurrences of a repeating event (or cycles) per unit of time. It is a measure of how rapidly an oscillation is occurring.
            </p>
             <p className="text-base-content/80 leading-relaxed mb-4">
              Imagine watching a child on a swing. If the swing completes one full back-and-forth motion in 2 seconds, we can describe its motion. If you count how many full swings happen in 10 seconds, you are measuring its frequency.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The standard unit of frequency in the International System of Units (SI) is the **Hertz (Hz)**, named after the 19th-century German physicist Heinrich Hertz.
            </p>
             <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              1 Hertz (Hz) = 1 cycle per second
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              We often use prefixes to describe larger frequencies:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>Kilohertz (kHz):</strong> 1,000 Hz (e.g., AM radio signals)</li>
                <li><strong>Megahertz (MHz):</strong> 1,000,000 Hz (e.g., FM radio signals, early computer processors)</li>
                <li><strong>Gigahertz (GHz):</strong> 1,000,000,000 Hz (e.g., modern CPUs, Wi-Fi signals, microwaves)</li>
                <li><strong>Terahertz (THz):</strong> 1,000,000,000,000 Hz (e.g., far-infrared light)</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Fundamental Relationships: The Heart of the Calculator</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is built on two simple, elegant, and powerful relationships that connect frequency to other key properties of waves and oscillations.
            </p>

            <h3 className="text-xl font-semibold mb-3">1. Frequency and Period: Two Sides of the Same Coin</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The **Period (T)** of an oscillation is the time it takes to complete one full cycle. It is the inverse of frequency.
            </p>
             <p className="text-base-content/80 leading-relaxed mb-4">
              - **Frequency** asks: "How many cycles happen per second?"
              <br/>- **Period** asks: "How many seconds does one cycle take?"
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              They are beautifully and simply related by an inverse relationship:
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              f = 1 / T     and     T = 1 / f
            </div>
            <p className="text-base-content/80 leading-relaxed mb-4">
              If an object has a high frequency, it has a short period. If it has a low frequency, it has a long period. In our swing example, if the period `T` is 2 seconds, then the frequency `f` is `1 / 2 = 0.5 Hz`.
            </p>


            <h3 className="text-xl font-semibold mb-3">2. Frequency, Wavelength, and Wave Speed: The Wave Equation</h3>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For any traveling wave, there is a fundamental relationship between its frequency, its wavelength, and the speed at which it propagates.
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>Wavelength (λ, lambda):</strong> This is the spatial period of the wave—the distance over which the wave's shape repeats. It's the distance between consecutive corresponding points of the same phase, such as two adjacent crests or troughs. It is measured in meters (m).</li>
                <li><strong>Wave Speed (v):</strong> This is how fast a point on the wave (like a crest) is moving through the medium. It is measured in meters per second (m/s).</li>
            </ul>
             <p className="text-base-content/80 leading-relaxed mb-4">
               These three quantities are linked by the universal **wave equation**:
            </p>
            <div className="bg-base-200 p-4 rounded-lg my-4 text-center font-mono text-lg md:text-xl">
              Wave Speed (v) = Frequency (f) * Wavelength (λ)
            </div>
             <p className="text-base-content/80 leading-relaxed mb-4">
               Our calculator can rearrange this equation to solve for frequency if you know the wave speed and wavelength: `f = v / λ`.
            </p>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">How to Use the Frequency Calculator</h2>
            <div className="space-y-4 mb-4">
              <div>
                <h4 className="font-medium mb-2 text-lg">Mode 1: Calculating Frequency from Period</h4>
                <p className="text-sm text-base-content/70">
                  This is the most direct calculation.
                  <br/>- <strong>Input:</strong> Enter the **Period (T)** of one cycle in seconds (or milliseconds, microseconds, etc.).
                  <br/>- <strong>Output:</strong> The calculator will compute the frequency in Hertz using `f = 1/T`.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-lg">Mode 2: Calculating Frequency from Wave Properties</h4>
                <p className="text-sm text-base-content/70">
                  Use this for traveling waves like sound or light.
                  <br/>- <strong>Input 1:</strong> Enter the **Wave Speed (v)** in meters per second. For light or radio waves in a vacuum, this is the speed of light, `c ≈ 3 × 10⁸ m/s`. For sound in air at sea level, it's approximately 343 m/s.
                  <br/>- <strong>Input 2:</strong> Enter the **Wavelength (λ)** in meters (or cm, mm, etc.).
                  <br/>- <strong>Output:</strong> The calculator will compute the frequency in Hertz using `f = v / λ`.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Worked Examples: Frequency in the Real World</h2>
            
            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 1: The Hummingbird's Wings</h3>
                <p className="italic text-base-content/70 mb-3">A hummingbird can beat its wings 50 times in one second. What is the frequency and period of its wing beats?</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Frequency:</strong> By definition, the frequency is the number of cycles per second. So, `f = 50 Hz`.</li>
                    <li>• <strong>Period:</strong> The period is the inverse of the frequency. `T = 1 / f = 1 / 50 = 0.02` seconds.</li>
                    <li>• <strong>Result:</strong> Each wing beat takes only 0.02 seconds, or 20 milliseconds, to complete.</li>
                </ul>
            </div>

            <div className="border border-base-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-semibold mb-2">Example 2: A Radio Station</h3>
                <p className="italic text-base-content/70 mb-3">An FM radio station broadcasts at a frequency of 101.1 MHz. What is the wavelength of its radio waves?</p>
                <ul className="space-y-1 text-sm text-base-content/80 mb-3">
                    <li>• <strong>Knowns:</strong>
                        <ul className="list-disc list-inside ml-4">
                            <li><strong>f = 101.1 MHz</strong> = 101,100,000 Hz.</li>
                            <li><strong>v = c</strong> (speed of light) ≈ 300,000,000 m/s.</li>
                        </ul>
                    </li>
                    <li>• <strong>Goal:</strong> Find Wavelength (λ).</li>
                    <li>• <strong>Formula:</strong> Rearrange the wave equation: `λ = v / f`.</li>
                    <li>• <strong>Calculation:</strong> `λ = 300,000,000 / 101,100,000 ≈ 2.97` meters.</li>
                    <li>• <strong>Result:</strong> The radio waves carrying the signal have a wavelength of about 3 meters.</li>
                </ul>
            </div>
            
            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">The Spectrum of Frequencies: From Sound to Light</h2>
            <p className="text-base-content/80 leading-relaxed mb-4">
               Frequency is the property that defines the nature of many waves we interact with daily.
            </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Sound</h5>
                  <p className="text-sm text-base-content/70">
                    The frequency of a sound wave determines its **pitch**. A low-frequency sound wave (like a tuba) has a low pitch, while a high-frequency wave (like a piccolo) has a high pitch. The range of human hearing is typically from 20 Hz to 20,000 Hz (20 kHz). Frequencies below this are infrasound, and above are ultrasound.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Light (Electromagnetic Radiation)</h5>
                  <p className="text-sm text-base-content/70">
                    The frequency of an electromagnetic wave determines its type and its energy. From lowest frequency to highest, the electromagnetic spectrum includes radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays. Within the tiny sliver of visible light, frequency determines **color**. Red light has the lowest frequency, and violet light has the highest.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mb-3 border-b pb-2">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Q: What's the difference between frequency and angular frequency?</h4>
                  <p className="text-sm text-base-content/70">
                    Frequency (`f`) is measured in cycles per second (Hz). **Angular frequency (ω, omega)** is measured in radians per second (rad/s). Since there are 2π radians in one full cycle, the relationship is simple: `ω = 2πf`. Angular frequency is often more convenient to use in the mathematical equations of simple harmonic motion.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Q: Does the medium affect the frequency of a wave?</h4>
                  <p className="text-sm text-base-content/70">
                    No. When a wave passes from one medium to another (like light going from air to water), its **frequency remains constant**. The frequency is determined by the source of the wave. However, the wave's **speed (v) changes** in the new medium, and because `v = fλ`, the **wavelength (λ) must also change** to keep the frequency the same. This is why a straw in a glass of water looks bent—the wavelength of light changes, causing it to refract.
                  </p>
                </div>
            </div>

            <h2 className="text-2xl font-semibold mt-6 mb-3 border-b pb-2">The Universal Clock Tick</h2>
            <p className="text-base-content/80 leading-relaxed">
              Frequency is more than just a number; it's a fundamental descriptor of our physical reality. It tells us the pitch of a sound, the color of a light, the channel of a radio station, and the speed of our computers. It's the clock tick of periodic motion, a simple concept that unlocks a deep understanding of waves and vibrations.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Use our calculator to move seamlessly between the concepts of frequency, period, and wavelength. Convert the time of a pendulum's swing into its natural frequency, or find the wavelength of your home's Wi-Fi signal. By mastering these simple relationships, you are learning to speak the rhythmic language of the universe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrequencyCalculatorAbout;