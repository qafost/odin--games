/** طبقة الاتصال بالخادم الخلفي */

export interface Health {
  ok: boolean;
  model: string;
  available?: boolean;
  models?: string[];
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(data.error || `خطأ في الخادم (${res.status})`);
  return data;
}

/** استخراج النص من صورة (data URL) */
export function ocrImage(dataUrl: string): Promise<{ text: string }> {
  return postJson('/api/ocr', { image: dataUrl });
}

/** إرسال سؤال إلى الموديل */
export function sendChat(prompt: string): Promise<{ text: string }> {
  return postJson('/api/chat', { prompt });
}

/** فحص حالة الخادم و Ollama */
export async function checkHealth(): Promise<Health> {
  try {
    const res = await fetch('/api/health');
    return (await res.json()) as Health;
  } catch {
    return { ok: false, model: '' };
  }
}
