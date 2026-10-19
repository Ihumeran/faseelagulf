import { describe, expect, it } from 'vitest';
import { canListFarm, canSaveBatchResponse } from './farmerPermissions';
describe('mandatory farmer verification', () => {
  it('only verified farmers may list farms', () => { expect(canListFarm(false)).toBe(false); expect(canListFarm(true)).toBe(true); });
  it('only verified farmers may accept collection', () => { expect(canSaveBatchResponse(false, true)).toBe(false); expect(canSaveBatchResponse(true, true)).toBe(true); });
  it('unverified farmers can decline a suggestion', () => { expect(canSaveBatchResponse(false, false)).toBe(true); });
});