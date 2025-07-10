import React from 'react';

const OhmsLawCalculatorAbout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Ohm's Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Understanding the fundamental relationship between voltage, current, and resistance in electrical circuits
          </p>
        </div>

        <div className="space-y-8">
          {/* What is Ohm's Law */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-red-600 mb-4">
                <span className="text-3xl">⚡</span> What is Ohm's Law?
              </h2>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">
                  Ohm's Law is a fundamental principle in electrical engineering and physics that describes 
                  the relationship between voltage, current, and resistance in electrical circuits. It was 
                  discovered by German physicist Georg Simon Ohm in 1827.
                </p>
                
                <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500 mb-6">
                  <h3 className="text-xl font-semibold text-red-800 mb-3">The Mathematical Statement</h3>
                  <p className="text-2xl font-mono text-red-800 mb-2">V = IR</p>
                  <p className="text-red-700">
                    Where V is voltage (volts), I is current (amperes), and R is resistance (ohms)
                  </p>
                </div>

                <p className="text-gray-700">
                  This law states that the current through a conductor between two points is directly 
                  proportional to the voltage across the two points, and inversely proportional to the resistance. 
                  It applies to ohmic materials where the resistance remains constant regardless of the applied voltage.
                </p>
              </div>
            </div>
          </div>

          {/* Key Concepts */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-blue-600 mb-4">
                <span className="text-3xl">🔑</span> Key Concepts
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Voltage (V)</h3>
                  <p className="text-gray-700 mb-3">
                    Voltage is the electrical potential difference between two points. It's like the 
                    "pressure" that pushes electrical charge through a circuit.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Units:</strong> Volts (V), named after Alessandro Volta
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Current (I)</h3>
                  <p className="text-gray-700 mb-3">
                    Current is the rate of flow of electrical charge through a conductor. It's like the 
                    "flow rate" of electricity.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Units:</strong> Amperes (A), named after André-Marie Ampère
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Resistance (R)</h3>
                  <p className="text-gray-700 mb-3">
                    Resistance is the opposition to the flow of electrical current. It's like "friction" 
                    that slows down the flow of electricity.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Units:</strong> Ohms (Ω), named after Georg Simon Ohm
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Power (P)</h3>
                  <p className="text-gray-700 mb-3">
                    Power is the rate at which electrical energy is transferred. It's the product of 
                    voltage and current.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Units:</strong> Watts (W), named after James Watt
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Power Relationships */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-green-600 mb-4">
                <span className="text-3xl">⚡</span> Power Relationships
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800 mb-2">P = VI</h3>
                  <p className="text-green-700 text-sm">
                    Power equals voltage times current. This is the most fundamental power equation.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800 mb-2">P = I²R</h3>
                  <p className="text-green-700 text-sm">
                    Power equals current squared times resistance. Useful when you know current and resistance.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800 mb-2">P = V²/R</h3>
                  <p className="text-green-700 text-sm">
                    Power equals voltage squared divided by resistance. Useful when you know voltage and resistance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-purple-600 mb-4">
                <span className="text-3xl">🚀</span> Real-World Applications
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">⚡ Electronics Design</h3>
                  <p className="text-sm text-purple-700">
                    Designing circuits, calculating component values, and ensuring proper operation.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🔌 Electrical Engineering</h3>
                  <p className="text-sm text-purple-700">
                    Power distribution, motor control, and electrical system analysis.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">📱 Consumer Electronics</h3>
                  <p className="text-sm text-purple-700">
                    Battery life calculations, power consumption analysis, and device optimization.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🏠 Home Electrical</h3>
                  <p className="text-sm text-purple-700">
                    Circuit breaker sizing, wire gauge selection, and appliance power requirements.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🚗 Automotive</h3>
                  <p className="text-sm text-purple-700">
                    Battery systems, starter motors, and electrical accessory design.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🔬 Scientific Research</h3>
                  <p className="text-sm text-purple-700">
                    Laboratory equipment, sensors, and experimental apparatus design.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Calculator Features */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-teal-600 mb-4">
                <span className="text-3xl">🛠️</span> Calculator Features
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-teal-700 mb-3">Multiple Calculation Modes</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Voltage Calculation:</strong> Find voltage from current and resistance</li>
                    <li><strong>Current Calculation:</strong> Find current from voltage and resistance</li>
                    <li><strong>Resistance Calculation:</strong> Find resistance from voltage and current</li>
                    <li><strong>Power Calculation:</strong> Find power from voltage and current</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-teal-700 mb-3">Advanced Analysis</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Visual Charts:</strong> Current vs voltage and resistance relationships</li>
                    <li><strong>Power Analysis:</strong> Automatic power calculation and rating</li>
                    <li><strong>Common Examples:</strong> Pre-set circuit configurations</li>
                    <li><strong>Real-time Updates:</strong> Results update as you change inputs</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Examples and Demonstrations */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-orange-600 mb-4">
                <span className="text-3xl">💡</span> Examples and Demonstrations
              </h2>
              
              <div className="space-y-4">
                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">LED Circuit (5V, 500mA)</h3>
                  <p className="text-orange-700 text-sm">
                    Voltage = 5V, Current = 0.5A, Resistance = 10Ω, Power = 2.5W
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Car Battery Circuit (12V, 2A)</h3>
                  <p className="text-orange-700 text-sm">
                    Voltage = 12V, Current = 2A, Resistance = 6Ω, Power = 24W
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Household Appliance (120V, 10A)</h3>
                  <p className="text-orange-700 text-sm">
                    Voltage = 120V, Current = 10A, Resistance = 12Ω, Power = 1200W
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Limitations and Considerations */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-red-600 mb-4">
                <span className="text-3xl">⚠️</span> Limitations and Considerations
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                  <h3 className="font-semibold text-red-800 mb-2">Non-Ohmic Materials</h3>
                  <p className="text-red-700 text-sm">
                    Some materials (diodes, transistors) don't follow Ohm's Law. Their resistance changes with voltage or current.
                  </p>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                  <h3 className="font-semibold text-red-800 mb-2">Temperature Effects</h3>
                  <p className="text-red-700 text-sm">
                    Resistance can change with temperature. Most materials have temperature coefficients.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800 mb-2">Linear Region</h3>
                  <p className="text-green-700 text-sm">
                    Ohm's Law applies in the linear region where resistance is constant.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800 mb-2">DC Circuits</h3>
                  <p className="text-green-700 text-sm">
                    The basic form applies to DC circuits. AC circuits require additional considerations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tips for Understanding */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-indigo-600 mb-4">
                <span className="text-3xl">💡</span> Tips for Understanding
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-indigo-700 mb-3">Visualize the Relationships</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Think of voltage as electrical "pressure"</li>
                    <li>Think of current as electrical "flow"</li>
                    <li>Think of resistance as electrical "friction"</li>
                    <li>Use the charts to see relationships</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-indigo-700 mb-3">Practical Applications</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Observe household electrical devices</li>
                    <li>Notice power ratings on appliances</li>
                    <li>Think about battery life and power consumption</li>
                    <li>Consider circuit design principles</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OhmsLawCalculatorAbout; 