import React from 'react';

const NewtonsThirdLawCalculatorAbout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Newton's Third Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Understanding action-reaction force pairs and their fundamental role in physics
          </p>
        </div>

        <div className="space-y-8">
          {/* What is Newton's Third Law */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-purple-600 mb-4">
                <span className="text-3xl">⚡</span> What is Newton's Third Law?
              </h2>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">
                  Newton's Third Law of Motion is a fundamental principle that describes how forces 
                  always occur in pairs. It states that for every action, there is an equal and opposite reaction.
                </p>
                
                <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-500 mb-6">
                  <h3 className="text-xl font-semibold text-purple-800 mb-3">The Mathematical Statement</h3>
                  <p className="text-2xl font-mono text-purple-800 mb-2">F₁₂ = -F₂₁</p>
                  <p className="text-purple-700">
                    Where F₁₂ is the force of object 1 on object 2, and F₂₁ is the force of object 2 on object 1
                  </p>
                </div>

                <p className="text-gray-700">
                  This law tells us that when one object exerts a force on a second object, the second object 
                  exerts an equal and opposite force on the first. These forces are always equal in magnitude, 
                  opposite in direction, and act on different objects simultaneously.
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
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Action-Reaction Pairs</h3>
                  <p className="text-gray-700 mb-3">
                    Forces never exist in isolation. Every force has a corresponding reaction force that is 
                    equal in magnitude but opposite in direction.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Example:</strong> When you push a wall, the wall pushes back on you with equal force.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Different Objects</h3>
                  <p className="text-gray-700 mb-3">
                    The action and reaction forces act on different objects, not the same object. 
                    This is why objects can accelerate even though forces are equal and opposite.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Important:</strong> Action force acts on object B, reaction force acts on object A.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">Simultaneous Forces</h3>
                  <p className="text-gray-700 mb-3">
                    Both forces in an action-reaction pair occur at exactly the same time. 
                    There's no delay between the action and the reaction.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Timing:</strong> The forces are instantaneous and simultaneous.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3">System Perspective</h3>
                  <p className="text-gray-700 mb-3">
                    When considering the entire system (both objects), the net force is zero. 
                    However, individual objects within the system can still accelerate.
                  </p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>Net Force:</strong> F_net = F₁₂ + F₂₁ = F₁₂ + (-F₁₂) = 0
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Common Misconceptions */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-red-600 mb-4">
                <span className="text-3xl">⚠️</span> Common Misconceptions
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                  <h3 className="font-semibold text-red-800 mb-2">❌ Forces Cancel Out</h3>
                  <p className="text-red-700 text-sm">
                    Many people think action and reaction forces cancel each other out, preventing motion. 
                    This is incorrect because the forces act on different objects.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800 mb-2">✅ Individual Acceleration</h3>
                  <p className="text-green-700 text-sm">
                    Each object can accelerate independently because the forces act on different objects. 
                    The net force on the system is zero, but individual objects can move.
                  </p>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                  <h3 className="font-semibold text-red-800 mb-2">❌ Cause and Effect</h3>
                  <p className="text-red-700 text-sm">
                    People often think one force causes the other. In reality, both forces occur simultaneously 
                    - neither is the cause of the other.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800 mb-2">✅ Simultaneous Forces</h3>
                  <p className="text-green-700 text-sm">
                    Both forces exist at the same instant. When you push on something, it pushes back immediately. 
                    There's no time delay between action and reaction.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Real-World Applications */}
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-green-600 mb-4">
                <span className="text-3xl">🚀</span> Real-World Applications
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🚀 Rocket Propulsion</h3>
                  <p className="text-sm text-green-700">
                    Rocket engines expel gas backward, and the gas pushes the rocket forward with equal force.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🏃 Walking and Running</h3>
                  <p className="text-sm text-green-700">
                    Your foot pushes backward on the ground, and the ground pushes forward on your foot.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🚗 Car Motion</h3>
                  <p className="text-sm text-green-700">
                    Car wheels push backward on the road, and the road pushes forward on the car.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🎾 Ball Sports</h3>
                  <p className="text-sm text-green-700">
                    When a ball hits a surface, the surface exerts an equal and opposite force on the ball.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🌊 Swimming</h3>
                  <p className="text-sm text-green-700">
                    Swimmers push water backward, and water pushes swimmers forward.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🪂 Parachuting</h3>
                  <p className="text-sm text-green-700">
                    Air resistance pushes up on the parachute, and the parachute pushes down on the air.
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
                    <li><strong>Action Force Input:</strong> Set the magnitude of the action force</li>
                    <li><strong>Automatic Reaction:</strong> Calculator shows equal and opposite reaction force</li>
                    <li><strong>System Analysis:</strong> Shows net force on the entire system</li>
                    <li><strong>Visual Comparison:</strong> Charts display action-reaction relationships</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-teal-700 mb-3">Motion Analysis</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Mass Parameters:</strong> Input masses of both objects</li>
                    <li><strong>Displacement Tracking:</strong> Shows how objects move over time</li>
                    <li><strong>Collision Analysis:</strong> Analyzes momentum in collisions</li>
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
                  <h3 className="font-semibold text-orange-800 mb-2">Person Pushing Wall</h3>
                  <p className="text-orange-700 text-sm">
                    When you push a wall with 100N, the wall pushes back with 100N. You don't move the wall 
                    because it's attached to the ground, but you can feel the reaction force.
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Rocket Launch</h3>
                  <p className="text-orange-700 text-sm">
                    A rocket engine exerts 1,000,000N on the exhaust gases, and the gases exert 1,000,000N 
                    back on the rocket, propelling it upward.
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-semibold text-orange-800 mb-2">Ball Bouncing</h3>
                  <p className="text-orange-700 text-sm">
                    When a ball hits the ground with 50N force, the ground exerts 50N back on the ball, 
                    causing it to bounce back up.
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
                    <li>Draw force diagrams for both objects</li>
                    <li>Use arrows to show force directions</li>
                    <li>Remember forces act on different objects</li>
                    <li>Consider the system as a whole</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-indigo-700 mb-3">Practical Applications</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Observe everyday interactions</li>
                    <li>Notice how you move through the world</li>
                    <li>Think about sports and motion</li>
                    <li>Consider transportation systems</li>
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

export default NewtonsThirdLawCalculatorAbout; 