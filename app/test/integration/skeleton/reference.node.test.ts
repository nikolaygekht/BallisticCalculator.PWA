import { describe, expect, it } from 'vitest';
import { libraryCalculator } from '../../../src/calculator/library';
import { referenceDrop500 } from '../../../src/skeleton/reference';

describe('the reference shot through the real library', () => {
  // examples/expected/trajectory.txt (nikolaygekht/BallisticCalculator.Rust), the 500 yd row:
  // drop -61.5 in, printed to 0.1 in.
  it('referenceDrop500_realLibrary_isThePublishedDrop', () => {
    expect(referenceDrop500(libraryCalculator)).toBeCloseTo(-61.5, 1);
  });
});
