import React from 'react';

const NewtonsSecondLawCalculatorAbout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Newton's Second Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Understanding the fundamental relationship between force, mass, and acceleration
          </p>
        </div>

        <div className="space-y-8">
          {/* What is Newton's Second Law */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-blue-600 mb-4">
                <span className="text-3xl">⚖️</span> What is Newton's Second Law?
              </h2>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">
                  Newton's Second Law of Motion is one of the most fundamental principles in physics, 
                  describing the relationship between the forces acting on an object and the resulting motion.
                </p>
                
                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500 mb-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">The Mathematical Statement</h3>
                  <p className="text-2xl font-mono text-blue-800 mb-2">F = ma</p>
                  <p className="text-blue-700">
                    Where F is the net force, m is the mass, and a is the acceleration
                  </p>
                </div>

                <p className="text-gray-700">
                  This law tells us that the acceleration of an object is directly proportional to the 
                  net force acting on it and inversely proportional to its mass. In other words, 
                  the more force you apply, the more acceleration you get, but the more mass an object has, 
                  the less it accelerates for the same force.
                </p>
              </div>
            </div>
          </div>

          {/* Key Concepts */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-green-600 mb-4">
                <span className="text-3xl">🔑</span> Key Concepts
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-green-700 mb-3">Net Force</h3>
                  <p className="text-gray-700 mb-3">
                    The vector sum of all forces acting on an object. If multiple forces act on an object, 
                    we need to add them up (considering direction) to find the net force.
                  </p>
                  <div className="bg-green-50 p-3 rounded">
                    <p className="text-sm text-green-800">
                      <strong>Example:</strong> If you push a box with 10N to the right and friction 
                      pushes back with 3N to the left, the net force is 7N to the right.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-700 mb-3">Mass vs Weight</h3>
                  <p className="text-gray-700 mb-3">
                    Mass is a measure of how much matter an object contains and its resistance to acceleration. 
                    Weight is the force of gravity acting on that mass.
                  </p>
                  <div className="bg-green-50 p-3 rounded">
                    <p className="text-sm text-green-800">
                      <strong>Formula:</strong> Weight = mass × gravitational acceleration (g ≈ 9.8 m/s²)
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-700 mb-3">Acceleration</h3>
                  <p className="text-gray-700 mb-3">
                    The rate at which an object's velocity changes over time. It can be positive (speeding up), 
                    negative (slowing down), or zero (constant velocity).
                  </p>
                  <div className="bg-green-50 p-3 rounded">
                    <p className="text-sm text-green-800">
                      <strong>Units:</strong> meters per second squared (m/s²)
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-700 mb-3">Direction Matters</h3>
                  <p className="text-gray-700 mb-3">
                    Force and acceleration are vector quantities, meaning they have both magnitude and direction. 
                    The acceleration always points in the same direction as the net force.
                  </p>
                  <div className="bg-green-50 p-3 rounded">
                    <p className="text-sm text-green-800">
                      <strong>Important:</strong> When forces cancel out, acceleration is zero (Newton's First Law).
                    </p>
                  </div>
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
                  <h3 className="font-semibold text-purple-800 mb-2">🚗 Vehicle Safety</h3>
                  <p className="text-sm text-purple-700">
                    Engineers use Newton's Second Law to design safer cars, calculate braking distances, 
                    and understand crash dynamics.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🏀 Sports Physics</h3>
                  <p className="text-sm text-purple-700">
                    Athletes and coaches use this law to optimize performance, from throwing a ball 
                    to running mechanics.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🚀 Space Exploration</h3>
                  <p className="text-sm text-purple-700">
                    Rocket scientists calculate thrust requirements and fuel consumption using this fundamental law.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">⚡ Electrical Engineering</h3>
                  <p className="text-sm text-purple-700">
                    The law applies to electrical systems where current flow creates magnetic forces.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🏗️ Construction</h3>
                  <p className="text-sm text-purple-700">
                    Structural engineers use it to calculate loads and ensure buildings can withstand forces.
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">🎯 Robotics</h3>
                  <p className="text-sm text-purple-700">
                    Robot designers use this law to program precise movements and calculate motor requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Common Examples */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-orange-600 mb-4">
                <span className="text-3xl">💡</span> Common Examples
              </h2>
              
              <div className="space-y-4">
                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Pushing a Shopping Cart</h3>
                  <p className="text-orange-700 text-sm">
                    When you push a cart with 20N of force and it has a mass of 10kg, 
                    the acceleration is 2 m/s² (a = F/m = 20/10).
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Car Braking</h3>
                  <p className="text-orange-700 text-sm">
                    A 1000kg car experiencing 5000N of braking force decelerates at 5 m/s² 
                    (a = F/m = 5000/1000).
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Rocket Launch</h3>
                  <p className="text-orange-700 text-sm">
                    A rocket with 100,000N of thrust and 10,000kg mass accelerates at 10 m/s² 
                    (a = F/m = 100000/10000).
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
                    <li><strong>Force Calculation:</strong> Find the force needed for a given mass and acceleration</li>
                    <li><strong>Mass Calculation:</strong> Determine the mass from force and acceleration</li>
                    <li><strong>Acceleration Calculation:</strong> Calculate acceleration from force and mass</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-teal-700 mb-3">Visual Analysis</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Force vs Mass Chart:</strong> See how force changes with mass at constant acceleration</li>
                    <li><strong>Force vs Acceleration Chart:</strong> Visualize the relationship between force and acceleration</li>
                    <li><strong>Real-time Updates:</strong> Charts update automatically as you change inputs</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Tips for Use */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-indigo-600 mb-4">
                <span className="text-3xl">💡</span> Tips for Using the Calculator
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-indigo-700 mb-3">Input Guidelines</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Use positive values for all inputs</li>
                    <li>Mass should be in kilograms (kg)</li>
                    <li>Force should be in newtons (N)</li>
                    <li>Acceleration should be in m/s²</li>
                    <li>Consider the direction of forces in real problems</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-indigo-700 mb-3">Understanding Results</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Check that your results make physical sense</li>
                    <li>Use the charts to understand relationships</li>
                    <li>Remember that net force determines acceleration</li>
                    <li>Consider units when interpreting results</li>
                    <li>Use the physics explanation for deeper understanding</li>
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

export default NewtonsSecondLawCalculatorAbout; 