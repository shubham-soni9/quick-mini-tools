import React from "react";

const TargetHeartRateCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Target Heart Rate?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Target heart rate (THR) is the optimal heart rate range you should maintain during exercise to achieve specific fitness goals. It represents the number of times your heart beats per minute (BPM) when you're working out, and it's calculated as a percentage of your maximum heart rate. Understanding your target heart rate zones is crucial for designing effective workout programs, monitoring exercise intensity, and ensuring you're training at the right level for your fitness objectives.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind Heart Rate Training</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Heart rate training is based on the principle that different exercise intensities produce different physiological responses in your body. When you exercise, your heart rate increases to deliver more oxygen and nutrients to your working muscles. The intensity of your workout directly correlates with your heart rate, making it an excellent indicator of exercise intensity and training effectiveness.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The relationship between heart rate and exercise intensity is linear up to a certain point. As you increase your exercise intensity, your heart rate increases proportionally. However, there's a point where your heart rate can no longer increase despite increasing exercise intensity - this is your maximum heart rate. Understanding this relationship allows you to train more effectively and avoid overtraining or undertraining.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Maximum Heart Rate</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Maximum heart rate (MHR) is the highest number of times your heart can beat in one minute during maximum physical exertion. It's a crucial component in calculating target heart rate zones and varies significantly between individuals based on age, fitness level, genetics, and other factors. While maximum heart rate naturally decreases with age, it's important to note that this decline is not necessarily related to fitness level or cardiovascular health.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Fox Formula (220 - Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The most commonly used formula, developed by Dr. William Haskell and Dr. Samuel Fox. While simple and widely accepted, it may not be accurate for all individuals, especially those who are very fit or have certain medical conditions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Haskell Formula (206.9 - 0.67 × Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  A more recent formula that provides slightly different results than the Fox formula. It's based on more recent research and may be more accurate for certain populations.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tanaka Formula (208 - 0.7 × Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Developed by Dr. Hirofumi Tanaka, this formula is based on a large study of healthy adults and may provide more accurate estimates for many individuals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Gellish Formula (207 - 0.7 × Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Another variation that provides similar results to the Tanaka formula. It's often used in clinical settings and exercise physiology research.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Heart Rate Zones Explained</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Heart rate zones are specific ranges of heart rates that correspond to different training intensities and physiological responses. Each zone targets different aspects of fitness and provides unique benefits. Understanding these zones helps you structure your workouts more effectively and achieve specific training goals.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Zone 1: Recovery Zone (50-60% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  This zone is perfect for active recovery, warm-ups, and cool-downs. Exercise in this zone feels very light and comfortable. It helps improve blood circulation, aids in recovery from harder workouts, and is ideal for beginners or those returning to exercise after a break. Activities in this zone include walking, gentle cycling, or light swimming.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 2: Fat Burning Zone (60-70% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  Often called the "fat burning zone," this intensity level primarily uses fat as fuel. While you burn a higher percentage of fat calories in this zone, you burn fewer total calories than in higher zones. This zone is excellent for building endurance, improving cardiovascular health, and creating a foundation for more intense training. Activities include jogging, cycling, or swimming at a comfortable pace.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 3: Aerobic Zone (70-80% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  This zone improves cardiovascular fitness and endurance. You'll burn both fat and carbohydrates for fuel, and your breathing will become more noticeable. This is the zone where most of your training should occur for general fitness and endurance building. Activities include running, cycling, or swimming at a moderate pace where you can still hold a conversation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 4: Anaerobic Zone (80-90% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  In this zone, you're working at or near your lactate threshold. Your body switches to primarily using carbohydrates for fuel, and lactic acid begins to accumulate in your muscles. This zone improves your lactate threshold and anaerobic capacity. Activities include interval training, tempo runs, or high-intensity cycling.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 5: Maximum Zone (90-100% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  This is your maximum effort zone, where you can only maintain the intensity for short periods. Training in this zone improves your maximum oxygen uptake (VO2 max) and sprint performance. This zone should be used sparingly and only by well-trained individuals. Activities include sprint intervals, hill sprints, or maximum effort intervals.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">The Karvonen Formula: A More Accurate Approach</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Karvonen formula, also known as the heart rate reserve (HRR) method, provides a more personalized and accurate way to calculate target heart rate zones. Unlike simple percentage-based calculations, the Karvonen formula takes into account your resting heart rate, which is a better indicator of your current fitness level.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The formula works by first calculating your heart rate reserve (HRR), which is the difference between your maximum heart rate and resting heart rate. Then, target heart rate zones are calculated as percentages of this reserve, plus your resting heart rate. This method provides more accurate zones because it accounts for individual differences in resting heart rate, which can vary significantly between people of the same age.
            </p>

            <h4 className="text-xl font-semibold mb-3">Resting Heart Rate: A Key Component</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Your resting heart rate (RHR) is the number of times your heart beats per minute when you're completely at rest. It's typically measured first thing in the morning, before getting out of bed. Resting heart rate is an excellent indicator of cardiovascular fitness - generally, the lower your resting heart rate, the more efficient your heart is at pumping blood.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">How to Measure Resting Heart Rate</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Measure first thing in the morning</li>
                  <li>• Count beats for 60 seconds</li>
                  <li>• Or count for 30 seconds and multiply by 2</li>
                  <li>• Take measurements for several days</li>
                  <li>• Average the results for accuracy</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Normal Resting Heart Rate Ranges</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Excellent: 40-60 BPM (athletes)</li>
                  <li>• Good: 60-80 BPM (average adults)</li>
                  <li>• Fair: 80-100 BPM (below average)</li>
                  <li>• Poor: 100+ BPM (may need medical attention)</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Target Heart Rate for Different Fitness Goals</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Different fitness goals require training in different heart rate zones. Understanding which zones to target for your specific goals can help you design more effective workout programs and achieve results faster.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Weight Loss and Fat Burning</h5>
                <p className="text-sm text-base-content/70">
                  For weight loss, focus on zones 2 and 3 (60-80% of MHR). While zone 2 burns a higher percentage of fat calories, zone 3 burns more total calories. The best approach is to combine both zones in your training program. Aim for 150-300 minutes of moderate-intensity exercise per week, gradually increasing duration and intensity as your fitness improves.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cardiovascular Fitness and Endurance</h5>
                <p className="text-sm text-base-content/70">
                  To improve cardiovascular fitness, spend most of your training time in zones 3 and 4 (70-90% of MHR). This intensity level challenges your cardiovascular system enough to create adaptations while still being sustainable for longer periods. Include both steady-state training and interval training in your program.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Performance and Athletic Training</h5>
                <p className="text-sm text-base-content/70">
                  Athletes and performance-focused individuals should train across all zones, with the majority of training in zones 3 and 4, and occasional sessions in zone 5. This approach develops all aspects of fitness: endurance, lactate threshold, and maximum performance. Include recovery sessions in zone 1 to allow for proper adaptation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">General Health and Wellness</h5>
                <p className="text-sm text-base-content/70">
                  For general health, focus on zones 2 and 3 (60-80% of MHR). This intensity level provides all the cardiovascular benefits of exercise while being accessible to most people. Aim for at least 150 minutes of moderate-intensity exercise per week, as recommended by health organizations worldwide.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Monitoring Heart Rate During Exercise</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Monitoring your heart rate during exercise is essential for effective heart rate training. Several methods and tools are available to help you track your heart rate accurately and in real-time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Heart Rate Monitors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Chest strap monitors (most accurate)</li>
                  <li>• Wrist-based monitors (convenient)</li>
                  <li>• Smartphone apps (basic monitoring)</li>
                  <li>• Fitness trackers (continuous monitoring)</li>
                  <li>• Smartwatches (comprehensive features)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Manual Heart Rate Measurement</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Find your pulse (wrist or neck)</li>
                  <li>• Count beats for 15 seconds</li>
                  <li>• Multiply by 4 for BPM</li>
                  <li>• Take measurement during rest periods</li>
                  <li>• Practice for accuracy</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors That Affect Heart Rate</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Several factors can influence your heart rate during exercise, making it important to consider these variables when interpreting your heart rate data and adjusting your training accordingly.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Environmental Factors</h5>
                <p className="text-sm text-base-content/70">
                  Temperature, humidity, and altitude can significantly affect your heart rate. Hot and humid conditions cause your heart to work harder to cool your body, while high altitude reduces oxygen availability, increasing heart rate. Adjust your target zones accordingly in these conditions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Physical Factors</h5>
                <p className="text-sm text-base-content/70">
                  Dehydration, fatigue, illness, and lack of sleep can all elevate your heart rate. Medications, caffeine, and alcohol can also affect heart rate. Be aware of these factors and adjust your training intensity when necessary.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Psychological Factors</h5>
                <p className="text-sm text-base-content/70">
                  Stress, anxiety, and excitement can increase your heart rate independently of exercise intensity. Learning to recognize these influences helps you better interpret your heart rate data and make appropriate training adjustments.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Heart Rate Training for Different Populations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Heart rate training principles apply to everyone, but specific considerations and modifications may be necessary for different populations, including beginners, older adults, and individuals with medical conditions.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Beginners and Sedentary Individuals</h5>
                <p className="text-sm text-base-content/70">
                  Start with zones 1 and 2 (50-70% of MHR) and gradually increase intensity as fitness improves. Focus on building consistency and duration before increasing intensity. Use the "talk test" - you should be able to hold a conversation while exercising. Begin with 10-15 minutes of exercise and gradually increase to 30-60 minutes.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Older Adults</h5>
                <p className="text-sm text-base-content/70">
                  Older adults may need to use lower target heart rate zones due to age-related changes in cardiovascular function. Focus on zones 1-3 (50-80% of MHR) and include more recovery time between sessions. Regular monitoring and consultation with healthcare providers is important.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Individuals with Medical Conditions</h5>
                <p className="text-sm text-base-content/70">
                  Those with heart conditions, diabetes, or other medical conditions should consult healthcare providers before starting heart rate training. Target zones may need to be adjusted, and monitoring may be more frequent. Always prioritize safety and follow medical recommendations.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Target Heart Rate Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive target heart rate calculator provides you with personalized heart rate zones based on your age, resting heart rate, and chosen calculation method. Simply enter your information to receive detailed heart rate zones, training recommendations, and visual representations of your target ranges.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The calculator uses the Karvonen formula to provide more accurate zones that account for your individual resting heart rate. You can compare different calculation methods to see how they affect your target zones, and view age-related trends to understand how heart rate changes over time.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're a beginner starting your fitness journey, an athlete looking to optimize performance, or someone focused on health and wellness, understanding your target heart rate zones is essential for effective and safe exercise. Use our calculator to create personalized training programs that align with your fitness goals and current fitness level.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TargetHeartRateCalculatorAbout; 