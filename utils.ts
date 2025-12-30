import { METALS } from './constants';
import { CellCalculation, MetalData } from './types';

export const calculateCell = (leftSymbol: string, rightSymbol: string): CellCalculation => {
  const left = METALS[leftSymbol];
  const right = METALS[rightSymbol];

  let anode: MetalData;
  let cathode: MetalData;
  let isLeftAnode: boolean;

  // Determine Anode (Lower E0)
  if (left.E0 < right.E0) {
    anode = left;
    cathode = right;
    isLeftAnode = true;
  } else {
    anode = right;
    cathode = left;
    isLeftAnode = false;
  }

  const emf = cathode.E0 - anode.E0;

  // Equations
  // Anode (Oxidation): M -> M(n+) + ne-
  const anodeReaction = `${anode.symbol}(r) → ${anode.symbol}${anode.valence > 1 ? anode.valence : ''}+(dd) + ${anode.valence}e⁻`;
  
  // Cathode (Reduction): M(n+) + ne- -> M
  const cathodeReaction = `${cathode.symbol}${cathode.valence > 1 ? cathode.valence : ''}+(dd) + ${cathode.valence}e⁻ → ${cathode.symbol}(r)`;

  // Overall: n2 * M1 + n1 * M2(n2+) -> n2 * M1(n1+) + n1 * M2
  // Simplified for display if valences are equal
  let overallReaction = '';
  if (anode.valence === cathode.valence) {
    overallReaction = `${anode.symbol}(r) + ${cathode.symbol}${cathode.valence > 1 ? cathode.valence : ''}+(dd) → ${anode.symbol}${anode.valence > 1 ? anode.valence : ''}+(dd) + ${cathode.symbol}(r)`;
  } else {
    // Balanced
    overallReaction = `${cathode.valence}${anode.symbol}(r) + ${anode.valence}${cathode.symbol}${cathode.valence > 1 ? cathode.valence : ''}+(dd) → ${cathode.valence}${anode.symbol}${anode.valence > 1 ? anode.valence : ''}+(dd) + ${anode.valence}${cathode.symbol}(r)`;
  }

  // Cell Notation: (-) Anode | Anode Ion || Cathode Ion | Cathode (+)
  const notation = `(-) ${anode.symbol} | ${anode.symbol}${anode.valence > 1 ? anode.valence : ''}+ || ${cathode.symbol}${cathode.valence > 1 ? cathode.valence : ''}+ | ${cathode.symbol} (+)`;

  return {
    anode,
    cathode,
    emf,
    isLeftAnode,
    anodeReaction,
    cathodeReaction,
    overallReaction,
    notation
  };
};

export const formatMass = (num: number): string => num.toFixed(4);
export const formatVoltage = (num: number): string => num.toFixed(3);
