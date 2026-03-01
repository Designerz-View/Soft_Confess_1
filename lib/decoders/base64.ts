export function decodeBase64(encoded: string): string {
  try {
    return atob(encoded);
  } catch (e) {
    console.error('Base64 decode error:', e);
    return '';
  }
}
