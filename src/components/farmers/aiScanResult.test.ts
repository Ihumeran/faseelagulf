import { describe, expect, it } from 'vitest';
import { aiScanSchema } from './aiScanResult';

const valid = { containsDates: true, variety: 'Fard', grade: 'premium', varietyConfidence: 0.7, gradeConfidence: 0.8, reasonEn: 'Dark smooth fruit with intact skin.', reasonAr: 'ثمار داكنة ذات قشرة سليمة.' };
describe('AI scan classification', () => {
  it('accepts the six supported varieties without downgrading dark fruit', () => {
    for (const variety of ['Khalas', 'Fard', 'Khasab', 'Barni', 'Naghal', 'Mejdool']) {
      expect(aiScanSchema.parse({ ...valid, variety }).grade).toBe('premium');
    }
    expect(aiScanSchema.safeParse({ ...valid, variety: 'Other' }).success).toBe(false);
  });
  it('requires a grade for identified dates', () => {
    expect(aiScanSchema.safeParse({ ...valid, grade: null }).success).toBe(false);
    expect(aiScanSchema.safeParse({ ...valid, grade: 'extra' }).success).toBe(false);
  });
  it('permits no classification for a non-date image', () => {
    expect(aiScanSchema.parse({ ...valid, containsDates: false, variety: null, grade: null }).variety).toBeNull();
  });
});