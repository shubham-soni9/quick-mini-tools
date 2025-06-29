import React from "react";
import type { FAQItem } from "./types";
import { FAQContainer } from "./shared-components";

const COLOR_CONVERTER_FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is a color converter?",
    content: {
      type: "text",
      text: "A color converter is a tool that transforms colors between different color formats and spaces. It allows you to convert colors from one representation (like HEX) to another (like RGB, HSL, or CMYK) while maintaining the same visual color."
    }
  },
  {
    id: 2,
    question: "What color formats are supported?",
    content: {
      type: "text",
      text: "The tool supports multiple color formats:",
      list: [
        "HEX: Hexadecimal color codes (#RRGGBB)",
        "RGB: Red, Green, Blue values (0-255 each)",
        "HSL: Hue, Saturation, Lightness (0-360°, 0-100%, 0-100%)",
        "HSV: Hue, Saturation, Value (0-360°, 0-100%, 0-100%)",
        "CMYK: Cyan, Magenta, Yellow, Key/Black (0-100% each)"
      ]
    }
  },
  {
    id: 3,
    question: "When should I use each color format?",
    content: {
      type: "text",
      text: "Different formats are used for different purposes:",
      list: [
        "HEX: Web development, CSS, HTML (most common for web)",
        "RGB: Digital displays, web design, screen colors",
        "HSL: Color theory, intuitive color manipulation",
        "HSV: Color pickers, artistic applications",
        "CMYK: Print design, professional printing"
      ]
    }
  },
  {
    id: 4,
    question: "How accurate are the color conversions?",
    content: {
      type: "text",
      text: "The color conversions are mathematically accurate and follow standard color space conversion algorithms. However, the actual appearance may vary slightly between different devices and displays due to color calibration and gamut differences."
    }
  },
  {
    id: 5,
    question: "What's the difference between HSL and HSV?",
    content: {
      type: "text",
      text: "HSL and HSV are both cylindrical color models, but they represent colors differently:",
      list: [
        "HSL: Lightness represents the amount of white or black mixed with the color",
        "HSV: Value represents the brightness of the color",
        "HSL is more intuitive for designers as it separates lightness from saturation",
        "HSV is commonly used in color pickers and graphics software"
      ]
    }
  },
  {
    id: 6,
    question: "Why do I need CMYK for printing?",
    content: {
      type: "text",
      text: "CMYK (Cyan, Magenta, Yellow, Key/Black) is the standard color model for professional printing because:",
      list: [
        "Printers use these four ink colors to reproduce all other colors",
        "It's subtractive (mixing inks makes colors darker)",
        "It can accurately represent the colors that can be printed",
        "It's the industry standard for commercial printing"
      ]
    }
  },
  {
    id: 7,
    question: "Can I use the color picker for HEX input?",
    content: {
      type: "text",
      text: "Yes! When you select HEX as the input format, a color picker appears next to the text input. You can click on it to visually select any color, and the HEX value will be automatically updated along with all other color formats."
    }
  },
  {
    id: 8,
    question: "How do I copy color values?",
    content: {
      type: "text",
      text: "Each color format has its own copy button. Simply click the 'Copy' button next to any color format to copy that specific value to your clipboard. The button will show 'Copied!' briefly to confirm the action."
    }
  },
  {
    id: 9,
    question: "What are the sample colors for?",
    content: {
      type: "text",
      text: "The sample colors provide quick access to common colors for testing and demonstration. Clicking on any sample color will instantly convert it to all supported formats, making it easy to see how different colors are represented across various color spaces."
    }
  },
  {
    id: 10,
    question: "How do I use this tool in my projects?",
    content: {
      type: "code",
      codeBlocks: [
        {
          title: "CSS/Web Development:",
          code: `/* Convert HEX to RGB for CSS */
background-color: rgb(59, 130, 246); /* From #3b82f6 */

/* Convert HSL for modern CSS */
background-color: hsl(217, 91%, 60%); /* From #3b82f6 */`
        },
        {
          title: "Design Software:",
          code: `/* For Adobe Photoshop/Illustrator */
RGB: 59, 130, 246
CMYK: 76%, 47%, 0%, 4%

/* For Figma/Sketch */
HEX: #3b82f6
HSL: 217°, 91%, 60%`
        }
      ]
    }
  }
];

const ColorConverterFAQ = () => (
  <FAQContainer title="Color Converter FAQ" faqData={COLOR_CONVERTER_FAQ_DATA} />
);

export default ColorConverterFAQ; 