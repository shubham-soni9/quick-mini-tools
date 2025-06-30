import { Tool } from '../constants';
import { biodiversityEcologyTools } from './ecology/biodiversity-ecology';
import { climateEcologyTools } from './ecology/climate-ecology';
import { conservationEcologyTools } from './ecology/conservation-ecology';
import { ecosystemEcologyTools } from './ecology/ecosystem-ecology';
import { environmentalEcologyTools } from './ecology/environmental-ecology';
import { populationEcologyTools } from './ecology/population-ecology';
import { soilEcologyTools } from './ecology/soil-ecology';
import { wasteEcologyTools } from './ecology/waste-ecology';
import { waterEcologyTools } from './ecology/water-ecology';


// Combine all ecology tools from different subcategories
export const ecologyTools: Tool[] = [
  ...populationEcologyTools,
  ...ecosystemEcologyTools,
  ...environmentalEcologyTools,
  ...conservationEcologyTools,
  ...biodiversityEcologyTools,
  ...climateEcologyTools,
  ...waterEcologyTools,
  ...soilEcologyTools,
  ...ecosystemEcologyTools,
  ...wasteEcologyTools
]; 