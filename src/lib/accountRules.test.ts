import { describe, expect, it } from 'vitest';
import { creditsToOmr, seedCodeCredits, seedCodeSchema } from './accountRules';

describe('seed credit rules', () => {
  it('requires exactly five digits beginning with 620', () => {
    expect(seedCodeSchema.safeParse('62025').success).toBe(true);
    for (const code of ['62125', '6202', '620250', '620ab']) expect(seedCodeSchema.safeParse(code).success).toBe(false);
  });
  it('awards the last two digits', () => {
    expect(seedCodeCredits('62025')).toBe(25);
    expect(seedCodeCredits('62000')).toBe(0);
    expect(seedCodeCredits('62099')).toBe(99);
  });
  it('converts 200 credits to 1 OMR', () => {
    expect(creditsToOmr(200)).toBe(1);
    expect(creditsToOmr(0)).toBe(0);
    expect(creditsToOmr(50)).toBe(0.25);
  });
});