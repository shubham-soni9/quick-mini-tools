import React from "react";

const IdealBodyWeightCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Ideal Body Weight?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Ideal Body Weight (IBW) is a theoretical weight that represents the optimal body mass for an individual based on their height, gender, and body frame size. It serves as a reference point for health assessments, medical treatments, and weight management goals. Unlike Body Mass Index (BMI), which provides a broader range, ideal body weight calculations offer more personalized estimates that consider individual characteristics and variations in body composition.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind Ideal Body Weight</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The concept of ideal body weight emerged from medical research and clinical observations. Healthcare professionals developed various formulas to estimate healthy weight ranges that correlate with optimal health outcomes. These calculations are based on statistical analysis of large populations and consider factors such as height, gender, age, and body frame size. While not perfect for every individual, these formulas provide valuable guidelines for weight management and health assessment.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Body Frame Size</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Body frame size is a crucial factor in determining ideal body weight. It refers to the relative size of your skeletal structure and can be categorized as small, medium, or large. Frame size affects how much muscle and fat your body can healthily carry. Individuals with larger frames typically have broader shoulders, wider hips, and thicker bones, allowing them to carry more weight healthily. Conversely, those with smaller frames have more delicate bone structures and should aim for lower weight ranges.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Small Frame Characteristics</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Narrow shoulders and hips</li>
                  <li>• Thin wrists and ankles</li>
                  <li>• Delicate bone structure</li>
                  <li>• 10% reduction from base calculation</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Large Frame Characteristics</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Broad shoulders and hips</li>
                  <li>• Thick wrists and ankles</li>
                  <li>• Robust bone structure</li>
                  <li>• 10% increase from base calculation</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Major Calculation Methods</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Several formulas have been developed to calculate ideal body weight, each with its own methodology and applications. Understanding these different approaches helps you choose the most appropriate method for your specific needs and circumstances.
            </p>

            <div className="space-y-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Devine Formula (Most Common)</h5>
                <p className="text-sm text-base-content/70 mb-2">
                  The Devine formula is the most widely used method in medical settings. It was originally developed for drug dosing calculations and has become the standard reference for ideal body weight.
                </p>
                <div className="bg-base-200 p-3 rounded-lg">
                  <p className="text-xs font-mono">
                    <strong>For Men:</strong> IBW = 50 kg + 2.3 kg per inch over 5 feet<br/>
                    <strong>For Women:</strong> IBW = 45.5 kg + 2.3 kg per inch over 5 feet
                  </p>
                </div>
              </div>

              <div>
                <h5 className="font-medium mb-2">Robinson Formula</h5>
                <p className="text-sm text-base-content/70 mb-2">
                  The Robinson formula is a modification of the Devine formula that provides slightly different weight estimates, often considered more conservative.
                </p>
                <div className="bg-base-200 p-3 rounded-lg">
                  <p className="text-xs font-mono">
                    <strong>For Men:</strong> IBW = 52 kg + 1.9 kg per inch over 5 feet<br/>
                    <strong>For Women:</strong> IBW = 49 kg + 1.7 kg per inch over 5 feet
                  </p>
                </div>
              </div>

              <div>
                <h5 className="font-medium mb-2">Miller Formula</h5>
                <p className="text-sm text-base-content/70 mb-2">
                  The Miller formula provides another variation, often used in research settings and for specific population groups.
                </p>
                <div className="bg-base-200 p-3 rounded-lg">
                  <p className="text-xs font-mono">
                    <strong>For Men:</strong> IBW = 56.2 kg + 1.41 kg per inch over 5 feet<br/>
                    <strong>For Women:</strong> IBW = 53.1 kg + 1.36 kg per inch over 5 feet
                  </p>
                </div>
              </div>

              <div>
                <h5 className="font-medium mb-2">Hamwi Formula</h5>
                <p className="text-sm text-base-content/70 mb-2">
                  The Hamwi formula is another widely recognized method that provides slightly different estimates from the Devine formula.
                </p>
                <div className="bg-base-200 p-3 rounded-lg">
                  <p className="text-xs font-mono">
                    <strong>For Men:</strong> IBW = 48 kg + 2.7 kg per inch over 5 feet<br/>
                    <strong>For Women:</strong> IBW = 45.5 kg + 2.2 kg per inch over 5 feet
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting Ideal Body Weight</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While height, gender, and frame size are the primary factors in ideal body weight calculations, several other variables can influence what constitutes a healthy weight for an individual.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Age Considerations</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Metabolic changes with aging</li>
                  <li>• Muscle mass decline in older adults</li>
                  <li>• Bone density variations</li>
                  <li>• Different health priorities</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Muscle Mass and Activity Level</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Athletes may exceed IBW healthily</li>
                  <li>• Muscle weighs more than fat</li>
                  <li>• Physical activity requirements</li>
                  <li>• Body composition matters more than weight</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Health Conditions</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Medical conditions affecting weight</li>
                  <li>• Medications and treatments</li>
                  <li>• Hormonal imbalances</li>
                  <li>• Genetic factors</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ethnic and Genetic Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Different body composition patterns</li>
                  <li>• Genetic predispositions</li>
                  <li>• Cultural body ideals</li>
                  <li>• Regional variations in health</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Ideal Body Weight vs. Other Weight Measurements</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding the differences between ideal body weight and other weight measurements helps you make informed decisions about your health and fitness goals.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Ideal Body Weight vs. BMI</h5>
                <p className="text-sm text-base-content/70">
                  While BMI provides a general health assessment based on height and weight, ideal body weight offers more personalized estimates. BMI doesn't consider frame size, muscle mass, or individual variations, making it less accurate for athletes, older adults, and individuals with unique body compositions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ideal Body Weight vs. Current Weight</h5>
                <p className="text-sm text-base-content/70">
                  Comparing your current weight to your ideal body weight can help identify if you're underweight, at a healthy weight, or overweight. However, this comparison should be considered alongside other health indicators and body composition measurements.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ideal Body Weight vs. Target Weight</h5>
                <p className="text-sm text-base-content/70">
                  Your target weight for fitness or aesthetic goals may differ from your ideal body weight. It's important to set realistic, healthy goals that consider your individual circumstances, health status, and lifestyle factors.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Ideal Body Weight in Health Management</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Ideal body weight serves as a valuable tool in various health management scenarios, from medical treatments to personal fitness planning.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Medical Applications</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Drug dosing calculations</li>
                  <li>• Nutritional requirements</li>
                  <li>• Surgical planning</li>
                  <li>• Health risk assessments</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Fitness and Nutrition</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Calorie intake planning</li>
                  <li>• Exercise program design</li>
                  <li>• Weight loss/gain goals</li>
                  <li>• Performance optimization</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Limitations and Considerations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While ideal body weight calculations provide useful guidelines, they have limitations and should be used as part of a comprehensive health assessment rather than as the sole determinant of health status.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Individual Variations</h5>
                <p className="text-sm text-base-content/70">
                  Every person is unique, and factors such as genetics, lifestyle, medical history, and body composition can significantly affect what constitutes a healthy weight. The same ideal body weight may not be appropriate for all individuals of the same height and gender.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Body Composition vs. Weight</h5>
                <p className="text-sm text-base-content/70">
                  Weight alone doesn't tell the complete story of health. Body composition, including the ratio of muscle to fat, is often more important than total weight. A person may be at their ideal body weight but have poor body composition, or exceed their ideal weight while being very healthy due to high muscle mass.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Health Beyond Weight</h5>
                <p className="text-sm text-base-content/70">
                  Optimal health involves many factors beyond weight, including cardiovascular fitness, strength, flexibility, mental health, and lifestyle habits. Focusing solely on achieving a specific weight may overlook other important health indicators.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Practical Applications and Recommendations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding how to effectively use ideal body weight calculations can help you make informed decisions about your health and fitness journey.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Setting Realistic Goals</h5>
                <p className="text-sm text-base-content/70">
                  Use ideal body weight as a starting point for setting realistic health and fitness goals. Consider your current health status, lifestyle, and personal preferences when determining your target weight range. Remember that gradual, sustainable changes are more effective than rapid weight loss or gain.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Working with Healthcare Professionals</h5>
                <p className="text-sm text-base-content/70">
                  Consult with healthcare professionals, including doctors, nutritionists, and fitness trainers, to develop a personalized plan that considers your ideal body weight along with other health factors. They can help you interpret the results and create an appropriate action plan.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Regular Monitoring and Adjustment</h5>
                <p className="text-sm text-base-content/70">
                  Regularly monitor your progress and be willing to adjust your goals based on changes in your health, lifestyle, or circumstances. Ideal body weight is not a static number but a guideline that should be adapted to your changing needs and circumstances.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Ideal Body Weight Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive ideal body weight calculator provides you with multiple calculation methods and personalized results based on your specific characteristics. Simply enter your height, gender, frame size, and preferred calculation method to receive your estimated ideal body weight range.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator considers various factors including frame size adjustments and provides a healthy weight range rather than a single number. This range accounts for individual variations and provides more realistic and achievable goals. You can also compare results from different calculation methods to understand the variations and choose the approach that best fits your needs.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're setting fitness goals, planning a weight management program, or simply curious about healthy weight ranges, our ideal body weight calculator provides valuable insights to support your health journey. Remember that these calculations are guidelines, and your individual circumstances may require adjustments based on professional medical advice and personal health considerations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdealBodyWeightCalculatorAbout; 