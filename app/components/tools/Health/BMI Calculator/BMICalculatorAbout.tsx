import React from "react";

const BMICalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is BMI (Body Mass Index)?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Body Mass Index (BMI) is a widely used screening tool that provides a simple numerical measure of body fatness based on height and weight. Developed by Belgian mathematician Adolphe Quetelet in the 1830s, BMI is calculated by dividing a person's weight in kilograms by the square of their height in meters (kg/m²). This standardized measurement helps healthcare professionals and individuals quickly assess whether a person's weight falls within a healthy range relative to their height. While BMI is not a direct measure of body fat, it serves as a useful screening tool for identifying potential weight-related health risks in adults.
            </p>

            <h4 className="text-xl font-semibold mb-3">How BMI Calculation Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The BMI calculation is straightforward and can be performed using either metric or imperial units. In the metric system, BMI equals weight in kilograms divided by height in meters squared. For imperial units, the formula is weight in pounds multiplied by 703, divided by height in inches squared. The resulting number places individuals into standardized categories: underweight (BMI less than 18.5), normal weight (18.5 to 24.9), overweight (25 to 29.9), and obese (30 or higher). These categories help identify potential health risks associated with being underweight or overweight, though they should be interpreted in conjunction with other health indicators.
            </p>

            <h4 className="text-xl font-semibold mb-3">BMI Categories and Health Implications</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Underweight (BMI &lt; 18.5)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Being underweight can indicate nutritional deficiencies, eating disorders, or underlying health conditions. Health risks include weakened immune system, osteoporosis, anemia, and fertility issues. However, some individuals naturally have a lower BMI without health problems.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Normal Weight (BMI 18.5-24.9)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This range is generally associated with the lowest health risks. Individuals in this category typically have a balanced body composition and are at reduced risk for weight-related health conditions. However, BMI alone doesn't account for muscle mass or fat distribution.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Overweight (BMI 25-29.9)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Overweight individuals face increased risks of developing type 2 diabetes, high blood pressure, heart disease, and certain cancers. Lifestyle modifications including diet and exercise can help reduce these risks and improve overall health outcomes.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Obese (BMI ≥ 30)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Obesity significantly increases the risk of serious health conditions including cardiovascular disease, type 2 diabetes, sleep apnea, and certain cancers. Medical intervention, lifestyle changes, and sometimes medication or surgery may be recommended.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations and Considerations of BMI</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Muscle Mass vs. Fat Mass</h5>
                <p className="text-sm text-base-content/70">
                  BMI does not distinguish between muscle and fat mass. Athletes and bodybuilders may have a high BMI due to increased muscle mass rather than excess body fat. Conversely, individuals with low muscle mass may have a normal BMI despite having unhealthy levels of body fat.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Age and Gender Differences</h5>
                <p className="text-sm text-base-content/70">
                  BMI interpretation varies by age and gender. Older adults may have a higher BMI due to decreased muscle mass and increased body fat, while women typically have higher body fat percentages than men at the same BMI. Ethnic differences also affect BMI interpretation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Body Fat Distribution</h5>
                <p className="text-sm text-base-content/70">
                  BMI doesn't account for where body fat is stored. Visceral fat (around organs) poses greater health risks than subcutaneous fat (under the skin). Waist circumference and waist-to-hip ratio provide additional insights into fat distribution and health risks.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ethnic and Racial Variations</h5>
                <p className="text-sm text-base-content/70">
                  Different ethnic groups have varying body compositions and health risks at the same BMI levels. For example, Asian populations may face increased health risks at lower BMI values, while some Pacific Islander populations may have different risk thresholds.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">BMI in Different Populations</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Adults (18-65 years)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Standard BMI categories apply</li>
                  <li>• Most reliable for general population</li>
                  <li>• Consider lifestyle and occupation</li>
                  <li>• Regular monitoring recommended</li>
                  <li>• Combine with other health metrics</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Elderly (65+ years)</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Higher BMI may be protective</li>
                  <li>• Consider sarcopenia (muscle loss)</li>
                  <li>• Focus on functional ability</li>
                  <li>• Monitor for malnutrition</li>
                  <li>• Individualized assessment needed</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Athletes and Active Individuals</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• BMI may overestimate body fat</li>
                  <li>• Consider body composition analysis</li>
                  <li>• Focus on performance metrics</li>
                  <li>• Monitor body fat percentage</li>
                  <li>• Sport-specific considerations</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pregnant Women</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• BMI categories don't apply</li>
                  <li>• Pre-pregnancy BMI is important</li>
                  <li>• Weight gain guidelines vary</li>
                  <li>• Monitor for gestational diabetes</li>
                  <li>• Consult healthcare provider</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Health Risks Associated with BMI Categories</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Understanding the health risks associated with different BMI categories helps individuals make informed decisions about their health and lifestyle choices. These risks are cumulative and can be modified through lifestyle interventions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Underweight Health Risks</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Weakened immune system</li>
                    <li>• Osteoporosis and bone fractures</li>
                    <li>• Anemia and nutritional deficiencies</li>
                    <li>• Fertility problems</li>
                    <li>• Increased mortality risk</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Overweight and Obesity Risks</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Type 2 diabetes</li>
                    <li>• Cardiovascular disease</li>
                    <li>• High blood pressure</li>
                    <li>• Sleep apnea</li>
                    <li>• Certain cancers</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Alternative Body Composition Measurements</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While BMI is a useful screening tool, other measurements provide more detailed information about body composition and health risks. These alternatives can complement BMI assessment for a more comprehensive health evaluation.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Waist Circumference</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Measures abdominal fat</li>
                    <li>• Better predictor of health risks</li>
                    <li>• Simple to measure</li>
                    <li>• Risk thresholds vary by gender</li>
                    <li>• Complements BMI assessment</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Body Fat Percentage</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Direct measure of body fat</li>
                    <li>• More accurate than BMI</li>
                    <li>• Requires specialized equipment</li>
                    <li>• Varies by age and gender</li>
                    <li>• Gold standard for body composition</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">BMI and Weight Management Strategies</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Understanding your BMI category can help guide appropriate weight management strategies. Whether you need to gain, lose, or maintain weight, evidence-based approaches can improve your health outcomes.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">For Underweight Individuals</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Gradual weight gain approach</li>
                    <li>• Nutrient-dense foods</li>
                    <li>• Strength training exercises</li>
                    <li>• Address underlying causes</li>
                    <li>• Medical evaluation if needed</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">For Overweight/Obese Individuals</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Calorie deficit through diet</li>
                    <li>• Regular physical activity</li>
                    <li>• Behavior modification</li>
                    <li>• Medical supervision if needed</li>
                    <li>• Long-term lifestyle changes</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">When to Consult Healthcare Professionals</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                While BMI calculators provide useful information, certain situations require professional medical evaluation and guidance. Understanding when to seek help ensures appropriate care and support.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Medical Consultation Needed</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• BMI &lt; 16 or ≥ 40</li>
                    <li>• Rapid weight changes</li>
                    <li>• Unexplained weight loss</li>
                    <li>• Eating disorder symptoms</li>
                    <li>• Multiple health conditions</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Professional Support Options</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Registered dietitians</li>
                    <li>• Exercise physiologists</li>
                    <li>• Mental health professionals</li>
                    <li>• Bariatric specialists</li>
                    <li>• Primary care physicians</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our BMI Calculator Tool</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive BMI calculator provides accurate calculations and detailed health information to help you understand your body mass index and its implications. The tool uses the standard BMI formula and provides instant results with category classification, health risk assessment, and personalized recommendations based on your measurements.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator includes features for tracking your BMI over time, comparing results with healthy ranges, and understanding the health implications of your BMI category. Visual charts and detailed explanations help you interpret your results and make informed decisions about your health and lifestyle choices. The tool also provides educational content about BMI limitations and alternative measurements for a more comprehensive health assessment.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're monitoring your weight management progress, assessing health risks, or learning about body composition, our BMI calculator provides the tools and information you need to make informed health decisions. Remember that BMI is just one component of health assessment, and consulting with healthcare professionals is recommended for comprehensive health evaluation and personalized guidance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculatorAbout;
