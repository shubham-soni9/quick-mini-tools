import { ElementProperties } from './elementTypes';
import { hydrogen } from './1_hydrogen';
import { helium } from './2_helium';
import { lithium } from './3_lithium';
import { beryllium } from './4_beryllium';
import { boron } from './5_boron';
import { carbon } from './6_carbon';
import { nitrogen } from './7_nitrogen';
import { oxygen } from './8_oxygen';
import { fluorine } from './9_fluorine';
import { neon } from './10_neon';
import { sodium } from './11_sodium';
import { magnesium } from './12_magnesium';
import { aluminum } from './13_aluminum';
import { silicon } from './14_silicon';
import { phosphorus } from './15_phosphorus';
import { sulfur } from './16_sulfur';
import { chlorine } from './17_chlorine';
import { argon } from './18_argon';
import { potassium } from './19_potassium';
import { calcium } from './20_calcium';
import { scandium } from './21_scandium';
import { titanium } from './22_titanium';
import { vanadium } from './23_vanadium';
import { chromium } from './24_chromium';
import { manganese } from './25_manganese';
import { iron } from './26_iron';
import { cobalt } from './27_cobalt';
import { nickel } from './28_nickel';
import { copper } from './29_copper';
import { zinc } from './30_zinc';

export const elements: ElementProperties[] = [
  hydrogen,
  helium,
  lithium,
  beryllium,
  boron,
  carbon,
  nitrogen,
  oxygen,
  fluorine,
  neon,
  sodium,
  magnesium,
  aluminum,
  silicon,
  phosphorus,
  sulfur,
  chlorine,
  argon,
  potassium,
  calcium,
  scandium,
  titanium,
  vanadium,
  chromium,
  manganese,
  iron,
  cobalt,
  nickel,
  copper,
  zinc,
  // Add all other elements here as they are created
];

export const elementsMap = new Map<number, ElementProperties>();
elements.forEach(element => {
  elementsMap.set(element.atomicNumber, element);
});

export function getElementByAtomicNumber(atomicNumber: number): ElementProperties | undefined {
  return elementsMap.get(atomicNumber);
}

export function getElementBySymbol(symbol: string): ElementProperties | undefined {
  return elements.find(element => element.symbol.toLowerCase() === symbol.toLowerCase());
}

export function getElementByName(name: string): ElementProperties | undefined {
  return elements.find(element => element.name.toLowerCase() === name.toLowerCase());
} 