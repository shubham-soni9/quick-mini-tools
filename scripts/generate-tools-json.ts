import { writeFileSync } from 'fs';
import { tools, getToolReadyStatus } from '../app/components/tools-categories/index';

// Write to JSON file
writeFileSync('public/tools.json', JSON.stringify(tools, null, 2));

console.log(`✅ Generated tools.json with ${tools.length} tools`);
console.log(`📁 File saved to: public/tools.json`);

// Show some examples of tool URLs that will be in sitemap
const readyTools = tools.filter(tool => getToolReadyStatus(tool));
console.log(`\n🔍 Example tool URLs that will be in sitemap:`);
readyTools.slice(0, 5).forEach(tool => {
  console.log(`   https://quickminitools.com/${tool.category}/${tool.id}`);
});
if (readyTools.length > 5) {
  console.log(`   ... and ${readyTools.length - 5} more tools`);
}

console.log(`\n📊 Summary:`);
console.log(`   Total tools: ${tools.length}`);
console.log(`   Ready tools: ${readyTools.length}`);
console.log(`   Draft tools: ${tools.length - readyTools.length}`); 