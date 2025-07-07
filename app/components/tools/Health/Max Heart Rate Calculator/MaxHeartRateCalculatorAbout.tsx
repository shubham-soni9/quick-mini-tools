import React from "react";

const MaxHeartRateCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is Maximum Heart Rate?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Maximum heart rate (MHR) is the highest number of times your heart can beat per minute during maximum physical exertion. It represents the upper limit of your cardiovascular system's capacity and is a fundamental metric used in exercise science, sports training, and cardiovascular health assessment. Understanding your maximum heart rate is crucial for designing effective training programs, monitoring exercise intensity, and ensuring safe and productive workouts.
            </p>

            <h4 className="text-xl font-semibold mb-3">The Science Behind Maximum Heart Rate</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Maximum heart rate is primarily determined by age and genetics, with the rate naturally declining as we age. This decline occurs because the heart muscle becomes less elastic and the electrical conduction system of the heart changes over time. The decrease in maximum heart rate is approximately 1 beat per minute per year after the age of 20, though individual variations exist based on fitness level, genetics, and overall health status.
            </p>

            <h4 className="text-xl font-semibold mb-3">Different Calculation Methods</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Several formulas have been developed to estimate maximum heart rate, each with its own advantages and limitations. Understanding these different methods helps you choose the most appropriate calculation for your specific situation and fitness goals.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Fox Formula (220 - Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The most widely recognized and commonly used formula, developed by Dr. William Haskell and Dr. Samuel Fox in the 1970s. This simple formula provides a good general estimate for most people and is the standard reference in fitness and medical literature.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Tanaka Formula (208 - 0.7 × Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Developed by Dr. Hirofumi Tanaka based on research with over 18,000 subjects, this formula is more accurate for older adults and provides better estimates across a wider age range than the Fox formula.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Gellish Formula (207 - 0.7 × Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Similar to the Tanaka formula but with a slightly different constant, this formula was developed through research with both men and women and provides good accuracy across different age groups.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">HUNT Formula (211 - 0.64 × Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Based on the Norwegian HUNT study with over 3,000 participants, this formula is particularly useful for general population estimates and has been validated in large-scale epidemiological studies.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Gulati Formula (206 - 0.88 × Age)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Specifically developed for women based on research showing that women's maximum heart rates decline more rapidly with age than men's. This formula provides more accurate estimates for female athletes and exercisers.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Understanding Heart Rate Training Zones</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Heart rate training zones are specific ranges of heart rate that correspond to different training intensities and physiological responses. Each zone targets different aspects of fitness and provides specific training benefits. Understanding these zones helps you structure your workouts for maximum effectiveness and safety.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Zone 1: Resting Zone (50-60% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  This zone is ideal for warm-ups, cool-downs, and active recovery. Training in this zone improves blood circulation, aids in recovery, and helps build an aerobic base. Activities include light walking, gentle cycling, or easy swimming. This zone is particularly important for beginners and those recovering from intense workouts.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 2: Fat Burn Zone (60-70% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  Often called the "fat burning zone," this intensity level primarily uses fat as fuel and is excellent for building endurance and improving cardiovascular health. Training in this zone increases mitochondrial density and improves the body's ability to use fat as an energy source. This zone is perfect for long, steady-state cardio sessions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 3: Aerobic Zone (70-80% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  This zone improves cardiovascular fitness and increases the body's ability to transport and utilize oxygen. Training here enhances aerobic capacity and is the foundation for more intense training. This zone is ideal for tempo runs, moderate cycling, or sustained cardio sessions that build endurance.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 4: Anaerobic Zone (80-90% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  This high-intensity zone improves lactate threshold and anaerobic capacity. Training here increases the body's ability to tolerate and clear lactic acid, improving performance in shorter, more intense efforts. This zone is used for interval training, hill repeats, and high-intensity workouts.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Zone 5: Maximum Zone (90-100% of MHR)</h5>
                <p className="text-sm text-base-content/70">
                  This zone represents maximum effort and should be used sparingly. Training here improves maximum oxygen uptake (VO2 max) and neuromuscular power. This zone is typically used for short intervals, sprint training, or race-pace efforts. Due to the high intensity, sessions in this zone should be brief and well-recovered.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Factors Affecting Maximum Heart Rate</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While age is the primary factor in determining maximum heart rate, several other variables can influence this important metric. Understanding these factors helps explain individual variations and provides context for interpreting your own maximum heart rate.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Genetic Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Family history of heart rate characteristics</li>
                  <li>• Inherited cardiac structure and function</li>
                  <li>• Genetic variations in heart rate regulation</li>
                  <li>• Ethnic background and genetic markers</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Fitness Level</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Training history and current fitness status</li>
                  <li>• Cardiovascular conditioning level</li>
                  <li>• Muscle mass and body composition</li>
                  <li>• Recovery capacity and adaptation</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Environmental Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Altitude and oxygen availability</li>
                  <li>• Temperature and humidity conditions</li>
                  <li>• Air quality and pollution levels</li>
                  <li>• Time of day and circadian rhythms</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Health and Medical Factors</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Medications affecting heart rate</li>
                  <li>• Cardiovascular conditions</li>
                  <li>• Stress and anxiety levels</li>
                  <li>• Sleep quality and recovery status</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Measuring Maximum Heart Rate</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While formulas provide estimates, the most accurate way to determine your maximum heart rate is through direct measurement. Several methods exist, each with different levels of accuracy and safety considerations.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Laboratory Testing</h5>
                <p className="text-sm text-base-content/70">
                  The gold standard for measuring maximum heart rate involves a graded exercise test in a laboratory setting under medical supervision. This typically involves running on a treadmill or cycling on an ergometer while heart rate is continuously monitored. The test continues until the participant reaches volitional exhaustion or meets other termination criteria.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Field Testing</h5>
                <p className="text-sm text-base-content/70">
                  For athletes and experienced exercisers, field tests can provide reasonable estimates of maximum heart rate. These tests typically involve high-intensity intervals or time trials that push the heart rate to near-maximum levels. Examples include 3-minute all-out cycling tests or uphill running intervals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Heart Rate Monitors</h5>
                <p className="text-sm text-base-content/70">
                  Modern heart rate monitors and fitness trackers can help track heart rate during exercise and identify peak values. While not as accurate as laboratory testing, these devices can provide useful estimates when used during high-intensity workouts or competitive events.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Safety Considerations and Precautions</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding and respecting the limits of your cardiovascular system is crucial for safe and effective training. Maximum heart rate testing and training should be approached with appropriate caution and preparation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Medical Clearance</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Consult with healthcare provider before testing</li>
                  <li>• Assess cardiovascular risk factors</li>
                  <li>• Consider family history of heart conditions</li>
                  <li>• Evaluate current medications and their effects</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Gradual Progression</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Build fitness base before intense testing</li>
                  <li>• Increase training intensity gradually</li>
                  <li>• Allow adequate recovery between sessions</li>
                  <li>• Listen to body signals and symptoms</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Maximum Heart Rate in Training</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Once you have determined your maximum heart rate, you can use this information to create more effective and personalized training programs. Heart rate-based training provides objective feedback and helps ensure you're training at the appropriate intensity for your goals.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Training Program Design</h5>
                <p className="text-sm text-base-content/70">
                  Use your maximum heart rate to calculate target heart rate zones for different types of workouts. This allows you to structure your training week with appropriate intensity distribution, ensuring you get the right balance of easy, moderate, and hard training sessions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pacing and Effort Management</h5>
                <p className="text-sm text-base-content/70">
                  Heart rate monitoring helps you maintain appropriate effort levels during workouts and races. This prevents starting too fast and helps you distribute your effort optimally over the duration of your activity.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Recovery and Adaptation</h5>
                <p className="text-sm text-base-content/70">
                  Monitoring heart rate during and after workouts provides valuable information about your recovery status and training adaptation. Elevated heart rates during easy workouts may indicate overtraining or insufficient recovery.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Misconceptions About Maximum Heart Rate</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Several myths and misconceptions surround maximum heart rate and its use in training. Understanding these misconceptions helps you make more informed decisions about your training approach.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Higher is Always Better</h5>
                <p className="text-sm text-base-content/70">
                  Many people believe that a higher maximum heart rate indicates better fitness or cardiovascular health. However, maximum heart rate is largely determined by age and genetics, not fitness level. A lower maximum heart rate does not necessarily indicate poor fitness.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Training Can Increase Maximum Heart Rate</h5>
                <p className="text-sm text-base-content/70">
                  While training can improve many aspects of cardiovascular fitness, it cannot significantly increase your maximum heart rate. Training primarily improves your ability to sustain higher percentages of your maximum heart rate for longer periods.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">The Fat Burning Zone Myth</h5>
                <p className="text-sm text-base-content/70">
                  While lower intensity exercise uses a higher percentage of fat as fuel, higher intensity exercise burns more total calories and more total fat calories. The key is finding the right balance of intensity and duration for your goals.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Heart Rate Variability and Recovery</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Heart rate variability (HRV) is the variation in time between consecutive heartbeats and provides valuable information about your autonomic nervous system function and recovery status. Understanding HRV in relation to maximum heart rate helps optimize training and recovery.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">HRV and Training Load</h5>
                <p className="text-sm text-base-content/70">
                  HRV can help determine if you're ready for high-intensity training or if you need additional recovery. Lower HRV typically indicates stress or fatigue, while higher HRV suggests good recovery and readiness for intense training.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Monitoring Recovery</h5>
                <p className="text-sm text-base-content/70">
                  Regular HRV monitoring helps identify patterns in your recovery and can guide training decisions. This is particularly important when training near maximum heart rate zones, as adequate recovery is essential for adaptation and injury prevention.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Age-Related Changes and Adaptations</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Understanding how maximum heart rate changes with age helps you adjust your training approach and expectations throughout your life. While maximum heart rate naturally declines, this doesn't mean you can't maintain high levels of fitness and performance.
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Training Adaptations</h5>
                <p className="text-sm text-base-content/70">
                  As maximum heart rate decreases with age, focus shifts toward improving other aspects of fitness such as lactate threshold, economy, and endurance. Training strategies may emphasize longer, moderate-intensity sessions rather than high-intensity intervals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Performance Expectations</h5>
                <p className="text-sm text-base-content/70">
                  While maximum heart rate declines, well-trained older athletes can maintain impressive performance levels through improved efficiency, better pacing, and enhanced recovery strategies. Age-related declines can be partially offset through appropriate training.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our Maximum Heart Rate Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive maximum heart rate calculator provides you with accurate estimates using multiple validated formulas. Simply enter your age and choose your preferred calculation method to receive your estimated maximum heart rate and corresponding training zones. The calculator also provides visual representations of different training zones and allows you to compare results across different calculation methods.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're a beginner starting your fitness journey or an experienced athlete looking to optimize your training, understanding your maximum heart rate is essential for creating effective, safe, and personalized training programs. Use our calculator as a starting point, and consider consulting with a fitness professional or healthcare provider for personalized guidance based on your specific circumstances and goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaxHeartRateCalculatorAbout; 