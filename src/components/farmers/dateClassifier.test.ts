import { describe, it, expect } from 'vitest';
import { scoreVarieties } from './dateClassifier';
describe('variety rules', () => {
  it('long near-black glossy date is Fard', () => expect(scoreVarieties({ h: 16, s: 0.45, v: 0.18, aspect: 1.9, wrinkle: 0.3, size: 0.45 }).variety).toBe('Fard'));
  it('big wrinkled dark date is Mejdool', () => expect(scoreVarieties({ h: 14, s: 0.5, v: 0.3, aspect: 1.5, wrinkle: 0.8, size: 0.9 }).variety).toBe('Mejdool'));
  it('short round dark date is Barni', () => expect(scoreVarieties({ h: 20, s: 0.55, v: 0.3, aspect: 1.15, wrinkle: 0.45, size: 0.4 }).variety).toBe('Barni'));
  it('golden amber oval is Khalas', () => expect(scoreVarieties({ h: 32, s: 0.62, v: 0.55, aspect: 1.45, wrinkle: 0.25, size: 0.55 }).variety).toBe('Khalas'));
  it('reddish brown is Khasab', () => expect(scoreVarieties({ h: 6, s: 0.6, v: 0.38, aspect: 1.3, wrinkle: 0.3, size: 0.5 }).variety).toBe('Khasab'));
  it('light tan smooth is Naghal', () => expect(scoreVarieties({ h: 42, s: 0.55, v: 0.72, aspect: 1.4, wrinkle: 0.1, size: 0.4 }).variety).toBe('Naghal'));
});
