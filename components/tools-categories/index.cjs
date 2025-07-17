// CommonJS version for sitemap generation
const { getToolReadyStatus } = require('../constants.cjs');

// Import all tool arrays from their respective category directories
const { converterTools } = require('./converter-tools.js');
const { developmentTools } = require('./development-tools.js');
const { healthTools } = require('./health-tools.js');
const { networkTools } = require('./network-tools.js');
const { financeTools } = require('./finance-tools.js');
const { textTools } = require('./text-tools.js');
const { chemistryTools } = require('./chemistry-tools.js');
const { physicsTools } = require('./physics-tools.js');
const { biologyTools } = require('./biology-tools.js');
const { ecologyTools } = require('./ecology-tools.js');
const { constructionTools } = require('./construction-tools.js');

// Combine all tools into a single array
const tools = [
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

// Utility functions
const getToolById = (id) => {
  return tools.find(tool => tool.id === id && getToolReadyStatus(tool));
};

const getAllToolIds = () => {
  return tools.filter(tool => getToolReadyStatus(tool)).map(tool => tool.id);
};

const getToolsByCategory = (category) => {
  return tools.filter(tool => tool.category === category && getToolReadyStatus(tool));
};

const getToolsBySubcategory = (subcategories) => {
  const subcategoriesArray = Array.isArray(subcategories) ? subcategories : [subcategories];
  return tools.filter(tool => {
    if (!tool.subcategory || !getToolReadyStatus(tool)) return false;
    return subcategoriesArray.some(subcategory => tool.subcategory === subcategory);
  });
};

const getToolsByCategoryAndSubcategory = (category, subcategory) => {
  return tools.filter(tool => {
    if (tool.category !== category || !getToolReadyStatus(tool)) return false;
    if (!tool.subcategory) return false;
    return tool.subcategory === subcategory;
  });
};

const getSubcategoriesForCategory = (category) => {
  const categoryTools = getToolsByCategory(category);
  const subcategories = new Set();
  
  categoryTools.forEach(tool => {
    if (tool.subcategory) {
      subcategories.add(tool.subcategory);
    }
  });
  
  return Array.from(subcategories);
};

const getToolCount = () => {
  return tools.filter(tool => getToolReadyStatus(tool)).length;
};

const getToolCountByCategory = (category) => {
  return getToolsByCategory(category).length;
};

const getToolCountsByCategory = () => {
  const counts = {};
  
  // Get unique categories from ready tools only
  const readyTools = tools.filter(tool => getToolReadyStatus(tool));
  const categories = new Set(readyTools.map(tool => tool.category));
  
  categories.forEach(category => {
    counts[category] = getToolCountByCategory(category);
  });
  
  return counts;
};

module.exports = {
  tools,
  getToolById,
  getAllToolIds,
  getToolsByCategory,
  getToolsBySubcategory,
  getToolsByCategoryAndSubcategory,
  getSubcategoriesForCategory,
  getToolCount,
  getToolCountByCategory,
  getToolCountsByCategory,
  getToolReadyStatus,
  converterTools,
  developmentTools,
  healthTools,
  networkTools,
  financeTools,
  textTools,
  chemistryTools,
  physicsTools,
  biologyTools,
  ecologyTools,
  constructionTools
}; 