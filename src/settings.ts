/** إعدادات المستخدم: تُحفظ في المتصفح فقط (localStorage) ولا تُرسل لأي خادم تابع للموقع */

export type Provider = 'ollama' | 'openai';

export interface Settings {
  provider: Provider;
  baseUrl: string;
  apiKey: string;
  model: string;
  proxyUrl: string;
}

const KEY = 'odin-settings-v1';

export const DEFAULTS: Settings = {
  provider: 'ollama',
  baseUrl: 'http://localhost:11434',
  apiKey: '',
  model: 'llama3.2',
  proxyUrl: '',
};

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Settings>) };
  } catch {
    /* تجاهل */
  }
  return { ...DEFAULTS };
}

export function saveSettings(s: Settings): void {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function clearSettings(): void {
  localStorage.removeItem(KEY);
}

export function isConfigured(s: Settings): boolean {
  return Boolean(s.baseUrl.trim() && s.model.trim());
}
