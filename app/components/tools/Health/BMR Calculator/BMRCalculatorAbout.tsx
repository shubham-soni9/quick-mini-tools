import React from "react";

const BMRCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is BMR (Basal Metabolic Rate)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Basal Metabolic Rate (BMR) represents the number of calories your body burns at complete rest to maintain basic life-sustaining functions such as breathing, circulation, cell production, nutrient processing, protein synthesis, and ion transport. Essentially, it's the energy your body needs to keep you alive while you're doing absolutely nothing - no movement, no digestion, no thinking. BMR accounts for approximately 60-75% of your total daily energy expenditure, making it the largest component of your calorie needs. Understanding your BMR is crucial for weight management, nutrition planning, and overall health optimization.
            </p>

            <h4 className="text-xl font-semibold mb-3">How BMR Calculation Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              BMR is calculated using various formulas that take into account your age, gender, weight, and height. The most commonly used formulas include the Mifflin-St Jeor Equation, the Harris-Benedict Equation, and the Katch-McArdle Formula. These equations use different coefficients and variables to estimate your metabolic rate. The Mifflin-St Jeor Equation is considered the most accurate for most people, while the Katch-McArdle Formula requires body fat percentage and is more precise for those who know their body composition. These calculations provide a baseline estimate that can then be adjusted based on your activity level to determine your total daily energy needs.
            </p>

            <h4 className="text-xl font-semibold mb-3">Factors That Influence BMR</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Body Composition</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Muscle tissue is metabolically active and burns more calories at rest than fat tissue. Individuals with higher muscle mass typically have higher BMR values. This is why strength training and building lean muscle can help increase your metabolic rate over time.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Age</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  BMR naturally decreases with age, primarily due to loss of muscle mass and changes in hormone levels. This decline typically begins around age 30 and continues throughout adulthood, making it important to maintain muscle mass through regular exercise.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Gender</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Men generally have higher BMR than women due to typically larger body size, higher muscle mass, and different hormone profiles. However, individual variations based on body composition can override these general differences.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Body Size</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Larger individuals have higher BMR because they have more body mass to maintain. However, BMR per unit of body weight is typically higher in smaller individuals due to the higher surface area to volume ratio.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">BMR Formulas and Their Applications</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Mifflin-St Jeor Equation (Most Accurate)</h5>
                <p className="text-sm text-base-content/70">
                  This modern formula is considered the most accurate for most people. For men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5. For women: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161. This equation accounts for the decrease in BMR with age and provides more accurate estimates than older formulas.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Harris-Benedict Equation (Traditional)</h5>
                <p className="text-sm text-base-content/70">
                  One of the oldest BMR formulas, developed in 1919. While still useful, it tends to overestimate BMR by 5-15%. The formula uses different coefficients for men and women and includes age as a factor. It's still widely used in clinical settings and research.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Katch-McArdle Formula (Body Composition Based)</h5>
                <p className="text-sm text-base-content/70">
                  This formula requires lean body mass (LBM) or body fat percentage: BMR = 370 + (21.6 × LBM in kg). It's more accurate for individuals who know their body composition because it accounts for the fact that muscle tissue is more metabolically active than fat tissue.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cunningham Formula (Athlete Specific)</h5>
                <p className="text-sm text-base-content/70">
                  Designed specifically for athletes and individuals with high muscle mass: BMR = 500 + (22 × LBM in kg). This formula recognizes that highly trained athletes have higher metabolic rates due to increased muscle mass and metabolic adaptations.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">BMR vs. Total Daily Energy Expenditure (TDEE)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">BMR (Basal Metabolic Rate)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Calories burned at complete rest</li>
                  <li>• 60-75% of total daily calories</li>
                  <li>• Basic life-sustaining functions only</li>
                  <li>• Measured after 12+ hours of fasting</li>
                  <li>• No physical activity included</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">TDEE (Total Daily Energy Expenditure)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Total calories burned in a day</li>
                  <li>• Includes BMR + activity + digestion</li>
                  <li>• Accounts for all daily activities</li>
                  <li>• Used for weight management</li>
                  <li>• Varies based on activity level</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Activity Level Multipliers</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To calculate your total daily calorie needs, your BMR is multiplied by an activity factor that represents your typical daily activity level. These multipliers help estimate the additional calories burned through physical activity and daily movement.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Sedentary (1.2)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Little or no exercise</li>
                    <li>• Desk job, minimal movement</li>
                    <li>• BMR × 1.2</li>
                    <li>• Most common for office workers</li>
                    <li>• 1,200-2,000 steps per day</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Lightly Active (1.375)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Light exercise 1-3 days/week</li>
                    <li>• Walking, light household chores</li>
                    <li>• BMR × 1.375</li>
                    <li>• Moderate daily movement</li>
                    <li>• 3,000-5,000 steps per day</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Moderately Active (1.55)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Moderate exercise 3-5 days/week</li>
                    <li>• Regular workouts, active job</li>
                    <li>• BMR × 1.55</li>
                    <li>• Consistent physical activity</li>
                    <li>• 6,000-10,000 steps per day</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Very Active (1.725)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Hard exercise 6-7 days/week</li>
                    <li>• Physical job, intense training</li>
                    <li>• BMR × 1.725</li>
                    <li>• High daily energy expenditure</li>
                    <li>• 10,000+ steps per day</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using BMR for Weight Management</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Understanding your BMR is fundamental to effective weight management. Whether your goal is weight loss, weight gain, or maintenance, your BMR provides the foundation for calculating appropriate calorie targets.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Weight Loss</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Create a calorie deficit of 500-1000 calories/day</li>
                    <li>• Aim for 1-2 pounds of weight loss per week</li>
                    <li>• Don't go below BMR for extended periods</li>
                    <li>• Combine diet and exercise for best results</li>
                    <li>• Monitor progress and adjust as needed</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Weight Gain</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Create a calorie surplus of 300-500 calories/day</li>
                    <li>• Focus on muscle gain, not just fat</li>
                    <li>• Include strength training exercises</li>
                    <li>• Choose nutrient-dense foods</li>
                    <li>• Monitor body composition changes</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors That Can Affect BMR Accuracy</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While BMR calculators provide useful estimates, several factors can affect the accuracy of these calculations. Understanding these variables helps you interpret your results more effectively.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Hormonal Factors</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Thyroid function affects metabolism</li>
                    <li>• Menstrual cycle variations in women</li>
                    <li>• Stress hormones (cortisol)</li>
                    <li>• Insulin resistance and diabetes</li>
                    <li>• Growth hormone levels</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Environmental Factors</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Temperature and climate</li>
                    <li>• Altitude and oxygen levels</li>
                    <li>• Sleep quality and duration</li>
                    <li>• Recent illness or injury</li>
                    <li>• Medication side effects</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Ways to Increase Your BMR</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While some factors affecting BMR are beyond your control, there are several strategies you can implement to boost your metabolic rate and improve your overall health and weight management efforts.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Exercise Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Build lean muscle mass through strength training</li>
                    <li>• Include high-intensity interval training (HIIT)</li>
                    <li>• Maintain regular physical activity</li>
                    <li>• Focus on compound movements</li>
                    <li>• Increase daily movement and NEAT</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Nutrition Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Eat adequate protein (1.6-2.2g per kg body weight)</li>
                    <li>• Don't severely restrict calories</li>
                    <li>• Stay hydrated throughout the day</li>
                    <li>• Include thermogenic foods</li>
                    <li>• Eat regular meals and snacks</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">BMR Testing and Measurement</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While online calculators provide good estimates, more accurate BMR measurements are available through professional testing methods. These tests can provide precise measurements for individuals who need exact metabolic data.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Indirect Calorimetry</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Gold standard for BMR measurement</li>
                    <li>• Measures oxygen consumption and CO2 production</li>
                    <li>• Requires specialized equipment</li>
                    <li>• Most accurate method available</li>
                    <li>• Used in clinical and research settings</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Body Composition Analysis</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• DEXA scans for precise body composition</li>
                    <li>• Bioelectrical impedance analysis (BIA)</li>
                    <li>• Helps improve BMR calculation accuracy</li>
                    <li>• Tracks changes in muscle and fat mass</li>
                    <li>• Available at fitness centers and clinics</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our BMR Calculator Tool</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive BMR calculator provides accurate estimates using multiple formulas to help you understand your basal metabolic rate and daily calorie needs. The tool uses the most reliable equations including the Mifflin-St Jeor Equation, Harris-Benedict Equation, and Katch-McArdle Formula, allowing you to choose the most appropriate calculation method for your situation.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator includes features for different activity levels, helping you determine your total daily energy expenditure (TDEE) for weight management goals. Whether you're looking to lose weight, gain muscle, or maintain your current weight, understanding your BMR is the first step toward creating an effective nutrition and exercise plan. The tool also provides educational content about factors that influence metabolism and strategies for optimizing your metabolic health.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're a fitness enthusiast tracking your progress, someone working with a nutritionist or personal trainer, or simply interested in understanding your body's energy needs, our BMR calculator provides the foundation for informed health and fitness decisions. Remember that BMR is just one component of your total energy expenditure, and combining this information with regular physical activity and proper nutrition is key to achieving your health and fitness goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMRCalculatorAbout;
