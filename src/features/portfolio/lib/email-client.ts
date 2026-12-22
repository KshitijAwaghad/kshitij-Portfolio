export function decodeEmail(value: string) {
  return new TextDecoder().decode(Uint8Array.from(atob(value), (character) => character.charCodeAt(0)));
}

export async function copyEmail(encoded: string) {
  await navigator.clipboard.writeText(decodeEmail(encoded));
}

export function openEmail(encoded: string) {
  window.location.href = `mailto:${decodeEmail(encoded)}`;
}
