import React from "react";

const MacroCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What are Macronutrients?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Macronutrients, commonly referred to as "macros," are the three primary nutrients that provide energy to the human body: proteins, carbohydrates, and fats. These essential nutrients are required in large quantities and form the foundation of our daily nutritional needs. Unlike micronutrients (vitamins and minerals), which are needed in smaller amounts, macronutrients provide the calories that fuel our bodies and support all physiological functions.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Three Macronutrients Explained</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2 text-info">Protein</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Protein is essential for building and repairing muscle tissue, producing enzymes and hormones, and supporting immune function. Each gram of protein provides 4 calories and is crucial for maintaining lean body mass, especially during weight loss or muscle building phases.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2 text-success">Carbohydrates</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Carbohydrates are the body's preferred energy source, particularly for high-intensity activities and brain function. Each gram provides 4 calories and includes sugars, starches, and fiber. They're stored as glycogen in muscles and liver for quick energy access.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2 text-warning">Fats</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Fats are essential for hormone production, nutrient absorption, and providing sustained energy. Each gram provides 9 calories, making them the most energy-dense macronutrient. They also support brain health and cell membrane integrity.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding Macronutrient Ratios</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Macronutrient ratios refer to the percentage distribution of calories from each macronutrient in your daily diet. These ratios can be adjusted based on individual goals, activity levels, and metabolic needs. Understanding how to manipulate these ratios is crucial for achieving specific fitness and health outcomes.
            </p>

            <h4 className="text-xl font-semibold mb-3">Common Macronutrient Ratios for Different Goals</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Weight Loss (Moderate Protein, Lower Carbs)</h5>
                <p className="text-sm text-base-content/70">
                  A typical weight loss ratio might be 30% protein, 40% carbohydrates, and 30% fat. This approach helps preserve muscle mass while creating a calorie deficit. Higher protein intake helps maintain satiety and supports muscle retention during weight loss.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Muscle Building (Higher Protein, Moderate Carbs)</h5>
                <p className="text-sm text-base-content/70">
                  For muscle building, ratios often include 25-30% protein, 45-55% carbohydrates, and 20-25% fat. Higher protein supports muscle protein synthesis, while adequate carbohydrates provide energy for intense training sessions and recovery.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ketogenic Diet (High Fat, Very Low Carbs)</h5>
                <p className="text-sm text-base-content/70">
                  The ketogenic diet typically uses 70-80% fat, 20-25% protein, and 5-10% carbohydrates. This forces the body to use fat as its primary fuel source, producing ketones for energy instead of relying on glucose from carbohydrates.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Balanced Maintenance (Moderate All Macros)</h5>
                <p className="text-sm text-base-content/70">
                  A balanced approach might use 20-25% protein, 45-65% carbohydrates, and 20-35% fat. This provides a sustainable, flexible eating pattern that supports general health and moderate activity levels.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Calculating Your Daily Calorie Needs</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Before determining macronutrient ratios, it's essential to calculate your total daily energy expenditure (TDEE). This involves calculating your basal metabolic rate (BMR) and then adjusting for activity level and goals. Our calculator uses the Mifflin-St Jeor equation, which is considered one of the most accurate methods for estimating BMR.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Mifflin-St Jeor Equation</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                The Mifflin-St Jeor equation calculates BMR based on age, gender, weight, and height:
              </p>
              <div className="bg-base-200 p-4 rounded-lg">
                <p className="text-sm font-mono">
                  For Men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5<br/>
                  For Women: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
                </p>
              </div>
              <p className="text-sm text-base-content/70">
                This equation provides a more accurate estimate than older formulas like the Harris-Benedict equation, especially for individuals with varying body compositions and activity levels.
              </p>
            </div>

            <h4 className="text-xl font-semibold mb-3">Activity Level Multipliers</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Sedentary (1.2)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Little or no exercise</li>
                  <li>• Desk job with minimal movement</li>
                  <li>• Most daily activities are sitting</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Lightly Active (1.375)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Light exercise 1-3 days/week</li>
                  <li>• Walking, light jogging, or cycling</li>
                  <li>• Some daily movement and activity</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Moderately Active (1.55)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Moderate exercise 3-5 days/week</li>
                  <li>• Regular gym sessions or sports</li>
                  <li>• Active lifestyle with regular movement</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Very Active (1.725)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Hard exercise 6-7 days/week</li>
                  <li>• Intense training or physical labor</li>
                  <li>• Very active lifestyle</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Goal-Based Calorie Adjustments</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Weight Loss (15% Calorie Deficit)</h5>
                <p className="text-sm text-base-content/70">
                  To lose weight, you need to consume fewer calories than you burn. A 15% deficit is generally sustainable and allows for gradual, healthy weight loss while preserving muscle mass. This typically results in 0.5-1 pound of weight loss per week.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Weight Maintenance (No Adjustment)</h5>
                <p className="text-sm text-base-content/70">
                  For weight maintenance, your calorie intake should match your total daily energy expenditure. This keeps your weight stable while providing adequate energy for daily activities and exercise.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Weight Gain (15% Calorie Surplus)</h5>
                <p className="text-sm text-base-content/70">
                  To gain weight, particularly muscle mass, you need a calorie surplus. A 15% surplus provides enough energy for muscle growth while minimizing fat gain. This should be combined with resistance training for optimal results.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Protein Requirements and Considerations</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Protein needs vary significantly based on individual factors, activity level, and goals. Understanding these requirements is crucial for optimizing health and performance outcomes.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">General Population</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 0.8-1.0g per kg body weight</li>
                    <li>• Sufficient for basic health needs</li>
                    <li>• Prevents protein deficiency</li>
                    <li>• Supports basic bodily functions</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Athletes and Active Individuals</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1.2-2.0g per kg body weight</li>
                    <li>• Supports muscle repair and growth</li>
                    <li>• Aids in recovery from exercise</li>
                    <li>• Optimizes performance</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Weight Loss</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1.6-2.2g per kg body weight</li>
                    <li>• Preserves lean muscle mass</li>
                    <li>• Increases satiety</li>
                    <li>• Supports metabolic rate</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Elderly Individuals</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 1.0-1.2g per kg body weight</li>
                    <li>• Prevents age-related muscle loss</li>
                    <li>• Supports bone health</li>
                    <li>• Maintains functional capacity</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Carbohydrate Requirements and Timing</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Carbohydrate needs are highly variable and depend on activity level, training intensity, and individual metabolic factors. Understanding carbohydrate timing and quality is essential for optimal performance and health.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Low Activity Levels</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 3-5g per kg body weight</li>
                    <li>• Focus on complex carbohydrates</li>
                    <li>• Emphasize fiber-rich sources</li>
                    <li>• Limit refined sugars</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Moderate Activity</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 5-7g per kg body weight</li>
                    <li>• Mix of complex and simple carbs</li>
                    <li>• Pre and post-workout nutrition</li>
                    <li>• Adequate glycogen replenishment</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">High Activity/Endurance</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 7-10g per kg body weight</li>
                    <li>• Strategic carbohydrate timing</li>
                    <li>• During-exercise fueling</li>
                    <li>• Rapid glycogen restoration</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Low-Carb/Keto Diets</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 20-50g total per day</li>
                    <li>• Primarily from vegetables</li>
                    <li>• Avoid grains and sugars</li>
                    <li>• Monitor ketone levels</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Fat Requirements and Types</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Dietary fats are essential for health, but the type and amount matter significantly. Understanding the different types of fats and their health implications is crucial for making informed dietary choices.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Essential Fatty Acids</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Omega-3 fatty acids (ALA, EPA, DHA)</li>
                    <li>• Omega-6 fatty acids (linoleic acid)</li>
                    <li>• Cannot be synthesized by the body</li>
                    <li>• Must be obtained from diet</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Saturated Fats</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Limit to 10% of total calories</li>
                    <li>• Found in animal products</li>
                    <li>• Can raise LDL cholesterol</li>
                    <li>• Choose lean protein sources</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Unsaturated Fats</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Monounsaturated (olive oil, avocados)</li>
                    <li>• Polyunsaturated (nuts, seeds, fish)</li>
                    <li>• Heart-healthy options</li>
                    <li>• Support brain function</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Trans Fats</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Avoid completely</li>
                    <li>• Found in processed foods</li>
                    <li>• Increase heart disease risk</li>
                    <li>• No safe consumption level</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Macronutrient Timing and Meal Distribution</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While total daily macronutrient intake is most important, timing can play a role in optimizing performance, recovery, and body composition. Understanding when to consume different macronutrients can enhance your results.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Pre-Workout Nutrition</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Carbohydrates for energy (1-4 hours before)</li>
                    <li>• Moderate protein (0.3-0.4g per kg)</li>
                    <li>• Low fat to avoid digestive issues</li>
                    <li>• Hydration is crucial</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Post-Workout Nutrition</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Protein for muscle repair (0.3-0.4g per kg)</li>
                    <li>• Carbohydrates for glycogen restoration</li>
                    <li>• 3:1 carb-to-protein ratio ideal</li>
                    <li>• Consume within 30-60 minutes</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Meal Frequency</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 3-6 meals per day typically</li>
                    <li>• Distribute protein evenly</li>
                    <li>• Match energy needs to activity</li>
                    <li>• Consider personal preference</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Intermittent Fasting</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• 16:8 or 18:6 protocols common</li>
                    <li>• Focus on nutrient-dense foods</li>
                    <li>• Maintain adequate protein intake</li>
                    <li>• May support fat loss</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Tracking and Adjusting Your Macros</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Successfully implementing a macronutrient-based diet requires consistent tracking and periodic adjustments. Understanding how to monitor progress and make necessary changes is essential for long-term success.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Tracking Methods</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Food diary or mobile apps</li>
                    <li>• Kitchen scale for accuracy</li>
                    <li>• Nutrition labels and databases</li>
                    <li>• Regular weigh-ins and measurements</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Progress Monitoring</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Weekly weight measurements</li>
                    <li>• Body composition analysis</li>
                    <li>• Performance tracking</li>
                    <li>• Energy levels and mood</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Adjustment Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Small changes (100-200 calories)</li>
                    <li>• Wait 2-3 weeks before changes</li>
                    <li>• Adjust based on progress</li>
                    <li>• Consider activity level changes</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Common Pitfalls</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Underestimating portion sizes</li>
                    <li>• Forgetting cooking oils and condiments</li>
                    <li>• Not accounting for beverages</li>
                    <li>• Ignoring micronutrient needs</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special Considerations and Populations</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Different populations and health conditions may require specific macronutrient adjustments. Understanding these special considerations ensures safe and effective nutrition planning.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Pregnant and Nursing Women</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Increased protein needs (1.1-1.3g per kg)</li>
                    <li>• Higher calorie requirements</li>
                    <li>• Essential fatty acids crucial</li>
                    <li>• Consult healthcare provider</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Vegetarians and Vegans</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Combine plant proteins for completeness</li>
                    <li>• Monitor B12 and iron intake</li>
                    <li>• Include omega-3 sources</li>
                    <li>• May need higher protein intake</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Athletes and Bodybuilders</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Higher protein requirements</li>
                    <li>• Strategic carbohydrate timing</li>
                    <li>• Adequate fat for hormone production</li>
                    <li>• Consider supplement needs</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Medical Conditions</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Diabetes: monitor carb timing</li>
                    <li>• Kidney disease: limit protein</li>
                    <li>• Heart disease: focus on healthy fats</li>
                    <li>• Always consult healthcare provider</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Macro Calculator Effectively</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive macro calculator helps you determine the optimal macronutrient distribution for your specific goals and circumstances. By entering your age, gender, weight, height, activity level, and goals, the calculator provides personalized recommendations that you can use as a starting point for your nutrition plan.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Remember that these calculations provide estimates based on general formulas and population averages. Individual variations in metabolism, body composition, and lifestyle factors may require adjustments. Use the calculator as a foundation and fine-tune based on your progress, energy levels, and overall well-being.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're looking to lose weight, build muscle, improve athletic performance, or simply maintain a healthy lifestyle, understanding and properly implementing macronutrient ratios can significantly enhance your results. Combine these calculations with consistent tracking, regular exercise, and adequate sleep for optimal health and fitness outcomes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MacroCalculatorAbout; 