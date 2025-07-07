import React from "react";

const PregnancyCalorieCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Pregnancy Calorie Calculator?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A Pregnancy Calorie Calculator is a specialized tool designed to help expectant mothers determine their optimal daily caloric intake during pregnancy. Unlike standard calorie calculators, this tool accounts for the unique nutritional needs of pregnancy, including increased energy requirements, specific macronutrient ratios, and trimester-specific adjustments. It provides personalized recommendations based on individual factors such as age, pre-pregnancy weight, height, activity level, and current trimester to ensure both mother and baby receive adequate nutrition for healthy development.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Pregnancy Nutrition Requirements</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Pregnancy is a period of remarkable physiological changes that significantly impact nutritional needs. The body undergoes substantial transformations to support fetal development, including increased blood volume, expanded uterine tissue, and the development of placental and fetal tissues. These changes require additional energy and specific nutrients to ensure optimal outcomes for both mother and child. Understanding these requirements is crucial for making informed dietary decisions during pregnancy.
            </p>

            <h4 className="text-xl font-semibold mb-3">Trimester-Specific Calorie Needs</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">First Trimester (Weeks 1-12)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Contrary to popular belief, the first trimester typically doesn't require additional calories. The focus should be on nutrient-dense foods and establishing healthy eating patterns. Morning sickness may affect appetite, making it important to eat small, frequent meals and stay hydrated.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Second Trimester (Weeks 13-26)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  This period requires approximately 340 additional calories per day. The baby is growing rapidly, and maternal tissues are expanding. Focus on protein-rich foods, whole grains, and plenty of fruits and vegetables to support this growth phase.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Third Trimester (Weeks 27-40)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The final trimester requires about 452 additional calories daily. The baby is gaining weight rapidly, and the mother's body is preparing for labor and breastfeeding. Adequate protein and healthy fats become increasingly important.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Key Nutritional Components During Pregnancy</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Protein Requirements</h5>
                <p className="text-sm text-base-content/70">
                  Protein needs increase significantly during pregnancy, from approximately 46 grams per day for non-pregnant women to 75 grams per day during pregnancy. Protein is essential for fetal tissue development, including the brain, muscles, and organs. Good sources include lean meats, fish, eggs, dairy products, legumes, and nuts. Plant-based proteins should be combined to ensure complete amino acid profiles.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Carbohydrate Needs</h5>
                <p className="text-sm text-base-content/70">
                  Carbohydrates should comprise 45-65% of total daily calories during pregnancy. Complex carbohydrates from whole grains, fruits, vegetables, and legumes provide sustained energy and essential fiber. Fiber helps prevent constipation, a common pregnancy complaint, and helps maintain stable blood sugar levels. Aim for at least 28 grams of fiber daily.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Healthy Fats</h5>
                <p className="text-sm text-base-content/70">
                  Fats should account for 20-35% of daily calories, with emphasis on omega-3 fatty acids, particularly DHA, which is crucial for fetal brain and eye development. Sources include fatty fish, walnuts, flaxseeds, and chia seeds. Avoid trans fats and limit saturated fats while ensuring adequate intake of essential fatty acids.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Essential Vitamins and Minerals</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Critical Nutrients</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Folic Acid: 600-800 mcg daily for neural tube development</li>
                  <li>• Iron: 27 mg daily to prevent anemia and support fetal growth</li>
                  <li>• Calcium: 1,000 mg daily for bone development</li>
                  <li>• Vitamin D: 600 IU daily for bone health and immune function</li>
                  <li>• DHA: 200-300 mg daily for brain and eye development</li>
                  <li>• Iodine: 250 mcg daily for thyroid function and brain development</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Food Sources</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Dark leafy greens for folic acid and iron</li>
                  <li>• Lean meats and fortified cereals for iron</li>
                  <li>• Dairy products and fortified plant milks for calcium</li>
                  <li>• Fatty fish and fortified foods for vitamin D</li>
                  <li>• Seafood and iodized salt for iodine</li>
                  <li>• Nuts and seeds for essential fatty acids</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Weight Gain Guidelines During Pregnancy</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Healthy weight gain during pregnancy is essential for both maternal and fetal health. The recommended weight gain varies based on pre-pregnancy BMI and whether you're carrying a single baby or multiples. Our calculator provides personalized weight gain recommendations based on your specific circumstances.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Weight Gain by BMI Category</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Underweight (BMI &lt; 18.5): 28-40 pounds</li>
                  <li>• Normal weight (BMI 18.5-24.9): 25-35 pounds</li>
                  <li>• Overweight (BMI 25-29.9): 15-25 pounds</li>
                  <li>• Obese (BMI ≥ 30): 11-20 pounds</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Weight Distribution</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Baby: 7-8 pounds</li>
                  <li>• Placenta: 1-2 pounds</li>
                  <li>• Amniotic fluid: 2 pounds</li>
                  <li>• Breast tissue: 1-3 pounds</li>
                  <li>• Blood volume: 3-4 pounds</li>
                  <li>• Maternal fat stores: 6-8 pounds</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Activity Level Considerations</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Physical activity during pregnancy offers numerous benefits, including improved mood, better sleep, reduced pregnancy discomfort, and easier labor. However, activity levels should be adjusted based on individual circumstances and medical advice.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Safe Exercise Guidelines</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Continue pre-pregnancy activities if medically cleared</li>
                    <li>• Aim for 150 minutes of moderate activity weekly</li>
                    <li>• Include strength training 2-3 times per week</li>
                    <li>• Avoid high-impact activities and contact sports</li>
                    <li>• Stay hydrated and avoid overheating</li>
                    <li>• Listen to your body and rest when needed</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Activity Modifications</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Reduce intensity as pregnancy progresses</li>
                    <li>• Modify exercises to accommodate growing belly</li>
                    <li>• Focus on pelvic floor exercises</li>
                    <li>• Include gentle stretching and yoga</li>
                    <li>• Consider swimming or walking for low-impact options</li>
                    <li>• Stop exercise if experiencing pain or bleeding</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Hydration and Fluid Needs</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Adequate hydration is crucial during pregnancy, with recommendations increasing to 3 liters (about 12 cups) of water daily. This supports increased blood volume, amniotic fluid production, and helps prevent common pregnancy complications like constipation and urinary tract infections. Water needs may increase further in hot weather or with increased physical activity.
            </p>

            <h4 className="text-xl font-semibold mb-3">Common Pregnancy Nutrition Challenges</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Morning Sickness</h5>
                <p className="text-sm text-base-content/70">
                  Nausea and vomiting, particularly in the first trimester, can make it difficult to meet nutritional needs. Strategies include eating small, frequent meals, avoiding strong odors, staying hydrated, and consuming ginger or peppermint. Severe morning sickness may require medical intervention.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Food Aversions and Cravings</h5>
                <p className="text-sm text-base-content/70">
                  Hormonal changes can cause strong food preferences and aversions. While it's important to listen to your body, try to maintain a balanced diet. Cravings can often be satisfied with healthier alternatives, and aversions may be temporary.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Gestational Diabetes</h5>
                <p className="text-sm text-base-content/70">
                  Some women develop gestational diabetes, requiring careful carbohydrate management. Regular blood sugar monitoring, balanced meals, and physical activity are essential. Work closely with healthcare providers to manage this condition.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special Dietary Considerations</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Vegetarian and Vegan Diets</h5>
                <p className="text-sm text-base-content/70">
                  Plant-based diets can be healthy during pregnancy with proper planning. Focus on protein-rich foods like legumes, quinoa, and soy products. Supplement with vitamin B12, iron, and omega-3 fatty acids as needed. Consider consulting a registered dietitian for personalized guidance.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Food Safety</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Avoid raw or undercooked meats and fish</li>
                  <li>• Skip unpasteurized dairy products</li>
                  <li>• Limit caffeine to 200mg daily</li>
                  <li>• Avoid alcohol completely</li>
                  <li>• Wash fruits and vegetables thoroughly</li>
                  <li>• Practice proper food handling and storage</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring and Adjusting Your Plan</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Regular monitoring of weight gain, energy levels, and overall well-being helps ensure your nutrition plan is working effectively. Be prepared to adjust your calorie intake based on your body's signals and healthcare provider recommendations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Signs of Adequate Nutrition</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Steady, appropriate weight gain</li>
                    <li>• Good energy levels</li>
                    <li>• Healthy skin and hair</li>
                    <li>• Regular bowel movements</li>
                    <li>• Normal blood pressure</li>
                    <li>• Fetal movement and growth</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Warning Signs</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Excessive or insufficient weight gain</li>
                    <li>• Persistent fatigue</li>
                    <li>• Dizziness or fainting</li>
                    <li>• Severe nausea or vomiting</li>
                    <li>• Swelling in hands and face</li>
                    <li>• Decreased fetal movement</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Postpartum Nutrition Planning</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While our calculator focuses on pregnancy nutrition, it's important to consider postpartum needs. Breastfeeding mothers require additional calories (approximately 500 extra calories daily) and specific nutrients to support milk production and recovery. Planning for postpartum nutrition helps ensure a smooth transition and supports maternal health and infant development.
            </p>

            <h4 className="text-xl font-semibold mb-3">Using Our Pregnancy Calorie Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive Pregnancy Calorie Calculator provides personalized recommendations based on your unique circumstances. Simply enter your age, pre-pregnancy weight, current weight, height, activity level, and trimester to receive detailed calorie and macronutrient recommendations. The calculator also provides weekly weight gain guidelines and visual charts to help you track your progress throughout pregnancy.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Remember that these recommendations are general guidelines and should be discussed with your healthcare provider. Individual needs may vary based on medical conditions, multiple pregnancies, or other factors. Regular prenatal care and open communication with your healthcare team ensure the best outcomes for both mother and baby.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PregnancyCalorieCalculatorAbout; 