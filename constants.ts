import { MetalData } from './types';

export const METALS: Record<string, MetalData> = {
  Mg: {
    symbol: 'Mg',
    name: 'Magie (Magnesium)',
    E0: -2.37,
    atomicWeight: 24.305,
    valence: 2,
    color: '#E5E7EB', // Slate 200 (Silver white)
    ionColor: 'rgba(255, 255, 255, 0.2)', // Colorless
    textColor: '#374151',
  },
  Al: {
    symbol: 'Al',
    name: 'Nhôm (Aluminum)',
    E0: -1.66,
    atomicWeight: 26.98,
    valence: 3,
    color: '#D1D5DB', // Slate 300
    ionColor: 'rgba(255, 255, 255, 0.2)', // Colorless
    textColor: '#374151',
  },
  Zn: {
    symbol: 'Zn',
    name: 'Kẽm (Zinc)',
    E0: -0.76,
    atomicWeight: 65.38,
    valence: 2,
    color: '#94A3B8', // Slate 400 (Blue-grey)
    ionColor: 'rgba(255, 255, 255, 0.2)', // Colorless
    textColor: '#1E293B',
  },
  Fe: {
    symbol: 'Fe',
    name: 'Sắt (Iron)',
    E0: -0.44,
    atomicWeight: 55.85,
    valence: 2,
    color: '#71717A', // Zinc 500 (Dark grey)
    ionColor: 'rgba(163, 230, 53, 0.3)', // Pale Green (Fe2+)
    textColor: '#FAFAFA',
  },
  Pb: {
    symbol: 'Pb',
    name: 'Chì (Lead)',
    E0: -0.13,
    atomicWeight: 207.2,
    valence: 2,
    color: '#64748B', // Slate 500 (Dark blue-grey)
    ionColor: 'rgba(255, 255, 255, 0.2)', // Colorless
    textColor: '#F8FAFC',
  },
  Cu: {
    symbol: 'Cu',
    name: 'Đồng (Copper)',
    E0: 0.34,
    atomicWeight: 63.55,
    valence: 2,
    color: '#F97316', // Orange 500 (Reddish-orange)
    ionColor: 'rgba(59, 130, 246, 0.4)', // Blue
    textColor: '#FFFFFF',
  },
  Ag: {
    symbol: 'Ag',
    name: 'Bạc (Silver)',
    E0: 0.80,
    atomicWeight: 107.87,
    valence: 1,
    color: '#F1F5F9', // Slate 100 (Shiny white)
    ionColor: 'rgba(255, 255, 255, 0.2)', // Colorless
    textColor: '#0F172A',
  },
};

export const SPEED_MULTIPLIER = 0.5; // Visual speed factor
