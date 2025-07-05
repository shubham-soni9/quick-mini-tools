export const colorConverterFAQs = [
    {
      question: "What is a Color Converter?",
      answer: "A Color Converter is a tool that converts colors between different formats like RGB, HEX, HSL, CMYK, and others. It helps designers, developers, and artists work with colors across different applications and platforms."
    },
    {
      question: "What is RGB color format?",
      answer: "RGB (Red, Green, Blue) uses three values from 0-255 to represent colors. Each value represents the intensity of red, green, or blue light. RGB is additive color mixing used in digital displays and web design."
    },
    {
      question: "What is HEX color format?",
      answer: "HEX colors use six hexadecimal digits (0-9, A-F) to represent RGB values. Each pair of digits represents red, green, and blue. Example: #FF0000 is pure red (255, 0, 0). HEX is commonly used in web development."
    },
    {
      question: "What is HSL color format?",
      answer: "HSL (Hue, Saturation, Lightness) represents colors using hue (0-360 degrees), saturation (0-100%), and lightness (0-100%). HSL is intuitive for color adjustments and is used in design software and CSS."
    },
    {
      question: "How do I convert RGB to HEX?",
      answer: "Convert each RGB value to hexadecimal: 255 = FF, 128 = 80, 0 = 00. Combine with # prefix: RGB(255, 128, 0) = #FF8000. Use our converter for automatic calculations."
    },
    {
      question: "How do I convert HEX to RGB?",
      answer: "Split HEX into pairs and convert to decimal: #FF8000 = FF(255), 80(128), 00(0) = RGB(255, 128, 0). Each pair represents red, green, and blue values respectively."
    },
    {
      question: "What is the difference between RGB and CMYK?",
      answer: "RGB is additive color mixing for digital displays (light). CMYK is subtractive color mixing for printing (pigments). RGB uses red, green, blue; CMYK uses cyan, magenta, yellow, black. RGB has larger color gamut than CMYK."
    },
    {
      question: "How do I convert RGB to HSL?",
      answer: "Convert using formulas: 1) Normalize RGB values (0-1), 2) Find max and min values, 3) Calculate hue using arctangent, 4) Calculate saturation and lightness. Use our converter for accurate results."
    },
    {
      question: "What is color gamut?",
      answer: "Color gamut is the range of colors a device or color space can reproduce. RGB has larger gamut than CMYK, meaning some RGB colors cannot be printed accurately. Consider gamut when converting between color spaces."
    },
    {
      question: "What are web-safe colors?",
      answer: "Web-safe colors are 216 colors that display consistently across all browsers and systems. They use only 00, 33, 66, 99, CC, FF for each RGB component. Modern displays support millions of colors, making web-safe colors less important."
    },
    {
      question: "How do I create color palettes?",
      answer: "Use color theory: monochromatic (same hue, different saturation/lightness), analogous (adjacent hues), complementary (opposite hues), triadic (three evenly spaced hues). Consider contrast and accessibility when creating palettes."
    },
    {
      question: "What is color accessibility?",
      answer: "Color accessibility ensures colors are distinguishable for people with color vision deficiencies. Use sufficient contrast ratios (4.5:1 for normal text, 3:1 for large text). Test colors with color blindness simulators."
    },
    {
      question: "How do I convert between color spaces?",
      answer: "Use mathematical formulas specific to each conversion. RGB to HSL, RGB to CMYK, LAB to RGB, etc. Our converter handles common conversions automatically. Consider color gamut limitations when converting."
    },
    {
      question: "What is the difference between hue and color?",
      answer: "Hue is the pure color (red, blue, green, etc.) without considering brightness or saturation. Color includes hue plus saturation and lightness/brightness. Hue is one component of complete color definition."
    },
    {
      question: "How do I calculate color contrast?",
      answer: "Contrast ratio = (L1 + 0.05) / (L2 + 0.05) where L1 and L2 are relative luminances. Higher ratios indicate better contrast. Use online tools or our converter to check contrast ratios for accessibility."
    },
    {
      question: "What is color temperature?",
      answer: "Color temperature measures the warmth or coolness of light, measured in Kelvin (K). Lower values (2000-4000K) are warm (yellow/orange), higher values (5000-6500K) are cool (blue/white). Affects mood and perception."
    },
    {
      question: "How do I work with alpha channels?",
      answer: "Alpha channels control transparency (0 = transparent, 1 = opaque). RGBA adds alpha to RGB: rgba(255, 0, 0, 0.5) is 50% transparent red. HSLA adds alpha to HSL. Use alpha for overlays and effects."
    },
    {
      question: "What is color psychology?",
      answer: "Color psychology studies how colors affect emotions and behavior. Red = energy/passion, blue = trust/calm, green = growth/nature, yellow = optimism/energy. Consider psychological effects when choosing colors for design."
    },
    {
      question: "How do I create gradients?",
      answer: "Gradients transition between colors. Linear gradients go in straight lines, radial gradients radiate from center. Use color stops to control transition points. Convert colors to same format for consistent gradients."
    },
    {
      question: "What is color management?",
      answer: "Color management ensures consistent color reproduction across devices. Use color profiles (sRGB, Adobe RGB, ProPhoto RGB) to define color spaces. Calibrate monitors and use color-managed workflows for accurate colors."
    },
    {
      question: "What is HSV color format?",
      answer: "HSV (Hue, Saturation, Value) is similar to HSL but uses Value instead of Lightness. Hue is the color (0-360°), Saturation is intensity (0-100%), and Value is brightness (0-100%). Often used in color pickers."
    },
    {
      question: "How do I convert CMYK to RGB?",
      answer: "CMYK to RGB conversion involves formulas that account for the subtractive nature of CMYK. Generally: R = 255 × (1-C) × (1-K), G = 255 × (1-M) × (1-K), B = 255 × (1-Y) × (1-K). Results may vary based on color profiles."
    },
    {
      question: "What is the difference between HSL and HSV?",
      answer: "HSL and HSV both represent colors with hue and saturation, but differ in the third component: HSL uses Lightness (white to color), HSV uses Value (black to color). HSL is more perceptually uniform, while HSV matches some color pickers better."
    },
    {
      question: "What are Pantone colors?",
      answer: "Pantone is a proprietary color matching system used in printing and manufacturing. Each Pantone color has a unique number and formula for consistent reproduction. Converting Pantone to CMYK/RGB may produce approximations."
    },
    {
      question: "How do I choose accessible color combinations?",
      answer: "Choose colors with sufficient contrast (4.5:1 minimum for text). Avoid red/green combinations. Use tools to simulate color blindness. Consider using patterns or labels in addition to color for important information."
    },
    {
      question: "What is the LAB color space?",
      answer: "LAB (CIELAB) is a device-independent color space representing colors perceptually. L = lightness (0-100), A = green-red axis, B = blue-yellow axis. LAB can represent more colors than RGB or CMYK and is used for color difference measurements."
    },
    {
      question: "How do I convert RGB to CMYK?",
      answer: "RGB to CMYK conversion involves: 1) Normalizing RGB, 2) Calculating preliminary CMY values, 3) Calculating black (K) component, 4) Adjusting CMY values. The exact formula depends on the color profile used (SWOP, FOGRA, etc.)."
    },
    {
      question: "What is color depth?",
      answer: "Color depth refers to the number of bits used to represent a color. Common depths: 8-bit (256 colors), 16-bit (65,536 colors), 24-bit (16.7 million colors, truecolor), 30/48-bit (deep color). Higher depth allows more color variations."
    },
    {
      question: "What are color profiles?",
      answer: "Color profiles (ICC profiles) define how colors should be interpreted and displayed. Common profiles: sRGB (standard web), Adobe RGB (wider gamut), ProPhoto RGB (very wide gamut). Profiles help maintain color consistency across devices."
    },
    {
      question: "How do I match colors between screen and print?",
      answer: "Use color-managed workflow: calibrate monitor, use appropriate color profiles (sRGB for web, CMYK for print), perform test prints, consider using Pantone colors for critical matches, and understand that exact matches are often impossible."
    },
    {
      question: "What is dithering in color?",
      answer: "Dithering simulates colors not available in a limited palette by arranging available colors in patterns. Used when reducing color depth (e.g., truecolor to 256 colors). Creates the illusion of intermediate colors through pixel arrangement."
    },
    {
      question: "What is the difference between tint, shade, and tone?",
      answer: "Tint = color + white, Shade = color + black, Tone = color + gray. Tints lighten, shades darken, and tones mute the original hue while maintaining its essential character. Important concepts for creating color variations."
    },
    {
      question: "How do I convert between RGB and YUV?",
      answer: "YUV represents color in terms of luminance (Y) and chrominance (UV). Conversion formulas vary by standard (BT.601, BT.709, BT.2020). Generally involves matrix multiplication of RGB values to calculate Y, U, and V components."
    },
    {
      question: "What is the CIE color model?",
      answer: "The CIE (Commission Internationale de l'Éclairage) color models are scientific color spaces based on human vision. CIE XYZ is the basis for others like LAB and LUV. These device-independent models can represent all visible colors."
    },
    {
      question: "How do I calculate complementary colors?",
      answer: "For RGB: invert each component (255 - value). For hue-based systems: add 180° to the hue (wrapping at 360°). True complements depend on color space. Our converter can calculate accurate complementary colors automatically."
    },
    {
      question: "What is color constancy?",
      answer: "Color constancy is the human visual system's ability to perceive consistent colors under varying lighting conditions. A challenge in color management as devices don't automatically adjust like human vision does."
    },
    {
      question: "How do I work with indexed color?",
      answer: "Indexed color uses a palette (CLUT) of limited colors (typically 256). Each pixel references a palette entry. Convert by: 1) Choosing palette colors, 2) Mapping image colors to nearest palette entries, optionally with dithering."
    },
    {
      question: "What is metamerism in color?",
      answer: "Metamerism occurs when colors match under one light source but not another. Caused by different spectral compositions appearing identical to human vision. Important consideration for color matching in different lighting conditions."
    },
    {
      question: "How do I convert colors for video?",
      answer: "Video uses color spaces like YUV/YIQ. Conversion involves: 1) Applying gamma correction, 2) Converting RGB to luminance/chrominance, 3) Potentially subsampling chroma (4:2:2, 4:2:0). Different standards apply for SD/HD/UHD."
    },
    {
      question: "What is the difference between additive and subtractive color?",
      answer: "Additive color (RGB) combines light - adding colors increases brightness. Subtractive color (CMYK) combines pigments - adding colors decreases brightness. Screens use additive, prints use subtractive color mixing."
    },
    {
      question: "How do I calculate color difference?",
      answer: "Use ΔE (Delta E) metrics: ΔE76 (simple Euclidean), ΔE94 (perceptually adjusted), ΔE2000 (most accurate). These calculate how different two colors appear to human vision. Useful for quality control in color-critical applications."
    },
    {
      question: "What is chromatic adaptation?",
      answer: "Chromatic adaptation is the visual system's ability to adjust to different light sources (like indoor/outlight). Color management systems simulate this with adaptation transforms (Bradford, von Kries) for accurate appearance under different white points."
    },
    {
      question: "How do I work with spot colors?",
      answer: "Spot colors are pre-mixed inks (like Pantone) used instead of process colors. In design: specify spot channels, maintain separation. For conversion: approximate with CMYK or RGB, understanding this may not match the actual spot color accurately."
    },
    {
      question: "What is color fidelity?",
      answer: "Color fidelity measures how accurately colors are reproduced compared to the original. High fidelity means minimal color distortion. Affected by: device capabilities, color profiles, viewing conditions, and conversion processes between color spaces."
    },
    {
      question: "How do I convert colors for different white points?",
      answer: "White point conversion uses chromatic adaptation transforms (CATs) to adjust colors for different reference whites (D50, D65, etc.). Important for matching colors viewed under different lighting conditions or for different media types."
    },
    {
      question: "What is the Munsell color system?",
      answer: "The Munsell system organizes colors by hue (100 steps), value (lightness, 0-10), and chroma (saturation, 0+). It's perceptually uniform and used in art, design, and science. Provides a physical reference for color communication."
    },
    {
      question: "How do I work with wide gamut colors?",
      answer: "Wide gamut (Adobe RGB, ProPhoto RGB) requires: 1) Wide-gamut capable devices, 2) Proper color profiles, 3) Careful conversion to smaller gamuts. Benefits: more vibrant colors, but risks out-of-gamut colors that can't be displayed/printed accurately."
    },
    {
      question: "What is color rendering index (CRI)?",
      answer: "CRI measures how accurately a light source reveals colors compared to natural light (scale 0-100). High CRI (90+) is important for color-critical work. Different from color temperature - a light can have high CRI at any temperature."
    },
    {
      question: "How do I create color harmonies?",
      answer: "Use color wheel relationships: complementary (opposite), split-complementary (base + two adjacent to complement), analogous (adjacent), triadic (three equally spaced). Tools can calculate harmonies automatically from a base color."
    },
    {
      question: "What is simultaneous contrast?",
      answer: "Simultaneous contrast is the effect where a color appears different depending on surrounding colors. A gray may look warmer on blue, cooler on red. Important consideration when choosing color combinations for design projects."
    }
  ];