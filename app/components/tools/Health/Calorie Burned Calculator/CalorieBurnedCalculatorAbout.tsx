import React from "react";

const CalorieBurnedCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Calorie Burned Calculator?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A Calorie Burned Calculator is an essential fitness tool that helps individuals estimate the number of calories they expend during various physical activities and exercises. By using scientifically validated MET (Metabolic Equivalent of Task) values, this calculator provides accurate estimates of energy expenditure based on your body weight, activity type, and duration. Understanding your calorie burn is crucial for weight management, fitness planning, and achieving your health goals.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Calories and Energy Expenditure</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Calories are units of energy that your body uses to perform all its functions, from basic metabolic processes to intense physical activities. When you exercise, your body burns calories to fuel muscle contractions, maintain body temperature, and support increased heart and breathing rates. The number of calories burned depends on several factors including your body weight, activity intensity, duration, and individual metabolic rate.
            </p>

            <h4 className="text-xl font-semibold mb-3">How MET Values Work in Calorie Calculation</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              MET (Metabolic Equivalent of Task) is a standardized measure of energy expenditure that compares the energy cost of an activity to your resting metabolic rate. One MET equals the energy you burn while sitting quietly, which is approximately 1 calorie per kilogram of body weight per hour. Activities with higher MET values burn more calories. For example, walking at 3 mph has a MET value of 3.5, meaning it burns 3.5 times more calories than sitting still.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind Calorie Burn Calculation</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Our calculator uses the scientifically validated formula: Calories Burned = (MET × 3.5 × Weight in kg) ÷ 200 × Duration in minutes. This formula accounts for:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Body Weight Factor</h5>
                  <p className="text-sm text-base-content/70">
                    Heavier individuals burn more calories during the same activity because they require more energy to move their body mass. This is why weight is a crucial input in calorie calculations.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Activity Intensity</h5>
                  <p className="text-sm text-base-content/70">
                    MET values range from 1.0 (sleeping) to over 20 (intense activities). Higher MET values indicate more vigorous activities that burn significantly more calories per minute.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Duration Impact</h5>
                  <p className="text-sm text-base-content/70">
                    Longer activity sessions result in higher total calorie burn. However, the relationship isn't always linear due to factors like fatigue and efficiency improvements.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Individual Variations</h5>
                  <p className="text-sm text-base-content/70">
                    Age, gender, fitness level, and body composition can affect actual calorie burn. Our calculator provides estimates based on average values for the general population.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Activities and Their Calorie-Burning Potential</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Low-Intensity Activities (1-3 METs)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Sitting quietly: 1.0 MET</li>
                  <li>• Standing: 1.3 METs</li>
                  <li>• Walking slowly (2 mph): 2.0 METs</li>
                  <li>• Light household chores: 2.0-2.5 METs</li>
                  <li>• Gentle yoga: 2.5 METs</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Moderate-Intensity Activities (3-6 METs)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Walking (3 mph): 3.5 METs</li>
                  <li>• Cycling (leisure): 4.0 METs</li>
                  <li>• Dancing: 5.0 METs</li>
                  <li>• Hiking: 6.0 METs</li>
                  <li>• Weightlifting: 6.0 METs</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">High-Intensity Activities (6-10 METs)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Swimming (moderate): 6.0 METs</li>
                  <li>• Aerobics: 7.3 METs</li>
                  <li>• Running (6 mph): 9.8 METs</li>
                  <li>• Jump rope: 12.3 METs</li>
                  <li>• Running (8 mph): 11.8 METs</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Very High-Intensity Activities (10+ METs)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Sprinting: 15+ METs</li>
                  <li>• High-intensity interval training: 12-16 METs</li>
                  <li>• Competitive sports: 8-15 METs</li>
                  <li>• Mountain climbing: 8-12 METs</li>
                  <li>• CrossFit workouts: 10-15 METs</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors That Influence Calorie Burn</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Body Composition</h5>
                <p className="text-sm text-base-content/70">
                  Muscle tissue is metabolically active and burns more calories than fat tissue, even at rest. Individuals with higher muscle mass typically burn more calories during exercise and have higher resting metabolic rates.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Age and Metabolism</h5>
                <p className="text-sm text-base-content/70">
                  Metabolic rate naturally decreases with age, primarily due to loss of muscle mass. This means older adults may burn fewer calories during the same activity compared to younger individuals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Fitness Level</h5>
                <p className="text-sm text-base-content/70">
                  Well-trained individuals may burn fewer calories during the same activity because their bodies become more efficient. However, they can typically perform higher-intensity activities for longer durations.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Environmental Factors</h5>
                <p className="text-sm text-base-content/70">
                  Temperature, humidity, altitude, and terrain can all affect calorie burn. Exercising in extreme heat or cold, at high altitudes, or on challenging terrain typically increases energy expenditure.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Calorie Burn Information for Weight Management</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Understanding your calorie burn is essential for effective weight management. To lose weight, you need to create a calorie deficit by burning more calories than you consume. To maintain weight, your calorie intake should equal your calorie expenditure. To gain weight, you need a calorie surplus.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Weight Loss Strategy</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Create a daily calorie deficit of 500-1000 calories</li>
                    <li>• Combine diet and exercise for best results</li>
                    <li>• Focus on sustainable lifestyle changes</li>
                    <li>• Monitor progress and adjust as needed</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Weight Maintenance</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Balance calorie intake with expenditure</li>
                    <li>• Regular physical activity is essential</li>
                    <li>• Monitor weight and adjust accordingly</li>
                    <li>• Focus on long-term habits</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Optimizing Your Workout for Maximum Calorie Burn</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While all physical activity burns calories, certain strategies can help you maximize your calorie burn during workouts and throughout the day.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">High-Intensity Interval Training (HIIT)</h5>
                  <p className="text-sm text-base-content/70">
                    HIIT workouts alternate between high-intensity bursts and recovery periods. This approach burns more calories in less time and creates an "afterburn effect" where your body continues to burn calories at an elevated rate for hours after the workout.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Compound Exercises</h5>
                  <p className="text-sm text-base-content/70">
                    Exercises that work multiple muscle groups simultaneously (like squats, deadlifts, and burpees) burn more calories than isolation exercises. They also build more muscle, which increases your resting metabolic rate.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Increasing Workout Duration</h5>
                  <p className="text-sm text-base-content/70">
                    Longer workouts burn more total calories. However, it's important to balance duration with intensity and recovery to prevent overtraining and injury.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Non-Exercise Activity Thermogenesis (NEAT)</h5>
                  <p className="text-sm text-base-content/70">
                    Increase daily movement through activities like walking, taking stairs, fidgeting, and standing. These activities can significantly contribute to your daily calorie burn without requiring dedicated workout time.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding the Afterburn Effect (EPOC)</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Excess Post-exercise Oxygen Consumption (EPOC), commonly known as the "afterburn effect," refers to the increased calorie burn that occurs after your workout ends. During intense exercise, your body uses more oxygen than it can immediately replace, creating an oxygen debt. After exercise, your body works to restore oxygen levels, repair muscle tissue, and return to its resting state, all of which require additional energy and burn extra calories.
            </p>

            <h4 className="text-xl font-semibold mb-3">Common Mistakes in Calorie Burn Estimation</h4>
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Overestimating Exercise Calories</h5>
                  <p className="text-sm text-base-content/70">
                    Many people overestimate how many calories they burn during exercise and then overeat, negating their weight loss efforts. It's important to use accurate calculators and not rely on fitness tracker estimates alone.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Ignoring Resting Metabolic Rate</h5>
                  <p className="text-sm text-base-content/70">
                    Your body burns calories even at rest. When calculating total daily energy expenditure, include your basal metabolic rate (BMR) plus activity calories, not just exercise calories.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Not Accounting for Adaptation</h5>
                  <p className="text-sm text-base-content/70">
                    As your fitness improves, your body becomes more efficient at performing the same activities, potentially burning fewer calories. You may need to increase intensity or duration to maintain the same calorie burn.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Focusing Only on Cardio</h5>
                  <p className="text-sm text-base-content/70">
                    While cardio burns calories during the workout, strength training builds muscle, which increases your resting metabolic rate and leads to long-term calorie burn benefits.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Integrating Calorie Burn Tracking into Your Fitness Routine</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Tracking your calorie burn can be a valuable tool for motivation and progress monitoring, but it should be part of a comprehensive fitness approach rather than the sole focus.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Setting Realistic Goals</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Start with achievable calorie burn targets</li>
                    <li>• Gradually increase intensity and duration</li>
                    <li>• Focus on consistency over perfection</li>
                    <li>• Celebrate progress, not just numbers</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Balancing Different Activities</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Include cardio, strength, and flexibility training</li>
                    <li>• Vary your workouts to prevent plateaus</li>
                    <li>• Allow adequate recovery between sessions</li>
                    <li>• Listen to your body and adjust as needed</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Calorie Burned Calculator Effectively</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive calorie burned calculator helps you make informed decisions about your fitness routine and nutrition planning. Simply enter your body weight, select your activities, and specify the duration to see your estimated calorie burn. You can add multiple activities to calculate your total daily energy expenditure from exercise.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're trying to lose weight, maintain your current weight, or simply understand your energy expenditure better, our calculator provides accurate estimates based on scientifically validated MET values. Use this information to plan your workouts, adjust your nutrition, and track your progress toward your health and fitness goals. Remember that these are estimates, and individual variations may apply based on your specific circumstances and fitness level.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalorieBurnedCalculatorAbout; 