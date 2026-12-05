// Klucz API Claude zostaje wyłącznie w tej przeglądarce (wariant A z dokumentu projektu).
const PREFIX = "fitato:anthropic-key:";

export function getApiKey(userId: string): string | null {
  return localStorage.getItem(PREFIX + userId);
}

export function saveApiKey(userId: string, key: string): void {
  localStorage.setItem(PREFIX + userId, key.trim());
}

export function removeApiKey(userId: string): void {
  localStorage.removeItem(PREFIX + userId);
}

/** Przy wylogowaniu: usuwa klucze wszystkich kont z tej przeglądarki (wspólne komputery). */
export function clearAllApiKeys(): void {
  for (const k of Object.keys(localStorage)) {
    if (k.startsWith(PREFIX)) localStorage.removeItem(k);
  }
}

export function maskApiKey(key: string): string {
  return key.length <= 12 ? "••••" : `${key.slice(0, 7)}…${key.slice(-4)}`;
}
