export const suvatcalculatorFAQs = [
  // --- Section 1: Basic Concepts ---
  {
    question: "What is a SUVAT Calculator?",
    answer: "A SUVAT Calculator is a physics tool designed to solve problems of motion in a straight line with constant acceleration. It uses the five SUVAT equations of motion to find an unknown variable (s, u, v, a, or t) when at least three other variables are known. It is a fundamental tool for students studying kinematics."
  },
  {
    question: "What do the letters S, U, V, A, T stand for?",
    answer: "The letters in SUVAT are an acronym for the five variables used in the equations of motion: \n- **s**: displacement (the change in position, sometimes denoted as 'd' or 'Δx') \n- **u**: initial velocity (the velocity at the start, t=0) \n- **v**: final velocity (the velocity at the end of the time interval) \n- **a**: acceleration (the constant rate of change of velocity) \n- **t**: time (the duration of the motion)."
  },
  {
    question: "What is 'uniformly accelerated motion'?",
    answer: "Uniformly accelerated motion, also known as constant acceleration, is a type of motion where the velocity of an object changes by an equal amount in every equal time period. This means the acceleration 'a' is a constant value and does not change throughout the motion. The SUVAT equations are valid only for this type of motion."
  },
  {
    question: "What is kinematics?",
    answer: "Kinematics is the branch of classical mechanics that describes the motion of points, objects, and systems of objects without considering the forces that cause them to move. It focuses on variables like displacement, velocity, and acceleration. The SUVAT equations are a cornerstone of kinematics."
  },
  {
    question: "Who uses SUVAT equations?",
    answer: "SUVAT equations are widely used by physics and engineering students to solve introductory mechanics problems. Engineers use these principles for designing vehicles, machinery, and structures. Physicists use them as a foundation for understanding more complex motion, and even game developers use these concepts to create realistic object movement in simulations."
  },

  // --- Section 2: Using the Calculator ---
  {
    question: "How does the SUVAT Calculator work?",
    answer: "The calculator works by taking three known SUVAT variables as input from the user. It then systematically checks the five SUVAT equations to find one that contains the three known variables and the single unknown variable you wish to find. It then rearranges and solves this equation to provide the answer."
  },
  {
    question: "What information do I need to provide to the calculator?",
    answer: "To solve for one unknown variable, you must provide the values for any three of the other four variables. For example, to find the final velocity (v), you could provide the initial velocity (u), acceleration (a), and time (t)."
  },
  {
    question: "Can the calculator solve for any of the five variables?",
    answer: "Yes, provided you have any three other values, the calculator can solve for any of the five variables: displacement (s), initial velocity (u), final velocity (v), acceleration (a), or time (t). Some combinations might result in two possible solutions (e.g., for time in a quadratic equation), and the calculator will typically show both."
  },
  {
    question: "What are the standard units used in the calculator?",
    answer: "The standard SI (International System of Units) are recommended for consistency. These are: \n- Displacement (s): meters (m) \n- Velocity (u, v): meters per second (m/s) \n- Acceleration (a): meters per second squared (m/s²) \n- Time (t): seconds (s). \nUsing consistent units is crucial for obtaining a correct answer."
  },
  {
    question: "How do I interpret the results from the calculator?",
    answer: "The result will be a numerical value for the variable you wanted to find, in the corresponding SI unit. Pay attention to the sign (positive or negative) of the result, as this indicates direction relative to the coordinate system you defined when inputting your values."
  },

  // --- Section 3: The SUVAT Equations ---
  {
    question: "What are the five main SUVAT equations?",
    answer: "The five SUVAT equations are: \n1. v = u + at \n2. s = ut + ½at² \n3. v² = u² + 2as \n4. s = ½(u + v)t \n5. s = vt - ½at² \nEach equation omits one of the five variables, making them versatile for different problems."
  },
  {
    question: "How do I know which SUVAT equation to use?",
    answer: "Choose the equation that contains the three variables you know and the one variable you want to find. Alternatively, identify the variable you *don't* know and *don't* need, and select the equation that omits it. For example, if you don't have the final velocity (v), you would use s = ut + ½at²."
  },
  {
    question: "Why are there five equations if you only need three variables?",
    answer: "The five equations provide convenience. While you could technically solve any problem with just two core equations (e.g., v = u + at and s = ½(u+v)t), it would often require solving simultaneous equations. The set of five provides direct formulas for all possible scenarios, saving time and reducing calculation steps."
  },
  {
    question: "Can these equations be rearranged?",
    answer: "Absolutely. Each equation can be algebraically rearranged to solve for any of the variables within it. For example, v = u + at can be rearranged to find time: t = (v - u) / a. A good SUVAT calculator does this rearrangement for you automatically."
  },
  {
    question: "Where do the SUVAT equations come from?",
    answer: "They are derived from the definitions of acceleration and average velocity, often visualized using a velocity-time graph. Acceleration is the gradient (slope) of the graph, and displacement is the area under the graph. The equations are the algebraic representations of these graphical relationships."
  },

  // --- Section 4: The Variables Explained ---
  {
    question: "What is 's' (displacement) in detail?",
    answer: "Displacement (s) is a vector quantity representing the shortest distance between the initial and final points of an object's motion. It includes direction. For example, if you walk 5 meters east and 2 meters west, your distance traveled is 7 meters, but your displacement is 3 meters east."
  },
  {
    question: "What is the difference between displacement and distance?",
    answer: "Distance is a scalar quantity—it only has magnitude (how much ground an object has covered). Displacement is a vector quantity—it has both magnitude and direction (the object's overall change in position). In SUVAT, 's' always refers to displacement."
  },
  {
    question: "What does 'u' (initial velocity) signify?",
    answer: "'u' represents the velocity of the object at the very beginning of the time interval being considered (at t=0). If an object starts from a standstill, its initial velocity (u) is 0."
  },
  {
    question: "What does 'v' (final velocity) signify?",
    answer: "'v' represents the velocity of the object at the end of the time interval 't'. It is the instantaneous velocity after the acceleration has acted upon the initial velocity for the given time."
  },
  {
    question: "What is acceleration (a) and what does a negative value mean?",
    answer: "Acceleration (a) is the rate at which an object's velocity changes per unit of time. It's a vector. A positive acceleration means the velocity is increasing in the positive direction. A negative acceleration (often called deceleration or retardation) means the velocity is decreasing in the positive direction OR increasing in the negative direction."
  },
  {
    question: "Why is direction crucial for SUVAT variables?",
    answer: "Displacement, velocity, and acceleration are vector quantities. Their direction is critical. You must establish a coordinate system (e.g., 'up is positive' or 'right is positive') and be consistent. An upward-thrown ball has a positive initial velocity but a negative acceleration (due to gravity pulling it down)."
  },
  {
    question: "How do I assign positive and negative signs to my variables?",
    answer: "First, define a direction as positive. For vertical motion, you might choose 'up' as positive. In this case: \n- Initial upward velocity (u) is positive. \n- Acceleration due to gravity (g) is always downwards, so 'a' would be negative (-9.81 m/s²). \n- Displacement (s) above the starting point is positive; below is negative."
  },
  {
    question: "What happens if I mix up my units?",
    answer: "If you input values with inconsistent units (e.g., velocity in km/h and time in seconds), your result will be physically meaningless. The equations require compatible units. Always convert all inputs to a consistent system, such as SI units (m, s, m/s, m/s²), before calculating."
  },
  {
    question: "Can time (t) be negative in a solution?",
    answer: "A negative time (t) in a solution is usually not physically meaningful for a forward-moving problem, as it refers to a time before the event started (before t=0). However, it can sometimes be a valid mathematical solution to a quadratic equation, representing a point in the past when the object could have been at that position."
  },
  {
    question: "Is 's' always the final position?",
    answer: "No, 's' is the *displacement*, which is the *change* in position (s = final position - initial position). If an object starts at a position of 10m and ends at 25m, its displacement 's' is +15m. The calculator solves for this change in position, not the absolute final coordinate."
  },

  // --- Section 5: Applications & Examples ---
  {
    question: "How do I use the calculator for problems involving gravity (free fall)?",
    answer: "For objects in free fall near the Earth's surface (ignoring air resistance), the acceleration is constant. Use 'a = g', where g is the acceleration due to gravity. The value is approximately 9.81 m/s² or 32.2 ft/s². Remember to be consistent with signs (e.g., if up is positive, a = -9.81 m/s²)."
  },
  {
    question: "What value should I use for acceleration due to gravity (g)?",
    answer: "A standard, widely accepted value is 9.81 m/s². Some problems or curricula simplify this to 9.8 m/s² or even 10 m/s² for easier calculation. Always check the requirements of your specific problem or course. The calculator may allow you to set this value."
  },
  {
    question: "Can I use the calculator for an object thrown upwards?",
    answer: "Yes. This is a classic example. If 'up' is the positive direction: \n- 'u' is the positive initial launch velocity. \n- 'a' is the negative acceleration due to gravity (-9.81 m/s²). \n- At the peak of its trajectory, the final velocity 'v' is momentarily 0."
  },
  {
    question: "How does the calculator handle projectile motion?",
    answer: "A SUVAT calculator handles the vertical and horizontal components of projectile motion separately. The key is to resolve the initial velocity into its horizontal (Vx) and vertical (Vy) components. \n- **Horizontal Motion:** Acceleration is usually 0 (ax = 0). \n- **Vertical Motion:** Acceleration is due to gravity (ay = -g). \nYou would use the calculator twice, once for each dimension."
  },
  {
    question: "Can this calculator be used for vehicle motion like cars and trains?",
    answer: "Yes, as long as the vehicle's acceleration is constant. For example, you can calculate the distance a car travels while accelerating uniformly from 0 to 60 mph, or the time it takes to brake to a stop with constant deceleration."
  },
  {
    question: "How do I model horizontal motion, like a puck on frictionless ice?",
    answer: "For horizontal motion with no friction, the acceleration (a) is 0. The SUVAT equations simplify significantly. For example, v = u + at becomes v = u (velocity is constant), and s = ut + ½at² becomes s = ut. The calculator handles this if you input a = 0."
  },
  {
    question: "How can I use the calculator to find the maximum height of a projectile?",
    answer: "To find the maximum height, analyze the vertical motion. At the maximum height, the vertical component of velocity (v) is 0. You need to know the initial vertical velocity (u) and acceleration due to gravity (a = -g). Use the equation v² = u² + 2as and solve for displacement (s), which will be the maximum height."
  },
  {
    question: "How do I find the total time of flight for a projectile?",
    answer: "For a projectile that lands at the same height it was launched from, the total time of flight is twice the time it takes to reach its peak. Alternatively, you can solve for time (t) when the displacement (s) is 0, using s = ut + ½at². This will give two solutions: t=0 (the start) and the total flight time."
  },
  {
    question: "Can I use SUVAT for a braking car?",
    answer: "Yes. Braking is typically modeled as constant negative acceleration (deceleration). For example, if a car is traveling at 20 m/s and brakes to a stop (v=0) in 5 seconds, you can use the calculator to find the acceleration and the braking distance (s)."
  },
  {
    question: "What about a problem with two stages of motion?",
    answer: "If an object has two or more stages of motion with different accelerations (e.g., accelerates, then moves at constant velocity), you must use the SUVAT equations separately for each stage. The final velocity (v) from the first stage becomes the initial velocity (u) for the second stage."
  },
  
  // --- Section 6: Limitations & Assumptions ---
  {
    question: "When do the SUVAT equations NOT apply?",
    answer: "The SUVAT equations are not applicable when acceleration is non-uniform (i.e., it changes over time). They also do not account for relativistic effects at very high speeds or complex forces like air resistance, friction that varies with speed, or forces in circular motion."
  },
  {
    question: "What is the biggest assumption made when using SUVAT?",
    answer: "The single most important assumption is that the acceleration 'a' is constant throughout the time interval 't'. If acceleration changes, the problem must be broken into parts where acceleration is constant, or more advanced methods like calculus must be used."
  },
  {
    question: "How does air resistance affect the accuracy of SUVAT calculations?",
    answer: "Air resistance (or drag) is a force that opposes motion and typically increases with velocity. SUVAT problems almost always ignore it for simplicity. In reality, air resistance introduces a non-constant acceleration, so SUVAT calculations will be an approximation. The calculated values (e.g., maximum height, range) will be higher than the real-world values."
  },
  {
    question: "Can I use SUVAT for circular motion?",
    answer: "No, not directly. In uniform circular motion, the object's speed may be constant, but its velocity is continuously changing because its direction is changing. This means there is an acceleration (centripetal acceleration) directed towards the center of the circle. This is a case of non-uniform acceleration in terms of direction, so the 1D SUVAT equations do not apply."
  },
  {
    question: "What if the acceleration is given as a function of time, like a(t) = 2t?",
    answer: "If acceleration is a function of time, it is not constant, and the SUVAT equations cannot be used. For such problems, you must use calculus. Velocity would be the integral of acceleration with respect to time (v(t) = ∫a(t) dt), and displacement would be the integral of velocity (s(t) = ∫v(t) dt)."
  },
  
  // --- Section 7: Advanced Concepts & Connections ---
  {
    question: "How do SUVAT equations relate to calculus?",
    answer: "The SUVAT equations are the specific solutions to the differential equations dv/dt = a and ds/dt = v, for the special case where 'a' is a constant. They can be derived by integrating acceleration to get velocity, and then integrating velocity to get displacement."
  },
  {
    question: "What is the graphical representation of SUVAT?",
    answer: "In a velocity-time (v-t) graph for uniformly accelerated motion, the line is straight. \n- The gradient (slope) of the line is the constant acceleration (a). \n- The y-intercept is the initial velocity (u). \n- The area under the graph represents the displacement (s)."
  },
  {
    question: "How is the area under a velocity-time graph related to displacement?",
    answer: "The area under a v-t graph between two points in time gives the displacement during that interval. For constant acceleration, this area is a trapezoid, and its area formula, Area = ½(base1 + base2) × height, directly corresponds to the SUVAT equation s = ½(u + v)t."
  },
  {
    question: "How is the gradient of a velocity-time graph related to acceleration?",
    answer: "The gradient (or slope) of a graph represents the rate of change. For a velocity-time graph, the gradient is the change in velocity divided by the change in time (Δv/Δt), which is the definition of acceleration. For SUVAT, this gradient is constant."
  },
  {
    question: "What is the difference between average velocity and instantaneous velocity?",
    answer: "Instantaneous velocity is the velocity at a specific moment in time (like what a car's speedometer shows). Average velocity is the total displacement divided by the total time (s/t). For constant acceleration ONLY, the average velocity is also the average of the initial and final velocities: avg_v = ½(u + v)."
  },
  {
    question: "Can the calculator handle two-dimensional (2D) motion?",
    answer: "A 1D SUVAT calculator can be used as a tool to solve 2D motion problems, but you must do the work of breaking the problem down. You analyze the horizontal (x) and vertical (y) motions independently, applying the SUVAT equations to each dimension. The only variable that connects both dimensions is time (t)."
  },
  {
    question: "What's the next step in physics after mastering SUVAT?",
    answer: "After SUVAT, kinematics is often expanded to include non-uniform acceleration using calculus. The next major topic is Dynamics, which introduces forces and mass (Newton's Laws, F=ma) to explain *why* objects accelerate. This is followed by concepts like work, energy, and momentum."
  },
  {
    question: "Why is it sometimes called 'kinematic equations' instead of 'SUVAT equations'?",
    answer: "'Kinematic equations' is the more formal and general term for the formulas that describe motion. 'SUVAT equations' is a common mnemonic or informal name used, particularly in the UK and other regions, that specifically refers to the set of equations using those variable symbols."
  },
  {
    question: "How does SUVAT relate to Newton's Second Law (F=ma)?",
    answer: "SUVAT describes motion (kinematics), while Newton's Second Law (F=ma) explains the cause of that motion (dynamics). If you know the net force (F) on an object and its mass (m), you can calculate its acceleration (a = F/m). If this acceleration is constant, you can then use it as the 'a' in the SUVAT equations to find displacement, velocity, etc."
  },
  {
    question: "Can I use this calculator for relativistic speeds?",
    answer: "No. The SUVAT equations are part of classical mechanics and do not account for the effects of special relativity, which become significant as an object's speed approaches the speed of light. At such speeds, mass increases and time dilates, requiring the use of relativistic equations."
  },
  {
    question: "Why does the equation v² = u² + 2as not contain time?",
    answer: "This equation is derived by combining two other equations (v = u + at and s = ½(u+v)t) in a way that eliminates the time variable 't'. This makes it incredibly useful for problems where time is unknown and not required, such as finding the stopping distance of a car when you only know its initial speed and deceleration."
  }
];