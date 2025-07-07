import React from "react";

const FiberIntakeCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Dietary Fiber?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Dietary fiber, often simply called fiber, is a type of carbohydrate that the human body cannot digest or absorb. Unlike other carbohydrates that are broken down into sugar molecules, fiber passes through the digestive system relatively intact. This unique characteristic makes fiber an essential component of a healthy diet, playing crucial roles in digestive health, weight management, and disease prevention. Fiber is found exclusively in plant-based foods, including fruits, vegetables, whole grains, legumes, nuts, and seeds.
            </p>

            <h4 className="text-xl font-semibold mb-3">Types of Dietary Fiber</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Fiber is classified into two main categories based on its solubility in water: soluble fiber and insoluble fiber. Each type has distinct properties and health benefits, making it important to consume both types for optimal health outcomes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Soluble Fiber</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Soluble fiber dissolves in water to form a gel-like substance in the digestive tract. This type of fiber helps slow down digestion, which can help control blood sugar levels and lower cholesterol. Common sources include oats, barley, beans, lentils, apples, citrus fruits, carrots, and psyllium husk.
                </p>
                <h6 className="font-medium text-sm mb-1">Key Benefits:</h6>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Lowers blood cholesterol levels</li>
                  <li>• Helps control blood sugar</li>
                  <li>• Promotes satiety and weight management</li>
                  <li>• Supports heart health</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Insoluble Fiber</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Insoluble fiber does not dissolve in water and adds bulk to stool, helping food pass more quickly through the stomach and intestines. This type of fiber is particularly beneficial for preventing constipation and maintaining regular bowel movements. Sources include whole wheat flour, wheat bran, nuts, beans, and vegetables like cauliflower and green beans.
                </p>
                <h6 className="font-medium text-sm mb-1">Key Benefits:</h6>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Prevents constipation</li>
                  <li>• Promotes regular bowel movements</li>
                  <li>• Supports digestive health</li>
                  <li>• May reduce risk of colon cancer</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Health Benefits of Adequate Fiber Intake</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Consuming adequate amounts of dietary fiber provides numerous health benefits that extend far beyond digestive health. Research has consistently shown that high-fiber diets are associated with reduced risk of chronic diseases and improved overall health outcomes.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Digestive Health</h5>
                <p className="text-sm text-base-content/70">
                  Fiber is essential for maintaining a healthy digestive system. It adds bulk to stool, making it easier to pass and preventing constipation. Fiber also helps maintain the health of the gut microbiome by serving as food for beneficial bacteria. These bacteria produce short-chain fatty acids that nourish the cells lining the colon and may help prevent inflammatory bowel diseases.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Heart Health</h5>
                <p className="text-sm text-base-content/70">
                  Soluble fiber has been shown to lower levels of low-density lipoprotein (LDL) cholesterol, often referred to as "bad" cholesterol. By binding to cholesterol in the digestive tract and preventing its absorption, fiber helps reduce the risk of heart disease and stroke. Studies have found that for every 7 grams of fiber consumed daily, the risk of heart disease decreases by 9%.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Blood Sugar Control</h5>
                <p className="text-sm text-base-content/70">
                  Fiber slows the absorption of sugar, helping to prevent rapid spikes in blood glucose levels. This is particularly important for individuals with diabetes or those at risk of developing the condition. High-fiber foods typically have a lower glycemic index, meaning they cause smaller increases in blood sugar compared to low-fiber foods.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Weight Management</h5>
                <p className="text-sm text-base-content/70">
                  High-fiber foods tend to be more filling than low-fiber foods, which can help control appetite and reduce overall calorie intake. Fiber-rich foods require more chewing, which gives the body more time to register feelings of fullness. Additionally, fiber slows the rate at which food leaves the stomach, prolonging satiety.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cancer Prevention</h5>
                <p className="text-sm text-base-content/70">
                  Research suggests that high-fiber diets may help reduce the risk of certain types of cancer, particularly colorectal cancer. Fiber helps move food through the digestive tract more quickly, reducing the time that potentially harmful substances are in contact with the intestinal lining. Additionally, the fermentation of fiber by gut bacteria produces compounds that may have anti-cancer properties.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Recommended Daily Fiber Intake</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The recommended daily fiber intake varies based on age, gender, and life stage. Understanding these recommendations is crucial for maintaining optimal health and preventing fiber-related health issues.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">General Recommendations</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Men under 50: 38 grams per day</li>
                  <li>• Men 51 and older: 30 grams per day</li>
                  <li>• Women under 50: 25 grams per day</li>
                  <li>• Women 51 and older: 21 grams per day</li>
                  <li>• Pregnant women: 28 grams per day</li>
                  <li>• Breastfeeding women: 29 grams per day</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Factors Affecting Fiber Needs</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Activity level and exercise intensity</li>
                  <li>• Body weight and composition</li>
                  <li>• Existing health conditions</li>
                  <li>• Current medication use</li>
                  <li>• Dietary restrictions or preferences</li>
                  <li>• Climate and environmental factors</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">High-Fiber Food Sources</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Incorporating a variety of fiber-rich foods into your diet is the best way to meet your daily fiber requirements. Different foods provide different types and amounts of fiber, so variety is key for optimal health benefits.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Fruits and Vegetables</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Apples (4.4g per medium apple)</li>
                  <li>• Pears (5.5g per medium pear)</li>
                  <li>• Berries (8g per cup of raspberries)</li>
                  <li>• Avocados (10g per medium avocado)</li>
                  <li>• Broccoli (5.2g per cup)</li>
                  <li>• Brussels sprouts (4g per cup)</li>
                  <li>• Sweet potatoes (4g per medium potato)</li>
                  <li>• Carrots (3.6g per cup)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Grains and Legumes</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Oatmeal (4g per cup cooked)</li>
                  <li>• Quinoa (5.2g per cup cooked)</li>
                  <li>• Brown rice (3.5g per cup cooked)</li>
                  <li>• Whole wheat bread (2g per slice)</li>
                  <li>• Black beans (15g per cup cooked)</li>
                  <li>• Lentils (15.6g per cup cooked)</li>
                  <li>• Chickpeas (12.5g per cup cooked)</li>
                  <li>• Split peas (16.3g per cup cooked)</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Signs of Inadequate Fiber Intake</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Recognizing the signs of insufficient fiber consumption is important for maintaining digestive health and overall well-being. Many people consume far less fiber than recommended, which can lead to various health issues.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Digestive Symptoms</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Constipation or irregular bowel movements</li>
                  <li>• Hard, dry stools that are difficult to pass</li>
                  <li>• Feeling of incomplete evacuation</li>
                  <li>• Abdominal discomfort or bloating</li>
                  <li>• Hemorrhoids due to straining during bowel movements</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Other Health Indicators</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Frequent hunger or difficulty feeling full</li>
                  <li>• Blood sugar fluctuations</li>
                  <li>• Elevated cholesterol levels</li>
                  <li>• Weight gain or difficulty losing weight</li>
                  <li>• Increased risk of chronic diseases</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Increase Fiber Intake Safely</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Increasing fiber intake should be done gradually to allow the digestive system to adjust and prevent uncomfortable side effects like bloating, gas, and abdominal discomfort.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Gradual Increase Strategy</h5>
                <p className="text-sm text-base-content/70">
                  Start by adding 5 grams of fiber per day for one week, then increase by another 5 grams the following week until you reach your target. This gradual approach helps your digestive system adapt and reduces the likelihood of experiencing gas, bloating, or diarrhea.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Hydration Importance</h5>
                <p className="text-sm text-base-content/70">
                  Fiber absorbs water, so it's crucial to increase fluid intake when increasing fiber consumption. Aim for at least 8-10 glasses of water per day, and more if you're physically active or live in a hot climate. Without adequate hydration, increased fiber intake can actually worsen constipation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Meal Planning Tips</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Start your day with high-fiber breakfast cereals</li>
                  <li>• Add fruits and vegetables to every meal</li>
                  <li>• Choose whole grain options over refined grains</li>
                  <li>• Include legumes in soups, salads, and main dishes</li>
                  <li>• Snack on nuts, seeds, and dried fruits</li>
                  <li>• Read nutrition labels to identify high-fiber products</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Special Considerations for Different Populations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Certain populations may have specific fiber needs or considerations that should be taken into account when planning their dietary fiber intake.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Pregnant and Breastfeeding Women</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Pregnant women need additional fiber to support healthy digestion and prevent constipation, which is common during pregnancy. Breastfeeding women also have increased fiber needs to support their own health and milk production.
                </p>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Pregnant women: 28 grams per day</li>
                  <li>• Breastfeeding women: 29 grams per day</li>
                  <li>• Focus on soluble fiber for blood sugar control</li>
                  <li>• Stay well-hydrated to prevent constipation</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Older Adults</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  As people age, their fiber needs decrease slightly, but fiber remains crucial for maintaining digestive health and preventing constipation, which becomes more common with age.
                </p>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Men 51+: 30 grams per day</li>
                  <li>• Women 51+: 21 grams per day</li>
                  <li>• May need to increase gradually</li>
                  <li>• Focus on easily digestible fiber sources</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Fiber and Chronic Disease Management</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              For individuals with chronic health conditions, fiber intake can play a significant role in disease management and symptom control. Understanding how fiber affects specific conditions can help optimize dietary choices.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Diabetes Management</h5>
                <p className="text-sm text-base-content/70">
                  Fiber is particularly important for individuals with diabetes as it helps control blood sugar levels by slowing the absorption of carbohydrates. Soluble fiber forms a gel in the digestive tract that delays the release of glucose into the bloodstream, helping to prevent blood sugar spikes.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Heart Disease Prevention</h5>
                <p className="text-sm text-base-content/70">
                  High-fiber diets are associated with reduced risk of heart disease through multiple mechanisms. Soluble fiber helps lower LDL cholesterol levels, while fiber-rich foods are typically lower in saturated fat and higher in beneficial nutrients like antioxidants and phytochemicals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Digestive Disorders</h5>
                <p className="text-sm text-base-content/70">
                  For individuals with irritable bowel syndrome (IBS), fiber intake should be carefully managed. Some people with IBS may benefit from a low-FODMAP diet initially, then gradually reintroducing fiber. For those with diverticulosis, adequate fiber intake helps prevent flare-ups and complications.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Fiber Intake Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive fiber intake calculator helps you determine your personalized fiber needs based on your age, gender, activity level, and other relevant factors. Simply enter your information to receive customized recommendations for your daily fiber intake.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator takes into account various factors that influence fiber requirements, including your current activity level, pregnancy status, and overall health profile. It provides both your total recommended fiber intake and breaks down the recommended amounts of soluble and insoluble fiber for optimal health benefits.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're looking to improve your digestive health, manage a chronic condition, or simply optimize your nutrition, understanding your fiber needs is an important step toward better health. Use our calculator to get personalized recommendations and track your progress toward meeting your daily fiber goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiberIntakeCalculatorAbout; 