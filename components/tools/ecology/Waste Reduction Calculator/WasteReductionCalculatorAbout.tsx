import React from "react";

const WasteReductionCalculatorAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About the Waste Reduction Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              The Waste Reduction Calculator is a powerful tool designed to help individuals, households, businesses, and communities strategize and quantify their efforts in minimizing waste generation. In an era of increasing environmental awareness and resource scarcity, reducing waste is paramount for sustainability. This calculator provides insights into how much waste can be prevented and how increased recycling and composting can contribute to achieving specific reduction targets.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Waste Reduction</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Waste reduction, often referred to as waste prevention or source reduction, is the practice of minimizing the amount of waste produced. It sits at the top of the waste hierarchy (Reduce, Reuse, Recycle) because it is the most effective way to manage waste, as it prevents waste from being created in the first place. This approach conserves resources, reduces pollution, and saves energy.
            </p>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Waste reduction goes beyond simply recycling or composting; it involves making conscious choices to consume less, choose products with minimal packaging, opt for durable and reusable items, and avoid unnecessary purchases. By reducing waste at its source, we lessen the burden on landfills, decrease the demand for virgin materials, and lower greenhouse gas emissions associated with production and disposal.
            </p>

            <h4 className="text-xl font-semibold mb-3">Key Principles of Waste Reduction</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Effective waste reduction is guided by several core principles:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Refuse</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Say no to items you don't need, especially single-use plastics, freebies, and excessive packaging. This is the first and most impactful step in preventing waste.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Reduce</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Minimize consumption and purchase only what is truly necessary. This includes buying in bulk, choosing products with less packaging, and opting for smaller portions to reduce food waste.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Reuse</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Extend the life of products by repairing them, repurposing them, or donating them. Choose reusable alternatives like water bottles, coffee cups, and shopping bags.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Repurpose/Upcycle</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Transform old or discarded items into something new and useful, giving them a second life and preventing them from becoming waste.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Rot (Compost)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Compost organic waste (food scraps, yard waste) to create nutrient-rich soil amendments, diverting significant amounts of material from landfills and reducing methane emissions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Recycle</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Process used materials into new products to prevent waste of potentially useful materials, reduce the consumption of fresh raw materials, reduce energy usage, reduce air pollution (from incineration) and water pollution (from landfilling) by reducing the need for \"conventional\" waste disposal, and lower greenhouse gas emissions.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Benefits of Waste Reduction</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Implementing waste reduction strategies yields a wide array of benefits:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Environmental Benefits</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Conserves natural resources (raw materials, energy, water).</li>
                  <li>• Reduces pollution (air, water, soil) from extraction, manufacturing, and disposal.</li>
                  <li>• Decreases greenhouse gas emissions, mitigating climate change.</li>
                  <li>• Extends landfill life and reduces the need for new landfills.</li>
                  <li>• Protects ecosystems and biodiversity.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Economic Benefits</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Saves money for individuals and businesses (less waste to dispose of, fewer new products to buy).</li>
                  <li>• Reduces waste management costs for municipalities.</li>
                  <li>• Creates green jobs in reuse, repair, and recycling industries.</li>
                  <li>• Increases resource efficiency and reduces reliance on volatile raw material markets.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Social Benefits</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Promotes a more sustainable and responsible consumption culture.</li>
                  <li>• Enhances public health by reducing pollution.</li>
                  <li>• Fosters community engagement in environmental stewardship.</li>
                  <li>• Improves quality of life by reducing waste in public spaces.</li>
                </ul>
              
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">How Our Waste Reduction Calculator Works</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our calculator provides a simplified model to help you set and track waste reduction goals. It allows you to input your current waste generation and a target reduction percentage, then estimates the resulting waste and how much more could be diverted through recycling and composting.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Input Parameters:</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li><strong>Initial Waste Generated (kg/month):</strong> Your current total waste output over a specific period (e.g., a month). This can be an estimate or based on actual waste audits.</li>
                  <li><strong>Target Reduction Percentage (%):</strong> The percentage by which you aim to reduce your initial waste generation.</li>
                  <li><strong>Current Recycling Rate (%):</strong> The percentage of your current waste that is already being recycled.</li>
                  <li><strong>Current Composting Rate (%):</strong> The percentage of your current waste that is already being composted.</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Calculation Logic (Simplified):</h5>
                <p className="text-sm text-base-content/70">
                  The calculator performs the following steps:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-sm text-base-content/70 mb-4">
                  <li><strong>Target Waste Generated:</strong> Calculates the new total waste amount after achieving your target reduction.</li>
                  <li><strong>Total Reduction Achieved:</strong> This is simply the target reduction percentage you entered.</li>
                  <li><strong>Potential Diversion Increase:</strong> This is a conceptual estimate of how much additional waste needs to be diverted (through recycling or composting) to meet your reduction target. The calculator then proportionally distributes this potential increase between recycling and composting based on your current rates.</li>
                </ol>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Target Waste Generated = Initial Waste Generated * (1 - Target Reduction Percentage / 100)
                </p>
                <p className="font-mono text-xs bg-base-200 p-2 rounded-md">
                  Potential Diversion Increase = Waste to Reduce (distributed proportionally)
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Strategies for Achieving Waste Reduction Targets</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Meeting waste reduction goals requires a combination of behavioral changes and strategic planning:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Conduct a Waste Audit:</strong> Understand what types and quantities of waste you are generating to identify key areas for reduction.</li>
              <li><strong>Implement Source Reduction:</strong> Focus on preventing waste at the source (e.g., buying durable goods, avoiding disposables, reducing food waste).</li>
              <li><strong>Enhance Recycling Programs:</strong> Improve access to recycling, educate on proper sorting, and expand the range of accepted materials.</li>
              <li><strong>Promote Composting:</strong> Encourage composting of organic waste, either through backyard composting or municipal programs.</li>
              <li><strong>Support Reuse Initiatives:</strong> Patronize second-hand stores, repair services, and share/swap programs.</li>
              <li><strong>Educate and Engage:</strong> Raise awareness among individuals and stakeholders about the importance of waste reduction and how to participate effectively.</li>
              <li><strong>Policy and Incentives:</strong> Advocate for or implement policies that encourage waste reduction (e.g., plastic bag bans, pay-as-you-throw systems).</li>
            </ul>

            <h4 className="text-xl font-semibold mb-3">Limitations and Considerations of This Calculator</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              While this calculator is a useful tool for planning and awareness, it's important to acknowledge its limitations:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-base-content/70 mb-4">
              <li><strong>Simplified Model:</strong> This is a conceptual model. Actual waste reduction potential is influenced by many complex factors, including specific waste streams, local infrastructure, market demand for recycled materials, and behavioral changes.</li>
              <li><strong>Illustrative Diversion:</strong> The \"Potential Recycling Increase\" and \"Potential Composting Increase\" are illustrative distributions of the waste to be reduced, not precise predictions of what can be achieved for specific materials.</li>
              <li><strong>Input Accuracy:</strong> The accuracy of the results depends on the accuracy of your input data, especially the initial waste generated and current diversion rates.</li>
              <li><strong>Does Not Account for All Waste Types:</strong> Focuses on general waste and does not specifically address hazardous waste, construction and demolition waste, or other specialized waste streams.</li>
            </ul>
            <p className="text-base-content/80 leading-relaxed">
              For comprehensive waste management planning and detailed assessments, it is recommended to conduct thorough waste audits, consult with waste management professionals, and refer to local government guidelines and regulations.
            </p>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed">
              The Waste Reduction Calculator serves as a practical and accessible tool to empower individuals and organizations in their journey towards more sustainable waste management. By providing clear estimates of reduction potential and highlighting the impact of diversion efforts, it encourages proactive steps to minimize waste. Embracing waste reduction is not just an environmental imperative; it's a pathway to more efficient resource use, economic savings, and a healthier planet for current and future generations. Use this tool to set ambitious goals and track your progress in building a more sustainable future.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteReductionCalculatorAbout;