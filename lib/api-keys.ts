// API Key management for external services
// Stores keys securely in localStorage (client-side only)

const API_KEYS_STORAGE_KEY = 'talist_api_keys';

export interface ApiKeys {
  exaApiKey?: string;
  // Add more API keys as needed
}

export function getApiKeys(): ApiKeys {
  if (typeof window === 'undefined') return {};

  try {
    const stored = localStorage.getItem(API_KEYS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function setApiKeys(keys: ApiKeys): void {
  if (typeof window === 'undefined') return;

  try {
    const existing = getApiKeys();
    const updated = { ...existing, ...keys };
    localStorage.setItem(API_KEYS_STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save API keys:', error);
  }
}

export function getExaApiKey(): string | undefined {
  return getApiKeys().exaApiKey;
}

export function setExaApiKey(key: string): void {
  setApiKeys({ exaApiKey: key });
}

export function clearExaApiKey(): void {
  const keys = getApiKeys();
  delete keys.exaApiKey;
  if (typeof window !== 'undefined') {
    localStorage.setItem(API_KEYS_STORAGE_KEY, JSON.stringify(keys));
  }
}

// Validate Exa API key format (basic validation)
export function isValidExaApiKey(key: string): boolean {
  // Exa API keys are typically long alphanumeric strings
  return key.length >= 20 && /^[a-zA-Z0-9_-]+$/.test(key);
}
