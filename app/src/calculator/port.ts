// Boundary. The calculation library as the app sees it: only the functions the app uses (ISP), typed
// with the library's own types so that a measurement keeps its unit (CLAUDE.md, gotcha 1). The real
// implementation is library.ts; controllers take this interface, never the package.
import type {
  MeasurementString,
  TrajectoryInput,
  TrajectoryPoint,
  UnitName,
  ZeroInput,
  ZeroResult,
} from '@nikolaygekht/ballistic-calculator';

export interface CalculatorPort {
  calculateZero(input: ZeroInput): ZeroResult;
  calculateTrajectory(input: TrajectoryInput): TrajectoryPoint[];
  measurementValue(value: MeasurementString, unit: UnitName): number;
}
