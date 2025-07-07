import React from "react";

const SugerIntakeCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">Understanding Sugar Intake and Health</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Sugar intake has become one of the most critical health concerns in modern nutrition. With the average person consuming significantly more sugar than recommended by health organizations, understanding your daily sugar consumption is essential for maintaining optimal health. Our Sugar Intake Calculator helps you assess your current sugar consumption against established health guidelines and provides personalized recommendations based on your unique health profile.
            </p>

            <h4 className="text-xl font-semibold mb-3">What is Sugar and Why Does It Matter?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Sugar, in its various forms, is a type of carbohydrate that provides energy to the body. However, not all sugars are created equal. Natural sugars found in fruits, vegetables, and dairy products come packaged with essential nutrients, fiber, and other beneficial compounds. Added sugars, on the other hand, are those incorporated into foods and beverages during processing or preparation, providing empty calories without nutritional benefits.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The distinction between natural and added sugars is crucial for health. Natural sugars in whole foods are digested more slowly due to the presence of fiber and other nutrients, leading to more stable blood sugar levels. Added sugars, however, cause rapid spikes in blood glucose, followed by crashes that can lead to increased hunger, mood swings, and energy fluctuations throughout the day.
            </p>

            <h4 className="text-xl font-semibold mb-3">Types of Sugar and Their Health Impact</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Natural Sugars</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Fructose (found in fruits)</li>
                  <li>• Lactose (found in dairy products)</li>
                  <li>• Glucose (found in honey and some fruits)</li>
                  <li>• Sucrose (found in sugarcane and beets)</li>
                </ul>
                <p className="text-sm text-base-content/70 mt-2">
                  These sugars are generally considered healthier as they come with essential nutrients, fiber, and antioxidants that support overall health.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Added Sugars</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• High-fructose corn syrup</li>
                  <li>• Table sugar (sucrose)</li>
                  <li>• Brown sugar</li>
                  <li>• Corn syrup</li>
                  <li>• Agave nectar</li>
                  <li>• Artificial sweeteners</li>
                </ul>
                <p className="text-sm text-base-content/70 mt-2">
                  These sugars are added during food processing and provide empty calories without nutritional benefits.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Health Implications of Excessive Sugar Consumption</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Excessive sugar consumption has been linked to numerous health problems, making it one of the most significant dietary concerns in modern healthcare. Understanding these health implications is crucial for making informed dietary choices and maintaining long-term health.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Weight Gain and Obesity</h5>
                <p className="text-sm text-base-content/70">
                  Sugar is calorie-dense, providing 4 calories per gram. When consumed in excess, these calories can lead to weight gain and obesity. Additionally, sugar consumption can interfere with the body's natural hunger and satiety signals, leading to overeating. High sugar intake has been shown to increase levels of the hunger hormone ghrelin while decreasing levels of the satiety hormone leptin, creating a cycle of increased food intake and weight gain.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Type 2 Diabetes</h5>
                <p className="text-sm text-base-content/70">
                  Excessive sugar consumption is a major risk factor for developing type 2 diabetes. When you consume large amounts of sugar, your pancreas must produce more insulin to help cells absorb glucose from the bloodstream. Over time, cells can become resistant to insulin, leading to elevated blood sugar levels and eventually type 2 diabetes. Studies have shown that people who consume high amounts of added sugars have a significantly increased risk of developing diabetes.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cardiovascular Disease</h5>
                <p className="text-sm text-base-content/70">
                  High sugar intake has been linked to an increased risk of heart disease and stroke. Sugar consumption can lead to elevated triglyceride levels, increased blood pressure, and inflammation, all of which are risk factors for cardiovascular disease. Additionally, excessive sugar intake can contribute to the development of fatty liver disease, which is also associated with heart disease risk.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Dental Health Problems</h5>
                <p className="text-sm text-base-content/70">
                  Sugar is the primary fuel for harmful bacteria in the mouth that produce acids that erode tooth enamel, leading to cavities and tooth decay. The frequency and amount of sugar consumption directly correlate with the risk of dental problems. Sticky or slow-dissolving sugars are particularly harmful as they remain in contact with teeth for longer periods.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">WHO Guidelines for Sugar Consumption</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The World Health Organization (WHO) has established clear guidelines for sugar consumption to help individuals maintain optimal health. These guidelines are based on extensive research and are designed to reduce the risk of chronic diseases associated with excessive sugar intake.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Strong Recommendation (5% of daily calories)</h5>
                <p className="text-sm text-base-content/70">
                  WHO strongly recommends that added sugars should make up less than 5% of total daily caloric intake. For an average adult consuming 2,000 calories per day, this translates to approximately 25 grams (6 teaspoons) of added sugar. This level is associated with the lowest risk of dental caries and other health problems.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Conditional Recommendation (10% of daily calories)</h5>
                <p className="text-sm text-base-content/70">
                  WHO conditionally recommends that added sugars should not exceed 10% of total daily caloric intake. For an average adult consuming 2,000 calories per day, this equals approximately 50 grams (12 teaspoons) of added sugar. This is considered the maximum acceptable level.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How Our Sugar Intake Calculator Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive Sugar Intake Calculator uses scientifically validated methods to provide personalized recommendations based on your individual characteristics and health status. The calculator takes into account multiple factors that influence your optimal sugar intake.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Basal Metabolic Rate Calculation</h5>
                <p className="text-sm text-base-content/70">
                  The calculator uses the Harris-Benedict equation to determine your Basal Metabolic Rate (BMR), which represents the number of calories your body needs at rest to maintain basic physiological functions. This equation considers your age, gender, weight, and height to provide an accurate estimate of your energy needs.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Activity Level Adjustment</h5>
                <p className="text-sm text-base-content/70">
                  Your activity level significantly impacts your daily caloric needs. The calculator applies appropriate activity multipliers to your BMR to determine your total daily energy expenditure. These multipliers range from 1.2 for sedentary individuals to 1.9 for very active individuals, ensuring accurate calorie calculations.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Health Condition Considerations</h5>
                <p className="text-sm text-base-content/70">
                  Different health conditions require different sugar intake recommendations. The calculator adjusts recommendations based on your health status, with stricter limits for individuals with diabetes, prediabetes, or obesity. These adjustments are based on current medical guidelines and research findings.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Hidden Sources of Sugar in Your Diet</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Many people are unaware of the amount of sugar they consume daily because it's hidden in processed foods and beverages. Understanding these hidden sources is crucial for accurately tracking your sugar intake and making healthier choices.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Common High-Sugar Foods</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Soft drinks and energy drinks (35-40g per serving)</li>
                  <li>• Fruit juices and smoothies (25-30g per serving)</li>
                  <li>• Breakfast cereals (10-15g per serving)</li>
                  <li>• Yogurt and flavored dairy products (15-20g per serving)</li>
                  <li>• Granola bars and protein bars (15-25g per serving)</li>
                  <li>• Condiments like ketchup and barbecue sauce (5-10g per serving)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Surprising Sugar Sources</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Bread and baked goods (3-5g per slice)</li>
                  <li>• Pasta sauces and marinades (8-12g per serving)</li>
                  <li>• Salad dressings (5-8g per serving)</li>
                  <li>• Canned fruits and vegetables (10-15g per serving)</li>
                  <li>• Processed meats and deli items (2-5g per serving)</li>
                  <li>• "Healthy" snacks like dried fruits (20-30g per serving)</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Reading Nutrition Labels for Sugar Content</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Learning to read nutrition labels effectively is essential for tracking your sugar intake. Food manufacturers often use various names for sugar, making it challenging to identify added sugars in ingredient lists.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Sugar Names to Watch For</h5>
                <p className="text-sm text-base-content/70">
                  Added sugars can appear under many different names on ingredient lists. Common terms include: sucrose, fructose, glucose, dextrose, maltose, lactose, corn syrup, high-fructose corn syrup, agave nectar, honey, molasses, brown sugar, raw sugar, cane sugar, and fruit juice concentrate. If any of these ingredients appear near the top of the ingredient list, the product likely contains significant amounts of added sugar.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Understanding Sugar Content</h5>
                <p className="text-sm text-base-content/70">
                  The nutrition facts panel shows total sugar content, which includes both natural and added sugars. To estimate added sugar content, look at the ingredient list and consider the position of sugar-related ingredients. Products with added sugars listed as one of the first few ingredients typically contain high amounts of added sugar.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Strategies for Reducing Sugar Intake</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Reducing sugar intake can be challenging, especially when sugar is present in so many foods. However, with the right strategies and gradual changes, it's possible to significantly reduce your sugar consumption while maintaining a satisfying and nutritious diet.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Gradual Reduction Approach</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Start by reducing sugar in beverages</li>
                  <li>• Gradually decrease sugar in coffee and tea</li>
                  <li>• Choose unsweetened versions of foods</li>
                  <li>• Reduce portion sizes of sweet treats</li>
                  <li>• Allow your taste buds to adjust over time</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Smart Substitutions</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Use spices like cinnamon and vanilla for flavor</li>
                  <li>• Choose whole fruits instead of fruit juices</li>
                  <li>• Opt for plain yogurt with fresh fruit</li>
                  <li>• Use natural sweeteners like stevia in moderation</li>
                  <li>• Prepare meals at home to control ingredients</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special Considerations for Different Populations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Different populations have unique sugar intake requirements and considerations. Understanding these differences helps ensure appropriate recommendations for various age groups and health conditions.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Children and Adolescents</h5>
                <p className="text-sm text-base-content/70">
                  Children have lower caloric needs than adults, so their sugar intake should be proportionally lower. The American Heart Association recommends that children aged 2-18 consume less than 25 grams (6 teaspoons) of added sugar per day. High sugar consumption in children has been linked to increased risk of obesity, type 2 diabetes, and dental problems. Parents should be particularly vigilant about sugary beverages, which are a major source of added sugars in children's diets.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pregnant Women</h5>
                <p className="text-sm text-base-content/70">
                  Pregnant women should be especially careful about sugar intake as excessive consumption can increase the risk of gestational diabetes and excessive weight gain. However, some natural sugars from fruits and dairy products are important for providing essential nutrients. Pregnant women should focus on whole foods and limit added sugars to support both maternal and fetal health.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Individuals with Diabetes</h5>
                <p className="text-sm text-base-content/70">
                  For people with diabetes, sugar intake must be carefully managed to maintain stable blood glucose levels. The American Diabetes Association recommends that people with diabetes limit added sugars to less than 10% of total daily calories, with some individuals benefiting from even lower intakes. Monitoring carbohydrate intake, including sugars, is essential for diabetes management.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Role of Sugar in Athletic Performance</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For athletes and physically active individuals, sugar can play a beneficial role when consumed strategically. During exercise, the body uses glucose as its primary fuel source, and consuming appropriate amounts of sugar can enhance performance and recovery.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Pre-Exercise Nutrition</h5>
                <p className="text-sm text-base-content/70">
                  Consuming carbohydrates, including some sugar, 1-4 hours before exercise can help top off glycogen stores and provide immediate energy. The amount depends on the intensity and duration of the activity, with longer or more intense activities requiring more carbohydrates. However, the focus should be on complex carbohydrates rather than simple sugars for sustained energy release.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">During Exercise</h5>
                <p className="text-sm text-base-content/70">
                  For activities lasting longer than 60 minutes, consuming 30-60 grams of carbohydrates per hour can help maintain blood glucose levels and delay fatigue. Sports drinks, energy gels, and easily digestible carbohydrates are commonly used. The key is to consume easily digestible forms of sugar that won't cause gastrointestinal distress during activity.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Post-Exercise Recovery</h5>
                <p className="text-sm text-base-content/70">
                  After exercise, consuming carbohydrates helps replenish glycogen stores and supports muscle recovery. A combination of carbohydrates and protein within 30 minutes of exercise is optimal. While some sugar can be beneficial during this window, the focus should remain on whole food sources and complex carbohydrates for overall health.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Calculator for Better Health</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Sugar Intake Calculator is designed to provide you with personalized, evidence-based recommendations for sugar consumption. By entering your personal information and current sugar intake, you can gain valuable insights into your dietary habits and receive specific guidance for improving your health.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator considers your age, gender, weight, height, activity level, and health conditions to provide tailored recommendations. It compares your current intake against WHO guidelines and provides visual representations of your consumption patterns. This information empowers you to make informed decisions about your diet and take steps toward better health.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Remember that reducing sugar intake is a journey, not a destination. Small, sustainable changes over time can lead to significant health improvements. Use our calculator regularly to track your progress and adjust your goals as needed. By understanding your sugar intake and making conscious choices about your diet, you can take control of your health and reduce your risk of chronic diseases associated with excessive sugar consumption.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SugerIntakeCalculatorAbout; 