import { describe, it, expect } from 'vitest';
import { routeFor, suggestion } from './routing';

describe('commercial routing', () => {
  it('Class 1 goes to table & stuffed dates', () => expect(routeFor('premium').destination.en).toMatch(/Stuffed Dates/));
  it('Class 2 goes to sugar & syrup', () => expect(routeFor('standard').destination.en).toMatch(/date sugar, syrup/));
  it('Spoiled goes to bioethanol', () => expect(routeFor('low').destination.en).toMatch(/Bioethanol/));
  it('suggestion names variety and grade', () => {
    const s = suggestion('Khalas', 'premium', false);
    expect(s).toContain('[Khalas]');
    expect(s).toContain('Class 1');
  });
});
