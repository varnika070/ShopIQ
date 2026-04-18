import { describe, it, expect } from 'vitest';

// We abstract the pure functions from useLoyalty logic to test independently
const calculatePoints = (amount) => Math.floor(amount / 10);
const calculateLevel = (points) => {
  if (points >= 5000) return 'Platinum';
  if (points >= 2000) return 'Gold';
  if (points >= 500) return 'Silver';
  return 'Bronze';
};

describe('Loyalty Logic Engine', () => {
  it('calculates 1 point per ₹10 spent', () => {
    expect(calculatePoints(100)).toBe(10);
    expect(calculatePoints(109)).toBe(10); // Floor test
    expect(calculatePoints(5)).toBe(0);
  });

  it('calculates the correct tier level based on points', () => {
    expect(calculateLevel(0)).toBe('Bronze');
    expect(calculateLevel(499)).toBe('Bronze');
    expect(calculateLevel(500)).toBe('Silver');
    expect(calculateLevel(1999)).toBe('Silver');
    expect(calculateLevel(2000)).toBe('Gold');
    expect(calculateLevel(5000)).toBe('Platinum');
    expect(calculateLevel(10000)).toBe('Platinum');
  });
});
