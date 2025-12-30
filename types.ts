export interface MetalData {
  symbol: string;
  name: string;
  E0: number; // Standard Electrode Potential (V)
  atomicWeight: number; // g/mol
  valence: number; // Charge n+
  color: string; // Hex color for the metal plate
  ionColor: string; // Color of the solution
  textColor: string; // Color for text labels on the metal
}

export interface SimulationState {
  leftMetalSymbol: string;
  rightMetalSymbol: string;
  isRunning: boolean;
  elapsedTime: number; // in virtual seconds (or steps)
  speed: number;
}

export interface CellCalculation {
  anode: MetalData;
  cathode: MetalData;
  emf: number; // Electromotive Force
  isLeftAnode: boolean;
  anodeReaction: string;
  cathodeReaction: string;
  overallReaction: string;
  notation: string;
}
