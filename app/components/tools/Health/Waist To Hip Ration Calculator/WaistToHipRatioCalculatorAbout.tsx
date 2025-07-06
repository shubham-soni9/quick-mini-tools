import React from "react";

const WaistToHipRatioCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Waist-to-Hip Ratio (WHR)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Waist-to-Hip Ratio (WHR) is a simple yet powerful health metric that measures the proportion of fat stored around your waist compared to your hips. This ratio provides crucial insights into body fat distribution and serves as a more accurate predictor of health risks than body weight alone. Unlike BMI, which only considers height and weight, WHR specifically evaluates where fat is stored in your body, making it a superior indicator of cardiovascular health and metabolic risk.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind Waist-to-Hip Ratio</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              WHR is calculated by dividing your waist circumference by your hip circumference. This measurement reveals your body's fat distribution pattern, which is crucial because not all fat is created equal. Subcutaneous fat (stored under the skin) and visceral fat (stored around internal organs) have dramatically different health implications. Visceral fat, which accumulates around the waist, is metabolically active and releases inflammatory substances that increase the risk of chronic diseases.
            </p>

            <h4 className="text-xl font-semibold mb-3">Body Shape Types and Health Implications</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Apple Shape (High WHR)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Individuals with an apple-shaped body store more fat around their waist and abdomen. This pattern is associated with higher levels of visceral fat, which surrounds vital organs like the liver, pancreas, and intestines. Apple-shaped individuals face increased risks of cardiovascular disease, type 2 diabetes, metabolic syndrome, and certain cancers.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pear Shape (Low WHR)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Pear-shaped individuals store more fat around their hips, thighs, and buttocks. This subcutaneous fat distribution is generally considered healthier as it's less metabolically active and doesn't surround vital organs. Pear-shaped individuals typically have lower risks of cardiovascular disease and metabolic disorders.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Healthy WHR Ranges by Gender</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              WHR standards vary by gender due to natural differences in body fat distribution patterns. Women naturally have higher body fat percentages and different fat distribution patterns than men, which is reflected in the different healthy ranges for each gender.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Men's WHR Standards</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Excellent: Below 0.85</li>
                  <li>• Good: 0.85 - 0.90</li>
                  <li>• Moderate Risk: 0.90 - 0.95</li>
                  <li>• High Risk: 0.95 - 1.00</li>
                  <li>• Very High Risk: Above 1.00</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Women's WHR Standards</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Excellent: Below 0.75</li>
                  <li>• Good: 0.75 - 0.80</li>
                  <li>• Moderate Risk: 0.80 - 0.85</li>
                  <li>• High Risk: 0.85 - 0.90</li>
                  <li>• Very High Risk: Above 0.90</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Health Risks Associated with High WHR</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Cardiovascular Disease</h5>
                <p className="text-sm text-base-content/70">
                  High WHR is strongly associated with increased risk of heart disease, stroke, and other cardiovascular conditions. Visceral fat releases inflammatory cytokines and free fatty acids that contribute to atherosclerosis, high blood pressure, and other cardiovascular risk factors. Research shows that WHR is a better predictor of cardiovascular risk than BMI alone.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Type 2 Diabetes</h5>
                <p className="text-sm text-base-content/70">
                  Abdominal fat is closely linked to insulin resistance and type 2 diabetes. Visceral fat cells are more metabolically active and release substances that interfere with insulin signaling, leading to elevated blood glucose levels. Studies have shown that WHR is a stronger predictor of diabetes risk than overall body weight.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Metabolic Syndrome</h5>
                <p className="text-sm text-base-content/70">
                  High WHR is a key component of metabolic syndrome, a cluster of conditions that increase the risk of heart disease, stroke, and diabetes. Metabolic syndrome includes high blood pressure, high blood sugar, excess body fat around the waist, and abnormal cholesterol levels. WHR measurement helps identify individuals at risk for this condition.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Measure WHR Accurately</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Waist Measurement</h5>
                <p className="text-sm text-base-content/70">
                  Measure your waist at the narrowest point, typically at the level of your navel. If you can't find a narrowest point, measure at the midpoint between your lower rib and the top of your hip bone. Stand naturally, don't suck in your stomach, and ensure the tape measure is snug but not tight. Take the measurement at the end of a normal breath.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Hip Measurement</h5>
                <p className="text-sm text-base-content/70">
                  Measure your hips at the widest point, which is typically around the fullest part of your buttocks. The tape measure should be parallel to the floor and snug but not tight. Make sure you're standing naturally and not flexing your muscles during the measurement.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Calculation</h5>
                <p className="text-sm text-base-content/70">
                  Divide your waist measurement by your hip measurement to get your WHR. For example, if your waist is 32 inches and your hips are 40 inches, your WHR would be 32 ÷ 40 = 0.8. This ratio should be interpreted based on your gender and age group.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">WHR vs. Other Body Composition Measurements</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">WHR vs. BMI</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  While BMI only considers height and weight, WHR evaluates fat distribution. A person can have a normal BMI but high WHR, indicating unhealthy fat distribution. WHR is more accurate for predicting health risks, especially in individuals with normal BMI but excess abdominal fat.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">WHR vs. Waist Circumference</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Waist circumference alone doesn't account for body frame size. WHR provides context by comparing waist size to hip size, making it more accurate across different body types and sizes. This makes WHR a more universal health indicator.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">WHR vs. Body Fat Percentage</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Body fat percentage measures total body fat but doesn't indicate distribution. WHR specifically evaluates fat distribution, which is more important for health risk assessment. Two people with the same body fat percentage can have very different health risks based on fat distribution.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">WHR vs. Waist-to-Height Ratio</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Waist-to-height ratio is another useful metric that compares waist circumference to height. While both are valuable, WHR is more specific about fat distribution patterns and has been more extensively studied in relation to health outcomes.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Age and Ethnicity Considerations</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                WHR interpretation can vary based on age and ethnicity. Understanding these variations is crucial for accurate health assessment and risk evaluation.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Age-Related Changes</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• WHR naturally increases with age</li>
                    <li>• Post-menopausal women experience increased abdominal fat</li>
                    <li>• Age-specific cutoffs may be more appropriate</li>
                    <li>• Regular monitoring becomes more important with age</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Ethnic Variations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• South Asians have higher health risks at lower WHR</li>
                    <li>• African populations may have different optimal ranges</li>
                    <li>• Ethnic-specific guidelines are being developed</li>
                    <li>• Cultural body ideals may differ from health standards</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Improving Your WHR</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While genetics play a role in fat distribution, lifestyle factors significantly influence WHR. Implementing healthy habits can help reduce abdominal fat and improve your ratio.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Exercise Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Combine cardio and strength training</li>
                    <li>• Focus on compound movements</li>
                    <li>• Include high-intensity interval training</li>
                    <li>• Aim for 150+ minutes of moderate activity weekly</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Nutrition Guidelines</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Reduce refined carbohydrates and added sugars</li>
                    <li>• Increase fiber and protein intake</li>
                    <li>• Choose healthy fats over saturated fats</li>
                    <li>• Practice portion control and mindful eating</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">When to Seek Medical Advice</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While WHR is a valuable health indicator, it should be used as part of a comprehensive health assessment. Certain situations warrant professional medical evaluation.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">High WHR Concerns</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• WHR above 1.0 for men or 0.9 for women</li>
                    <li>• Rapid increase in WHR over time</li>
                    <li>• WHR combined with other risk factors</li>
                    <li>• Family history of cardiovascular disease</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Additional Testing</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Blood pressure monitoring</li>
                    <li>• Cholesterol and triglyceride levels</li>
                    <li>• Blood glucose and insulin tests</li>
                    <li>• Comprehensive metabolic panel</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our WHR Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive Waist-to-Hip Ratio calculator provides instant health risk assessment based on your measurements. Simply enter your waist and hip measurements along with your gender and age to receive detailed analysis including your WHR value, risk category, body shape classification, and health status. The calculator also provides visual charts showing risk categories and allows you to track your progress over time.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Regular monitoring of your WHR can help you track changes in body fat distribution and assess the effectiveness of your health and fitness efforts. Remember that WHR is just one tool in your health assessment toolkit - combine it with other health metrics and consult with healthcare professionals for comprehensive health management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaistToHipRatioCalculatorAbout; 