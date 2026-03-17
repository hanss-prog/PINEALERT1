export function encryptMessage(text: string) {
  return btoa(text); // base64 encode
}

export function decryptMessage(encoded: string) {
  return atob(encoded);
}
