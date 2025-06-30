import { Tool } from '../constants';
import { areaVolumeCalculators } from './construction/area-volume-calculators';
import { concreteCalculators } from './construction/concrete-calculators';
import { flooringCalculators } from './construction/flooring-calculators';
import { roofingCalculators } from './construction/roofing-calculators';
import { structuralCalculators } from './construction/structural-calculators';
import { electricalCalculators } from './construction/electrical-calculators';
import { plumbingCalculators } from './construction/plumbing-calculators';
import { hvacCalculators } from './construction/hvac-calculators';
import { landscapingCalculators } from './construction/landscaping-calculators';
import { costCalculators } from './construction/cost-calculators';
import { otherCalculators } from './construction/other-calculators';

// Combine all construction tools from different subcategories
export const constructionTools: Tool[] = [
  ...areaVolumeCalculators,
  ...concreteCalculators,
  ...flooringCalculators,
  ...roofingCalculators,
  ...structuralCalculators,
  ...electricalCalculators,
  ...plumbingCalculators,
  ...hvacCalculators,
  ...landscapingCalculators,
  ...costCalculators,
  ...otherCalculators
]; 