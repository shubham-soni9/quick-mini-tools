export const focalLengthCalculatorFAQs = [
  {
    question: "What is focal length?",
    answer: "Focal length is the distance between a lens's optical center and its focal point (where parallel light rays converge). It determines magnification and field of view."
  },
  {
    question: "How is focal length calculated for a single lens?",
    answer: "Use the lensmaker's equation: 1/f = (n-1)(1/R₁ - 1/R₂), where f is focal length, n is refractive index, R₁ and R₂ are radii of curvature."
  },
  {
    question: "What units are used for focal length?",
    answer: "Typically millimeters (mm) in photography, but any length unit works. Positive for converging lenses, negative for diverging lenses."
  },
  {
    question: "How does focal length affect field of view?",
    answer: "Shorter focal length = wider field of view. Longer focal length = narrower field of view (more 'zoomed in')."
  },
  {
    question: "What is the difference between focal length and focus distance?",
    answer: "Focal length is a fixed property of the lens. Focus distance is the variable distance from lens to subject where the image appears sharp."
  },
  {
    question: "How do I calculate focal length from diopters?",
    answer: "f (in meters) = 1/D, where D is optical power in diopters. Example: 2 diopter lens has f = 0.5m = 500mm."
  },
  {
    question: "What is the effective focal length (EFL)?",
    answer: "EFL accounts for multiple lens elements in a system. It's the focal length of a single lens that would produce equivalent magnification."
  },
  {
    question: "How is focal length calculated for two combined lenses?",
    answer: "1/f_total = 1/f₁ + 1/f₂ - d/(f₁f₂), where d is separation distance. For thin lenses in contact: 1/f_total = 1/f₁ + 1/f₂."
  },
  {
    question: "What is the focal length of a plano-convex lens?",
    answer: "1/f = (n-1)/R, where R is the curved surface's radius (infinite radius for flat side)."
  },
  {
    question: "How does aperture relate to focal length?",
    answer: "f-number = f/D, where D is aperture diameter. Same f-number gives same exposure regardless of focal length."
  },
  {
    question: "What is the focal length of the human eye?",
    answer: "Approximately 17mm when relaxed (focused at infinity), but varies during accommodation (about 14-16mm when focused near)."
  },
  {
    question: "How do I calculate focal length from magnification?",
    answer: "For finite conjugate imaging: 1/f = 1/v + 1/u, where v is image distance, u is object distance. Magnification M = v/u."
  },
  {
    question: "What is the difference between focal length and back focal distance?",
    answer: "Focal length is measured from principal plane to focal point. Back focal distance is from last lens surface to focal point (differs for thick lenses)."
  },
  {
    question: "How is focal length calculated for a concave mirror?",
    answer: "f = R/2, where R is the mirror's radius of curvature. Positive for concave, negative for convex mirrors."
  },
  {
    question: "What is the focal length of a standard smartphone camera?",
    answer: "Typically 4-6mm (equivalent to ~28-35mm on full frame due to small sensor crop factor)."
  },
  {
    question: "How do I calculate focal length from image and object distances?",
    answer: "Thin lens equation: 1/f = 1/u + 1/v, where u is object distance, v is image distance (both positive for real images)."
  },
  {
    question: "What is the focal length of a magnifying glass?",
    answer: "Common reading magnifiers are 100-200mm (5-10 diopters). Higher power = shorter focal length."
  },
  {
    question: "How does sensor size affect effective focal length?",
    answer: "Crop factor = (full frame diagonal)/your sensor diagonal. Effective focal length = actual focal length × crop factor."
  },
  {
    question: "What is the focal length of a telescope objective lens?",
    answer: "Typically 400-2000mm for amateur telescopes. Longer focal lengths provide higher magnification but narrower field of view."
  },
  {
    question: "How do I calculate focal length from a star image?",
    answer: "f = (star trail length)/(2π × exposure time × cos(declination)) for equatorial mounts. For alt-azimuth, corrections needed."
  },
  {
    question: "What is the focal length of a typical kit lens?",
    answer: "Common DSLR kit lenses are 18-55mm (APS-C) or 24-105mm (full frame). The range covers wide-angle to short telephoto."
  },
  {
    question: "How is focal length calculated for a thick lens?",
    answer: "Use modified lensmaker's equation accounting for thickness t: 1/f = (n-1)[1/R₁ - 1/R₂ + (n-1)t/(nR₁R₂)]."
  },
  {
    question: "What is the focal length of a fisheye lens?",
    answer: "Extremely short, typically 8-16mm for full frame, creating 180°+ field of view with strong distortion."
  },
  {
    question: "How do I calculate focal length for a Barlow lens?",
    answer: "Effective focal length = original f × Barlow magnification (usually 2× or 3×). The Barlow increases the system's focal length."
  },
  {
    question: "What is the focal length of a microscope objective?",
    answer: "Typically 1.5-30mm. High power objectives have very short focal lengths (e.g., 1.8mm for 100× oil immersion)."
  },
  {
    question: "How does focal length affect depth of field?",
    answer: "Longer focal lengths produce shallower depth of field at same f-number and subject distance (when framing is matched)."
  },
  {
    question: "What is the focal length of a telephoto lens?",
    answer: "Generally 70mm+ on full frame. Common telephotos are 70-200mm, 100-400mm, etc. Super-telephotos reach 600mm+."
  },
  {
    question: "How do I calculate focal length from angular field of view?",
    answer: "f = (sensor dimension)/[2×tan(FOV/2)]. Example: For 35mm sensor (36mm wide) and 60° horizontal FOV: f ≈ 36/(2×tan30°) ≈ 31mm."
  },
  {
    question: "What is the focal length of a normal lens?",
    answer: "Approximates human eye perspective. For full frame: 50mm. For APS-C: 35mm. For Micro Four Thirds: 25mm."
  },
  {
    question: "How is focal length calculated for a zoom lens?",
    answer: "Complex as multiple elements move. Manufacturers determine focal lengths at extremes (e.g., 24-70mm) with continuous variation between."
  },
  {
    question: "What is the focal length of a pinhole camera?",
    answer: "Simply the distance from pinhole to image plane. Very short focal lengths produce wide-angle views with infinite depth of field."
  },
  {
    question: "How do I calculate focal length for a lens immersed in liquid?",
    answer: "Use modified lensmaker's equation with relative refractive index: n_lens/n_medium instead of absolute n_lens."
  },
  {
    question: "What is the focal length of a wide-angle lens?",
    answer: "For full frame: typically 14-35mm. APS-C: 10-24mm. Creates wider than normal field of view (60°+)."
  },
  {
    question: "How does focal length affect perspective distortion?",
    answer: "Longer focal lengths compress perspective (distant objects appear closer). Shorter focal lengths exaggerate perspective (close objects dominate)."
  },
  {
    question: "What is the focal length of a mirror lens?",
    answer: "Catadioptric designs typically have long focal lengths (500mm+) in compact packages by folding the optical path."
  },
  {
    question: "How do I calculate focal length from EXIF data?",
    answer: "EXIF records actual focal length used. For crop sensors, multiply by crop factor for full frame equivalent."
  },
  {
    question: "What is the focal length of a tilt-shift lens?",
    answer: "Common focal lengths are 24mm, 45mm, and 90mm (full frame equivalents). Provides perspective control for architecture/product photography."
  },
  {
    question: "How is focal length calculated for gradient-index lenses?",
    answer: "Complex calculation involving refractive index variation n(r). Ray tracing software typically required for precise determination."
  },
  {
    question: "What is the focal length of a macro lens?",
    answer: "Common macro focal lengths are 50-60mm (APS-C), 90-105mm (full frame), and 150-200mm (for greater working distance)."
  },
  {
    question: "How do I calculate focal length for a lens with aspheric surfaces?",
    answer: "Complex - requires knowing the aspheric coefficients. Best determined experimentally or with optical design software."
  },
  {
    question: "What is the focal length of a theodolite telescope?",
    answer: "Typically 150-300mm, providing 20×-30× magnification for precise angle measurements in surveying."
  },
  {
    question: "How does focal length affect image stabilization requirements?",
    answer: "Longer focal lengths require more stabilization (rule of thumb: minimum shutter speed ≈ 1/focal_length for sharp handheld shots)."
  },
  {
    question: "What is the focal length of a periscope lens in smartphones?",
    answer: "Typically 80-240mm equivalent, using folded optics to achieve long focal lengths in thin devices."
  },
  {
    question: "How do I calculate focal length from lens specifications?",
    answer: "For simple lenses, use lensmaker's equation. For complex lenses, manufacturers provide focal length - check product specs or markings on lens barrel."
  },
  {
    question: "What is the focal length of a Schmidt-Cassegrain telescope?",
    answer: "Typically 2000-4000mm, achieved by combining spherical primary mirror with corrector plate in compact tube."
  },
  {
    question: "How is focal length calculated for a diffractive optical element?",
    answer: "Depends on zone spacing. First-order focal length f = r₁²/λ, where r₁ is first zone radius, λ is design wavelength."
  },
  {
    question: "What is the focal length of a Fresnel lens?",
    answer: "Same as equivalent conventional lens but much thinner. Common in lighthouses (500-1000mm) and overhead projectors (200-400mm)."
  },
  {
    question: "How do I calculate focal length for a zoom lens at intermediate positions?",
    answer: "Precise calculation requires complex optical formulas. In practice, check lens markings or EXIF data from sample images."
  }
];