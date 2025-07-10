import React from 'react';

const CoulombsLawCalculatorAbout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Coulomb's Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Understanding electrostatic forces and their fundamental role in electromagnetism
          </p>
        </div>

        <div className="space-y-8">
          {/* What is Coulomb's Law */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-yellow-600 mb-4">
                <span className="text-3xl">⚡</span> What is Coulomb's Law?
              </h2>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">
                  Coulomb's Law is a fundamental principle in physics that describes the electrostatic force 
                  between two charged particles. It was discovered by French physicist Charles-Augustin de Coulomb 
                  in the 1780s and is one of the most important laws in electromagnetism.
                </p>
                
                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500 mb-6">
                  <h3 className="text-xl font-semibold text-yellow-800 mb-3">The Mathematical Statement</h3>
                  <p className="text-2xl font-mono text-yellow-800 mb-2">F = k|q₁q₂|/r²</p>
                  <p className="text-yellow-700">
                    Where F is the electrostatic force, k is Coulomb's constant (8.99×10⁹ N⋅m²/C²), 
                    q₁ and q₂ are the charges, and r is the distance between them
                  </p>
                </div>

                <p className="text-gray-700">
                  This law tells us that the electrostatic force between two charged particles is directly 
                  proportional to the product of their charges and inversely proportional to the square of 
                  the distance between them. It follows an inverse square law, similar to Newton's law of gravitation.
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
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Charge Types</h3>
                  <p className="text-gray-700 mb-3">
                    There are two types of electric charge: positive and negative. Like charges repel each other, 
                    while opposite charges attract each other.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Rule:</strong> Positive + Positive = Repulsion, Negative + Negative = Repulsion, Positive + Negative = Attraction
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Inverse Square Law</h3>
                  <p className="text-gray-700 mb-3">
                    The force decreases with the square of the distance. If you double the distance, 
                    the force becomes one-fourth as strong.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Example:</strong> At 2m distance, force = F/4; at 3m distance, force = F/9
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Coulomb's Constant</h3>
                  <p className="text-gray-700 mb-3">
                    The constant k = 8.99×10⁹ N⋅m²/C² relates the units and ensures the law works 
                    in the SI system of units.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Units:</strong> k has units of N⋅m²/C² to make the equation dimensionally correct
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Superposition Principle</h3>
                  <p className="text-gray-700 mb-3">
                    When multiple charges are present, the total force on any charge is the vector sum 
                    of the individual forces from each other charge.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Vector Addition:</strong> Forces add as vectors, considering both magnitude and direction
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Charge and Units */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-green-600 mb-4">
                <span className="text-3xl">🔋</span> Electric Charge and Units
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-green-700 mb-3">Charge Units</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Coulomb (C):</strong> The SI unit of electric charge</li>
                    <li><strong>Elementary Charge (e):</strong> 1.602×10⁻¹⁹ C, the charge of a proton or electron</li>
                    <li><strong>Microcoulomb (μC):</strong> 10⁻⁶ C, commonly used in practical applications</li>
                    <li><strong>Nanocoulomb (nC):</strong> 10⁻⁹ C, used for small charge measurements</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-700 mb-3">Charge Conservation</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Conservation Law:</strong> Total charge in an isolated system is constant</li>
                    <li><strong>Charge Transfer:</strong> Charge can move between objects but cannot be created or destroyed</li>
                    <li><strong>Quantization:</strong> Charge comes in discrete units of the elementary charge</li>
                    <li><strong>Neutral Objects:</strong> Contain equal amounts of positive and negative charge</li>
                  </ul>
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
                  <h3 className="font-semibold text-purple-800 mb-2">⚡ Electronics</h3>
                  <p className="text-sm text-purple-700">
                    Understanding charge interactions in circuits, capacitors, and semiconductor devices.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🧲 Electromagnetism</h3>
                  <p className="text-sm text-purple-700">
                    Foundation for understanding electric fields, magnetic fields, and electromagnetic waves.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🔬 Atomic Physics</h3>
                  <p className="text-sm text-purple-700">
                    Explains electron-proton interactions, atomic structure, and chemical bonding.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">⚡ Electrostatics</h3>
                  <p className="text-sm text-purple-700">
                    Understanding static electricity, lightning, and electrostatic phenomena.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🔋 Batteries</h3>
                  <p className="text-sm text-purple-700">
                    Charge separation and storage in batteries and capacitors.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🌩️ Lightning</h3>
                  <p className="text-sm text-purple-700">
                    Charge separation in clouds and discharge through lightning strikes.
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
                  <h3 className="text-lg font-semibold text-teal-700 mb-3">Force Analysis</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Charge Input:</strong> Enter charges in coulombs with automatic unit conversion</li>
                    <li><strong>Distance Input:</strong> Set separation distance in meters</li>
                    <li><strong>Force Calculation:</strong> Automatic calculation of electrostatic force</li>
                    <li><strong>Direction Display:</strong> Shows whether force is attractive or repulsive</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-teal-700 mb-3">Advanced Analysis</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Electric Field:</strong> Calculate electric field strength at a point</li>
                    <li><strong>Potential Energy:</strong> Determine electrostatic potential energy</li>
                    <li><strong>Visual Charts:</strong> Force vs distance and force vs charge relationships</li>
                    <li><strong>Common Examples:</strong> Pre-set charge configurations for quick analysis</li>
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
                  <h3 className="font-semibold text-orange-800 mb-2">Two 1μC Charges, 10cm Apart</h3>
                  <p className="text-orange-700 text-sm">
                    Force = (8.99×10⁹ × 1×10⁻⁶ × 1×10⁻⁶) / (0.1)² = 0.899 N (repulsive)
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Electron and Proton in Hydrogen Atom</h3>
                  <p className="text-orange-700 text-sm">
                    Force = (8.99×10⁹ × 1.602×10⁻¹⁹ × 1.602×10⁻¹⁹) / (5.29×10⁻¹¹)² = 8.23×10⁻⁸ N (attractive)
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Two 1mC Charges, 1m Apart</h3>
                  <p className="text-orange-700 text-sm">
                    Force = (8.99×10⁹ × 1×10⁻³ × 1×10⁻³) / (1)² = 8,990 N (repulsive)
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
                  <h3 className="text-lg font-semibold text-indigo-700 mb-3">Visualize the Forces</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Draw force vectors for each charge</li>
                    <li>Remember like charges repel, unlike attract</li>
                    <li>Consider the inverse square relationship</li>
                    <li>Use superposition for multiple charges</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-indigo-700 mb-3">Practical Applications</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Observe static electricity effects</li>
                    <li>Notice charge interactions in daily life</li>
                    <li>Think about electronic devices</li>
                    <li>Consider atomic and molecular interactions</li>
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

export default CoulombsLawCalculatorAbout; 