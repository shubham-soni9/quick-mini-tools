import React from "react";

const PoolCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Pool Calculator: Your Essential Tool for Pool Planning and Maintenance</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Welcome to the ultimate Pool Calculator, your comprehensive resource for everything related to pool planning, construction, and ongoing maintenance. Whether you're dreaming of installing a new swimming pool, need to accurately dose chemicals for your existing one, or want to understand the energy consumption of your pool equipment, this tool is designed to provide precise calculations and valuable insights. Accurate measurements are the cornerstone of efficient pool management, preventing costly mistakes, ensuring water quality, and optimizing operational expenses.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator simplifies complex formulas, allowing you to quickly determine your pool's volume in cubic meters, liters, and gallons, as well as its surface area. These fundamental metrics are crucial for a wide range of pool-related tasks, from filling a new pool and calculating heating requirements to determining the correct amount of sanitizers and algaecides. By leveraging this tool, you can ensure your pool remains a pristine and enjoyable oasis for years to come.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Pool Volume: Why It Matters for Every Pool Owner</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The volume of your swimming pool is arguably the most critical piece of information for effective pool management. It dictates nearly every aspect of pool care and operation. Here's why understanding your pool's volume is so important:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Chemical Dosing</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Accurate chemical dosing is paramount for maintaining healthy and safe swimming water. Over-dosing can lead to skin and eye irritation, damage to pool equipment, and wasted chemicals, while under-dosing can result in algae growth, bacterial contamination, and cloudy water. Knowing your exact pool volume ensures you add the precise amount of chlorine, pH adjusters, alkalinity increasers, and other chemicals.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Heating Requirements</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  If you plan to heat your pool, its volume directly impacts the size of the heater you'll need and the energy costs associated with maintaining your desired water temperature. Larger volumes require more powerful heaters and consume more energy.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Pump and Filter Sizing</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  The efficiency of your pool's circulation system (pump and filter) is tied to its volume. A pump must be powerful enough to circulate the entire volume of water within a certain timeframe (turnover rate), typically 8-12 hours. An undersized pump will lead to poor filtration and water quality issues.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Water Filling and Refilling</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Whether you're filling a new pool or refilling after draining for maintenance, knowing the volume helps you estimate water costs and the time it will take to fill. This is especially useful for large pools.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Cost Estimation</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Many pool-related costs, such as initial water fill, chemical purchases, and heating expenses, are directly proportional to your pool's volume. Accurate volume calculation allows for more precise budgeting.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How to Use Our Pool Calculator for Accurate Measurements</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Pool Calculator is designed for ease of use, providing precise volume and surface area estimates with just a few inputs. Follow these steps to get started:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Step 1: Select Your Pool Shape</h5>
                <p className="text-sm text-base-content/70">
                  Choose from common pool shapes: Rectangular, Circular, or Oval. The formulas used by the calculator will adjust based on your selection. For irregularly shaped pools, you may need to approximate by breaking the pool into simpler geometric sections or using an average of the longest length and widest width.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 2: Input Dimensions (Length, Width, Diameter)</h5>
                <p className="text-sm text-base-content/70">
                  Enter the required dimensions in meters. For rectangular pools, you'll need length and width. For circular pools, you'll input the diameter (which the calculator uses as 'width'). For oval pools, provide the longest length and widest width. Ensure your measurements are accurate for precise results.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 3: Determine Average Depth</h5>
                <p className="text-sm text-base-content/70">
                  If your pool has a consistent depth, simply enter that value. If your pool has varying depths (e.g., a shallow end and a deep end), calculate the average depth. A common method is to add the shallowest depth to the deepest depth and divide by two. For example, if your shallow end is 1 meter and your deep end is 2.5 meters, the average depth would be (1 + 2.5) / 2 = 1.75 meters.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Step 4: Calculate and Review Results</h5>
                <p className="text-sm text-base-content/70">
                  Once all inputs are entered, click the "Calculate Pool Metrics" button. The calculator will instantly provide you with:
                  <ul className="list-disc list-inside ml-4 mt-2">
                    <li><strong>Volume (Cubic Meters):</strong> The total volume of water your pool holds in cubic meters.</li>
                    <li><strong>Volume (Liters):</strong> The total volume converted to liters, a common unit for chemical dosing.</li>
                    <li><strong>Volume (Gallons):</strong> The total volume converted to US gallons, useful for those accustomed to imperial measurements.</li>
                    <li><strong>Surface Area:</strong> The total surface area of your pool in square meters, important for evaporation calculations and cover sizing.</li>
                  </ul>
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Beyond Volume: Essential Pool Maintenance Tips</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Calculating your pool's volume is just the first step. Proper pool maintenance is an ongoing process that ensures a clean, safe, and enjoyable swimming environment. Here are some key tips:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Regular Water Testing</h5>
                <p className="text-sm text-base-content/70">
                  Test your pool water regularly (at least 2-3 times a week) for chlorine, pH, alkalinity, calcium hardness, and cyanuric acid. Maintaining proper chemical balance prevents algae, bacteria, and equipment damage.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Filtration and Circulation</h5>
                <p className="text-sm text-base-content/70">
                  Run your pool pump for at least 8-12 hours a day to ensure proper filtration and circulation of water. This helps remove debris and distribute chemicals evenly. Clean your filter regularly according to manufacturer instructions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Skimming and Brushing</h5>
                <p className="text-sm text-base-content/70">
                  Daily skimming removes leaves and debris from the surface, preventing them from sinking and decaying. Weekly brushing of pool walls and floor helps dislodge algae and dirt, making it easier for the filter to remove them.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Vacuuming</h5>
                <p className="text-sm text-base-content/70">
                  Vacuum your pool at least once a week, or more frequently if there's heavy debris. This removes dirt and sediment that brushing might miss.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Shock Treatment</h5>
                <p className="text-sm text-base-content/70">
                  Periodically shock your pool (superchlorinate) to break down contaminants and kill resistant algae. This is especially important after heavy use, rain, or if water appears cloudy.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Winterization/Opening</h5>
                <p className="text-sm text-base-content/70">
                  Properly winterize your pool before freezing temperatures arrive to prevent damage to pipes and equipment. In spring, follow a systematic opening procedure to get your pool ready for swimming season.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Equipment Inspection</h5>
                <p className="text-sm text-base-content/70">
                  Regularly inspect your pump, filter, heater, and other equipment for leaks, wear, or damage. Address any issues promptly to prevent larger problems.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Algae Prevention</h5>
                <p className="text-sm text-base-content/70">
                  Maintain proper chlorine levels, ensure good circulation, and consider using an algaecide as a preventative measure, especially in warm climates.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common Questions About Pool Ownership and Maintenance</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Here are answers to some frequently asked questions that arise during pool ownership:
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">How often should I test my pool water?</h5>
                <p className="text-sm text-base-content/70">
                  During peak swimming season, test your water 2-3 times per week. During off-season or with less use, once a week may suffice.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are the ideal chemical levels for a pool?</h5>
                <p className="text-sm text-base-content/70">
                  Free Chlorine: 1-3 ppm; pH: 7.4-7.6; Total Alkalinity: 80-120 ppm; Calcium Hardness: 200-400 ppm; Cyanuric Acid: 30-50 ppm.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Why is my pool water cloudy?</h5>
                <p className="text-sm text-base-content/70">
                  Cloudy water can be caused by imbalanced chemicals, poor filtration, high levels of contaminants, or early stages of algae growth. Test your water and address the underlying issue.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I get rid of algae in my pool?</h5>
                <p className="text-sm text-base-content/70">
                  Brush the pool walls and floor, shock the pool with a high dose of chlorine, run the filter continuously, and consider using an algaecide. Clean the filter frequently.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How often should I backwash my sand filter?</h5>
                <p className="text-sm text-base-content/70">
                  Backwash when the pressure gauge on your filter reads 8-10 psi above its normal operating pressure, or when water flow decreases noticeably.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is pool shocking?</h5>
                <p className="text-sm text-base-content/70">
                  Pool shocking (or superchlorination) is the process of adding a large dose of chlorine to the pool water to rapidly raise the chlorine level, breaking down chloramines and killing bacteria/algae.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How can I reduce my pool's energy consumption?</h5>
                <p className="text-sm text-base-content/70">
                  Use a variable-speed pump, run the pump during off-peak hours, use a pool cover to reduce heat loss and evaporation, and consider solar heating.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the purpose of a pool cover?</h5>
                <p className="text-sm text-base-content/70">
                  Pool covers reduce evaporation (saving water and chemicals), retain heat (saving energy), keep debris out, and can enhance safety.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent green pool water?</h5>
                <p className="text-sm text-base-content/70">
                  Green water is typically caused by algae. Maintain proper chlorine levels, ensure good circulation, and brush/vacuum regularly. Shock the pool if algae appears.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is total alkalinity and why is it important?</h5>
                <p className="text-sm text-base-content/70">
                  Total alkalinity acts as a buffer for pH, preventing rapid fluctuations. Low alkalinity can lead to pH bounce, while high alkalinity can cause cloudy water and scale formation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How often should I clean my pool filter?</h5>
                <p className="text-sm text-base-content/70">
                  Sand filters need backwashing when pressure rises. Cartridge filters need rinsing every few weeks and chemical cleaning annually. DE filters need backwashing and recharging regularly.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What causes black spots in my pool?</h5>
                <p className="text-sm text-base-content/70">
                  Black spots are usually black algae, which is very resistant. It requires aggressive brushing, targeted algaecide treatment, and superchlorination. It can also be metal staining.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I remove stains from my pool liner/surface?</h5>
                <p className="text-sm text-base-content/70">
                  Identify the type of stain (organic, metal) first. Organic stains can often be removed with shocking. Metal stains require specialized stain removers. Consult a pool professional for stubborn stains.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is cyanuric acid (CYA) and its role?</h5>
                <p className="text-sm text-base-content/70">
                  CYA, or stabilizer, protects chlorine from degradation by UV rays. Too little CYA means chlorine dissipates quickly; too much can lead to chlorine lock, making chlorine ineffective.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I lower pH in my pool?</h5>
                <p className="text-sm text-base-content/70">
                  To lower pH, add a pH reducer such as muriatic acid or sodium bisulfate (dry acid). Always add chemicals slowly and carefully, following product instructions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I raise pH in my pool?</h5>
                <p className="text-sm text-base-content/70">
                  To raise pH, add a pH increaser such as sodium carbonate (soda ash). Again, follow product instructions carefully.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is calcium hardness and why is it important?</h5>
                <p className="text-sm text-base-content/70">
                  Calcium hardness refers to the amount of dissolved calcium in your water. Proper levels prevent corrosion of equipment (low calcium) and scale formation (high calcium).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How often should I replace my pool water?</h5>
                <p className="text-sm text-base-content/70">
                  It's generally recommended to replace about one-third of your pool water annually to dilute accumulated dissolved solids. Complete draining is usually only needed for major repairs or severe chemical imbalances.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are chloramines and how do I remove them?</h5>
                <p className="text-sm text-base-content/70">
                  Chloramines are spent chlorine molecules that cause strong chlorine odors and eye irritation. They are removed by shocking the pool.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent pool liner wrinkles?</h5>
                <p className="text-sm text-base-content/70">
                  Wrinkles can be caused by improper installation, ground movement, or chemical imbalances. Maintaining proper water chemistry and ensuring a stable base can help.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the ideal water temperature for a swimming pool?</h5>
                <p className="text-sm text-base-content/70">
                  Most people find 25-28°C (78-82°F) comfortable. Higher temperatures can encourage algae growth and increase chemical consumption.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I choose the right pool filter?</h5>
                <p className="text-sm text-base-content/70">
                  Common types are sand, cartridge, and diatomaceous earth (DE). Sand filters are low maintenance, cartridge filters offer good filtration, and DE filters provide the finest filtration. Choose based on budget, maintenance preference, and desired water clarity.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the purpose of a pool clarifier?</h5>
                <p className="text-sm text-base-content/70">
                  Pool clarifiers coagulate tiny particles in the water, making them large enough for the filter to capture, thus improving water clarity.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I deal with a green pool after opening for the season?</h5>
                <p className="text-sm text-base-content/70">
                  This is common. Test water, adjust pH, shock the pool heavily, brush thoroughly, and run the filter continuously until clear. You may need an algaecide.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the difference between free chlorine and total chlorine?</h5>
                <p className="text-sm text-base-content/70">
                  Free chlorine is the active sanitizer. Total chlorine includes both free chlorine and combined chlorine (chloramines). The difference between total and free chlorine indicates the level of chloramines.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent scale buildup in my pool?</h5>
                <p className="text-sm text-base-content/70">
                  Maintain proper calcium hardness and pH levels. Use a sequestering agent if your water has high mineral content.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the best way to clean a pool filter cartridge?</h5>
                <p className="text-sm text-base-content/70">
                  Remove the cartridge and rinse it thoroughly with a garden hose. For deeper cleaning, soak it in a chemical filter cleaner solution periodically.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I troubleshoot a noisy pool pump?</h5>
                <p className="text-sm text-base-content/70">
                  Check for air leaks in the suction line, ensure the pump basket is clean, and inspect the impeller for debris. If the noise persists, it may indicate a motor issue requiring professional attention.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the purpose of a pool skimmer?</h5>
                <p className="text-sm text-base-content/70">
                  The skimmer pulls water from the surface, removing floating debris like leaves, insects, and pollen before they sink to the bottom.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I calculate the amount of salt needed for a saltwater pool?</h5>
                <p className="text-sm text-base-content/70">
                  You'll need your pool volume and the current salt level (measured with a test kit). The calculator will help determine how much salt to add to reach the ideal range (typically 3200-3800 ppm).
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are the benefits of a saltwater pool?</h5>
                <p className="text-sm text-base-content/70">
                  Saltwater pools use a salt chlorine generator to produce chlorine, resulting in softer water, less harsh chemical odors, and often less skin/eye irritation compared to traditional chlorine pools.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent staining in my pool?</h5>
                <p className="text-sm text-base-content/70">
                  Maintain proper water chemistry, especially pH and calcium hardness. Use a metal sequestering agent if your fill water has high metal content. Remove organic debris promptly.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the ideal turnover rate for a pool?</h5>
                <p className="text-sm text-base-content/70">
                  The ideal turnover rate is typically 8-12 hours, meaning the entire volume of pool water should pass through the filter system within that timeframe.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I calculate the flow rate of my pool pump?</h5>
                <p className="text-sm text-base-content/70">
                  Flow rate (GPM or LPM) can be calculated by dividing your pool volume by the desired turnover time (in minutes) and multiplying by 60 (for hours). Or, use a flow meter.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the purpose of a pool heater?</h5>
                <p className="text-sm text-base-content/70">
                  A pool heater extends your swimming season by maintaining a comfortable water temperature, allowing you to enjoy your pool even when ambient temperatures are cooler.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I choose the right pool heater?</h5>
                <p className="text-sm text-base-content/70">
                  Consider pool volume, desired temperature, climate, energy source (gas, electric, solar, heat pump), and budget. Consult a pool professional for sizing.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the difference between a pool pump and a filter?</h5>
                <p className="text-sm text-base-content/70">
                  The pump circulates the water, drawing it from the pool and pushing it through the filter. The filter removes debris and impurities from the water.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent pool water loss due to evaporation?</h5>
                <p className="text-sm text-base-content/70">
                  Use a pool cover (solar or safety), reduce water temperature, and minimize splashing. Evaporation is the largest source of water loss.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the role of a pool vacuum?</h5>
                <p className="text-sm text-base-content/70">
                  A pool vacuum removes dirt, debris, and sediment that settles on the bottom of the pool, keeping the floor clean.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prepare my pool for winter?</h5>
                <p className="text-sm text-base-content/70">
                  Winterization involves cleaning the pool, balancing chemicals, draining water below skimmer level, blowing out lines, adding antifreeze, and covering the pool.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I open my pool for summer?</h5>
                <p className="text-sm text-base-content/70">
                  Opening involves removing the cover, refilling the pool, reconnecting equipment, starting the pump, testing and balancing chemicals, and cleaning.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are common pool safety tips?</h5>
                <p className="text-sm text-base-content/70">
                  Install fencing, supervise children, have safety equipment (life preservers, shepherd's hook), learn CPR, and establish clear pool rules.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent pool equipment from freezing in winter?</h5>
                <p className="text-sm text-base-content/70">
                  Drain all water from pumps, filters, heaters, and plumbing lines. Use antifreeze in lines if necessary. Disconnect and store sensitive equipment indoors.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the purpose of a pool main drain?</h5>
                <p className="text-sm text-base-content/70">
                  The main drain, located at the deepest part of the pool, helps circulate water from the bottom, ensuring thorough filtration and chemical distribution.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I choose the right pool chemicals?</h5>
                <p className="text-sm text-base-content/70">
                  Choose chemicals based on your pool type (chlorine, saltwater), water test results, and specific needs (e.g., algaecide for algae, clarifier for cloudy water). Always buy from reputable suppliers.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the difference between a pool and a spa/hot tub?</h5>
                <p className="text-sm text-base-content/70">
                  Pools are typically larger, designed for swimming and recreation. Spas/hot tubs are smaller, designed for relaxation and hydrotherapy, usually with heated water and jets.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent pool water from turning green after rain?</h5>
                <p className="text-sm text-base-content/70">
                  Rain can dilute chemicals and introduce contaminants. Test your water after heavy rain, adjust pH and alkalinity, and shock the pool to restore balance.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the role of a pool brush?</h5>
                <p className="text-sm text-base-content/70">
                  A pool brush is used to scrub the walls, floor, and steps of the pool, dislodging dirt, debris, and algae so it can be filtered out.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I calculate the cost of filling my pool?</h5>
                <p className="text-sm text-base-content/70">
                  Multiply your pool's volume in cubic meters (or gallons) by your local water utility's cost per cubic meter (or gallon). Don't forget sewer charges if applicable.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are common pool accessories?</h5>
                <p className="text-sm text-base-content/70">
                  Common accessories include skimmer nets, brushes, vacuums, pool covers, solar blankets, pool alarms, and various floats and toys.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent damage to my pool from tree roots?</h5>
                <p className="text-sm text-base-content/70">
                  Avoid planting large trees too close to the pool. If roots are an issue, consider root barriers or consult a professional for removal or alternative solutions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the importance of pool circulation?</h5>
                <p className="text-sm text-base-content/70">
                  Good circulation ensures that water is evenly filtered and chemicals are distributed throughout the pool, preventing stagnant areas where algae and bacteria can thrive.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I choose the right pool cleaner (robotic, suction, pressure)?</h5>
                <p className="text-sm text-base-content/70">
                  Robotic cleaners are independent and efficient. Suction cleaners use the pool's pump. Pressure cleaners use a booster pump. Choose based on budget, pool size, and debris type.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the purpose of a pool light?</h5>
                <p className="text-sm text-base-content/70">
                  Pool lights enhance safety for night swimming and create an inviting ambiance. They come in various types, including LED, incandescent, and fiber optic.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I prevent pool water from irritating eyes and skin?</h5>
                <p className="text-sm text-base-content/70">
                  Maintain proper pH and chlorine levels. Eye and skin irritation are often caused by chloramines (combined chlorine) or imbalanced pH. Shocking the pool can help.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What is the role of a pool timer?</h5>
                <p className="text-sm text-base-content/70">
                  A pool timer automates the operation of your pool pump, ensuring it runs for the necessary hours each day without manual intervention, saving energy and effort.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">How do I deal with a leaking pool?</h5>
                <p className="text-sm text-base-content/70">
                  First, confirm it's a leak and not evaporation. Check for visible damage to the liner or structure. If you can't find it, a professional leak detection service may be needed.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are the benefits of a fiberglass pool?</h5>
                <p className="text-sm text-base-content/70">
                  Fiberglass pools offer quick installation, a smooth non-abrasive surface, lower chemical usage due to non-porous material, and excellent durability.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are the benefits of a vinyl liner pool?</h5>
                <p className="text-sm text-base-content/70">
                  Vinyl liner pools are typically more affordable to install, offer a smooth surface, and liners can be replaced for a fresh look.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">What are the benefits of a concrete/gunite pool?</h5>
                <p className="text-sm text-base-content/70">
                  Concrete/gunite pools offer unlimited design flexibility, superior strength, and a long lifespan. They can be finished with plaster, tile, or aggregate.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Start Planning Your Perfect Pool Today!</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              With our comprehensive Pool Calculator and the wealth of information provided, you're well-equipped to manage your swimming pool with confidence and precision. Accurate calculations are the foundation of efficient pool care, leading to clearer water, healthier swimming, and optimized costs. Whether you're a new pool owner or a seasoned veteran, this tool will be an invaluable asset in your pool maintenance arsenal.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Dive into better pool management today! Use our calculator to get your essential metrics, then apply the knowledge to keep your pool sparkling clean and inviting all season long.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoolCalculatorAbout;
