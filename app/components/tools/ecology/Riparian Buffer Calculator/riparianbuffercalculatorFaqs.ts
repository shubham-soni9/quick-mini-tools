export const riparianbuffercalculatorFAQs = [
  {
    question: "What is a riparian buffer?",
    answer: "A riparian buffer is a vegetated area (trees, shrubs, grasses) adjacent to a water body (like a river, stream, or lake) that helps protect water quality, stabilize banks, and provide habitat."
  },
  {
    question: "Why are riparian buffers important?",
    answer: "Riparian buffers are crucial for filtering pollutants from runoff, preventing soil erosion, providing shade to regulate water temperature, and offering vital habitat and wildlife corridors."
  },
  {
    question: "What functions do riparian buffers perform?",
    answer: "They perform functions such as sediment filtration, nutrient removal (nitrogen, phosphorus), bank stabilization, flood attenuation, groundwater recharge, and biodiversity support."
  },
  {
    question: "What is the optimal width for a riparian buffer?",
    answer: "The optimal width varies depending on the specific functions desired, adjacent land use, slope, soil type, and vegetation. Wider buffers generally provide more benefits."
  },
  {
    question: "How does this calculator determine recommended buffer width?",
    answer: "This calculator uses a simplified model that considers stream width, adjacent land slope, soil type, and vegetation density to provide an estimated recommended buffer width."
  },
  {
    question: "What is 'sediment filtration' in the context of buffers?",
    answer: "Sediment filtration is the process where vegetation in the buffer slows down surface runoff, allowing suspended soil particles to settle out before reaching the water body, thus reducing turbidity."
  },
  {
    question: "How do buffers help with 'nutrient removal'?",
    answer: "Riparian plants absorb excess nutrients like nitrogen and phosphorus from runoff, preventing them from entering the water and causing issues like eutrophication."
  },
  {
    question: "What is 'bank stabilization'?",
    answer: "Bank stabilization refers to the ability of riparian vegetation's root systems to bind soil particles, making stream banks more resistant to erosion from water flow and wave action."
  },
  {
    question: "How do buffers contribute to 'flood attenuation'?",
    answer: "Buffers slow down floodwaters, allowing them to spread out and infiltrate the ground, which reduces the velocity and volume of water downstream, mitigating flood damage."
  },
  {
    question: "What is the role of buffers in supporting 'biodiversity'?",
    answer: "Riparian buffers provide critical habitat, food, and shelter for a wide range of terrestrial and aquatic wildlife, and serve as important wildlife corridors."
  },
  {
    question: "What input parameters does this calculator use?",
    answer: "The calculator uses stream/river width, adjacent land slope (%), soil type (sandy, loamy, clayey), and vegetation density (0-1)."
  },
  {
    question: "Why is 'adjacent land slope' an important input?",
    answer: "Steeper slopes increase the velocity of runoff, requiring wider buffers to effectively slow down water and filter pollutants."
  },
  {
    question: "How does 'soil type' affect buffer effectiveness?",
    answer: "Soil type influences infiltration rates, nutrient retention, and erodibility. For example, sandy soils may require wider buffers for filtration due to higher permeability."
  },
  {
    question: "What does 'vegetation density' represent?",
    answer: "Vegetation density is a measure of how dense the plant cover is within the buffer area (0 = sparse, 1 = dense). Denser vegetation generally provides better functional benefits."
  },
  {
    question: "What is 'filtration efficiency' in this calculator?",
    answer: "Filtration efficiency is a conceptual score indicating how well the buffer is estimated to remove sediments and pollutants from runoff, influenced by buffer width, vegetation, and soil."
  },
  {
    question: "What is 'bank stability score'?",
    answer: "The bank stability score is a conceptual measure of how well the buffer is estimated to prevent erosion of the stream banks, primarily influenced by buffer width and vegetation density."
  },
  {
    question: "Is this calculator suitable for regulatory purposes?",
    answer: "No, this calculator provides conceptual estimates for educational and preliminary planning purposes only. Actual buffer design requires detailed site-specific analysis by qualified professionals."
  },
  {
    question: "What are the different zones of a typical riparian buffer?",
    answer: "A typical buffer might have a streamside zone (Zone 1) for shade and bank stability, a managed forest zone (Zone 2) for nutrient uptake, and a grass filter strip (Zone 3) for sediment removal."
  },
  {
    question: "How do buffers help regulate water temperature?",
    answer: "Trees and shrubs in the buffer provide shade over the water body, which helps to keep water temperatures cool, benefiting aquatic organisms sensitive to heat."
  },
  {
    question: "What is a 'wildlife corridor'?",
    answer: "A wildlife corridor is a strip of habitat connecting otherwise isolated patches of habitat, allowing animals to move safely between them, and riparian buffers often serve this purpose."
  },
  {
    question: "How does adjacent land use affect buffer design?",
    answer: "High-impact land uses (e.g., intensive agriculture, urban development) typically generate more pollutants and runoff, necessitating wider and more robust buffers."
  },
  {
    question: "What are the benefits of native plant species in buffers?",
    answer: "Native plants are adapted to local conditions, require less maintenance, provide better habitat for local wildlife, and are often more effective at performing buffer functions."
  },
  {
    question: "Can buffers help with groundwater recharge?",
    answer: "Yes, by slowing down runoff and promoting infiltration, buffers can help replenish groundwater aquifers."
  },
  {
    question: "What is eutrophication and how do buffers prevent it?",
    answer: "Eutrophication is the excessive richness of nutrients in a lake or other body of water, frequently due to runoff from the land, which causes a dense growth of plant life and death of animal life from lack of oxygen. Buffers prevent it by removing excess nutrients."
  },
  {
    question: "How does the calculator handle different stream sizes?",
    answer: "The calculator takes 'Stream/River Width' as an input, implying that wider streams may require wider buffers to effectively manage runoff and provide habitat, though the model is simplified."
  },
  {
    question: "What is the significance of the 'base width' in the calculation?",
    answer: "The 'base width' is a starting minimum width for the buffer, which is then adjusted by factors related to slope, soil, and vegetation to arrive at the recommended width."
  },
  {
    question: "What are the main limitations of this calculator?",
    answer: "Its limitations include simplified formulas, general estimates not suitable for precise design, lack of detailed site-specific data, no dynamic process modeling, and simplified soil/vegetation categories."
  },
  {
    question: "Why is it important to consult professionals for buffer design?",
    answer: "Professionals can conduct thorough site assessments, apply advanced modeling techniques, and design buffers tailored to specific objectives, ensuring effectiveness and compliance with regulations."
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
    answer: "The charts use bar graphs to visually represent the 'Recommended Buffer Width' and the conceptual scores for 'Filtration Efficiency' and 'Bank Stability', making the results easy to interpret."
  },
  {
    question: "What is the significance of the 'tabs tabs-boxed' component?",
    answer: "This DaisyUI component creates a tabbed interface, allowing users to switch between different chart views (e.g., 'Buffer Width' and 'Buffer Functions') for better data exploration."
  },
  {
    question: "Why is 'toFixed(2)' used for displaying numerical results?",
    answer: "'toFixed(2)' formats numerical results to two decimal places, ensuring consistency and readability, which is important for presenting precise measurements and scores."
  },
  {
    question: "What is the purpose of the 'placeholder' attribute in input fields?",
    answer: "The 'placeholder' attribute provides example values (e.g., 'e.g., 5') to guide the user on the expected format and magnitude of input, improving usability."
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
    answer: "The 'Label' component provides a descriptive title for the Y-axis, clarifying what the numerical values on that axis represent (e.g., 'Width (m)' or 'Score (%)')."
  },
  {
    question: "How does 'domain={[0, (dataMax: number) => dataMax * 1.2]}' affect the X-axis scale in the vertical bar chart?",
    answer: "This domain setting ensures that the X-axis starts at zero and extends slightly beyond the maximum data value (120% of dataMax), providing appropriate scaling and preventing bars from being cut off."
  },
  {
    question: "What is the significance of 'barSize={40}' for the bar charts?",
    answer: "'barSize={40}' sets a fixed width for the bars in the bar chart, controlling their visual appearance and ensuring they are appropriately sized within the chart area."
  },
  {
    question: "How does 'layout=\"vertical\"' change the bar chart orientation?",
    answer: "'layout=\"vertical\"' configures the bar chart to display bars horizontally, with categories on the Y-axis and values on the X-axis, which can be useful for certain data representations."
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
  },
  {
    question: "What is the significance of the 'min=\"0\" max=\"1\"' attributes for the vegetation density input?",
    answer: "These attributes constrain the input for vegetation density to a range between 0 and 1, ensuring valid data entry for a fractional representation of density."
  },
  {
    question: "How does the 'select' element for soil type improve user experience?",
    answer: "The 'select' element provides a predefined list of soil types, making data entry easier and more consistent for the user, reducing potential errors."
  },
  {
    question: "What is the purpose of the 'tab-active' class on the chart tabs?",
    answer: "The 'tab-active' class (from DaisyUI) visually highlights the currently selected chart tab, providing clear feedback to the user about which chart is being displayed."
  },
  {
    question: "How does the 'ResponsiveContainer' in Recharts ensure mobile-friendliness?",
    answer: "'ResponsiveContainer' automatically adjusts the chart's dimensions to fit its parent container, ensuring the charts scale correctly and remain readable on various screen sizes, including mobile devices."
  },
  {
    question: "What is the significance of the 'tabs tabs-boxed' component for chart selection?",
    answer: "This DaisyUI component creates a visually appealing and intuitive tab interface, making it easy for users to switch between different views of the calculated data (e.g., buffer width and buffer functions). "
  },
  {
    question: "How does the 'error' state variable provide feedback to the user?",
    answer: "The 'error' state variable stores and displays error messages to the user when input validation fails or other issues occur, guiding them to correct their entries or understand calculation limitations."
  },
  {
    question: "What is the benefit of using 'useMemo' for chart data?",
    answer: "'useMemo' optimizes performance by memoizing (caching) the chart data arrays. This prevents the data from being re-calculated on every render if the dependencies (like 'isCalculated' or 'results') haven't changed, improving application responsiveness."
  },
  {
    question: "What is the purpose of the 'space-y-3' class within the results summary?",
    answer: "This Tailwind CSS utility class adds vertical spacing between the individual result rows within the summary, making the information easier to digest and visually separating each parameter."
  },
  {
    question: "How does the 'prose prose-base max-w-none' class affect the 'About' section content?",
    answer: "These classes (likely from a typography plugin for Tailwind CSS) apply sensible default styling for prose content (like paragraphs, lists, headings) within the 'About' section, ensuring readability and a consistent look without manual styling for every element."
  },
  {
    question: "What is the significance of the 'list-disc list-inside text-xs bg-base-200 p-2 rounded-md' styling for the formula variables?",
    answer: "This styling presents the variable definitions as a bulleted list, with a small font size, a distinct background, padding, and rounded corners, making the technical details clear and easy to read within the 'About' section."
  },
  {
    question: "How does the 'card-body' class contribute to the internal spacing of the cards?",
    answer: "The 'card-body' class (from DaisyUI) typically applies internal padding to the content area of a card, ensuring that the text and elements within the card are not too close to the edges, providing a clean and readable layout."
  }
];