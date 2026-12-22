// Boundary. The calculator port over the real package (D-003): the only module that imports the
// package's values (eslint.config.js). In a bundle the package's entry loads its wasm with a
// top-level await, so the library is ready once this module is.
import { calculateTrajectory, calculateZero, measurementValue } from '@nikolaygekht/ballistic-calculator';
import type { CalculatorPort } from './port';

export const libraryCalculator: CalculatorPort = { calculateZero, calculateTrajectory, measurementValue };
