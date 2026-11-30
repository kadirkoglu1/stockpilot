import { describe, expect, it } from 'vitest';

describe('StockPilot inventory rules', () => {
  it('marks stock at or below the reorder threshold as low', () => {
    const isLow = (qty: number, min: number) => qty <= min;
    expect(isLow(5, 5)).toBe(true);
    expect(isLow(4, 5)).toBe(true);
    expect(isLow(6, 5)).toBe(false);
  });
  it('blocks stock-out quantities greater than available units', () => {
    const allowed = (available: number, requested: number) => requested <= available;
    expect(allowed(8, 8)).toBe(true);
    expect(allowed(8, 9)).toBe(false);
  });
});
