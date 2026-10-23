import { describe, expect, it } from 'vitest';
import { authDestination, hasOAuthCallback, savedLanguage } from './authReturn';

describe('OAuth return rules', () => {
  it('returns shoppers to the shopping website', () => {
    expect(authDestination('/dashboard')).toBe('/dashboard');
    expect(authDestination(null)).toBe('/dashboard');
  });
  it('preserves the farmer destination', () => {
    expect(authDestination('/farmers')).toBe('/farmers');
  });
  it('never follows an arbitrary stored destination', () => {
    expect(authDestination('https://example.com')).toBe('/dashboard');
    expect(authDestination('//example.com')).toBe('/dashboard');
  });
  it('recognizes token, code and failed callbacks', () => {
    expect(hasOAuthCallback(new URL('https://example.com/#access_token=test'))).toBe(true);
    expect(hasOAuthCallback(new URL('https://example.com/?code=test'))).toBe(true);
    expect(hasOAuthCallback(new URL('https://example.com/#error=access_denied'))).toBe(true);
    expect(hasOAuthCallback(new URL('https://example.com/#products'))).toBe(false);
  });
  it('restores only supported language choices', () => {
    expect(savedLanguage('en')).toBe('en');
    expect(savedLanguage('ar')).toBe('ar');
    expect(savedLanguage(null)).toBeNull();
    expect(savedLanguage('invalid')).toBeNull();
  });
});