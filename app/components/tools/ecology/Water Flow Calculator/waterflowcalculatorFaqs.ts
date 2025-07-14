export const waterflowcalculatorFAQs = [
  {
    question: "What is a Water Flow Calculator?",
    answer: "A Water Flow Calculator is a tool that uses hydraulic principles, primarily Manning's Equation, to estimate the flow rate (discharge) of water in open channels like rivers, canals, and pipes that are not under pressure."
  },
  {
    question: "What is Manning's Equation?",
    answer: "Manning's Equation is an empirical formula used in open-channel hydraulics to calculate the average velocity of flow in a conduit based on its cross-sectional area, hydraulic radius, channel slope, and a roughness coefficient."
  },
  {
    question: "What is 'discharge' in water flow?",
    answer: "Discharge (Q) is the volume of water passing a specific cross-section of a channel per unit of time, typically measured in cubic meters per second (m³/s) or cubic feet per second (cfs). It represents the total amount of water flowing."
  },
  {
    question: "What inputs are needed for this calculator?",
    answer: "This calculator typically requires the channel width, flow depth, channel slope, and Manning's roughness coefficient (n) to calculate water flow."
  },
  {
    question: "What is 'channel width'?",
    answer: "Channel width refers to the horizontal distance across the water surface in the channel. For a rectangular channel, it's the width of the bed."
  },
  {
    question: "What is 'flow depth'?",
    answer: "Flow depth is the vertical distance from the water surface to the deepest point of the channel bed."
  },
  {
    question: "What is 'channel slope'?",
    answer: "Channel slope (S) is the steepness of the channel bed, expressed as the change in elevation per unit of horizontal distance (e.g., meters per meter or feet per foot). It represents the gravitational force driving the flow."
  },
  {
    question: "What is Manning's roughness coefficient (n)?",
    answer: "Manning's roughness coefficient (n) is a dimensionless value that quantifies the resistance to flow caused by the channel's surface characteristics, such as material, vegetation, and irregularities. Higher 'n' values indicate greater roughness."
  },
  {
    question: "How is 'cross-sectional area' calculated?",
    answer: "For a rectangular channel, the cross-sectional area (A) is calculated by multiplying the channel width by the flow depth (A = width × depth). For other shapes, specific geometric formulas are used."
  },
  {
    question: "What is 'wetted perimeter'?",
    answer: "The wetted perimeter (P) is the length of the channel boundary that is in direct contact with the flowing water. For a rectangular channel, it's the bottom width plus twice the flow depth (P = width + 2 × depth)."
  },
  {
    question: "What is 'hydraulic radius'?",
    answer: "The hydraulic radius (R) is a measure of the efficiency of a channel's cross-section in conveying water. It is calculated as the ratio of the cross-sectional area (A) to the wetted perimeter (P): R = A / P."
  },
  {
    question: "Why is the hydraulic radius important?",
    answer: "A larger hydraulic radius generally indicates a more efficient channel for water flow, as there is less resistance from the channel boundaries relative to the volume of water being conveyed."
  },
  {
    question: "What are the typical units for flow rate?",
    answer: "The typical units for flow rate are cubic meters per second (m³/s) in the SI system and cubic feet per second (cfs) in the imperial system."
  },
  {
    question: "Can this calculator be used for pipes?",
    answer: "This calculator is primarily for open channels. While Manning's Equation can be adapted for pipes flowing partially full, it is not suitable for pipes flowing under pressure."
  },
  {
    question: "What are the limitations of Manning's Equation?",
    answer: "Manning's Equation assumes uniform flow, is empirical (based on observations), and its accuracy heavily relies on the correct selection of the 'n' value. It's also not suitable for rapidly varied flow or pressurized flow."
  },
  {
    question: "How does channel roughness affect water flow?",
    answer: "Greater channel roughness (higher 'n' value) increases resistance to flow, leading to lower flow velocities and thus lower discharge for a given channel geometry and slope."
  },
  {
    question: "How does channel slope affect water flow?",
    answer: "A steeper channel slope (higher S value) increases the gravitational force on the water, leading to higher flow velocities and greater discharge."
  },
  {
    question: "What is uniform flow?",
    answer: "Uniform flow is a condition where the depth and velocity of flow remain constant along the length of the channel. Manning's Equation is based on the assumption of uniform flow."
  },
  {
    question: "Where is Manning's Equation commonly used?",
    answer: "It is widely used in hydraulic engineering for designing canals, culverts, storm drains, and in hydrology for flood forecasting and water resource management."
  },
  {
    question: "How do I select the correct Manning's 'n' value?",
    answer: "Selecting the correct 'n' value requires judgment and experience. It depends on the channel material, vegetation, irregularities, and obstructions. Reference tables in hydraulic engineering handbooks provide typical values."
  },
  {
    question: "What is the difference between open channel flow and pipe flow?",
    answer: "Open channel flow has a free surface exposed to the atmosphere, driven by gravity, while pipe flow is typically under pressure and completely fills the conduit."
  },
  {
    question: "Can this calculator handle non-rectangular channels?",
    answer: "This specific calculator is simplified for rectangular channels. For other shapes (e.g., trapezoidal, circular), the formulas for cross-sectional area and wetted perimeter would need to be adjusted."
  },
  {
    question: "What is the significance of the (2/3) and (1/2) exponents in Manning's Equation?",
    answer: "These exponents are empirical and were determined through extensive experimental data to best fit the observed relationship between flow velocity and the hydraulic parameters."
  },
  {
    question: "How does vegetation in a channel affect flow?",
    answer: "Vegetation increases the roughness of the channel, leading to a higher Manning's 'n' value and consequently reducing the flow velocity and discharge."
  },
  {
    question: "What is a 'wetted perimeter' and why is it important?",
    answer: "The wetted perimeter is the length of the channel boundary in contact with water. It's important because it represents the surface area over which frictional resistance to flow occurs."
  },
  {
    question: "How does this calculator help in flood prediction?",
    answer: "By calculating the discharge for various channel conditions, this tool can help estimate how much water a channel can convey, which is crucial for assessing flood risk and designing flood control measures."
  },
  {
    question: "What is the role of water flow calculations in irrigation system design?",
    answer: "Accurate flow calculations ensure that irrigation systems can deliver the required amount of water to crops efficiently, preventing over- or under-irrigation."
  },
  {
    question: "Can this calculator be used for natural rivers?",
    answer: "Yes, it can be used for natural rivers, but the accuracy will depend on how well the river's complex geometry and varying roughness can be approximated by the input parameters."
  },
  {
    question: "What is the difference between velocity and discharge?",
    answer: "Velocity is the speed of the water flow (e.g., m/s), while discharge is the volume of water passing a point per unit time (e.g., m³/s). Discharge is the product of velocity and cross-sectional area."
  },
  {
    question: "How does temperature affect water flow calculations?",
    answer: "While temperature affects water viscosity, Manning's Equation does not directly account for it. For most environmental applications, the effect is minor unless extreme temperature variations are present."
  },
  {
    question: "What is a 'hydraulic grade line'?",
    answer: "The hydraulic grade line (HGL) represents the sum of the pressure head and elevation head. For open channel flow, the HGL is simply the water surface itself."
  },
  {
    question: "What is the 'energy grade line'?",
    answer: "The energy grade line (EGL) represents the total head of the flowing water, including the velocity head, pressure head, and elevation head. It is always above the HGL by the amount of the velocity head."
  },
  {
    question: "How does sediment transport relate to water flow?",
    answer: "Water flow is the primary driver of sediment transport. Higher flow velocities and greater discharge can carry more sediment, leading to erosion or deposition depending on conditions."
  },
  {
    question: "What is the significance of 'uniform flow' assumption in practical applications?",
    answer: "In practical applications, uniform flow is often assumed for long, straight sections of channels. For sections with significant changes in slope, cross-section, or obstructions, more complex non-uniform flow analysis is required."
  },
  {
    question: "How can I verify the results of this calculator?",
    answer: "You can verify results by comparing them with field measurements, using other hydraulic modeling software, or cross-referencing with published data for similar channel types and conditions."
  },
  {
    question: "What are the common sources of error in water flow calculations?",
    answer: "The most common sources of error include inaccurate measurements of channel geometry and slope, and incorrect selection of the Manning's roughness coefficient."
  },
  {
    question: "What is the difference between 'open channel' and 'closed conduit' flow?",
    answer: "Open channel flow has a free surface, while closed conduit flow (like in a full pipe) is entirely enclosed and typically under pressure."
  },
  {
    question: "How does the 'About this tool' section help users?",
    answer: "The 'About this tool' section provides a comprehensive explanation of the calculator's purpose, the underlying Manning's Equation, definitions of key terms, and its applications and limitations, enhancing user understanding."
  },
  {
    question: "Why are DaisyUI components used in the tool's design?",
    answer: "DaisyUI components provide a consistent, modern, and responsive user interface with pre-designed elements like cards, buttons, and form controls, streamlining the development process and ensuring a good user experience."
  },
  {
    question: "How does 'recharts' enhance the calculator's output?",
    answer: "'Recharts' is a charting library that allows for the creation of interactive and visually appealing graphs (like bar charts), making the calculated results easier to understand and interpret for users."
  },
  {
    question: "What is the purpose of the 'ResponsiveContainer' in the charts?",
    answer: "'ResponsiveContainer' ensures that the charts automatically adjust their size to fit the available space, making the tool mobile-friendly and ensuring a good user experience across different devices."
  },
  {
    question: "Why are 'hsl(var(--p))' and 'hsl(var(--su))' used for chart colors?",
    answer: "These are likely CSS custom properties (variables) from a theming system (like DaisyUI) that define primary and success colors in HSL format, ensuring the charts match the overall theme of the application."
  },
  {
    question: "What is the role of the 'Tooltip' and 'Legend' in the charts?",
    answer: "The 'Tooltip' provides detailed information when a user hovers over a data point, and the 'Legend' helps users understand what each bar or line in the chart represents, improving data interpretation."
  },
  {
    question: "How does the 'step' attribute for number inputs improve user experience?",
    answer: "The 'step' attribute defines the legal number intervals for an input field. For example, 'step=\"0.01\"' allows users to input precise decimal values, which is crucial for engineering calculations."
  },
  {
    question: "What is the significance of the 'card bg-base-100' classes?",
    answer: "These classes are likely from DaisyUI, styling elements as 'cards' with a background color defined by the 'base-100' theme variable, providing a clean and structured layout for sections of the tool."
  },
  {
    question: "How does the 'flex flex-col lg:flex-row' class contribute to responsiveness?",
    answer: "This Tailwind CSS class makes the layout a vertical column by default ('flex-col') but switches to a horizontal row ('flex-row') on large screens ('lg:'), ensuring the tool adapts well to different screen sizes."
  },
  {
    question: "What is the purpose of the 'divider' component in the results summary?",
    answer: "A 'divider' is a UI element used to visually separate content, making the results summary more organized and easier to read by breaking up different pieces of information."
  },
  {
    question: "Why is input validation important in this calculator?",
    answer: "Input validation ensures that users enter appropriate values (e.g., positive numbers), preventing errors in calculations and providing helpful feedback to the user."
  },
  {
    question: "How does the 'clearAll' function enhance usability?",
    answer: "The 'clearAll' function allows users to quickly reset all input fields and calculated results, facilitating new calculations and improving the overall user experience."
  },
  {
    question: "What is the benefit of using 'useState' and 'useMemo' hooks in React?",
    answer: "'useState' manages the component's state (inputs, results), allowing for dynamic updates. 'useMemo' optimizes performance by memoizing (caching) chart data, preventing unnecessary re-calculations on re-renders."
  },
  {
    question: "How does the 'showAbout' state variable control the 'About' section?",
    answer: "The 'showAbout' state variable is a boolean that toggles the visibility of the 'About this tool' section, allowing users to expand or collapse it as needed, improving UI cleanliness."
  },
  {
    question: "What is the purpose of the 'tabs tabs-boxed' component for charts?",
    answer: "This DaisyUI component creates a tabbed interface, allowing users to switch between different chart views (e.g., 'Flow Rate' and 'Channel Geometry') without cluttering the display."
  },
  {
    question: "Why is 'toFixed(2)' used for displaying results?",
    answer: "'toFixed(2)' formats numerical results to two decimal places, ensuring consistency and readability, especially for engineering calculations where precision is important."
  },
  {
    question: "What is the role of the 'placeholder' attribute in input fields?",
    answer: "The 'placeholder' attribute provides a hint to the user about what kind of information is expected in an input field (e.g., 'e.g., 2'), improving usability."
  },
  {
    question: "How does the 'label-text-alt' class enhance input descriptions?",
    answer: "This class (likely from DaisyUI) styles alternative or secondary label text, providing additional context or instructions for input fields in a visually distinct manner."
  },
  {
    question: "What is the significance of the 'btn btn-primary' class for the calculate button?",
    answer: "'btn btn-primary' styles the button as a primary action button using DaisyUI's theming, making it visually prominent and indicating its main function."
  },
  {
    question: "How does the 'error' state variable provide user feedback?",
    answer: "The 'error' state variable stores error messages, which are then displayed to the user (e.g., 'text-error' class) when input validation fails, guiding them to correct their entries."
  },
  {
    question: "What is the purpose of the 'space-y-4' class in the main container?",
    answer: "This Tailwind CSS utility class adds vertical spacing between child elements, creating a clean and organized layout with appropriate visual separation."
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
    answer: "The 'Label' component provides a descriptive title for the Y-axis, clarifying what the numerical values on that axis represent (e.g., 'Flow Rate (m³/s)')."
  },
  {
    question: "How does 'domain={['auto', 'auto']}' affect the Y-axis scale?",
    answer: "Setting the domain to 'auto' allows the Y-axis to automatically adjust its scale based on the minimum and maximum values of the data, ensuring all data points are visible."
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
    question: "What is the difference between 'flow rate' and 'velocity'?",
    answer: "Flow rate (discharge) is the volume of water passing a point per unit time, while velocity is the speed of the water at a given point. Flow rate is the product of average velocity and cross-sectional area."
  },
  {
    question: "How does the 'Cell' component in Recharts help with chart customization?",
    answer: "The 'Cell' component allows individual bars or segments in a chart to be styled differently, for example, by assigning different colors to represent different parameters like cross-sectional area, wetted perimeter, and hydraulic radius."
  },
  {
    question: "What is the significance of the 'placeholder' attribute in input fields?",
    answer: "The 'placeholder' attribute provides a hint to the user about what kind of information is expected in an input field (e.g., 'e.g., 0.03'), improving usability without being a default value."
  },
  {
    question: "Why is it important to specify 'step' for numerical inputs like channel slope and Manning's n?",
    answer: "Specifying 'step' allows users to increment or decrement values by a defined amount, which is crucial for precise inputs like small decimal values for slope and roughness coefficients, improving accuracy and user experience."
  },
  {
    question: "What is the role of the 'Legend' component in the charts?",
    answer: "The 'Legend' component helps users understand what each bar or line in the chart represents, especially when multiple data series are displayed, by providing labels and corresponding colors."
  },
  {
    question: "How does the 'activeChart' state variable control the displayed chart?",
    answer: "The 'activeChart' state variable determines which chart (e.g., 'flow' or 'geometry') is currently visible, allowing users to toggle between different visual representations of the results."
  },
  {
    question: "What is the purpose of the 'tabs tabs-boxed' styling for chart selection?",
    answer: "This DaisyUI styling creates a visually appealing and intuitive tab interface, making it easy for users to switch between different views of the calculated data."
  },
  {
    question: "How does the 'error' state variable provide feedback to the user?",
    answer: "The 'error' state variable stores and displays messages to the user when input validation fails or other issues occur, guiding them to correct their entries or understand calculation limitations."
  },
  {
    question: "What is the benefit of using 'useMemo' for chart data?",
    answer: "'useMemo' optimizes performance by memoizing (caching) the chart data arrays. This prevents the data from being re-calculated on every render if the dependencies (like 'isCalculated' or 'results') haven't changed, improving application responsiveness."
  },
  {
    question: "How does the 'showAbout' state variable enhance the user interface?",
    answer: "The 'showAbout' state variable allows the 'About this tool' section to be toggled open or closed, providing users with the option to view detailed information without cluttering the main interface when not needed."
  },
  {
    question: "What is the significance of the 'font-mono text-xs bg-base-200 p-2 rounded-md' styling for the Manning's Equation?",
    answer: "This styling makes the equation stand out as a code-like block, using a monospace font, small text size, a distinct background color, padding, and rounded corners, which is ideal for presenting formulas or technical details."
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
    question: "Why is it important to have a 'Clear All' button?",
    answer: "A 'Clear All' button enhances usability by allowing users to quickly reset all input fields and calculated results, facilitating new calculations and improving the overall user experience without manual clearing."
  },
  {
    question: "What is the purpose of the 'Label' component on the Y-axis of the geometry chart?",
    answer: "The 'Label' component provides a descriptive title for the Y-axis, clarifying that the values represent 'Value (m or m²)', which is important as the chart displays different geometric parameters with varying units."
  },
  {
    question: "How does the 'domain={[0, (dataMax: number) => dataMax * 1.2]}' affect the X-axis scale in the vertical bar chart?",
    answer: "This domain setting ensures that the X-axis starts at zero and extends slightly beyond the maximum data value (120% of dataMax), providing appropriate scaling and preventing bars from being cut off."
  },
  {
    question: "What is the significance of the 'text-primary', 'text-accent', 'text-secondary', and 'text-info' classes for results?",
    answer: "These DaisyUI classes apply different theme-defined colors to the results, visually distinguishing each calculated parameter (Flow Rate, Area, Perimeter, Hydraulic Radius) and making the summary easier to read."
  },
  {
    question: "How does the 'shadow-xs' class contribute to the visual design of the result cards?",
    answer: "The 'shadow-xs' class adds a subtle, extra-small shadow to the result cards, giving them a slight depth effect and making them stand out from the background without being overly prominent."
  },
  {
    question: "What is the role of the 'h-72 mt-4' classes for the chart container?",
    answer: "These Tailwind CSS classes set a fixed height of 72 units (e.g., 18rem or 288px) for the chart container and add a top margin of 4 units, ensuring the charts have sufficient space and are well-separated from preceding elements."
  },
  {
    question: "Why is it important to have a clear error message for invalid inputs?",
    answer: "Clear error messages (e.g., 'All input values must be positive numbers.') guide the user on how to correct their input, improving the usability and robustness of the calculator."
  },
  {
    question: "How does the 'isCalculated' state variable control the display of results and charts?",
    answer: "The 'isCalculated' boolean state variable acts as a flag. Results and charts are only rendered when 'isCalculated' is true, ensuring they are shown only after a successful calculation, providing a cleaner initial UI."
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
    question: "What is the significance of the 'list-disc list-inside text-xs bg-base-200 p-2 rounded-md' styling for the Manning's Equation variables?",
    answer: "This styling presents the variable definitions as a bulleted list, with a small font size, a distinct background, padding, and rounded corners, making the technical details clear and easy to read within the 'About' section."
  },
  {
    question: "How does the 'card-body' class contribute to the internal spacing of the cards?",
    answer: "The 'card-body' class (from DaisyUI) typically applies internal padding to the content area of a card, ensuring that the text and elements within the card are not too close to the edges, providing a clean and readable layout."
  }
];