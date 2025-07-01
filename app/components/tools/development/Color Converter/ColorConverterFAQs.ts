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
  }
]; 