import { writeFileSync } from 'fs';
import { converterTools } from '../app/components/tools-categories/converter-tools';
import { developmentTools } from '../app/(categories)/development/components/development-tools';
import { healthTools } from '../app/(categories)/health/components/health-tools';
import { networkTools } from '../app/(categories)/network/components/network-tools';
import { financeTools } from '../app/(categories)/finance/components/finance-tools';
import { textTools } from '../app/(categories)/text-tools/components/text-tools';
import { chemistryTools } from '../app/(categories)/chemistry/components/chemistry-tools';
import { physicsTools } from '../app/(categories)/physics/components/physics-tools';
import { biologyTools } from '../app/(categories)/biology/components/biology-tools';
import { ecologyTools } from '../app/(categories)/ecology/components/ecology-tools';
import { constructionTools } from '../app/(categories)/construction/components/construction-tools';

// Combine all tools
const allTools = [
  ...converterTools,
  ...developmentTools,
  ...healthTools,
  ...networkTools,
  ...financeTools,
  ...textTools,
  ...chemistryTools,
  ...physicsTools,
  ...biologyTools,
  ...ecologyTools,
  ...constructionTools
];

// Write to JSON file
writeFileSync('public/tools.json', JSON.stringify(allTools, null, 2));

console.log(`✅ Generated tools.json with ${allTools.length} tools`);
console.log(`📁 File saved to: public/tools.json`); 