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

/** إعدادات جاهزة لمزودين مجانيين بيسمحوا باتصال المتصفح مباشرة (CORS) */
export interface Preset {
  id: string;
  label: string;
  provider: Provider;
  baseUrl: string;
  model: string;
  hint: string;
}

export const PRESETS: Preset[] = [
  {
    id: 'groq',
    label: 'Groq (مجاني وسريع — حد ~1000 رسالة/يوم)',
    provider: 'openai',
    baseUrl: 'https://api.groq.com/openai/v1',
    model: 'openai/gpt-oss-120b',
    hint: 'هات مفتاحك المجاني من console.groq.com ← API Keys (تسجيل بحساب جوجل). الصقه في خانة المفتاح تحت واحفظ.',
  },
  {
    id: 'gemini',
    label: 'Google Gemini (مجاني)',
    provider: 'openai',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    model: 'gemini-2.5-flash',
    hint: 'هات مفتاحك المجاني من aistudio.google.com/apikey (بحساب جوجل). الصقه في خانة المفتاح واحفظ.',
  },
  {
    id: 'openrouter',
    label: 'OpenRouter (مجاني — حد ~50 رسالة/يوم)',
    provider: 'openai',
    baseUrl: 'https://openrouter.ai/api/v1',
    model: 'google/gemma-4-31b-it:free',
    hint: 'هات مفتاحك المجاني من openrouter.ai/keys. الموديلات المجانية بتنتهي بـ :free. الحد المجاني حوالي 50 رسالة في اليوم.',
  },
  {
    id: 'ollama-cloud',
    label: 'Ollama السحابي (يحتاج بروكسي Worker)',
    provider: 'ollama',
    baseUrl: 'https://ollama.com',
    model: '',
    hint: 'الصق رابط الـWorker بتاعك في خانة البروكسي، ومفتاحك من ollama.com/settings/keys، واسم موديل سحابي بينتهي بـ :cloud.',
  },
  {
    id: 'ollama-local',
    label: 'Ollama على جهازك (مجاني بالكامل)',
    provider: 'ollama',
    baseUrl: 'http://localhost:11434',
    model: 'llama3.2',
    hint: 'شغّل Ollama بالأمر: OLLAMA_ORIGINS=https://qafost.github.io ollama serve — من غير مفتاح.',
  },
];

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
