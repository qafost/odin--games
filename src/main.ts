import './style.css';
import { ocrImage, sendChat, checkHealth } from './api';
import { el, mustGet } from './dom';

// ─────────────────────────────────────────────
//  هيكل الصفحة
// ─────────────────────────────────────────────
const root = mustGet<HTMLDivElement>('root');
root.innerHTML = `
  <div class="min-h-screen flex flex-col">

    <!-- صفحة الهبوط -->
    <section id="landing" class="min-h-screen flex items-center justify-center p-6">
      <div class="w-full max-w-5xl grid gap-10 lg:grid-cols-2 items-center">
        <div class="space-y-6 text-right">
          <h1 class="text-4xl sm:text-5xl font-extrabold text-white leading-tight">منصة المدرب الذكي</h1>
          <p class="text-lg text-slate-300 leading-relaxed">
            دردشة ذكاء اصطناعي باللغة العربية، مع رفع صور واستخراج النص منها (OCR) وتحليلها فورًا عبر موديل Ollama يعمل على جهازك.
          </p>
          <div class="flex flex-wrap gap-3">
            <button id="go-chat" class="rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
              جرّب الدردشة الآن
            </button>
            <label for="file-landing" class="cursor-pointer rounded-full border border-white/15 px-6 py-3 text-sm text-slate-200 transition hover:bg-white/5">
              أو ارفع صورة للتحليل
            </label>
            <input id="file-landing" type="file" accept="image/*" class="hidden" />
          </div>
        </div>
        <div class="hidden lg:flex items-center justify-center">
          <div class="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl">
            <div class="space-y-3">
              <div class="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-800 px-4 py-3 text-sm text-slate-200">
                أهلاً! اكتب سؤالك أو ارفع صورة وسأستخرج نصها وأحللها لك.
              </div>
              <div class="mr-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-amber-400/90 px-4 py-3 text-sm font-medium text-slate-950">
                حلّل لي هذه الصورة
              </div>
              <div class="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-800 px-4 py-3 text-sm text-slate-200">
                النص المستخرج: المستوى 42، العملات 12,500 … إليك نقاط القوة والضعف وخطوات التحسين.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- صفحة الدردشة -->
    <section id="app" class="hidden min-h-screen">
      <div class="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_300px]">
        <div class="flex h-[92vh] flex-col rounded-3xl border border-white/10 bg-slate-900/80 p-4 sm:p-6">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="text-xl font-semibold text-white">دردشة المدرب</h2>
            <div class="flex items-center gap-2">
              <span id="health" class="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">…</span>
              <button id="clear-chat" class="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-700">مسح</button>
            </div>
          </div>

          <div id="messages" class="flex-1 space-y-3 overflow-y-auto rounded-2xl bg-slate-950/70 p-4"></div>

          <div class="mt-4 flex items-center gap-2">
            <input id="file-input" type="file" accept="image/*" class="hidden" />
            <label for="file-input" title="رفع صورة"
              class="cursor-pointer rounded-full bg-slate-800 px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-700">
              صورة
            </label>
            <input id="chat-input"
              class="min-w-0 flex-1 rounded-full border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none focus:border-amber-400/60"
              placeholder="اكتب سؤالك هنا..." />
            <button id="send-btn"
              class="rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:opacity-50">
              أرسل
            </button>
          </div>
        </div>

        <aside class="hidden h-[92vh] flex-col rounded-3xl border border-white/10 bg-slate-900/80 p-4 lg:flex">
          <h3 class="mb-3 text-lg font-semibold text-white">مهام سريعة</h3>
          <div id="tasks" class="space-y-3">
            <button data-prompt="حلّل حساب لاعب متوسط المستوى واذكر نقاط القوة والضعف باختصار."
              class="task-item w-full rounded-xl border border-white/10 p-3 text-right text-sm text-slate-200 transition hover:bg-slate-800">تحليل حساب</button>
            <button data-prompt="اقترح أفضل مجموعة عتاد للاعب مبتدئ مع شرح سبب كل اختيار باختصار."
              class="task-item w-full rounded-xl border border-white/10 p-3 text-right text-sm text-slate-200 transition hover:bg-slate-800">اقتراح معدات</button>
            <button data-prompt="ضع خطة ترقية أسبوعية بسيطة لرفع مستوى الحساب بسرعة."
              class="task-item w-full rounded-xl border border-white/10 p-3 text-right text-sm text-slate-200 transition hover:bg-slate-800">خطة ترقية</button>
          </div>
          <div class="mt-auto pt-6">
            <h4 class="text-sm text-slate-400">الحالة</h4>
            <div id="status" class="mt-2 text-xs leading-relaxed text-slate-300">جاهز</div>
          </div>
        </aside>
      </div>
    </section>
  </div>
`;

// ─────────────────────────────────────────────
//  عناصر الواجهة
// ─────────────────────────────────────────────
const landing = mustGet<HTMLElement>('landing');
const app = mustGet<HTMLElement>('app');
const messages = mustGet<HTMLDivElement>('messages');
const chatInput = mustGet<HTMLInputElement>('chat-input');
const sendBtn = mustGet<HTMLButtonElement>('send-btn');
const fileInput = mustGet<HTMLInputElement>('file-input');
const fileLanding = mustGet<HTMLInputElement>('file-landing');
const statusBox = mustGet<HTMLDivElement>('status');
const healthBadge = mustGet<HTMLSpanElement>('health');

// ─────────────────────────────────────────────
//  أدوات عرض الرسائل
// ─────────────────────────────────────────────
function setStatus(text: string) {
  statusBox.textContent = text;
}

function addBubble(text: string, from: 'user' | 'ai'): HTMLDivElement {
  const bubble = el(
    'div',
    from === 'user'
      ? 'mr-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-amber-400/90 px-4 py-3 text-sm font-medium text-slate-950'
      : 'w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-slate-800 px-4 py-3 text-sm leading-relaxed text-slate-200',
    text,
  );
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
  return bubble;
}

function addImageBubble(dataUrl: string) {
  const wrap = el('div', 'mr-auto w-fit max-w-[85%]');
  const img = el('img', 'max-h-64 rounded-2xl border border-white/10') as HTMLImageElement;
  img.src = dataUrl;
  img.alt = 'الصورة المرفوعة';
  wrap.appendChild(img);
  messages.appendChild(wrap);
  messages.scrollTop = messages.scrollHeight;
}

function greet() {
  addBubble('أهلاً! اكتب سؤالك بالأسفل، أو ارفع صورة وسأستخرج نصها وأحلله لك.', 'ai');
}

// ─────────────────────────────────────────────
//  التنقل بين الصفحتين
// ─────────────────────────────────────────────
function showChat() {
  landing.classList.add('hidden');
  app.classList.remove('hidden');
  chatInput.focus();
}

mustGet<HTMLButtonElement>('go-chat').addEventListener('click', showChat);

// ─────────────────────────────────────────────
//  منطق الدردشة
// ─────────────────────────────────────────────
let busy = false;

async function ask(prompt: string) {
  if (busy) return;
  busy = true;
  sendBtn.disabled = true;
  const thinking = addBubble('…', 'ai');
  setStatus('جارٍ انتظار رد الموديل...');
  try {
    const { text } = await sendChat(prompt);
    thinking.textContent = text || '(رد فارغ من الموديل)';
    setStatus('تم استلام الرد');
  } catch (err) {
    thinking.textContent = `تعذر الحصول على رد: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`;
    setStatus('فشل الاتصال بالموديل');
  } finally {
    busy = false;
    sendBtn.disabled = false;
    messages.scrollTop = messages.scrollHeight;
  }
}

function sendCurrentInput() {
  const value = chatInput.value.trim();
  if (!value) return;
  chatInput.value = '';
  addBubble(value, 'user');
  void ask(value);
}

sendBtn.addEventListener('click', sendCurrentInput);
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendCurrentInput();
});

mustGet<HTMLButtonElement>('clear-chat').addEventListener('click', () => {
  messages.innerHTML = '';
  greet();
});

mustGet<HTMLDivElement>('tasks').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.task-item');
  const prompt = btn?.dataset.prompt;
  if (!prompt) return;
  addBubble(btn.textContent?.trim() || prompt, 'user');
  void ask(prompt);
});

// ─────────────────────────────────────────────
//  رفع الصور + OCR
// ─────────────────────────────────────────────
function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('تعذر قراءة الملف'));
    reader.readAsDataURL(file);
  });
}

async function handleImage(file: File) {
  showChat();
  const dataUrl = await readAsDataUrl(file);
  addImageBubble(dataUrl);
  setStatus('جارٍ استخراج النص من الصورة (OCR)...');
  const progress = addBubble('جارٍ استخراج النص من الصورة…', 'ai');
  try {
    const { text } = await ocrImage(dataUrl);
    if (!text) {
      progress.textContent = 'لم أستطع قراءة نص واضح في هذه الصورة. جرّب صورة أوضح.';
      setStatus('لم يُستخرج نص');
      return;
    }
    progress.textContent = `النص المستخرج من الصورة:\n${text}`;
    setStatus('تم استخراج النص، جارٍ التحليل...');
    await ask(
      `هذا نص مستخرج من صورة:\n${text}\n\nقدّم تحليلًا مختصرًا بالعربية: أهم ما في النص، وثلاث خطوات عملية بناءً عليه.`,
    );
  } catch (err) {
    progress.textContent = `فشل تحليل الصورة: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`;
    setStatus('فشل تحليل الصورة');
  }
}

fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  fileInput.value = '';
  if (file) void handleImage(file);
});

fileLanding.addEventListener('change', () => {
  const file = fileLanding.files?.[0];
  fileLanding.value = '';
  if (file) void handleImage(file);
});

// ─────────────────────────────────────────────
//  فحص حالة Ollama عند الفتح
// ─────────────────────────────────────────────
async function refreshHealth() {
  const health = await checkHealth();
  if (!health.ok) {
    healthBadge.textContent = 'Ollama غير متصل';
    healthBadge.className = 'rounded-full bg-red-500/15 px-3 py-1 text-xs text-red-300';
  } else if (health.available === false) {
    healthBadge.textContent = `الموديل ${health.model} غير مثبت`;
    healthBadge.className = 'rounded-full bg-amber-400/15 px-3 py-1 text-xs text-amber-300';
  } else {
    healthBadge.textContent = `متصل: ${health.model}`;
    healthBadge.className = 'rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300';
  }
}

greet();
void refreshHealth();
