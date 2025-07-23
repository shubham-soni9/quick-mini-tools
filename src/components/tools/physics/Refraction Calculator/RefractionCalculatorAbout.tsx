import React from "react";

const RefractionCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">The Bending of Light: Your Definitive Guide to Refraction and Snell&apos;s Law</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Have you ever looked at a straw in a glass of water and noticed how it appears to be &quot;broken&quot; or bent at the water&apos;s surface? Or wondered why a fish in a pond seems to be in a shallower location than it really is? This fascinating, everyday illusion is not a trick of the eye but a demonstration of a fundamental property of all waves: **Refraction**. It is the bending of a wave as it passes from one medium into another where its speed is different.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to our ultimate guide and Refraction Calculator. This resource is your lens for focusing on the principles that govern how light and other waves change direction. We will explore the &quot;why&quot; behind this bending, dissect the elegant law that predicts it (Snell&apos;s Law), and uncover its profound consequences in technology and nature—from the eyeglasses on your face to the sparkle of a diamond. Whether you are a student of physics or optics, a photographer, an engineer, or a curious mind, this guide will provide the clarity and tools to master the science of refraction.
            </p>

            <h4 className="text-xl font-semibold mb-3">What is Refraction? A Change in Speed, A Change in Direction</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The core reason for refraction is a **change in the wave's speed**. Imagine a lawnmower driving from a smooth, paved driveway onto a thick, grassy lawn at an angle. The first wheel to hit the grass slows down immediately, while the other wheel, still on the pavement, continues at its original speed. This difference in speed causes the entire lawnmower to pivot or turn. Once both wheels are on the grass, they move at the same new, slower speed, and the lawnmower continues in its new, straight-line direction.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Light behaves in exactly the same way. The &quot;pavement&quot; is a medium like air or a vacuum, where light travels very fast. The &quot;grass&quot; is a denser medium like water or glass, where light slows down. When a beam of light hits the boundary between these two media at an angle, one side of the wavefront slows down before the other, causing the entire beam to bend. This bending is refraction.
            </p>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Refraction Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator is a direct application of Snell&apos;s Law, allowing you to precisely calculate the new angle of a refracted wave.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Define the Initial Medium (n₁)</h5>
                <p className="text-sm text-base-content/70">
                  Enter the **index of refraction** for the medium the wave is starting in. For example, for light starting in air, this value is approximately 1.0003. You can also select common materials from a list.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Define the Final Medium (n₂)</h5>
                <p className="text-sm text-base-content/70">
                  Enter the index of refraction for the medium the wave is entering. For example, for light entering water, this is about 1.33.
                </p>
              </div>
               <div>
                <h5 className="font-medium mb-2">Step 3: Input the Angle of Incidence (&theta;₁)</h5>
                <p className="text-sm text-base-content/70">
                  Enter the angle at which the wave strikes the boundary. **Crucially, this angle must be measured relative to the &quot;normal&quot;**—an imaginary line drawn perpendicular (at 90°) to the surface at the point of impact.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Calculate the Angle of Refraction (&theta;₂)</h5>
                <p className="text-sm text-base-content/70">
                  The calculator will compute the angle of the bent wave, also measured from the normal line. It will also tell you if a special case called Total Internal Reflection occurs.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Physics Engine: Snell&apos;s Law and the Index of Refraction</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The precise relationship between the angles and the media is described by a beautifully simple formula known as **Snell&apos;s Law** (named after Dutch astronomer Willebrord Snellius).
            </p>
            <p className="text-base-content/70 font-mono bg-base-200 p-3 rounded text-center text-lg">
              n₁ * sin(&theta;₁) = n₂ * sin(&theta;₂)
            </p>
            <p className="text-base-content/80 leading-relaxed mt-4">
              Let&apos;s dissect the components of this elegant law:
            </p>
            <ul className="text-base-content/70 list-disc list-inside space-y-2 mb-4">
                <li><strong>n₁ and n₂ (Index of Refraction):</strong> This is the most important property of a medium in optics. The index of refraction `n` is a dimensionless number that describes how much light slows down in that medium compared to its speed in a vacuum (`c ≈ 3 x 10⁸ m/s`). It&apos;s defined as `n = c / v`, where `v` is the speed of light in the medium. A vacuum has `n=1` by definition. Air is very close to 1. Water (`n≈1.33`) and glass (`n≈1.5`) are &quot;optically denser,&quot; meaning light travels slower in them.</li>
                <li><strong>&theta;₁ (Angle of Incidence):</strong> The angle of the incoming ray, measured from the normal.</li>
                <li><strong>&theta;₂ (Angle of Refraction):</strong> The angle of the outgoing ray, also measured from the normal.</li>
            </ul>
                          <p className="text-base-content/80 leading-relaxed mb-4">
               Snell&apos;s Law tells us that if light enters an optically denser medium (from low `n` to high `n`), it slows down and bends **towards the normal** (`&theta;₂ &lt; &theta;₁`). If it enters a less dense medium (from high `n` to low `n`), it speeds up and bends **away from the normal** (`&theta;₂ &gt; &theta;₁`).
             </p>
            
            <h4 className="text-xl font-semibold mb-3">Total Internal Reflection: When Light Gets Trapped</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
                A fascinating phenomenon occurs when light tries to go from a denser medium to a less dense one (e.g., from water into air). As you increase the angle of incidence (`&theta;₁`), the angle of refraction (`&theta;₂`) also increases, bending further away from the normal. At a certain point, `&theta;₂` will try to become 90°, meaning the refracted ray skims perfectly along the surface. The angle of incidence that causes this is called the **Critical Angle (&theta;_c)**.
            </p>
             <p className="text-base-content/80 leading-relaxed mb-4">
                If you increase the angle of incidence beyond this critical angle, the light can no longer escape the medium. It doesn&apos;t refract at all; instead, it reflects perfectly back into the original medium. This is **Total Internal Reflection (TIR)**. It&apos;s not like a normal mirror that absorbs some light; it&apos;s a 100% perfect reflection.
            </p>

            <h4 className="text-xl font-semibold mb-3">Refraction in Action: Shaping Our Perception and Technology</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Lenses: The Heart of Optics</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This is the number one application of refraction. Eyeglasses, contact lenses, camera lenses, microscopes, and telescopes all use precisely curved pieces of glass or plastic. By controlling the curvature, lensmakers can use refraction at the two surfaces to bend light rays in a controlled way, either converging them to a focal point (like in a magnifying glass) or diverging them.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Fiber Optics: The Backbone of the Internet</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Fiber optic cables are a miracle of total internal reflection. They consist of a core of high-index glass surrounded by a &quot;cladding&quot; of slightly lower-index glass. Light is beamed into the core at an angle greater than the critical angle. As it travels down the cable, every time it hits the core-cladding boundary, it undergoes TIR and bounces perfectly, allowing it to travel for many kilometers with minimal signal loss.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rainbows and Prisms (Dispersion)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The index of refraction of a material is actually slightly different for different wavelengths (colors) of light. This phenomenon is called **dispersion**. When white light passes through a prism, violet light (shorter wavelength) bends more than red light (longer wavelength), splitting the white light into a spectrum of colors. A rainbow is a magnificent natural example of dispersion, where sunlight is refracted and dispersed by millions of tiny spherical raindrops.
                </p>
              </div>
               <div>
                <h5 className="font-medium mb-2">Atmospheric Mirages</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  On a hot day, the air just above the road is much hotter (and thus less dense) than the air above it. Light from the sky heading towards the road passes through layers of air with decreasing indices of refraction. This causes the light to bend upwards. Your brain, assuming light travels in straight lines, interprets this bent light as a reflection from a pool of water on the road.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Frequently Asked Questions (FAQ)</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Q: Why is the angle always measured from the normal?</h5>
                <p className="text-sm text-base-content/70">
                  This is a mathematical convention that dramatically simplifies the laws of reflection and refraction. By using the normal as a consistent reference line, Snell&apos;s Law takes its simple `n₁sin(θ₁) = n₂sin(θ₂)` form. If we measured from the surface, the formula would be much more complicated and depend on the orientation of the surface itself.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Q: Does the frequency of the light change during refraction?</h5>
                <p className="text-sm text-base-content/70">
                  No. The frequency of a wave is determined by its source and remains constant as it travels from one medium to another. Think of it as the number of wave crests arriving at the boundary per second must equal the number of crests leaving the boundary per second. Since the wave&apos;s velocity `v` changes and its frequency `f` stays the same, its wavelength `λ` must change to satisfy the universal wave equation (`v = fλ`).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Q: Why does a diamond sparkle so much?</h5>
                <p className="text-sm text-base-content/70">
                  A diamond has an extremely high index of refraction (`n ≈ 2.42`). This leads to two effects: 1) High dispersion, which splits light into a brilliant rainbow of colors, and 2) A very small critical angle. Because the critical angle is so small, light that enters a properly cut diamond is very likely to undergo total internal reflection multiple times before exiting, creating the characteristic sparkle or &quot;fire.&quot;
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Your Lens for Understanding the World</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Refraction is a fundamental wave phenomenon that is both a source of curious illusions and the engine of modern optical technology. It dictates how we see, how we communicate across the globe, and how we explore both the microscopic and macroscopic universe. Our calculator provides a direct way to apply Snell&apos;s Law and quantify this effect, but we hope this guide has given you a deeper appreciation for the simple change in speed that literally bends the light, shaping our perception of reality itself.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefractionCalculatorAbout;