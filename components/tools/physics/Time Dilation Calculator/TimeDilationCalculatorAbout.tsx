import React from "react";

const TimeDilationCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">The Universe's Slowest Clock: A Practical Guide to Time Dilation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Time. It's the one constant in our lives, an arrow flying relentlessly forward at the same, unchangeable pace for everyone. Or is it? In one of the most mind-bending twists in the history of science, Albert Einstein proved that this everyday intuition is wrong. Time is not absolute. It is fluid, malleable, and its passage depends on your speed. This phenomenon, known as <strong>time dilation</strong>, is a cornerstone of his Special Theory of Relativity and reveals a universe far stranger and more wonderful than we ever imagined.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              From the aging astronaut in *Interstellar* to the famous "Twin Paradox," the idea that time can slow down has become a staple of science fiction. But this is not fiction. It is a real, measurable physical law. Welcome to our in-depth exploration of time dilation. This guide, created as a companion to our precise <strong>Time Dilation Calculator</strong>, will unpack the "why" and "how" of this phenomenon. We'll walk through the simple thought experiment that reveals its necessity, examine the formula that governs it, and look at the undeniable proof we see every day in our technology. Our calculator is your personal portal into relativity, allowing you to quantify just how much time can stretch on a journey to the stars.
            </p>

            <h4 className="text-xl font-semibold mb-3">What is Time Dilation?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Time dilation is the difference in the elapsed time as measured by two clocks, either due to their relative velocity or a difference in their gravitational potential. In simpler terms, <strong>time passes more slowly for a moving clock than for a stationary clock</strong>, from the perspective of the stationary observer. The faster the clock moves, the slower time passes for it.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              It’s crucial to understand that this isn't a mechanical trick or an illusion. The clock itself isn't "broken" or running down. The very fabric of spacetime is being warped by motion, causing the process of time itself to slow down for the moving object. An astronaut traveling at near-light speed would not feel time passing any differently; their heart would beat at a normal rate, and they would age one year for every year on their calendar. But upon returning to Earth, they would find that many more years—perhaps centuries—had passed for everyone they left behind.
            </p>
            
            <h4 className="text-xl font-semibold mb-3">The "Why": Einstein's Postulates and the Light Clock</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To understand why time *must* dilate, we need to accept two postulates that Einstein put forth in his 1905 theory of special relativity:
            </p>
            <ol className="list-decimal list-inside space-y-2 mb-4 text-base-content/80">
              <li><strong>The Principle of Relativity:</strong> The laws of physics are the same for all observers in uniform (non-accelerating) motion.</li>
              <li><strong>The Constancy of the Speed of Light:</strong> The speed of light in a vacuum, `c`, is the same for all observers, regardless of their own motion or the motion of the light source.</li>
            </ol>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The second postulate is the radical one that shatters our intuition. If you are on a train moving at 100 km/h and throw a ball forward at 20 km/h, someone on the ground sees the ball moving at 120 km/h. But if you shine a flashlight, both you and the person on the ground will measure the speed of that light as exactly `c`. This has a bizarre and unavoidable consequence, best illustrated by the "light clock" thought experiment.
            </p>
            <div className="space-y-3 mb-4">
                <h5 className="font-medium mb-2">The Light Clock Thought Experiment</h5>
                <p className="text-sm text-base-content/70">
                  Imagine a clock made of two parallel mirrors with a single photon of light bouncing between them. Each time the photon hits a mirror, it's a "tick."
                  <ul className="space-y-1 text-sm text-base-content/70 list-disc list-inside mt-2">
                    <li><strong>Stationary Clock:</strong> For an observer standing next to the clock, the photon travels a simple, vertical path up and down. Let's call the distance `d`.</li>
                    <li><strong>Moving Clock:</strong> Now, imagine this clock is on a speeding starship flying past you. From your perspective, as the photon travels from the bottom mirror to the top, the top mirror has moved forward. To catch up, the photon must travel a longer, diagonal path. When it reflects, it must travel another long, diagonal path to hit the bottom mirror, which has also moved.</li>
                    <li><strong>The Conclusion:</strong> You, the stationary observer, see the photon in the moving clock travel a much longer distance for each "tick." But Einstein's second postulate says the speed of that photon is *the same for everyone*. Since Speed = Distance / Time, if the speed is constant and the distance is longer, the time must also be longer. Therefore, you must conclude that each "tick" on the moving clock takes more time to complete. From your perspective, the starship's clock is running slow.</li>
                  </ul>
                </p>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Formula That Governs Time</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              This effect is described by the time dilation formula:
              <br/>
              <strong>t = γ * t₀</strong>   or   <strong>t = t₀ / √(1 - v²/c²)</strong>
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Let's break down the variables:
              <ul className="space-y-2 text-base-content/70 mb-4">
                  <li><strong>t</strong> is the <strong>dilated time</strong>, the time measured by the stationary observer (e.g., on Earth).</li>
                  <li><strong>t₀</strong> is the <strong>proper time</strong>, the time measured by the clock in the moving reference frame (e.g., the astronaut's clock).</li>
                  <li><strong>v</strong> is the relative velocity between the two observers.</li>
                  <li><strong>c</strong> is the speed of light in a vacuum.</li>
                  <li><strong>γ (gamma)</strong> is the <strong>Lorentz factor</strong>, a shorthand for the `1 / √(1 - v²/c²) ` part. It represents the factor by which time is dilated.</li>
              </ul>
              Notice that as `v` gets closer to `c`, the `v²/c²` term approaches 1, the denominator approaches 0, and the Lorentz factor `γ` approaches infinity. This means that as you approach the speed of light, time for you would slow to a crawl relative to the outside world.
            </p>

            <h4 className="text-xl font-semibold mb-3">Real-World Proof: Time Dilation in Action</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Time dilation is not just a theory; it's an experimental fact that engineers and physicists rely on every day.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">GPS Satellites</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the most famous example. GPS satellites orbit at about 14,000 km/h. Due to this high speed, special relativity predicts their onboard atomic clocks should run slower than clocks on Earth by about 7 microseconds per day. Without constantly correcting for this time dilation effect, your GPS location would become inaccurate by about 10 kilometers every single day, rendering the entire system useless.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Particle Accelerators</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Subatomic particles called muons have a very short lifetime at rest, about 2.2 microseconds. In particle accelerators like CERN, muons are accelerated to over 99.9% of the speed of light. At this speed, their lifetime, as measured by scientists in the lab, is stretched by a factor of nearly 30. They survive far longer than they "should," a direct and daily confirmation of time dilation.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Time Dilation Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator makes it easy to perform your own relativistic thought experiments.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Enter the Proper Time (t₀)</h5>
                <p className="text-sm text-base-content/70">
                  This is the time experienced by the moving person or object. For example, if an astronaut travels for 10 years according to their ship's clock, you would enter "10" years.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Enter the Velocity (v)</h5>
                <p className="text-sm text-base-content/70">
                  Input the speed of the moving frame. For convenience, it's easiest to enter this as a percentage of the speed of light (`c`). For example, for 99.5% of the speed of light, you would enter "99.5".
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Analyze the Results</h5>
                <p className="text-sm text-base-content/70">
                  The calculator will instantly show you the <strong>dilated time (t)</strong>—the time that has passed for the stationary observer back on Earth. For a 10-year journey at 99.5% of `c`, over 100 years would have passed on Earth! The calculator also shows the Lorentz factor, which tells you the exact factor by which time has been stretched.
                </p>
              </div>
            </div>
            
            <h4 className="text-xl font-semibold mb-3">The Twin Paradox</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The most famous thought experiment related to time dilation is the Twin Paradox. Imagine two identical twins. One stays on Earth while the other travels in a starship at 99% the speed of light to a distant star and returns. For the traveling twin, the journey might take 10 years. But because of time dilation, over 70 years will have passed on Earth. When the traveling twin arrives back, they will have aged only 10 years, while their Earthbound sibling will be a very old person. The "paradox" arises when one asks: "From the traveling twin's perspective, wasn't the Earth the one that was moving? So shouldn't the Earth twin be younger?" The resolution is that the situation is not symmetrical. The traveling twin had to accelerate, turn around, and decelerate, which means they were not in a single inertial (non-accelerating) frame of reference, breaking the symmetry and making their experience of time definitively shorter.
            </p>

            <h4 className="text-xl font-semibold mb-3">A New Perspective on Reality</h4>
            <p className="text-base-content/80 leading-relaxed">
              Time dilation reveals that our experience of time is personal and relative. The universe does not have a single, master clock. Each of us carries our own, and its ticking rate is intertwined with our motion through spacetime. This concept is a gateway to understanding the deeper structure of our cosmos.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Use our calculator to explore this incredible reality. See how much you could extend the future by taking a fast trip, and gain a new appreciation for the elegant and often counter-intuitive laws that govern our universe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeDilationCalculatorAbout;