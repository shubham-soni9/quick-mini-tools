import React from 'react';

const HookesLawCalculatorAbout: React.FC = () => (
  <div className="prose max-w-none">
    <h3>About Hooke's Law Calculator</h3>
    <p>
      This tool calculates the force, spring constant, or displacement for a spring system using Hooke's Law (F = -kx). It also computes the elastic potential energy stored in the spring. Use this calculator to explore the relationship between force, displacement, and spring stiffness in elastic systems.
    </p>
    <ul>
      <li><strong>Force (F):</strong> The restoring force exerted by the spring (in Newtons).</li>
      <li><strong>Spring Constant (k):</strong> A measure of the spring's stiffness (in N/m).</li>
      <li><strong>Displacement (x):</strong> The distance the spring is stretched or compressed from equilibrium (in meters).</li>
    </ul>
    <p>
      The calculator also visualizes force and potential energy as a function of displacement using interactive charts.
    </p>
  </div>
);

export default HookesLawCalculatorAbout;
