export const soilstructurecalculatorFAQs = [
  {
    question: "What is soil structure?",
    answer: "Soil structure refers to the arrangement of soil particles (sand, silt, clay, and organic matter) into aggregates or peds. It's the physical organization of the soil."
  },
  {
    question: "Why is good soil structure important?",
    answer: "Good soil structure is crucial for optimal water infiltration, aeration, root growth, nutrient cycling, and overall soil health and productivity."
  },
  {
    question: "What is 'aggregate stability'?",
    answer: "Aggregate stability is the ability of soil aggregates to resist breakdown when subjected to disruptive forces like water (e.g., rainfall, irrigation) or tillage."
  },
  {
    question: "What are the main types of soil structure?",
    answer: "Common types include granular (crumb), blocky, prismatic, columnar, and platy. Granular and crumb structures are generally considered ideal for plant growth."
  },
  {
    question: "How does soil organic matter (SOM) influence soil structure?",
    answer: "SOM acts as a primary binding agent, cementing soil particles into stable aggregates. Higher SOM generally leads to better soil structure and aggregate stability."
  },
  {
    question: "How does clay content affect soil structure?",
    answer: "Clay particles, with their large surface area and charges, play a significant role in aggregate formation. Certain clay types can also influence aggregate stability through swelling and shrinking."
  },
  {
    question: "What is the role of biological activity in soil structure?",
    answer: "Microorganisms (bacteria, fungi) produce sticky substances that bind particles, and plant roots physically bind soil and release exudates that promote aggregation."
  },
  {
    question: "How does tillage affect soil structure?",
    answer: "Intensive tillage disrupts existing aggregates, exposes organic matter to rapid decomposition, and can lead to compaction, all of which degrade soil structure."
  },
  {
    question: "What are the benefits of stable aggregates?",
    answer: "Stable aggregates improve water infiltration, reduce runoff and erosion, enhance aeration, and provide a stable environment for root growth and microbial activity."
  },
  {
    question: "What is 'surface crusting' and how does it relate to soil structure?",
    answer: "Surface crusting occurs when unstable aggregates break down, and fine particles fill surface pores, forming a hard crust that reduces water infiltration and hinders seedling emergence."
  },
  {
    question: "What inputs does this calculator use?",
    answer: "This calculator uses the percentage of stable aggregates, organic matter percentage, and clay content percentage."
  },
  {
    question: "What is the 'Aggregate Stability Index'?",
    answer: "The Aggregate Stability Index is a conceptual score calculated by this tool to reflect the overall quality of the soil structure based on the input parameters."
  },
  {
    question: "What does the 'Soil Structure Quality' output mean?",
    answer: "The 'Soil Structure Quality' output provides a qualitative rating (Poor, Fair, Good, Excellent) based on the calculated Aggregate Stability Index, offering an easy-to-understand assessment."
  },
  {
    question: "Is this calculator suitable for precise scientific analysis?",
    answer: "No, this calculator provides a simplified conceptual model for educational and preliminary assessment purposes, not for precise scientific or engineering applications."
  },
  {
    question: "How can I measure 'Stable Aggregates (%)'?",
    answer: "The percentage of stable aggregates is typically determined through laboratory analysis using methods like wet sieving."
  },
  {
    question: "What is the role of wetting and drying cycles in soil structure?",
    answer: "Repeated cycles of wetting and drying can promote aggregate formation by causing clay particles to shrink and swell, drawing soil particles closer together."
  },
  {
    question: "How do freezing and thawing cycles affect soil structure?",
    answer: "In cold climates, freezing water can break apart large soil clods, and subsequent thawing can lead to the formation of smaller, more stable aggregates."
  },
  {
    question: "What are the benefits of good soil structure for water management?",
    answer: "It increases water infiltration, enhances water holding capacity, and improves drainage, reducing runoff and erosion."
  },
  {
    question: "How does good soil structure benefit root growth?",
    answer: "Roots can easily penetrate well-structured soil due to sufficient pore space, allowing them to access water and nutrients from a larger soil volume."
  },
  {
    question: "What are some strategies to improve soil structure?",
    answer: "Strategies include increasing soil organic matter, minimizing soil disturbance (no-till), maximizing living roots, promoting biodiversity, and managing traffic."
  },
  {
    question: "How does no-till farming improve soil structure?",
    answer: "No-till farming minimizes soil disturbance, which preserves existing aggregates and allows for the formation of new, stable aggregates over time."
  },
  {
    question: "What is the role of cover crops in improving soil structure?",
    answer: "Cover crops provide continuous root activity and organic matter input, which are crucial for enhancing soil aggregation and stability."
  },
  {
    question: "How does soil structure affect soil aeration?",
    answer: "Good soil structure creates sufficient pore space, ensuring adequate oxygen supply for plant roots and aerobic soil microorganisms."
  },
  {
    question: "What is the relationship between soil structure and soil erosion?",
    answer: "Soils with good, stable structure are less susceptible to detachment by raindrops and surface runoff, significantly reducing both wind and water erosion."
  },
  {
    question: "What is the significance of the 'Conceptual' label for the Aggregate Stability Index?",
    answer: "It emphasizes that the index is a simplified, illustrative score and not a universally standardized or precisely calibrated scientific measure."
  },
  {
    question: "Why is it important to consult a professional for detailed soil structure assessment?",
    answer: "Professionals can conduct comprehensive laboratory analyses, perform field assessments, and provide tailored recommendations based on specific soil type, climate, and land use goals."
  },
  {
    question: "How does the 'Clear All' button work?",
    answer: "The 'Clear All' button resets all input fields to their default values and clears the calculated results, allowing users to start a new calculation easily."
  },
  {
    question: "What is the purpose of the 'About this tool' section?",
    answer: "The 'About this tool' section provides detailed information about the calculator's purpose, underlying principles, input parameters, calculation logic, applications, and important limitations."
  },
  {
    question: "How does the 'showAbout' state variable function?",
    answer: "The 'showAbout' state variable controls the visibility of the 'About this tool' section, allowing users to toggle it open or closed for a cleaner interface."
  },
  {
    question: "What is the role of 'useState' and 'useMemo' in this React component?",
    answer: "'useState' manages the component's dynamic data (inputs, results, UI states), while 'useMemo' optimizes performance by memoizing (caching) chart data, preventing unnecessary re-calculations."
  },
  {
    question: "How do the charts visualize the results?",
    answer: "The charts use bar graphs to visually represent the 'Aggregate Stability Index', making the calculated results easy to interpret."
  },
  {
    question: "Why is 'toFixed(2)' used for displaying numerical results?",
    answer: "'toFixed(2)' formats numerical results to two decimal places, ensuring consistency and readability, which is important for presenting index values."
  },
  {
    question: "What is the purpose of the 'placeholder' attribute in input fields?",
    answer: "The 'placeholder' attribute provides example values (e.g., 'e.g., 60') to guide the user on the expected format and magnitude of input, improving usability."
  },
  {
    question: "How does the 'label-text-alt' class enhance input descriptions?",
    answer: "This class (likely from DaisyUI) styles alternative or secondary label text, providing additional context or units for input fields in a visually distinct manner."
  },
  {
    question: "What is the significance of the 'btn btn-primary' class for the calculate button?",
    answer: "'btn btn-primary' styles the button as a prominent primary action button using DaisyUI's theming, making it visually clear to the user."
  },
  {
    question: "How does the 'error' state variable provide user feedback?",
    answer: "The 'error' state variable stores and displays error messages (e.g., 'text-error' class) when input validation fails, guiding the user to correct their entries."
  },
  {
    question: "What is the purpose of the 'space-y-4' class in the main container?",
    answer: "This Tailwind CSS utility class adds vertical spacing between major sections of the tool, creating a clean and organized layout with appropriate visual separation."
  },
  {
    question: "How does the 'card-title' class contribute to the UI?",
    answer: "The 'card-title' class (likely DaisyUI) styles headings within card components, ensuring consistent typography and visual hierarchy for section titles."
  },
  {
    question: "What is the benefit of using 'h-fit w-full lg:w-2/5' for the input section?",
    answer: "These Tailwind CSS classes ensure the input section takes up full width on small screens ('w-full') but only 40% width on large screens ('lg:w-2/5'), and its height adjusts to content ('h-fit'), optimizing layout for different devices."
  },
  {
    question: "Why is 'strokeLinecap' and 'strokeLinejoin' used in SVG icons?",
    answer: "These SVG attributes control the appearance of line endings and corners, ensuring that icons (like the 'Clear All' cross) are rendered cleanly and consistently."
  },
  {
    question: "What is the role of 'CartesianGrid' in the charts?",
    answer: "'CartesianGrid' draws a grid within the chart area, providing visual guides that help users read and compare data points more easily."
  },
  {
    question: "How does 'XAxis' and 'YAxis' function in the charts?",
    answer: "'XAxis' and 'YAxis' define the horizontal and vertical axes of the charts, respectively, displaying labels and scales for the data being plotted."
  },
  {
    question: "What is the purpose of the 'Label' component on the Y-axis?",
    answer: "The 'Label' component provides a descriptive title for the Y-axis, clarifying what the numerical values on that axis represent (e.g., 'Index Value')."
  },
  {
    question: "How does 'domain={[0, (dataMax: number) => Math.max(dataMax * 1.2, 100)]}' affect the Y-axis scale for the chart?",
    answer: "This domain setting ensures the Y-axis starts at zero and extends slightly beyond the maximum data value, with a minimum upper bound of 100, providing appropriate scaling for the index."
  },
  {
    question: "What is the significance of 'barSize={40}' for the bar charts?",
    answer: "'barSize={40}' sets a fixed width for the bars in the bar chart, controlling their visual appearance and ensuring they are appropriately sized within the chart area."
  },
  {
    question: "What is the purpose of the 'text-base-content/70' class for text?",
    answer: "This Tailwind CSS class sets the text color to a slightly muted version of the base content color, often used for secondary text or descriptions to create visual hierarchy."
  },
  {
    question: "How does the 'font-mono text-xs bg-base-200 p-2 rounded-md' class style the formula display?",
    answer: "These Tailwind CSS classes style the formula as monospace, extra-small text, with a light background, padding, and rounded corners, making it stand out as code or a specific formula."
  },
  {
    question: "What is the benefit of using 'flex justify-between items-center' for result rows?",
    answer: "These Tailwind CSS classes arrange elements in a row, distributing space between them ('justify-between') and vertically aligning them ('items-center'), creating a clean and balanced display for results."
  },
  {
    question: "How does the 'text-primary' and 'text-accent' classes color the results?",
    answer: "These DaisyUI classes apply the primary and accent colors from the theme to the text, visually highlighting key results and maintaining a consistent design language."
  },
  {
    question: "What is the purpose of the 'shadow-xs' class on result cards?",
    answer: "The 'shadow-xs' class (likely Tailwind CSS) adds a small, subtle shadow to the cards, giving them a slight lift and visual separation from the background."
  },
  {
    question: "How does the 'btn-ghost btn-sm justify-start px-2' class style the 'About' toggle button?",
    answer: "These DaisyUI and Tailwind CSS classes style the button as a subtle, ghost-like button, small in size, aligned to the start, with horizontal padding, suitable for toggling content visibility."
  },
  {
    question: "What is the role of the 'transition-transform' class on the SVG icon?",
    answer: "This Tailwind CSS class applies a smooth transition effect to the SVG icon's transform property, making the rotation animation (when toggling the 'About' section) visually appealing."
  },
  {
    question: "What is the significance of the 'form-control' class for input fields?",
    answer: "This DaisyUI class groups related form elements (label, input, helper text) and applies consistent styling, ensuring proper spacing and alignment for form inputs."
  },
  {
    question: "How does the 'input input-bordered w-full' class style the input fields?",
    answer: "These DaisyUI and Tailwind CSS classes style the input fields with a border, making them visually distinct, and ensure they take up the full width of their container."
  },
  {
    question: "What is the purpose of the 'label' and 'label-text' classes for input descriptions?",
    answer: "The 'label' class provides accessibility for form controls, and 'label-text' styles the text associated with the input, ensuring clear descriptions for each field."
  }
];