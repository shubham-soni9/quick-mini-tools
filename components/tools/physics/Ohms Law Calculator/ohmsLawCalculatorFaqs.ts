export const ohmsLawCalculatorFAQs = [
  {
    question: "What is Ohm's Law?",
    answer: "Ohm's Law states that the current through a conductor between two points is directly proportional to the voltage across the two points, and inversely proportional to the resistance. Mathematically: V = IR, where V is voltage (volts), I is current (amperes), and R is resistance (ohms)."
  },
  {
    question: "How do I use this calculator?",
    answer: "Choose your calculation method (voltage, current, resistance, or power), enter the known values in the appropriate fields, and the calculator will automatically compute the unknown quantity. The charts will update in real-time to show the relationships between the variables."
  },
  {
    question: "What units should I use?",
    answer: "Use SI units: voltage in volts (V), current in amperes (A), resistance in ohms (Ω), and power in watts (W). The calculator will automatically handle the calculations and display results in these units."
  },
  {
    question: "What's the difference between voltage, current, and resistance?",
    answer: "Voltage is the electrical potential difference (like pressure), current is the flow of electrical charge (like flow rate), and resistance is the opposition to current flow (like friction). Voltage pushes current through resistance."
  },
  {
    question: "How do I calculate power?",
    answer: "Power can be calculated using three formulas: P = VI (power = voltage × current), P = I²R (power = current squared × resistance), or P = V²/R (power = voltage squared ÷ resistance). The calculator shows all three methods."
  },
  {
    question: "What is the relationship between voltage and current?",
    answer: "For ohmic materials, voltage and current have a linear relationship. If you double the voltage, the current doubles (assuming resistance stays constant). This is shown as a straight line on the V-I chart."
  },
  {
    question: "How does resistance affect current?",
    answer: "Resistance and current have an inverse relationship. If you increase resistance, current decreases (assuming voltage stays constant). This is why higher resistance means less current flow."
  },
  {
    question: "What are some real-world examples?",
    answer: "Common examples include: LED circuits (5V, 500mA), car battery systems (12V, 2A), household appliances (120V, 10A), microcontroller circuits (3.3V, 100mA), and European household systems (220V, 5A)."
  },
  {
    question: "When does Ohm's Law not apply?",
    answer: "Ohm's Law doesn't apply to non-ohmic materials like diodes, transistors, and some semiconductors where resistance changes with voltage or current. It also doesn't apply at very high frequencies or with temperature variations."
  },
  {
    question: "How do I interpret the charts?",
    answer: "The Current vs Voltage chart shows a straight line (for ohmic materials) indicating direct proportionality. The Current vs Resistance chart shows a curve indicating inverse proportionality. The Power vs Current chart shows how power changes with current."
  },
  {
    question: "What is the power rating shown in the results?",
    answer: "The power rating categorizes the circuit: Low Power (<1W), Medium Power (1-10W), High Power (10-100W), or Very High Power (>100W). This helps you understand the energy requirements of your circuit."
  },
  {
    question: "Can I use this for AC circuits?",
    answer: "This calculator is designed for DC circuits. For AC circuits, you need to consider impedance, phase relationships, and frequency. The basic Ohm's Law principles still apply, but calculations become more complex."
  },
  {
    question: "What if I get very large or small results?",
    answer: "Check your input values and units. Very large currents might indicate low resistance or high voltage. Very small currents might indicate high resistance or low voltage. Make sure your values are realistic for your application."
  },
  {
    question: "How accurate are the calculations?",
    answer: "The calculations are mathematically accurate based on Ohm's Law. However, real-world applications may have additional factors like temperature effects, component tolerances, or non-ideal behavior that aren't accounted for in this simple model."
  },
  {
    question: "What's the difference between this and Kirchhoff's laws?",
    answer: "Ohm's Law describes the relationship between voltage, current, and resistance in a single component. Kirchhoff's laws (voltage and current laws) describe how voltages and currents behave in complete circuits with multiple components and junctions."
  }
]; 