import React from "react";

const DailyCalorieNeedsCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Daily Calorie Needs Calculator?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A Daily Calorie Needs Calculator is an essential tool that helps individuals determine their optimal daily calorie intake based on various personal factors including age, gender, weight, height, activity level, and health goals. This calculator uses scientifically validated formulas to estimate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE), providing you with personalized nutrition guidance for weight management, muscle building, or maintaining a healthy lifestyle.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Your Metabolism</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Your metabolism is the complex biochemical process that converts food into energy to fuel all bodily functions. It's influenced by numerous factors including genetics, age, body composition, hormonal balance, and lifestyle choices. Understanding your unique metabolic rate is crucial for making informed decisions about your nutrition and fitness routine.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind Calorie Calculation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator employs the Mifflin-St Jeor Equation, which is widely recognized as one of the most accurate formulas for estimating Basal Metabolic Rate (BMR). This equation takes into account your age, gender, weight, and height to calculate the number of calories your body needs at complete rest to maintain basic physiological functions such as breathing, circulation, cell production, nutrient processing, protein synthesis, and ion transport.
            </p>

            <h4 className="text-xl font-semibold mb-3">Components of Daily Calorie Needs</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Basal Metabolic Rate (BMR)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  BMR represents 60-75% of your total daily calorie expenditure and is the energy required to maintain basic life functions while at complete rest. This includes breathing, blood circulation, cell production, nutrient processing, protein synthesis, and ion transport. BMR is influenced by factors such as age, gender, body size, and body composition.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Physical Activity Level</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Physical activity accounts for 15-30% of daily calorie expenditure and includes all movement from daily activities, exercise, and sports. The more active you are, the higher your calorie needs will be. Activity levels are categorized from sedentary to extremely active based on your exercise frequency and intensity.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Thermic Effect of Food (TEF)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  TEF represents 5-10% of daily calorie expenditure and is the energy required to digest, absorb, and metabolize the food you consume. Protein has the highest thermic effect (20-30%), followed by carbohydrates (5-10%), and fats (0-3%). This is why high-protein diets can slightly increase your metabolic rate.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Non-Exercise Activity Thermogenesis (NEAT)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  NEAT includes all the calories burned through daily activities that aren't formal exercise, such as fidgeting, walking, standing, and other spontaneous movements. NEAT can vary significantly between individuals and can account for 100-800 calories per day.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Activity Level Classifications</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding your activity level is crucial for accurate calorie calculations. The calculator uses standardized activity multipliers that have been validated through research to estimate your Total Daily Energy Expenditure (TDEE).
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Sedentary (Multiplier: 1.2)</h5>
                <p className="text-sm text-base-content/70">
                  Little or no exercise, desk job. This includes individuals who spend most of their day sitting and engage in minimal physical activity. Examples include office workers, students, or individuals with limited mobility.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Lightly Active (Multiplier: 1.375)</h5>
                <p className="text-sm text-base-content/70">
                  Light exercise 1-3 days per week. This includes activities like walking, light jogging, or recreational sports. Individuals in this category might take occasional walks or participate in low-intensity fitness classes.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Moderately Active (Multiplier: 1.55)</h5>
                <p className="text-sm text-base-content/70">
                  Moderate exercise 3-5 days per week. This includes regular gym sessions, running, cycling, or other moderate-intensity activities. Most fitness enthusiasts fall into this category.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Very Active (Multiplier: 1.725)</h5>
                <p className="text-sm text-base-content/70">
                  Hard exercise 6-7 days per week. This includes intense training programs, competitive sports, or physically demanding jobs. Athletes and fitness professionals typically fall into this category.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Extremely Active (Multiplier: 1.9)</h5>
                <p className="text-sm text-base-content/70">
                  Very hard exercise, physical job, or training twice per day. This includes elite athletes, construction workers, or individuals with extremely demanding physical routines.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Weight Management Goals</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Your calorie needs will vary depending on your specific weight management goals. Understanding how to adjust your calorie intake for different objectives is essential for achieving sustainable results.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Weight Loss</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  To lose weight, you need to create a calorie deficit by consuming fewer calories than your body burns. A moderate deficit of 500 calories per day typically results in a weight loss of about 1 pound per week. This approach is sustainable and helps preserve muscle mass while losing fat.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Weight Maintenance</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  To maintain your current weight, consume calories equal to your TDEE. This creates energy balance where calories in equal calories out. Regular monitoring and adjustments may be necessary as your body composition and activity levels change over time.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Weight Gain</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  To gain weight, particularly muscle mass, you need a calorie surplus. A moderate surplus of 300-500 calories per day is typically sufficient for muscle building while minimizing fat gain. This should be combined with resistance training for optimal results.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Macronutrient Distribution</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Beyond total calories, the distribution of macronutrients (protein, carbohydrates, and fats) plays a crucial role in achieving your health and fitness goals. Each macronutrient serves specific functions in the body and should be consumed in appropriate proportions.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Protein Requirements</h5>
                <p className="text-sm text-base-content/70">
                  Protein is essential for muscle building, repair, and maintenance. The recommended intake ranges from 1.6-2.2 grams per kilogram of body weight for active individuals. Protein provides 4 calories per gram and should be distributed throughout the day for optimal muscle protein synthesis. Good sources include lean meats, fish, eggs, dairy products, legumes, and plant-based proteins.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Carbohydrate Requirements</h5>
                <p className="text-sm text-base-content/70">
                  Carbohydrates are the body's preferred energy source, especially for high-intensity activities. They provide 4 calories per gram and should make up 45-65% of total calories for most individuals. Focus on complex carbohydrates from whole grains, fruits, vegetables, and legumes while limiting refined sugars and processed foods.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Fat Requirements</h5>
                <p className="text-sm text-base-content/70">
                  Dietary fats are essential for hormone production, vitamin absorption, and brain health. They provide 9 calories per gram and should constitute 20-35% of total calories. Prioritize healthy fats from sources like nuts, seeds, avocados, olive oil, and fatty fish while limiting saturated and trans fats.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting Calorie Needs</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Several factors can influence your daily calorie requirements, making it important to regularly reassess your needs as circumstances change.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Age and Metabolism</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Metabolism naturally slows with age</li>
                  <li>• Muscle mass typically decreases after age 30</li>
                  <li>• Calorie needs may decrease by 2-3% per decade</li>
                  <li>• Regular exercise can help maintain metabolic rate</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Body Composition</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Muscle tissue burns more calories than fat</li>
                  <li>• Higher muscle mass increases BMR</li>
                  <li>• Body composition affects activity multipliers</li>
                  <li>• Regular strength training builds muscle mass</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Hormonal Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Thyroid hormones regulate metabolic rate</li>
                  <li>• Insulin sensitivity affects energy utilization</li>
                  <li>• Stress hormones can impact appetite and metabolism</li>
                  <li>• Sleep quality influences hunger hormones</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Environmental Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Temperature affects energy expenditure</li>
                  <li>• Altitude increases calorie needs</li>
                  <li>• Climate adaptation requires energy</li>
                  <li>• Seasonal changes may affect activity levels</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using the Calculator Effectively</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              To get the most accurate results from our Daily Calorie Needs Calculator, it's important to provide honest and accurate information about your current situation and be prepared to make adjustments based on your progress and changing circumstances.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Gather Accurate Measurements</h5>
                <p className="text-sm text-base-content/70">
                  Measure your current weight and height using reliable scales and measuring tools. For the most accurate results, weigh yourself in the morning after using the bathroom and before eating. Height should be measured without shoes, standing straight against a wall.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Assess Your Activity Level Honestly</h5>
                <p className="text-sm text-base-content/70">
                  Be realistic about your current activity level. Consider both structured exercise and daily activities. If you're unsure, it's better to underestimate rather than overestimate your activity level, as this will give you a more conservative calorie target.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Set Realistic Goals</h5>
                <p className="text-sm text-base-content/70">
                  Choose a weight management goal that aligns with your lifestyle and timeline. Remember that sustainable weight loss typically occurs at a rate of 1-2 pounds per week, while muscle building is a slower process that requires patience and consistency.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Monitor and Adjust</h5>
                <p className="text-sm text-base-content/70">
                  Track your progress over time and be prepared to adjust your calorie intake based on results. If you're not seeing the expected changes after 2-3 weeks, consider recalculating your needs or consulting with a healthcare professional.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Mistakes to Avoid</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding common pitfalls can help you achieve better results and avoid frustration in your health and fitness journey.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Overestimating Activity Level</h5>
                <p className="text-sm text-base-content/70">
                  Many people overestimate their activity level, leading to calorie targets that are too high. Be honest about your exercise frequency, intensity, and duration. Remember that daily activities like walking around the office don't count as moderate exercise.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Setting Unrealistic Goals</h5>
                <p className="text-sm text-base-content/70">
                  Aiming for rapid weight loss or extreme calorie deficits can be counterproductive and potentially harmful. Sustainable changes require time and patience. Focus on creating healthy habits rather than quick fixes.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ignoring Hunger and Energy Levels</h5>
                <p className="text-sm text-base-content/70">
                  While calorie counting is useful, it's also important to listen to your body's hunger and energy signals. If you're constantly tired, irritable, or experiencing extreme hunger, your calorie target may be too low.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Not Accounting for Changes</h5>
                <p className="text-sm text-base-content/70">
                  Your calorie needs will change as you lose or gain weight, change activity levels, or age. Regularly reassess your needs and adjust your calorie intake accordingly to continue making progress toward your goals.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">When to Consult a Professional</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While our calculator provides a good starting point, there are situations where professional guidance is recommended to ensure your health and safety.
            </p>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Consider consulting with a registered dietitian, nutritionist, or healthcare provider if you:
              </p>
              <ul className="space-y-1 text-sm text-base-content/70">
                <li>• Have underlying health conditions such as diabetes, heart disease, or thyroid disorders</li>
                <li>• Are pregnant or breastfeeding</li>
                <li>• Have a history of eating disorders</li>
                <li>• Are taking medications that affect metabolism or appetite</li>
                <li>• Have specific dietary restrictions or food allergies</li>
                <li>• Are an athlete with specific performance goals</li>
                <li>• Have been struggling to achieve your goals despite following calculated recommendations</li>
                <li>• Experience unusual symptoms when changing your diet</li>
              </ul>
            </div>

            <h4 className="text-xl font-semibold mb-3">Integrating Calorie Tracking with Overall Health</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While understanding your calorie needs is important, it's just one piece of the health and wellness puzzle. A comprehensive approach to health includes multiple factors that work together to support your overall well-being.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Quality Over Quantity</h5>
                <p className="text-sm text-base-content/70">
                  Focus on nutrient-dense foods that provide vitamins, minerals, and other beneficial compounds. A 100-calorie apple provides more nutritional value than 100 calories of candy. Choose whole, minimally processed foods whenever possible.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Hydration and Sleep</h5>
                <p className="text-sm text-base-content/70">
                  Adequate hydration and quality sleep are essential for optimal metabolism and overall health. Aim for 7-9 hours of sleep per night and drink enough water throughout the day. These factors can significantly impact your energy levels and appetite regulation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Stress Management</h5>
                <p className="text-sm text-base-content/70">
                  Chronic stress can affect your metabolism, appetite, and food choices. Incorporate stress-reduction techniques such as meditation, yoga, or regular exercise into your routine. Managing stress is crucial for maintaining a healthy relationship with food.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Consistency and Patience</h5>
                <p className="text-sm text-base-content/70">
                  Sustainable health changes take time and consistency. Focus on building healthy habits rather than seeking quick results. Small, consistent changes over time lead to lasting improvements in health and well-being.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Role of Technology in Nutrition</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Modern technology has made it easier than ever to track and manage your nutrition. Our Daily Calorie Needs Calculator is designed to provide accurate, personalized recommendations based on the latest scientific research and validated formulas.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              By using our calculator regularly and adjusting your approach based on your progress and changing circumstances, you can develop a sustainable, personalized nutrition plan that supports your health and fitness goals. Remember that the goal is not just to meet a calorie target, but to nourish your body with the right nutrients in the right amounts to support optimal health and performance.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're looking to lose weight, build muscle, maintain your current physique, or simply improve your overall health, understanding your daily calorie needs is the foundation for making informed decisions about your nutrition. Use our calculator as a starting point, but always listen to your body and be willing to adjust your approach as needed. The journey to better health is personal and unique to each individual, and our tool is here to support you every step of the way.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyCalorieNeedsCalculatorAbout; 