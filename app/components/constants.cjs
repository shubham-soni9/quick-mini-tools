// CommonJS version of constants for sitemap generation

// Utility function to get the ready status with default fallback
const getToolReadyStatus = (tool) => {
  return tool.ready ?? false;
};

module.exports = {
  getToolReadyStatus
}; 