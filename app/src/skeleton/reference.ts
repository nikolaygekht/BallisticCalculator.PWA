// Controller — scaffolding (step 001-skeleton): proves the library computes inside the app. It runs
// the library's own reference shot — the inputs of examples/js/node/trajectory.mjs in
// nikolaygekht/BallisticCalculator.Rust — whose published answer is examples/expected/trajectory.txt.
// Goes when the first real calculation arrives.
import type { AmmunitionInput, AtmosphereInput, RifleInput } from '@nikolaygekht/ballistic-calculator';
import type { CalculatorPort } from '../calculator/port';

const ammunition: AmmunitionInput = {
  weight: '175gr',
  ballisticCoefficient: '0.243G7',
  muzzleVelocity: '2600ft/s',
  bulletDiameter: '0.308in',
  bulletLength: '1.24in',
};
const rifle: RifleInput = {
  sight: { sightHeight: '1.6in', verticalClick: '0.25moa', horizontalClick: '0.25moa' },
  zero: { distance: '100yd' },
  rifling: { riflingStep: '10in', direction: 'right' },
};
const atmosphere: AtmosphereInput = { altitude: '1500ft', pressure: '29.53inHg', temperature: '68°F', humidity: 0.5 };

/** The reference shot's drop at 500 yd, in inches. */
export function referenceDrop500(port: CalculatorPort): number {
  const zero = port.calculateZero({ ammunition, rifle, atmosphere });
  const trajectory = port.calculateTrajectory({
    ammunition,
    rifle,
    atmosphere,
    shot: { ...zero, step: '100yd', maximumDistance: '1000yd', barrelAzimuth: '270°', latitude: '45°' },
    wind: [
      { velocity: '10mph', direction: '90°', maximumRange: '500yd' },
      { velocity: '15mph', direction: '60°' },
    ],
  });
  const row = trajectory.find((point) => Math.abs(port.measurementValue(point.distance, 'yd') - 500) < 0.5);
  if (row === undefined) throw new Error('The reference trajectory has no 500 yd row');
  return port.measurementValue(row.drop, 'in');
}
