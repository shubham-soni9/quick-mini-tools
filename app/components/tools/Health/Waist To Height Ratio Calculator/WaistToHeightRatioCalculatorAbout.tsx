import React from "react";

const WaistToHeightRatioCalculatorAbout: React.FC = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Waist-to-Height Ratio?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Waist-to-Height Ratio (WHtR) is a simple yet powerful health metric that compares your waist circumference to your height. This ratio has emerged as a more accurate predictor of cardiovascular health risks than traditional measures like Body Mass Index (BMI). The concept is straightforward: you divide your waist measurement by your height, both measured in the same units. The resulting ratio provides insight into how your body fat is distributed, which is crucial for understanding health risks associated with obesity and metabolic disorders.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why Waist-to-Height Ratio Matters</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Unlike BMI, which only considers total body weight relative to height, WHtR specifically focuses on central obesity—the accumulation of fat around the waist and abdomen. This type of fat distribution is particularly dangerous because visceral fat (fat stored around internal organs) is metabolically active and releases inflammatory substances that can damage blood vessels and increase the risk of chronic diseases. Research has consistently shown that individuals with higher waist-to-height ratios face significantly greater risks of developing cardiovascular disease, type 2 diabetes, and other metabolic conditions, regardless of their overall BMI.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind WHtR</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The scientific basis for WHtR stems from decades of research into body composition and health outcomes. Studies have demonstrated that abdominal fat is more harmful than subcutaneous fat (fat stored under the skin) because it produces hormones and inflammatory molecules that can interfere with insulin sensitivity, increase blood pressure, and promote atherosclerosis. The waist-to-height ratio effectively captures this risk by measuring the circumference of the waist, which correlates strongly with visceral fat content, and comparing it to height, which provides a proportional reference point that accounts for different body sizes.
            </p>

            <h4 className="text-xl font-semibold mb-3">WHtR vs. Other Health Metrics</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">WHtR vs. BMI</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  While BMI is widely used, it has significant limitations. BMI doesn't distinguish between muscle and fat, and it doesn't account for fat distribution. A muscular athlete might have a high BMI but low health risks, while someone with a normal BMI but high waist circumference could be at significant risk. WHtR addresses these limitations by focusing specifically on central obesity.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">WHtR vs. Waist Circumference</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Waist circumference alone is useful but doesn't account for body size differences. A 40-inch waist on a 6-foot person is very different from a 40-inch waist on a 5-foot person. WHtR normalizes waist circumference by height, making it more accurate across different body types and ethnicities.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">WHtR vs. Waist-to-Hip Ratio</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Waist-to-hip ratio (WHR) compares waist circumference to hip circumference. While WHR is also useful, WHtR is simpler to calculate and has been shown to be equally or more predictive of cardiovascular risk. WHtR also doesn't require measuring hip circumference, making it more convenient for self-assessment.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">WHtR vs. Body Fat Percentage</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Body fat percentage provides information about total body fat but doesn't indicate where the fat is stored. Two people with the same body fat percentage can have very different health risks depending on fat distribution. WHtR specifically addresses this limitation by focusing on central fat accumulation.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding WHtR Categories and Risk Levels</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              WHtR categories are based on extensive research that has identified specific thresholds associated with different levels of health risk. These categories help individuals understand their current health status and take appropriate action to improve their health outcomes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Very Low Risk (WHtR &lt; 0.35)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Excellent cardiovascular health indicators</li>
                  <li>• Low risk of metabolic disorders</li>
                  <li>• Optimal fat distribution</li>
                  <li>• Maintain current healthy lifestyle</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Low Risk (0.35 - 0.42/0.43)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Good health status</li>
                  <li>• Moderate risk of health complications</li>
                  <li>• Some central fat accumulation</li>
                  <li>• Focus on maintenance and prevention</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Moderate Risk (0.42/0.43 - 0.49/0.53)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Increased cardiovascular risk</li>
                  <li>• Higher likelihood of metabolic issues</li>
                  <li>• Significant central obesity</li>
                  <li>• Lifestyle modifications recommended</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">High Risk (0.49/0.53 - 0.54/0.58)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Substantial health risks</li>
                  <li>• High probability of chronic diseases</li>
                  <li>• Severe central obesity</li>
                  <li>• Medical consultation advised</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Measure Your Waist-to-Height Ratio</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Measure Your Waist</h5>
                <p className="text-sm text-base-content/70">
                  Stand straight and locate the narrowest part of your waist, typically between your ribs and hips. If you can't find a narrow point, measure at the level of your navel. Wrap a flexible measuring tape around your waist, ensuring it's parallel to the floor and snug but not tight. Take the measurement while breathing normally, not holding your breath.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Measure Your Height</h5>
                <p className="text-sm text-base-content/70">
                  Stand against a wall with your back straight, heels together, and head level. Mark the highest point of your head on the wall, then measure the distance from the floor to this mark. Ensure you're measuring in the same units as your waist measurement (centimeters or inches).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Calculate the Ratio</h5>
                <p className="text-sm text-base-content/70">
                  Divide your waist circumference by your height. For example, if your waist is 80 cm and your height is 170 cm, your WHtR would be 80 ÷ 170 = 0.47. This ratio can then be compared to the established risk categories to assess your health status.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Health Implications of High WHtR</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cardiovascular Disease</h5>
                <p className="text-sm text-base-content/70">
                  High WHtR is strongly associated with increased risk of heart disease, stroke, and other cardiovascular conditions. Visceral fat produces inflammatory cytokines that can damage blood vessels and promote atherosclerosis. Studies have shown that individuals with WHtR above 0.5 have significantly higher rates of cardiovascular events compared to those with lower ratios.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Type 2 Diabetes</h5>
                <p className="text-sm text-base-content/70">
                  Central obesity is a major risk factor for insulin resistance and type 2 diabetes. Visceral fat releases fatty acids and inflammatory molecules that interfere with insulin signaling, leading to elevated blood glucose levels. Research indicates that WHtR is a better predictor of diabetes risk than BMI alone.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Metabolic Syndrome</h5>
                <p className="text-sm text-base-content/70">
                  High WHtR is a key component of metabolic syndrome, a cluster of conditions that increase the risk of heart disease, stroke, and diabetes. These conditions include high blood pressure, high blood sugar, excess body fat around the waist, and abnormal cholesterol levels. WHtR has been shown to be more predictive of metabolic syndrome than other anthropometric measures.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cancer Risk</h5>
                <p className="text-sm text-base-content/70">
                  Emerging research suggests that high WHtR may be associated with increased risk of certain cancers, particularly those related to hormonal factors such as breast and colorectal cancer. The inflammatory environment created by visceral fat may contribute to cancer development and progression.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Strategies to Improve Your WHtR</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Improving your waist-to-height ratio involves reducing central obesity through a combination of dietary changes, physical activity, and lifestyle modifications. Here are evidence-based strategies to help you achieve a healthier WHtR:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Dietary Approaches</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Reduce refined carbohydrates and added sugars</li>
                    <li>• Increase fiber intake from whole foods</li>
                    <li>• Choose lean protein sources</li>
                    <li>• Include healthy fats in moderation</li>
                    <li>• Practice portion control</li>
                    <li>• Limit processed foods and trans fats</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Physical Activity</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Engage in regular aerobic exercise</li>
                    <li>• Include strength training exercises</li>
                    <li>• Aim for 150+ minutes of moderate activity weekly</li>
                    <li>• Incorporate high-intensity interval training</li>
                    <li>• Stay active throughout the day</li>
                    <li>• Focus on exercises that engage core muscles</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Lifestyle Factors Affecting WHtR</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Sleep Quality</h5>
                <p className="text-sm text-base-content/70">
                  Poor sleep quality and insufficient sleep duration have been linked to increased abdominal fat accumulation. Sleep deprivation affects hormones that regulate hunger and satiety, leading to increased calorie intake and reduced energy expenditure. Aim for 7-9 hours of quality sleep per night to support healthy body composition.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Stress Management</h5>
                <p className="text-sm text-base-content/70">
                  Chronic stress can lead to increased cortisol production, which promotes fat storage around the waist. Stress management techniques such as meditation, yoga, deep breathing exercises, and regular physical activity can help reduce cortisol levels and improve body composition.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Alcohol Consumption</h5>
                <p className="text-sm text-base-content/70">
                  Excessive alcohol consumption can contribute to central obesity through increased calorie intake and effects on fat metabolism. Moderate alcohol consumption (up to one drink per day for women, two for men) is generally acceptable, but excessive intake should be avoided for optimal health.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring and Tracking Progress</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Regular monitoring of your WHtR can help you track progress and maintain motivation. Here are effective strategies for monitoring your health metrics:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Measurement Frequency</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Measure WHtR monthly for tracking</li>
                    <li>• Take measurements at the same time of day</li>
                    <li>• Use consistent measurement techniques</li>
                    <li>• Record measurements in a health journal</li>
                    <li>• Consider using digital tracking apps</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Additional Metrics</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Track body weight changes</li>
                    <li>• Monitor blood pressure regularly</li>
                    <li>• Check blood glucose levels if at risk</li>
                    <li>• Assess energy levels and mood</li>
                    <li>• Monitor physical fitness improvements</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">When to Seek Medical Advice</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While WHtR is a useful screening tool, it's important to consult healthcare professionals in certain situations:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">High WHtR Values</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• WHtR above 0.54 for women</li>
                    <li>• WHtR above 0.58 for men</li>
                    <li>• Rapid increase in waist circumference</li>
                    <li>• Presence of other risk factors</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Health Concerns</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Family history of heart disease</li>
                    <li>• Existing medical conditions</li>
                    <li>• Difficulty losing weight</li>
                    <li>• Unexplained symptoms</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Waist-to-Height Ratio Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive WHtR calculator provides accurate assessments of your health status based on your measurements. Simply enter your waist circumference, height, weight, age, and gender to receive detailed analysis including your WHtR value, risk category, health recommendations, and visual representations of your data. The calculator also provides BMI analysis and ideal weight ranges to give you a complete picture of your health metrics.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're monitoring your health, working toward fitness goals, or assessing cardiovascular risk, understanding your waist-to-height ratio is an essential step toward better health outcomes. Use our calculator regularly to track your progress and make informed decisions about your lifestyle and health management strategies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaistToHeightRatioCalculatorAbout; 