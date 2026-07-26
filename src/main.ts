
import "./style.css";

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

root.innerHTML = `
  <div class="min-h-screen flex flex-col">
    <!-- Landing page -->
    <div id="landing" class="min-h-screen flex items-center justify-center p-6">
      <div class="w-full max-w-5xl grid gap-8 lg:grid-cols-2 items-center">
        <div class="text-right space-y-6">
          <h1 class="text-5xl font-extrabold text-white">منصة المدرب الذكي</h1>
          <p class="text-lg text-slate-300">حل متكامل لتحليل حسابات الألعاب باستخدام OCR وموديل عبر Ollama. سهل، سريع، وباللغة العربية.</p>
          <div class="flex gap-3">
            <button id="go-chat" class="rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-300">جرب الدردشة الآن</button>
            <a href="#features" class="rounded-full border border-white/10 px-6 py-3 text-sm text-slate-200">المميزات</a>
          </div>
        </div>
        <div class="flex items-center justify-center">
          <div class="w-full max-w-md rounded-3xl bg-slate-900/90 p-6 shadow-lg">
            <h3 class="text-white text-xl font-semibold text-center">ابدأ الآن</h3>
            <p class="text-slate-300 text-sm mt-2 text-center">قم بتجربة رفع صورة أو الدخول إلى صفحة الدردشة للحصول على تحليل فوري.</p>
            <div class="mt-6">
              <label class="block text-sm text-slate-200">ارفع صورة حساب (تجريبي)</label>
              <input id="file-landing" type="file" accept="image/*" class="mt-3 w-full rounded-xl bg-slate-950/90 p-3 text-slate-100" />
              <button id="analyze-landing" class="mt-4 w-full rounded-full bg-violet-500 px-4 py-3 text-white font-semibold">حلّل الصورة</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Chat app -->
    <div id="app" class="hidden min-h-screen">
      <div class="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div class="rounded-3xl bg-slate-900/90 p-6 flex flex-col h-[80vh]">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-semibold">دردشة المدرب</h2>
            <div class="flex gap-2">
              <button id="clear-chat" class="px-3 py-1 rounded-md bg-slate-800 text-slate-300">مسح</button>
              <span class="px-3 py-1 rounded-md bg-amber-400 text-slate-950">موديل: Ollama</span>
            </div>
          </div>

          <div id="messages" class="flex-1 overflow-auto space-y-4 p-3 rounded-xl bg-slate-950/80">
            <div class="text-slate-300">مرحبًا! ارفع صورة الحساب أو اكتب سؤالك بالأسفل.</div>
          </div>

          <div class="mt-4 flex items-center gap-3">
            <input id="chat-input" class="flex-1 rounded-3xl bg-slate-950/90 px-4 py-3" placeholder="اكتب سؤالك هنا..." />
            <input id="file-input" type="file" accept="image/*" class="hidden" />
            <label for="file-input" class="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-3 cursor-pointer">رفع صورة</label>
            <button id="send-btn" class="rounded-full bg-violet-500 px-5 py-3 text-white">أرسل</button>
          </div>
        </div>

        <aside class="rounded-3xl bg-slate-900/90 p-4 h-[80vh]">
          <h3 class="text-lg font-semibold text-white mb-3">مهام سريعة</h3>
          <div id="tasks" class="space-y-3 text-slate-300">
            <button class="task-item w-full text-right rounded-md border border-white/6 p-3 hover:bg-slate-800">تحليل السرعة</button>
            <button class="task-item w-full text-right rounded-md border border-white/6 p-3 hover:bg-slate-800">اقتراح معدات</button>
            <button class="task-item w-full text-right rounded-md border border-white/6 p-3 hover:bg-slate-800">خريطة ترقية</button>
          </div>
          <div class="mt-6">
            <h4 class="text-sm text-slate-400">الحالة</h4>
            <div id="status" class="mt-2 text-xs text-slate-300">جاهز</div>
          </div>
        </aside>
      </div>
    </div>
  </div>
`;

const goChat = document.getElementById('go-chat') as HTMLButtonElement | null;
const analyzeLanding = document.getElementById('analyze-landing') as HTMLButtonElement | null;
const fileLanding = document.getElementById('file-landing') as HTMLInputElement | null;
const messages = document.getElementById('messages') as HTMLDivElement | null;
const chatInput = document.getElementById('chat-input') as HTMLInputElement | null;
const sendBtn = document.getElementById('send-btn') as HTMLButtonElement | null;
const fileInput = document.getElementById('file-input') as HTMLInputElement | null;
const tasks = document.getElementById('tasks') as HTMLDivElement | null;
const status = document.getElementById('status') as HTMLDivElement | null;
const clearChat = document.getElementById('clear-chat') as HTMLButtonElement | null;

function appendMessage(content: string, role: 'user' | 'assistant' = 'assistant') {
  if (!messages) return;
  const el = document.createElement('div');
  el.className = role === 'user' ? 'text-right text-amber-200' : 'text-left text-slate-200';
  el.innerHTML = content;
  messages.appendChild(el);
  messages.scrollTop = messages.scrollHeight;
}

function setStatus(text: string) {
  if (!status) return;
  status.textContent = text;
}

goChat?.addEventListener('click', () => {
  const landing = document.getElementById('landing');
  const app = document.getElementById('app');
  if (landing) landing.classList.add('hidden');
  if (app) app.classList.remove('hidden');
});

analyzeLanding?.addEventListener('click', async () => {
  const file = fileLanding?.files?.[0];
  if (!file) { alert('الرجاء اختيار صورة'); return; }
  setStatus('جارٍ استخراج النص (OCR)...');
  appendMessage('<strong>أنت:</strong> أرفقت صورة للتحليل', 'user');
  await analyzeAndSend(file);
});

fileInput?.addEventListener('change', async () => {
  const f = fileInput.files?.[0];
  if (!f) return;
  appendMessage('<strong>أنت:</strong> أرفقت صورة للتحليل', 'user');
  setStatus('جارٍ إرسال الصورة إلى OCR...');
  await analyzeAndSend(f);
});

tasks?.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest('.task-item') as HTMLButtonElement | null;
  if (!btn) return;
  const t = btn.textContent?.trim() || 'مهمة';
  appendMessage(`<strong>أنت: طلبت مهمة:</strong> ${t}`, 'user');
  setStatus(`تنفيذ: ${t}`);
  let prompt = '';
  if (t.includes('السرعة')) prompt = 'اقترح خطة لزيادة السرعة في اللعبة بناءً على حساب نموذجي.';
  else if (t.includes('معدات')) prompt = 'ما هي أفضل مجموعة عتاد لبناء قوي للاعب مبتدئ؟';
  else if (t.includes('ترقية')) prompt = 'اقترح خريطة ترقية أسبوعية لرفع مستوى الحساب.';
  sendPrompt(prompt);
});

clearChat?.addEventListener('click', () => { if (!messages) return; messages.innerHTML = ''; appendMessage('تم مسح الدردشة. ارفع صورة أو اكتب سؤالك لبدء.', 'assistant'); });

sendBtn?.addEventListener('click', async () => { if (!chatInput) return; const val = chatInput.value.trim(); if (!val) return; appendMessage(`<strong>أنت:</strong> ${val}`, 'user'); chatInput.value = ''; setStatus('جارٍ إرسال السؤال إلى AI...'); sendPrompt(val); });

async function analyzeAndSend(file: File) {
  const b64 = await new Promise<string>((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result)); r.onerror = reject; r.readAsDataURL(file); });
  try {
    const resp = await fetch('/api/ocr', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: b64 }) });
    const data = await resp.json(); const extracted = data.text || '';
    appendMessage(`<strong>النص المستخرج:</strong><br>${extracted.replace(/\n/g, '<br>')}`, 'assistant');
    const prompt = `هذا نص مستخرج من صورة حساب لعبة: ${extracted}
قدم تحليلًا مختصرًا بالعربية: نقاط القوة، نقاط الضعف، ثلاث خطوات لتحسين الحساب.`;
    sendPrompt(prompt);
  } catch (err) { console.error(err); setStatus('فشل الاتصال بخادم OCR/AI'); appendMessage('<strong>المعلم:</strong> فشل تحليل الصورة. حاول مجدداً.', 'assistant'); }
}

async function sendPrompt(prompt: string) {
  appendMessage('<em>جاري معالجة طلبك...</em>', 'assistant');
  try {
    const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
    const data = await res.json();
    const text = data.text || data.result || JSON.stringify(data);
    setStatus('تم استلام الرد');
    appendMessage(`<strong>الذكاء الاصطناعي:</strong><br>${text.replace(/\n/g, '<br>')}`, 'assistant');
  } catch (err) {
    console.error(err);
    setStatus('فشل الاتصال بخادم AI');
    appendMessage('<strong>المعلم:</strong> فشل الحصول على رد من AI.', 'assistant');
  }
}
