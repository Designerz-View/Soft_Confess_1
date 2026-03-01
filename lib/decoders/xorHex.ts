export function decodeXorHex(encoded: string, key: string = ''): string {
  try {
    const bytes = encoded.match(/.{1,2}/g)?.map(byte => parseInt(byte, 16)) || [];
    const keyBytes = key.split('').map(c => c.charCodeAt(0));
    
    return bytes
      .map((byte, i) => {
        const keyByte = keyBytes[i % keyBytes.length] || 0;
        return String.fromCharCode(byte ^ keyByte);
      })
      .join('');
  } catch (e) {
    console.error('XOR hex decode error:', e);
    return '';
  }
}
