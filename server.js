import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createWorker } from 'tesseract.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '12mb' }));

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434/api/generate';
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY || '';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama2';

if (!OLLAMA_URL) console.warn('Warning: OLLAMA_URL not set — ضع مسار خدمة Ollama في .env');

// POST /api/ocr
app.post('/api/ocr', async (req, res) => {
  try {
    const image = req.body && req.body.image;
    if (!image) return res.status(400).json({ error: 'image (data URL) is required' });

    const worker = await createWorker({ logger: () => {} });
    await worker.load();
    await worker.loadLanguage('ara+eng');
    await worker.initialize('ara+eng');

    const result = await worker.recognize(image);
    await worker.terminate();

    const text = result?.data?.text || '';
    return res.json({ text });
  } catch (err) {
    console.error('OCR error', err);
    return res.status(500).json({ error: 'OCR failed' });
  }
});

// POST /api/chat -> proxy to Ollama (configurable)
app.post('/api/chat', async (req, res) => {
  try {
    const prompt = req.body?.prompt;
    if (!prompt || typeof prompt !== 'string') return res.status(400).json({ error: 'prompt is required' });

    const payload = {
      model: OLLAMA_MODEL,
      prompt,
    };

    const headers = { 'Content-Type': 'application/json' };
    if (OLLAMA_API_KEY) headers['Authorization'] = `Bearer ${OLLAMA_API_KEY}`;

    const r = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!r.ok) {
      const txt = await r.text();
      console.error('Ollama responded with error', r.status, txt);
      return res.status(502).json({ error: 'Ollama endpoint error', details: txt });
    }

    const data = await r.json();

    // Try common response shapes
    const text = data?.text || data?.result || data?.output?.[0]?.content || data?.generations?.[0]?.text || JSON.stringify(data);

    return res.json({ text });
  } catch (err) {
    console.error('Ollama proxy error', err);
    return res.status(500).json({ error: 'Failed to contact Ollama endpoint' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`AI server running on http://localhost:${port}`);
});
