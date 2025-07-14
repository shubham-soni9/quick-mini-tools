export const sedimenttransportcalculatorFAQs = [
  {
    question: "What is a Sediment Transport Calculator?",
    answer: "A Sediment Transport Calculator is a tool that helps estimate the movement of sediment particles (like sand, silt, and clay) by flowing water in rivers, streams, and other open channels."
  },
  {
    question: "What is sediment transport?",
    answer: "Sediment transport is the process by which solid particles are moved from one location to another by the action of fluid flow, typically water or wind."
  },
  {
    question: "Why is sediment transport important?",
    answer: "Sediment transport is crucial for understanding river morphology, channel stability, water quality, habitat dynamics, and the design of hydraulic structures like dams and bridges."
  },
  {
    question: "What are the main modes of sediment transport?",
    answer: "The main modes are bedload (particles rolling, sliding, or hopping along the bed), suspended load (finer particles carried within the water column), and wash load (very fine particles always in suspension)."
  },
  {
    question: "What is 'actual shear stress'?",
    answer: "Actual shear stress (τ₀) is the force per unit area exerted by the flowing water on the channel bed. It represents the drag force that the water applies to the sediment particles."
  },
  {
    question: "What is 'critical shear stress'?",
    answer: "Critical shear stress (τ_c) is the minimum shear stress required to initiate the movement of a sediment particle of a given size and density. If actual shear stress exceeds this, transport begins."
  },
  {
    question: "How is actual shear stress calculated in this tool?",
    answer: "In this simplified tool, actual shear stress (τ₀) is approximated as ρ_w * g * D * S, where ρ_w is water density, g is gravity, D is water depth, and S is channel slope."
  },
  {
    question: "How is critical shear stress calculated in this tool?",
    answer: "Critical shear stress (τ_c) is approximated using a Shields Parameter (θ_c) as θ_c * (ρ_s - ρ_w) * g * d, where ρ_s is sediment density and d is median particle diameter."
  },
  {
    question: "What is the Shields Parameter?",
    answer: "The Shields Parameter (θ_c) is a dimensionless number used to determine the critical shear stress required to initiate sediment motion. It typically ranges from 0.03 to 0.06 for the initiation of motion."
  },
  {
    question: "What inputs does this calculator require?",
    answer: "This calculator requires flow velocity, median particle diameter (d50), water depth, and channel slope."
  },
  {
    question: "What is 'median particle diameter (d50)'?",
    answer: "The median particle diameter (d50) is the particle size for which 50% of the sediment sample is finer by weight. It represents the average size of the sediment particles."
  },
  {
    question: "What are the typical units for shear stress?",
    answer: "Shear stress is typically measured in Pascals (Pa), which is Newtons per square meter (N/m²)."
  },
  {
    question: "When does sediment transport occur according to this calculator?",
    answer: "Sediment transport is indicated to occur when the calculated actual shear stress (τ₀) is greater than the critical shear stress (τ_c)."
  },
  {
    question: "What is the 'conceptual transport rate'?",
    answer: "The 'conceptual transport rate' in this tool is a highly simplified, illustrative value indicating the intensity of transport if it occurs. It is not a precise quantitative prediction."
  },
  {
    question: "What are the limitations of this simplified calculator?",
    answer: "This calculator uses simplified formulas, assumes uniform flow and non-cohesive sediment, does not account for bedforms or full sediment gradation, and is not suitable for cohesive sediments or precise engineering design."
  },
  {
    question: "Can this calculator be used for cohesive sediments like clay?",
    answer: "No, this calculator is designed for non-cohesive sediments (like sand and gravel). Cohesive sediments behave differently due to electrochemical forces and require specialized models."
  },
  {
    question: "Does this calculator calculate suspended load?",
    answer: "No, this calculator primarily focuses on the initiation of bedload motion and does not calculate suspended sediment concentration or transport."
  },
  {
    question: "How does flow velocity influence sediment transport?",
    answer: "Higher flow velocities generally lead to greater actual shear stress, making it more likely for sediment particles to be entrained and transported."
  },
  {
    question: "How does particle size influence sediment transport?",
    answer: "Finer particles have a lower critical shear stress, meaning they are easier to move than coarser particles under the same flow conditions."
  },
  {
    question: "How does water depth influence sediment transport?",
    answer: "For a given channel slope, deeper water can exert more actual shear stress on the bed, increasing the potential for sediment transport."
  },
  {
    question: "How does channel slope influence sediment transport?",
    answer: "A steeper channel slope increases the driving force for water flow, leading to higher shear stress and a greater likelihood of sediment transport."
  },
  {
    question: "What is the role of gravity in sediment transport?",
    answer: "Gravity acts on the sediment particles, contributing to their resistance to motion, and also drives the water flow that exerts shear stress."
  },
  {
    question: "What is the typical density of water used in these calculations?",
    answer: "The typical density of water used is approximately 1000 kg/m³."
  },
  {
    question: "What is the typical density of sand used in these calculations?",
    answer: "The typical density of sand used is approximately 2650 kg/m³."
  },
  {
    question: "What is the acceleration due to gravity used?",
    answer: "The acceleration due to gravity (g) is typically taken as 9.81 m/s²."
  },
  {
    question: "What is the significance of the 'transport occurs' output?",
    answer: "This output provides a clear indication of whether the current flow conditions are sufficient to initiate sediment movement based on the comparison of actual and critical shear stresses."
  },
  {
    question: "Why is the transport rate labeled as 'conceptual unit'?",
    answer: "It's labeled 'conceptual unit' to emphasize that it's a simplified, illustrative value and not a precise, universally recognized unit of sediment transport, as real models are far more complex."
  },
  {
    question: "How does this tool help in understanding fluvial geomorphology?",
    answer: "It helps by illustrating the fundamental relationship between water flow characteristics and the initiation of sediment movement, which is a core concept in how rivers shape landscapes."
  },
  {
    question: "What are the applications of understanding sediment transport?",
    answer: "Applications include river management, dam and reservoir operations, water quality assessment, coastal engineering, and the design of bridges and pipelines."
  },
  {
    question: "How does sediment transport affect water quality?",
    answer: "High levels of suspended sediment can reduce water clarity, increase turbidity, and transport pollutants attached to sediment particles, impacting aquatic ecosystems."
  },
  {
    question: "What is river scour?",
    answer: "River scour is the erosion of the riverbed and banks by the abrasive action of flowing water and transported sediment, often occurring around bridge piers and abutments."
  },
  {
    question: "How can sediment transport be managed in rivers?",
    answer: "Management strategies include dam construction (to trap sediment), dredging (to remove excess sediment), bank stabilization, and river restoration techniques that promote natural sediment balance."
  },
  {
    question: "What is a bedform?",
    answer: "A bedform is a feature formed on the bed of a channel by the interaction of flowing water and sediment, such as ripples, dunes, and antidunes."
  },
  {
    question: "Does this calculator consider the shape of the channel?",
    answer: "This calculator simplifies the channel shape, primarily assuming a wide rectangular channel for its shear stress approximations."
  },
  {
    question: "What is the difference between erosion and deposition?",
    answer: "Erosion is the process of detaching and moving sediment particles, while deposition is the process where transported sediment settles out of the flow and accumulates."
  },
  {
    question: "How does turbulence affect sediment transport?",
    answer: "Turbulence in the water column helps to keep finer sediment particles in suspension, allowing them to be transported over longer distances."
  },
  {
    question: "What is the role of vegetation in sediment transport?",
    answer: "Vegetation on channel banks and beds can increase roughness, reduce flow velocity, and stabilize soil, thereby reducing erosion and sediment transport."
  },
  {
    question: "Why is it important to validate inputs in the calculator?",
    answer: "Input validation ensures that the calculations are performed with meaningful and physically possible values, preventing errors and providing reliable results."
  },
  {
    question: "How does the 'clearAll' function improve user experience?",
    answer: "The 'clearAll' function allows users to quickly reset all input fields and calculated results, making it easy to perform new calculations without manually clearing each field."
  },
  {
    question: "What is the benefit of using 'useState' and 'useMemo' hooks in React for this tool?",
    answer: "'useState' manages the dynamic data (inputs, results), while 'useMemo' optimizes performance by caching chart data, preventing unnecessary re-renders and improving responsiveness."
  },
  {
    question: "How does the 'showAbout' state variable enhance the user interface?",
    answer: "The 'showAbout' state variable allows the 'About this tool' section to be toggled open or closed, providing users with the option to view detailed information without cluttering the main interface."
  },
  {
    question: "What is the purpose of the 'tabs tabs-boxed' component for charts?",
    answer: "This DaisyUI component creates a tabbed interface, allowing users to switch between different chart views (e.g., 'Shear Stress Comparison' and 'Transport Rate') without cluttering the display."
  },
  {
    question: "Why is 'toFixed(4)' used for shear stress results?",
    answer: "'toFixed(4)' formats the shear stress results to four decimal places, ensuring a higher level of precision for these smaller, critical values in engineering calculations."
  },
  {
    question: "What is the role of the 'placeholder' attribute in input fields?",
    answer: "The 'placeholder' attribute provides example values (e.g., 'e.g., 0.0005 (0.5 mm)') to guide the user on the expected format and magnitude of input, improving usability."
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
    answer: "The 'Label' component provides a descriptive title for the Y-axis, clarifying what the numerical values on that axis represent (e.g., 'Shear Stress (Pa)')."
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
    question: "How does the 'Cell' component in Recharts help with chart customization?",
    answer: "The 'Cell' component allows individual bars or segments in a chart to be styled differently, for example, by assigning different colors to represent different parameters like actual and critical shear stress."
  },
  {
    question: "What is the significance of the 'text-success' and 'text-error' classes for the 'Transport Occurs' output?",
    answer: "These DaisyUI classes visually indicate the status of sediment transport: 'text-success' (green) for 'Yes' and 'text-error' (red) for 'No', making the result immediately understandable."
  },
  {
    question: "What is the purpose of the 'text-warning' class in the 'About' section note?",
    answer: "The 'text-warning' class (from DaisyUI) applies a warning color to the text, drawing the user's attention to important disclaimers or limitations of the tool, such as the simplified nature of the transport rate calculation."
  },
  {
    question: "How does the 'h-72 mt-4' classes for the chart container contribute to the layout?",
    answer: "These Tailwind CSS classes set a fixed height of 72 units (e.g., 18rem or 288px) for the chart container and add a top margin of 4 units, ensuring the charts have sufficient space and are well-separated from preceding elements."
  },
  {
    question: "What is the role of the 'Tooltip' and 'Legend' in the charts?",
    answer: "The 'Tooltip' provides detailed information when a user hovers over a data point, and the 'Legend' helps users understand what each bar or line in the chart represents, improving data interpretation."
  },
  {
    question: "How does the 'step' attribute for number inputs improve user experience?",
    answer: "The 'step' attribute defines the legal number intervals for an input field. For example, 'step=\"0.00001\"' allows users to input very small decimal values, which is crucial for parameters like particle diameter and channel slope."
  },
  {
    question: "What is the significance of the 'placeholder' attribute in input fields?",
    answer: "The 'placeholder' attribute provides example values (e.g., 'e.g., 0.0005 (0.5 mm)') to guide the user on the expected format and magnitude of input, improving usability."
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
    question: "How does the 'ResponsiveContainer' in Recharts ensure mobile-friendliness?",
    answer: "'ResponsiveContainer' automatically adjusts the chart's dimensions to fit its parent container, ensuring the charts scale correctly and remain readable on various screen sizes, including mobile devices."
  },
  {
    question: "What is the significance of the 'tabs tabs-boxed' component for chart selection?",
    answer: "This DaisyUI component creates a visually appealing and intuitive tab interface, allowing users to easily switch between different views of the calculated data (e.g., shear stress comparison and transport rate). "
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
  },
  {
    question: "What is the purpose of the 'Legend' component in the charts?",
    answer: "The 'Legend' component helps users understand what each bar or line in the chart represents, especially when multiple data series are displayed, by providing labels and corresponding colors."
  },
  {
    question: "How does the 'Tooltip' component enhance data visualization?",
    answer: "The 'Tooltip' component displays detailed information about a specific data point when the user hovers over it on the chart, providing precise values and context."
  },
  {
    question: "What is the role of the 'Cell' component in customizing chart bars?",
    answer: "The 'Cell' component allows individual bars in a BarChart to be styled with different colors, enabling visual distinction between different data series like 'Actual Shear Stress' and 'Critical Shear Stress'."
  },
  {
    question: "Why is it important to have a 'Clear All' button?",
    answer: "A 'Clear All' button enhances usability by allowing users to quickly reset all input fields and calculated results, facilitating new calculations without manually clearing each field."
  },
  {
    question: "How does the 'flex justify-end' class help with button placement?",
    answer: "This Tailwind CSS class aligns items to the end of the flex container, typically used to place buttons like 'Clear All' on the right side of a section, improving layout and user flow."
  },
  {
    question: "What is the role of the 'btn btn-outline btn-sm gap-2' classes for the 'Clear All' button?",
    answer: "These DaisyUI classes style the button as an outlined, small button with a gap between its content and icon, making it visually distinct from the primary calculate button while maintaining a clean design."
  },
  {
    question: "What is the significance of the 'text-info' class for the 'Estimated Transport Rate'?",
    answer: "The 'text-info' class (from DaisyUI) applies an informational color to the text, visually highlighting the estimated transport rate as a key output of the calculator."
  },
  {
    question: "How does the 'h-72 mt-4' classes for the chart container contribute to the layout?",
    answer: "These Tailwind CSS classes set a fixed height of 72 units (e.g., 18rem or 288px) for the chart container and add a top margin of 4 units, ensuring the charts have sufficient space and are well-separated from preceding elements."
  },
  {
    question: "What is the purpose of the 'Label' component on the Y-axis of the charts?",
    answer: "The 'Label' component provides a descriptive title for the Y-axis, clarifying what the numerical values on that axis represent (e.g., 'Shear Stress (Pa)'), improving chart readability."
  },
  {
    question: "How does the 'domain={[0, (dataMax: number) => dataMax * 1.2]}' affect the X-axis scale in the vertical bar chart?",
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