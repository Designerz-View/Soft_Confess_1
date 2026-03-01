import { decodeBase64, decodeCaesar, decodeXorHex, decode } from '../lib/decoders';

describe('Decoders', () => {
  describe('decodeBase64', () => {
    it('should decode base64 strings', () => {
      expect(decodeBase64('VGhpcyBpcyB0aGUgZmlyc3Qg')).toBe('This is the first ');
      expect(decodeBase64('Y2hhcHRlciBvZiBvdXIg')).toBe('chapter of our ');
    });

    it('should handle invalid base64', () => {
      expect(decodeBase64('invalid!!!')).toBe('');
    });
  });

  describe('decodeCaesar', () => {
    it('should decode caesar cipher with shift', () => {
      expect(decodeCaesar('Xlmw mw xli fmkk', 4)).toBe('This is the bigg');
    });

    it('should preserve non-alphabetic characters', () => {
      expect(decodeCaesar('Lipps, Asvph!', 4)).toBe('Hello, World!');
    });

    it('should handle zero shift', () => {
      expect(decodeCaesar('Hello', 0)).toBe('Hello');
    });
  });

  describe('decodeXorHex', () => {
    it('should decode XOR hex strings', () => {
      const encoded = '1c080b0b0f';
      const key = 'test';
      const result = decodeXorHex(encoded, key);
      expect(result).toBeTruthy();
    });

    it('should handle empty key', () => {
      expect(decodeXorHex('48656c6c6f', '')).toBeTruthy();
    });
  });

  describe('decode', () => {
    it('should route to correct decoder', () => {
      expect(decode('VGVzdA==', 'base64')).toBe('Test');
      expect(decode('Lipps', 'caesar', { shift: 4 })).toBe('Hello');
    });

    it('should return original for unknown encoding', () => {
      expect(decode('test', 'unknown' as any)).toBe('test');
    });
  });
});
