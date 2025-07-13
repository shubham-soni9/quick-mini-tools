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
import { gallium } from './31_gallium';
import { germanium } from './32_germanium';
import { arsenic } from './33_arsenic';
import { selenium } from './34_selenium';
import { bromine } from './35_bromine';
import { krypton } from './36_krypton';
import { rubidium } from './37_rubidium';
import { strontium } from './38_strontium';
import { yttrium } from './39_yttrium';
import { zirconium } from './40_zirconium';
import { niobium } from './41_niobium';
import { molybdenum } from './42_molybdenum';
import { technetium } from './43_technetium';
import { ruthenium } from './44_ruthenium';
import { rhodium } from './45_rhodium';
import { palladium } from './46_palladium';
import { silver } from './47_silver';
import { cadmium } from './48_cadmium';
import { indium } from './49_indium';
import { tin } from './50_tin';
import { antimony } from './51_antimony';
import { tellurium } from './52_tellurium';
import { iodine } from './53_iodine';
import { xenon } from './54_xenon';
import { cesium } from './55_cesium';
import { barium } from './56_barium';
import { lanthanum } from './57_lanthanum';
import { cerium } from './58_cerium';
import { praseodymium } from './59_praseodymium';
import { neodymium } from './60_neodymium';
import { promethium } from './61_promethium';
import { samarium } from './62_samarium';
import { europium } from './63_europium';
import { gadolinium } from './64_gadolinium';
import { terbium } from './65_terbium';
import { dysprosium } from './66_dysprosium';
import { holmium } from './67_holmium';
import { erbium } from './68_erbium';
import { thulium } from './69_thulium';
import { ytterbium } from './70_ytterbium';
import { lutetium } from './71_lutetium';
import { hafnium } from './72_hafnium';
import { tantalum } from './73_tantalum';
import { tungsten } from './74_tungsten';
import { rhenium } from './75_rhenium';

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
  gallium,
  germanium,
  arsenic,
  selenium,
  bromine,
  krypton,
  rubidium,
  strontium,
  yttrium,
  zirconium,
  niobium,
  molybdenum,
  technetium,
  ruthenium,
  rhodium,
  palladium,
  silver,
  cadmium,
  indium,
  tin,
  antimony,
  tellurium,
  iodine,
  xenon,
  cesium,
  barium,
  lanthanum,
  cerium,
  praseodymium,
  neodymium,
  promethium,
  samarium,
  europium,
  gadolinium,
  terbium,
  dysprosium,
  holmium,
  erbium,
  thulium,
  ytterbium,
  lutetium,
  hafnium,
  tantalum,
  tungsten,
  rhenium,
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