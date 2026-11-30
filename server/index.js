/**
 * خادم منصة المدرب الذكي
 * - /api/health : فحص اتصال Ollama
 * - /api/ocr    : استخراج نص من صورة (Tesseract.js)
 * - /api/chat   : تمرير السؤال إلى Ollama
 * - في وضع الإنتاج يقدّم ملفات الواجهة من dist/
 */
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createWorker } from 'tesseract.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

const PORT = process.env.PORT || 3000;
const OLLAMA_BASE_URL = (process.env.OLLAMA_BASE_URL || 'http://localhost:11434').replace(/\/+$/, '');
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama2';
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY || '';

function ollamaHeaders() {
  const headers = { 'Content-Type': 'application/json' };
  if (OLLAMA_API_KEY) headers['Authorization'] = `Bearer ${OLLAMA_API_KEY}`;
  return headers;
}

// ── عامل OCR واحد يعاد استخدامه مع كل الطلبات ─────────────
let ocrWorkerPromise = null;
function getOcrWorker() {
  if (!ocrWorkerPromise) {
    ocrWorkerPromise = createWorker(['ara', 'eng']);
    ocrWorkerPromise.catch((err) => {
      console.error('OCR worker init failed:', err);
      ocrWorkerPromise = null; // اسمح بمحاولة جديدة مع الطلب التالي
    });
  }
  return ocrWorkerPromise;
}

// ── فحص الصحة: هل Ollama يعمل؟ وهل الموديل مثبت؟ ─────────
app.get('/api/health', async (_req, res) => {
  try {
    const r = await fetch(`${OLLAMA_BASE_URL}/api/tags`, { signal: AbortSignal.timeout(3000) });
    if (!r.ok) throw new Error(`Ollama status ${r.status}`);
    const data = await r.json();
    const models = (data.models || []).map((m) => m.name || '');
    const available = models.some((m) => m === OLLAMA_MODEL || m.startsWith(`${OLLAMA_MODEL}:`));
    res.json({ ok: true, model: OLLAMA_MODEL, available, models });
  } catch {
    res.json({ ok: false, model: OLLAMA_MODEL, models: [] });
  }
});

// ── OCR: { image: dataURL } -> { text } ────────────────────
app.post('/api/ocr', async (req, res) => {
  const image = req.body?.image;
  if (typeof image !== 'string' || !image.startsWith('data:image/')) {
    return res.status(400).json({ error: 'مطلوب حقل image بصيغة data URL' });
  }
  try {
    const worker = await getOcrWorker();
    const { data } = await worker.recognize(image);
    res.json({ text: (data?.text || '').trim() });
  } catch (err) {
    console.error('OCR error:', err);
    res.status(500).json({ error: 'فشل استخراج النص من الصورة' });
  }
});

// ── Chat: { prompt } -> { text } ───────────────────────────
app.post('/api/chat', async (req, res) => {
  const prompt = req.body?.prompt;
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'مطلوب حقل prompt نصي' });
  }
  try {
    const r = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: 'POST',
      headers: ollamaHeaders(),
      // stream:false ضروري حتى يرجع Ollama ردًا واحدًا بصيغة JSON
      body: JSON.stringify({ model: OLLAMA_MODEL, prompt, stream: false }),
    });
    if (!r.ok) {
      console.error('Ollama error', r.status, await r.text());
      return res.status(502).json({ error: `ردّ Ollama بخطأ (${r.status})` });
    }
    const data = await r.json();
    res.json({ text: (data?.response || '').trim() });
  } catch (err) {
    console.error('Ollama unreachable:', err.message);
    res.status(502).json({ error: 'تعذر الاتصال بـ Ollama — تأكد أنه يعمل (ollama serve)' });
  }
});

// ── تقديم الواجهة المبنية (npm run build) ─────────────────
const distDir = path.join(__dirname, '..', 'dist');
app.use(express.static(distDir));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distDir, 'index.html'), (err) => err && next());
});

app.listen(PORT, () => {
  console.log(`الخادم يعمل على http://localhost:${PORT}`);
  console.log(`Ollama: ${OLLAMA_BASE_URL} | الموديل: ${OLLAMA_MODEL}`);
});
