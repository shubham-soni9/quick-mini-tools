import React from "react";

const BodyFatPercentageCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Body Fat Percentage?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Body fat percentage is a crucial health metric that represents the proportion of your total body weight that consists of fat tissue. Unlike simple weight measurements, body fat percentage provides a more accurate assessment of body composition by distinguishing between fat mass and lean mass (muscle, bone, organs, and water). This distinction is essential because two individuals can have the same weight but vastly different body compositions, leading to different health implications and fitness levels.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Body Fat Percentage Matters</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding your body fat percentage is fundamental to health assessment, fitness planning, and disease prevention. While body weight alone can be misleading, body fat percentage offers insights into your actual body composition and health status. It helps distinguish between healthy weight loss (fat loss) and unhealthy weight loss (muscle loss), guides fitness goals, and provides early warning signs for various health conditions.
            </p>

            <h4 className="text-xl font-semibold mb-3">Body Fat Categories and Health Implications</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Essential Fat (Men: 2-5%, Women: 10-13%)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Essential fat is the minimum amount required for basic physiological functions and survival. This fat is stored in bone marrow, organs, and the central nervous system. It's crucial for hormone production, vitamin absorption, and organ protection. Going below essential fat levels can cause serious health problems including hormonal imbalances, organ dysfunction, and decreased immune function.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Athletes (Men: 6-13%, Women: 14-20%)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This range is optimal for athletic performance and competitive sports. Athletes maintain this level to maximize power-to-weight ratios while preserving essential fat stores. Elite athletes may have even lower percentages, but this requires careful monitoring and nutrition planning to avoid health complications.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Fitness (Men: 14-17%, Women: 21-24%)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This range represents excellent health and fitness levels. Individuals in this category typically have good muscle tone, cardiovascular fitness, and overall health. This is often the target range for fitness enthusiasts and those pursuing general health and wellness goals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Average (Men: 18-24%, Women: 25-31%)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This range represents typical body fat levels for the general population. While not necessarily unhealthy, individuals in this range may benefit from lifestyle improvements to move toward the fitness category. Regular exercise and balanced nutrition can help optimize body composition.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Obese (Men: 25%+, Women: 32%+)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Higher body fat percentages are associated with increased health risks including heart disease, diabetes, high blood pressure, and certain cancers. This range indicates a need for lifestyle changes including diet modification, increased physical activity, and potentially medical consultation.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Methods for Measuring Body Fat Percentage</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Several methods exist for estimating body fat percentage, each with varying levels of accuracy, cost, and accessibility. Understanding these methods helps you choose the most appropriate option for your needs and interpret results correctly.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Navy Method (Circumference Measurements)</h5>
                <p className="text-sm text-base-content/70">
                  The Navy Method is one of the most accurate field methods for estimating body fat percentage. It uses body circumference measurements and height to calculate body fat percentage using gender-specific formulas. For men: 495/(1.0324 - 0.19077×log10(waist-neck) + 0.15456×log10(height)) - 450. For women: 495/(1.29579 - 0.35004×log10(waist+hip-neck) + 0.22100×log10(height)) - 450. This method has an error rate of approximately ±3-4% and is widely used by military and fitness professionals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">BMI Method</h5>
                <p className="text-sm text-base-content/70">
                  The BMI Method estimates body fat percentage using Body Mass Index (BMI) and age. For men: (1.20 × BMI) + (0.23 × age) - 16.2. For women: (1.20 × BMI) + (0.23 × age) - 5.4. While this method requires fewer measurements, it's less accurate than circumference methods because it doesn't account for individual body composition differences. BMI may misclassify muscular individuals as having high body fat.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Waist-to-Hip Ratio Method</h5>
                <p className="text-sm text-base-content/70">
                  This method uses the ratio of waist circumference to hip circumference to estimate body fat percentage. It's based on the principle that fat distribution affects health risks. The formula varies by gender and provides a rough estimate of body fat percentage. While less accurate than other methods, it's useful for assessing fat distribution patterns and associated health risks.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Advanced Measurement Techniques</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">DEXA (Dual-Energy X-ray Absorptiometry)</h5>
                <p className="text-sm text-base-content/70">
                  DEXA is considered the gold standard for body composition analysis, providing detailed measurements with ±1-2% accuracy. It uses low-dose X-rays to distinguish between fat, muscle, and bone mass. DEXA scans provide regional body composition data and are commonly used in research and clinical settings.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Hydrostatic Weighing</h5>
                <p className="text-sm text-base-content/70">
                  This method measures body density by weighing a person underwater. Fat tissue is less dense than water, while muscle and bone are more dense. The difference between dry weight and underwater weight is used to calculate body fat percentage. This method is highly accurate but requires specialized equipment.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Air Displacement Plethysmography (Bod Pod)</h5>
                <p className="text-sm text-base-content/70">
                  Similar to hydrostatic weighing, this method measures body volume using air displacement instead of water. The person sits in a sealed chamber while air pressure changes are measured. This method is comfortable and accurate but requires expensive equipment typically found in research facilities.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Bioelectrical Impedance Analysis (BIA)</h5>
                <p className="text-sm text-base-content/70">
                  BIA devices send a small electrical current through the body and measure resistance. Fat tissue conducts electricity differently than muscle tissue. While convenient and affordable, accuracy varies significantly based on hydration status, recent meals, and device quality.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting Body Fat Percentage</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Age and Gender</h5>
                <p className="text-sm text-base-content/70">
                  Body fat percentage naturally increases with age due to decreased muscle mass, slower metabolism, and hormonal changes. Women typically have higher body fat percentages than men due to biological differences including reproductive functions and hormone production. Healthy body fat ranges are higher for older adults and vary by gender.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Genetics and Body Type</h5>
                <p className="text-sm text-base-content/70">
                  Genetic factors influence body fat distribution, metabolism, and the body's tendency to store fat. Some individuals naturally carry more body fat while maintaining good health, while others may struggle to maintain healthy fat levels despite similar lifestyles. Understanding your genetic predisposition helps set realistic goals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Lifestyle and Activity Level</h5>
                <p className="text-sm text-base-content/70">
                  Physical activity level significantly impacts body fat percentage. Regular exercise, especially resistance training, helps build muscle mass and reduce body fat. Sedentary lifestyles contribute to increased body fat and decreased muscle mass. Diet quality, sleep patterns, and stress levels also play crucial roles in body composition.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Health Implications of Body Fat Percentage</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Body fat percentage has profound implications for health, affecting everything from metabolic function to disease risk. Understanding these relationships helps motivate healthy lifestyle choices and guides medical interventions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Metabolic Health</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Insulin sensitivity and glucose metabolism</li>
                    <li>• Resting metabolic rate and energy expenditure</li>
                    <li>• Hormone production and regulation</li>
                    <li>• Inflammation and oxidative stress levels</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Cardiovascular Health</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Blood pressure regulation</li>
                    <li>• Cholesterol and triglyceride levels</li>
                    <li>• Heart disease and stroke risk</li>
                    <li>• Arterial stiffness and blood flow</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Body Fat Distribution and Health Risks</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Not all body fat is created equal. The location of fat storage significantly impacts health risks and should be considered alongside total body fat percentage.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Subcutaneous Fat</h5>
                  <p className="text-sm text-base-content/70">
                    Subcutaneous fat is stored under the skin and can be measured with calipers or pinched between fingers. While excess subcutaneous fat can affect appearance and mobility, it's generally less harmful than visceral fat. This type of fat serves as energy storage and insulation.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Visceral Fat</h5>
                  <p className="text-sm text-base-content/70">
                    Visceral fat surrounds internal organs and is more metabolically active and dangerous to health. It's associated with increased risk of heart disease, diabetes, and metabolic syndrome. Waist circumference is a good indicator of visceral fat levels, with measurements above 40 inches for men and 35 inches for women indicating increased risk.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Strategies for Optimizing Body Fat Percentage</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Achieving and maintaining a healthy body fat percentage requires a comprehensive approach that addresses nutrition, exercise, and lifestyle factors. Sustainable changes are more effective than quick fixes.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Nutrition Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Create a moderate caloric deficit for fat loss</li>
                    <li>• Prioritize protein intake to preserve muscle mass</li>
                    <li>• Include healthy fats for hormone production</li>
                    <li>• Choose whole foods over processed options</li>
                    <li>• Practice portion control and mindful eating</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Exercise Recommendations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Combine resistance training with cardio</li>
                    <li>• Focus on compound movements for efficiency</li>
                    <li>• Include high-intensity interval training</li>
                    <li>• Aim for 150+ minutes of moderate activity weekly</li>
                    <li>• Prioritize consistency over intensity</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring and Tracking Progress</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Regular monitoring of body fat percentage helps track progress, adjust strategies, and maintain motivation. However, it's important to understand natural fluctuations and focus on long-term trends rather than individual measurements.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Measurement Frequency</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Measure monthly for long-term tracking</li>
                    <li>• Use consistent timing and conditions</li>
                    <li>• Avoid daily measurements due to fluctuations</li>
                    <li>• Document measurements with photos and notes</li>
                    <li>• Consider seasonal variations in body composition</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Progress Indicators</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Body fat percentage trends over time</li>
                    <li>• Changes in body measurements</li>
                    <li>• Improvements in strength and endurance</li>
                    <li>• Better fitting clothes and appearance</li>
                    <li>• Enhanced energy levels and mood</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Myths and Misconceptions</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Many misconceptions surround body fat percentage and body composition. Understanding these myths helps set realistic expectations and avoid harmful practices.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Myth: Lower is Always Better</h5>
                  <p className="text-sm text-base-content/70">
                    Extremely low body fat percentages can cause serious health problems including hormonal imbalances, decreased immune function, and organ dysfunction. Essential fat is necessary for survival and optimal health.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Myth: Spot Reduction Works</h5>
                  <p className="text-sm text-base-content/70">
                    You cannot target fat loss from specific areas through exercise alone. Fat loss occurs throughout the body based on genetics and individual patterns. Focus on overall body fat reduction through diet and exercise.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Myth: Muscle Weighs More Than Fat</h5>
                  <p className="text-sm text-base-content/70">
                    A pound of muscle and a pound of fat weigh the same, but muscle is more dense and takes up less space. This is why body composition matters more than weight alone.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Myth: Cardio is Best for Fat Loss</h5>
                  <p className="text-sm text-base-content/70">
                    While cardio burns calories, resistance training is crucial for building muscle mass, which increases resting metabolic rate and improves body composition. A combination of both is most effective.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">When to Seek Professional Help</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While body fat percentage calculators provide useful estimates, certain situations require professional guidance to ensure safety and effectiveness.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Medical Consultation</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Extremely high or low body fat percentages</li>
                    <li>• Rapid unexplained changes in body composition</li>
                    <li>• Underlying health conditions affecting metabolism</li>
                    <li>• Eating disorders or disordered eating patterns</li>
                    <li>• Hormonal imbalances or endocrine disorders</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Professional Guidance</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Certified personal trainers for exercise programming</li>
                    <li>• Registered dietitians for nutrition planning</li>
                    <li>• Sports medicine specialists for athletic goals</li>
                    <li>• Mental health professionals for body image issues</li>
                    <li>• Physical therapists for movement limitations</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Body Fat Percentage Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive body fat percentage calculator provides accurate estimates using multiple validated methods. Simply enter your measurements to receive detailed body fat percentage calculations, health risk assessments, and personalized recommendations. The calculator includes visual charts showing body composition breakdown, progress tracking over time, and comparisons with healthy ranges for your age and gender.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're tracking fitness progress, assessing health risks, or setting body composition goals, understanding your body fat percentage is essential for making informed health decisions. Use our calculator regularly to monitor changes, adjust your approach, and maintain motivation on your health and fitness journey. Remember that body fat percentage is just one component of overall health, and should be considered alongside other factors like physical fitness, nutrition, and mental well-being.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyFatPercentageCalculatorAbout; 