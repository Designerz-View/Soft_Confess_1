import { decodeBase64 } from './base64';
import { decodeCaesar } from './caesar';
import { decodeXorHex } from './xorHex';

export type EncodingType = 'base64' | 'caesar' | 'xor-hex';

export interface DecodeParams {
  shift?: number;
  key?: string;
}

export function decode(
  encoded: string,
  encoding: EncodingType,
  params: DecodeParams = {}
): string {
  switch (encoding) {
    case 'base64':
      return decodeBase64(encoded);
    case 'caesar':
      return decodeCaesar(encoded, params.shift || 0);
    case 'xor-hex':
      return decodeXorHex(encoded, params.key || '');
    default:
      return encoded;
  }
}

export { decodeBase64, decodeCaesar, decodeXorHex };
