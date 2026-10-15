import { describe, expect, it } from 'vitest';
import { batchResponse } from './batchResponse';

describe('farmer responses', () => {
  it('saves Yes against the farmer with the classified batch', () => {
    expect(batchResponse('farmer-1', { variety: 'Khalas', grade: 'premium' }, true)).toEqual({
      user_id: 'farmer-1', variety: 'Khalas', grade: 'Class 1 (Premium / Extra)',
      product_line: 'premium table dates & luxury Stuffed Dates (Biscoff, Pistachio Kunafa)',
      estimated_rate: '2.500 – 4.000 OMR/kg', accepted: true,
    });
  });
  it('saves No without accepting the batch', () => {
    const response = batchResponse('farmer-2', { variety: 'Fard', grade: 'low' }, false);
    expect(response.accepted).toBe(false);
    expect(response.user_id).toBe('farmer-2');
    expect(response.product_line).toBe('Renewable Bioethanol');
  });
  it('routes Class 2 to culinary processing', () => {
    expect(batchResponse('farmer-1', { variety: 'Naghal', grade: 'standard' }, true).product_line)
      .toBe('date sugar, date syrup, biscuits & granola bars');
  });
});