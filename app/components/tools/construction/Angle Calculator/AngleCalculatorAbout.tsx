import React from "react";

const AngleCalculatorAbout = () => {
  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <div className="prose max-w-none">
          <h2 className="text-2xl font-bold mb-4">About the Angle Calculator</h2>
          <p>
            Welcome to the Angle Calculator, a precision tool designed for professionals and DIY enthusiasts in the construction industry. In construction, accuracy is paramount. A slight error in an angle can lead to significant structural problems, material wastage, and safety hazards. This calculator is engineered to provide quick and reliable angle calculations for a variety of construction scenarios, ensuring your projects are built to specification.
          </p>
          <p>
            Whether you are framing a roof, cutting crown molding, or laying out a foundation, understanding and calculating angles is a fundamental skill. This tool simplifies complex trigonometric calculations, making it accessible to everyone, regardless of their mathematical expertise. Our goal is to empower you to work with confidence, knowing that your angular measurements are correct.
          </p>
          
          <h3 className="text-xl font-semibold mt-6 mb-2">How to Use the Angle Calculator</h3>
          <p>
            This Angle Calculator is designed with user-friendliness in mind. It can solve for unknown angles in a triangle given the lengths of the three sides. Here’s how to use it:
          </p>
          <ol className="list-decimal list-inside space-y-2">
            <li><strong>Enter Side Lengths:</strong> Input the lengths of the three sides of the triangle (Side A, Side B, and Side C) into the designated fields.</li>
            <li><strong>Calculate:</strong> Click the "Calculate Angles" button. The calculator will use the Law of Cosines to determine the three internal angles of the triangle.</li>
            <li><strong>Review Results:</strong> The calculated angles (Angle A, Angle B, and Angle C) will be displayed in degrees. A bar chart also provides a visual representation of the angles.</li>
          </ol>

          <h3 className="text-xl font-semibold mt-6 mb-2">The Mathematics Behind the Calculator: The Law of Cosines</h3>
          <p>
            The core of this calculator is the Law of Cosines, a fundamental theorem in trigonometry. The Law of Cosines relates the lengths of the sides of a triangle to the cosine of one of its angles. For a triangle with sides a, b, and c, and angles A, B, and C opposite those sides, the formulas are:
          </p>
          <ul className="list-disc list-inside space-y-2 font-mono bg-base-200 p-4 rounded-md">
            <li>a² = b² + c² - 2bc * cos(A)</li>
            <li>b² = a² + c² - 2ac * cos(B)</li>
            <li>c² = a² + b² - 2ab * cos(C)</li>
          </ul>
          <p>
            To find the angles when all three side lengths are known, we can rearrange these formulas:
          </p>
           <ul className="list-disc list-inside space-y-2 font-mono bg-base-200 p-4 rounded-md">
            <li>A = arccos((b² + c² - a²) / 2bc)</li>
            <li>B = arccos((a² + c² - b²) / 2ac)</li>
            <li>C = arccos((a² + b² - c²) / 2ab)</li>
          </ul>
          <p>
            This calculator performs these computations instantly, saving you time and eliminating the risk of manual calculation errors.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-2">Applications in Construction</h3>
          <p>
            Angle calculations are ubiquitous in construction. Here are some common applications where this tool can be invaluable:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Roof Framing:</strong> Calculating the angles for rafters, especially for complex hip and valley roofs, is critical for a stable and well-formed roof structure. The angle of the roof pitch determines the slope and overall look of the roof.</li>
            <li><strong>Stair Construction:</strong> The angle of the staircase (the stringer) must be consistent and meet building codes for safety and comfort. This involves calculating the rise and run to determine the correct angle.</li>
            <li><strong>Miter and Bevel Cuts:</strong> For finish carpentry, such as installing crown molding or baseboards, precise miter (angled) and bevel (tilted) cuts are necessary for seamless joints, especially in corners that are not perfectly 90 degrees.</li>
            <li><strong>Foundation Layout:</strong> When laying out a foundation, ensuring that corners are square (90 degrees) is essential. The 3-4-5 method, a practical application of the Pythagorean theorem for a right-angled triangle, is a common way to verify squareness.</li>
            <li><strong>Plumbing and Pipefitting:</strong> Plumbers often need to calculate angles for pipe offsets and fittings to ensure proper drainage and connection.</li>
            <li><strong>Site Layout and Grading:</strong> Determining the slope of the land for proper drainage or for creating ramps and accessible pathways involves angle calculations.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">Understanding Different Types of Angles in Construction</h3>
          <p>
            A solid understanding of different types of angles is beneficial for any construction project.
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Right Angle (90°):</strong> The most common angle in construction, forming the basis of square and rectangular structures.</li>
            <li><strong>Acute Angle (less than 90°):</strong> Often found in triangular structures, braces, and decorative elements.</li>
            <li><strong>Obtuse Angle (greater than 90°):</strong> Occurs in non-standard room layouts and complex roof designs.</li>
            <li><strong>Complementary Angles:</strong> Two angles that add up to 90°.</li>
            <li><strong>Supplementary Angles:</strong> Two angles that add up to 180°.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">Tools for Measuring Angles in the Field</h3>
          <p>
            While this calculator is essential for planning, you will need physical tools to measure and transfer these angles on the job site.
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Speed Square (Rafter Square):</strong> A triangular-shaped tool that is indispensable for carpenters. It can be used to mark 90-degree and 45-degree angles, and it has markings for other common angles and roof pitches.</li>
            <li><strong>Combination Square:</strong> A versatile tool with a sliding ruler and a head that can be adjusted to measure 90-degree and 45-degree angles.</li>
            <li><strong>Protractor:</strong> A semicircular tool for measuring and marking angles from 0 to 180 degrees. Digital protractors offer higher precision.</li>
            <li><strong>Miter Saw:</strong> A power tool that allows for precise angled cuts. Most miter saws can be adjusted to cut a wide range of angles.</li>
            <li><strong>Level:</strong> Used to determine horizontal (level) and vertical (plumb) lines. Digital levels can also display the angle of a surface in degrees.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">The Importance of Accuracy and Precision</h3>
          <p>
            In construction, the saying "measure twice, cut once" underscores the importance of accuracy. An error of just one degree can have a cascading effect on the entire project. For example, in a 10-foot long wall, a 1-degree error in the angle at the base will result in the top of the wall being off by over 2 inches. This can create problems with fitting drywall, windows, and doors, and can compromise the structural integrity of the building.
          </p>
          <p>
            This Angle Calculator helps to minimize the risk of such errors by providing a reliable and easy-to-use method for determining angles before you make a single cut. By using this tool in conjunction with quality measuring instruments, you can ensure that your work is precise and professional.
          </p>
          <p>
            Thank you for using the Angle Calculator. We are committed to providing tools that make your construction projects easier, more efficient, and more accurate. We hope this calculator becomes an essential part of your toolkit.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AngleCalculatorAbout;
