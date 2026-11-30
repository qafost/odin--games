/** الاتصال بالموديل (مباشرة من المتصفح) + OCR داخل المتصفح */
import { loadSettings, type Settings } from './settings';

export interface Health {
  ok: boolean;
  model: string;
  available?: boolean;
  detail?: string;
}

function clean(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

/** يمرّر الطلب عبر بروكسي اختياري (الرابط يُلصق قبل العنوان الهدف) */
function via(s: Settings, target: string): string {
  const p = s.proxyUrl.trim();
  return p ? `${p}${target}` : target;
}

function headers(s: Settings): Record<string, string> {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  if (s.apiKey.trim()) h['Authorization'] = `Bearer ${s.apiKey.trim()}`;
  return h;
}

function explain(err: unknown, s: Settings): Error {
  if (err instanceof TypeError) {
    return new Error(
      `تعذر الوصول إلى ${clean(s.baseUrl)}. غالبًا السبب: الخادم غير شغال، أو يمنع الاتصال من المتصفح (CORS). ` +
        'مع Ollama المحلي شغّله بالمتغير OLLAMA_ORIGINS (شوف الشرح في الإعدادات). ' +
        'Ollama السحابي (ollama.com) لا يسمح باتصال المتصفح المباشر، استخدم رابط بروكسي أو مزودًا يدعم CORS.',
    );
  }
  return err instanceof Error ? err : new Error('خطأ غير معروف');
}

/** إرسال سؤال إلى الموديل */
export async function sendChat(prompt: string): Promise<{ text: string }> {
  const s = loadSettings();
  const base = clean(s.baseUrl);
  try {
    if (s.provider === 'openai') {
      const res = await fetch(via(s, `${base}/chat/completions`), {
        method: 'POST',
        headers: headers(s),
        body: JSON.stringify({ model: s.model.trim(), messages: [{ role: 'user', content: prompt }] }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error?.message || data?.error || `خطأ من المزود (${res.status})`);
      return { text: String(data?.choices?.[0]?.message?.content ?? '').trim() };
    }
    const res = await fetch(via(s, `${base}/api/chat`), {
      method: 'POST',
      headers: headers(s),
      body: JSON.stringify({
        model: s.model.trim(),
        stream: false,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || `خطأ من Ollama (${res.status})`);
    return { text: String(data?.message?.content ?? data?.response ?? '').trim() };
  } catch (err) {
    throw explain(err, s);
  }
}

/** فحص الاتصال والموديل */
export async function checkHealth(): Promise<Health> {
  const s = loadSettings();
  const base = clean(s.baseUrl);
  try {
    const url = s.provider === 'openai' ? `${base}/models` : `${base}/api/tags`;
    const res = await fetch(via(s, url), {
      headers: s.apiKey.trim() ? { Authorization: `Bearer ${s.apiKey.trim()}` } : {},
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return { ok: false, model: s.model, detail: `HTTP ${res.status}` };
    const data = await res.json().catch(() => ({}));
    const names: string[] =
      s.provider === 'openai'
        ? (data?.data ?? []).map((m: { id?: string }) => m.id ?? '')
        : (data?.models ?? []).map((m: { name?: string }) => m.name ?? '');
    const want = s.model.trim();
    const available = names.length === 0 ? undefined : names.some((n) => n === want || n.startsWith(`${want}:`));
    return { ok: true, model: want, available };
  } catch (err) {
    return { ok: false, model: s.model, detail: err instanceof Error ? err.message : '' };
  }
}

type OcrWorker = {
  recognize: (img: string) => Promise<{ data: { text: string } }>;
};
let workerPromise: Promise<OcrWorker> | null = null;

/** استخراج النص من صورة داخل المتصفح (Tesseract.js، عربي + إنجليزي) */
export async function ocrImage(dataUrl: string): Promise<{ text: string }> {
  if (!workerPromise) {
    workerPromise = import('tesseract.js').then(({ createWorker }) => createWorker(['ara', 'eng'])) as Promise<OcrWorker>;
    workerPromise.catch(() => {
      workerPromise = null;
    });
  }
  const worker = await workerPromise;
  const { data } = await worker.recognize(dataUrl);
  return { text: data.text.trim() };
}
