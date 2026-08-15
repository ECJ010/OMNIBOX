export function generateFingerprint(platform: string, sender: string): string {
  const str = `${platform}:${sender}:E2EE-256-GCM`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, '0').toUpperCase();
  return `E2EE-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}

export function maskOTP(otp: string): string {
  if (!otp || otp.length < 4) return '****';
  return `${otp.slice(0, 2)}${'*'.repeat(otp.length - 2)}`;
}
