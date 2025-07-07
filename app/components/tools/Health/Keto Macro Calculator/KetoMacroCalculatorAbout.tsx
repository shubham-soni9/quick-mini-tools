import React from "react";

const KetoMacroCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is the Ketogenic Diet?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The ketogenic diet, commonly known as "keto," is a high-fat, low-carbohydrate dietary approach that has gained significant popularity for its potential health benefits and weight loss effects. This metabolic state, known as ketosis, occurs when the body shifts from using glucose as its primary fuel source to burning fat for energy. The diet typically consists of approximately 70-80% fat, 20-25% protein, and only 5-10% carbohydrates, making it fundamentally different from traditional dietary recommendations.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind Ketosis</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              When carbohydrate intake is severely restricted (typically below 50 grams per day), the body's glycogen stores become depleted within 24-48 hours. In response, the liver begins converting fat into ketone bodies—acetoacetate, beta-hydroxybutyrate, and acetone—which serve as an alternative fuel source for the brain and other tissues. This metabolic adaptation allows the body to maintain energy levels while burning stored fat, leading to potential weight loss and other health benefits.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Macronutrients in Keto</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Macronutrients, or "macros," are the three main components of our diet: proteins, fats, and carbohydrates. Each plays a crucial role in the ketogenic diet, and understanding their functions is essential for success. Proteins are essential for muscle maintenance and repair, fats provide the primary energy source and help maintain ketosis, while carbohydrates are kept minimal to prevent the body from switching back to glucose metabolism.
            </p>

            <h4 className="text-xl font-semibold mb-3">Protein Requirements in Ketogenic Diet</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Protein Calculation Methods</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Protein needs in keto are typically calculated based on lean body mass rather than total body weight. This approach ensures adequate protein for muscle maintenance while preventing excess protein from being converted to glucose through gluconeogenesis. Most keto calculators use 1.2-2.0 grams of protein per kilogram of lean body mass, depending on activity level and experience.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Protein Sources</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  High-quality protein sources include fatty fish like salmon and mackerel, grass-fed beef, pasture-raised eggs, and full-fat dairy products. These sources provide not only protein but also essential fatty acids and micronutrients that support overall health and ketosis maintenance.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Fat: The Primary Fuel Source</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Fat Requirements and Calculation</h5>
                <p className="text-sm text-base-content/70">
                  Fat makes up the majority of calories in a ketogenic diet, typically 70-80% of total daily energy intake. The amount of fat needed is calculated as the remaining calories after protein and carbohydrate needs are met. This ensures the body has sufficient energy while maintaining the high-fat ratio necessary for ketosis.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Healthy Fat Sources</h5>
                <p className="text-sm text-base-content/70">
                  Optimal fat sources include avocados, olive oil, coconut oil, butter from grass-fed cows, nuts and seeds, and fatty fish. These sources provide essential fatty acids, fat-soluble vitamins, and other beneficial compounds that support overall health and ketosis.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Fat Quality Matters</h5>
                <p className="text-sm text-base-content/70">
                  Not all fats are created equal. Focus on monounsaturated and saturated fats from whole food sources, while limiting processed vegetable oils and trans fats. The quality of fats consumed significantly impacts inflammation levels, hormone production, and overall health outcomes.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Carbohydrates: The Minimal Component</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Net Carbohydrates</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  In ketogenic dieting, the focus is on net carbohydrates—total carbohydrates minus fiber and sugar alcohols. Fiber is subtracted because it doesn't raise blood glucose levels and doesn't interfere with ketosis. Most keto dieters aim for 20-50 grams of net carbohydrates per day, though individual tolerance varies.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Carbohydrate Sources</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Preferred carbohydrate sources include non-starchy vegetables like leafy greens, broccoli, cauliflower, and zucchini. These provide essential vitamins, minerals, and fiber while keeping net carbohydrate intake low. Berries in small amounts can also be included for their antioxidant content.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Calculating Your Personal Keto Macros</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Our keto macro calculator uses scientifically validated formulas to determine your optimal macronutrient ratios. The calculation process involves several steps that account for your individual characteristics and goals.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Step 1: Calculate Basal Metabolic Rate</h5>
                  <p className="text-sm text-base-content/70">
                    We use the Mifflin-St Jeor equation, which considers your age, gender, weight, and height to estimate your basal metabolic rate (BMR)—the calories your body needs at complete rest.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Step 2: Determine Total Daily Energy Expenditure</h5>
                  <p className="text-sm text-base-content/70">
                    Your BMR is multiplied by an activity factor to account for daily movement and exercise, giving us your total daily energy expenditure (TDEE).
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Step 3: Adjust for Goals</h5>
                  <p className="text-sm text-base-content/70">
                    Calories are adjusted based on your goal: weight loss (15% deficit), maintenance (no change), or weight gain (10% surplus).
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Step 4: Calculate Macronutrients</h5>
                  <p className="text-sm text-base-content/70">
                    Protein is calculated based on lean body mass, carbohydrates are set to keto levels, and fat fills the remaining calories to meet your energy needs.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting Keto Macro Calculations</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Body Composition</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Lean body mass determines protein needs</li>
                    <li>• Body fat percentage affects metabolic rate</li>
                    <li>• Muscle mass influences calorie requirements</li>
                    <li>• Age-related changes impact metabolism</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Activity Level</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Sedentary: Office work, minimal exercise</li>
                    <li>• Lightly active: Light exercise 1-3 days/week</li>
                    <li>• Moderately active: Moderate exercise 3-5 days/week</li>
                    <li>• Very active: Hard exercise 6-7 days/week</li>
                    <li>• Extremely active: Very hard exercise, physical job</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Keto Experience Levels and Adjustments</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Your experience with the ketogenic diet significantly influences your macro requirements and carbohydrate tolerance. Understanding these differences helps optimize your results and avoid common pitfalls.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Beginner (0-6 months)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Higher protein requirements (1.2-1.4g/kg LBM)</li>
                    <li>• Moderate net carbs (25-30g daily)</li>
                    <li>• Focus on adaptation and consistency</li>
                    <li>• May need more electrolytes</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Intermediate (6-12 months)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Balanced protein intake (1.4-1.6g/kg LBM)</li>
                    <li>• Lower net carbs (20-25g daily)</li>
                    <li>• Better fat adaptation</li>
                    <li>• Can experiment with carb cycling</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Advanced (1+ years)</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Higher protein tolerance (1.6-2.0g/kg LBM)</li>
                    <li>• Lower net carbs (15-20g daily)</li>
                    <li>• Full fat adaptation</li>
                    <li>• Can handle targeted keto approaches</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Adaptation Considerations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Keto flu symptoms in early stages</li>
                    <li>• Gradual improvement in energy levels</li>
                    <li>• Enhanced mental clarity over time</li>
                    <li>• Improved exercise performance</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Health Benefits of Ketogenic Diet</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Beyond weight loss, the ketogenic diet has been associated with numerous health benefits supported by scientific research. Understanding these benefits can help motivate adherence and guide expectations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Weight Loss and Body Composition</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Enhanced fat burning and weight loss</li>
                    <li>• Preservation of lean muscle mass</li>
                    <li>• Reduced appetite and cravings</li>
                    <li>• Improved insulin sensitivity</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Metabolic Health</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Lower blood sugar levels</li>
                    <li>• Reduced insulin resistance</li>
                    <li>• Improved lipid profiles</li>
                    <li>• Better blood pressure control</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Brain Health and Cognitive Function</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Enhanced mental clarity and focus</li>
                    <li>• Reduced brain fog</li>
                    <li>• Potential neuroprotective effects</li>
                    <li>• Improved mood stability</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Energy and Performance</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Stable energy levels throughout the day</li>
                    <li>• Reduced energy crashes</li>
                    <li>• Enhanced endurance performance</li>
                    <li>• Better recovery from exercise</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Challenges and Solutions</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While the ketogenic diet offers numerous benefits, it also presents unique challenges that require understanding and preparation. Being aware of these challenges helps ensure long-term success.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Keto Flu and Adaptation</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Symptoms: fatigue, headaches, irritability</li>
                    <li>• Solution: adequate electrolytes and hydration</li>
                    <li>• Duration: typically 1-2 weeks</li>
                    <li>• Prevention: gradual carbohydrate reduction</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Electrolyte Imbalance</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Increased sodium, potassium, magnesium needs</li>
                    <li>• Solution: electrolyte supplementation</li>
                    <li>• Sources: bone broth, avocados, nuts</li>
                    <li>• Monitoring: watch for muscle cramps, fatigue</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Social and Lifestyle Challenges</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Dining out and social events</li>
                    <li>• Solution: plan ahead and communicate needs</li>
                    <li>• Travel considerations</li>
                    <li>• Family and friend support</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Plateaus and Adjustments</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Weight loss plateaus are normal</li>
                    <li>• Solution: recalculate macros periodically</li>
                    <li>• Consider intermittent fasting</li>
                    <li>• Focus on non-scale victories</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring and Tracking Progress</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Successful ketogenic dieting requires consistent monitoring and tracking to ensure you're meeting your macro targets and progressing toward your goals. Various tools and methods can help you stay on track.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Macro Tracking Methods</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Food diary and manual tracking</li>
                    <li>• Mobile apps (MyFitnessPal, Cronometer)</li>
                    <li>• Digital food scales for accuracy</li>
                    <li>• Regular macro recalculation</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Progress Indicators</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Weight and body measurements</li>
                    <li>• Body composition analysis</li>
                    <li>• Energy levels and mental clarity</li>
                    <li>• Ketone testing (optional)</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Keto Macro Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive keto macro calculator simplifies the complex process of determining your optimal macronutrient ratios. By entering your personal information including age, gender, weight, height, activity level, and goals, the calculator provides precise macro targets tailored to your individual needs. The advanced options allow you to fine-tune calculations based on your body fat percentage and keto experience level, ensuring the most accurate and personalized results.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              The calculator also provides visual representations of your macro breakdown, weekly tracking capabilities, and comparisons with standard dietary recommendations. This comprehensive approach helps you understand not just what to eat, but why these specific ratios work for your body and goals. Whether you're a keto beginner or an experienced practitioner, our calculator provides the foundation for successful ketogenic dieting and helps you make informed decisions about your nutrition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KetoMacroCalculatorAbout; 