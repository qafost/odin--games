import './style.css';
const root = document.getElementById('root');
if (!root)
    throw new Error('Root element not found');
root.innerHTML = `
  <div class="min-h-screen flex flex-col">
    <!-- Landing page -->
    <div id="landing" class="min-h-screen flex items-center justify-center p-6">
      <div class="w-full max-w-5xl grid gap-8 lg:grid-cols-2 items-center">
        <div class="text-right space-y-6">
          <h1 class="text-5xl font-extrabold text-white">منصة المدرب الذكي</h1>
          <p class="text-lg text-slate-300">حل متكامل لتحليل حسابات الألعاب باستخدام OCR و موديل محلي أو سحابي عبر Ollama. سهل، سريع، وباللغة العربية.</p>
          <div class="flex gap-3">
            <button id="go-chat" class="rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-300">جرب الدردشة الآن</button>
            <a href="#features" class="rounded-full border border-white/10 px-6 py-3 text-sm text-slate-200">المميزات</a>
          </div>
          <div class="grid grid-cols-2 gap-3 mt-6">
            <div class="rounded-2xl bg-slate-900/80 p-4 text-slate-200">OCR حقيقي</div>
            <div class="rounded-2xl bg-slate-900/80 p-4 text-slate-200">دردشة شبيهة ChatGPT</div>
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

    <!-- Main app (hidden initially) -->
    <div id="app" class="hidden min-h-screen">
      <div class="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <!-- Chat central column -->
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

        <!-- Sidebar tasks -->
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
`
    < div;
id = "loader";
class {
}
"min-h-screen flex items-center justify-center bg-slate-950/90 p-6 text-center" >
    class {
    };
"w-full max-w-3xl rounded-[36px] border border-white/10 bg-slate-950/95 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.65)] backdrop-blur-xl" >
    class {
    };
"text-sm uppercase tracking-[0.24em] text-amber-300/80" > ترحيب;
الذكاء;
الاصطناعي < /p>
    < h1;
class {
}
"mt-6 text-5xl font-extrabold leading-tight text-white sm:text-6xl" > أطلق;
قوة;
حسابك;
مع;
أفضل;
مدرب;
ألعاب;
ذكي < /h1>
    < p;
class {
}
"mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300" > حل;
مبسّط;
للمستخدم;
العربي: رفع;
صورة;
حساب;
اللعبة;
تحليل;
OCR;
ونصائح;
تطويرية;
بواسطة;
نموذج;
AI;
متقدم. < /p>
    < button;
id = "start-button";
class {
}
"mt-10 inline-flex rounded-full bg-amber-400 px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-amber-300" > ابدأ;
الآن < /button>
    < /div>
    < /div>
    < main;
id = "main-content";
class {
}
"hidden opacity-0 transition duration-500" >
    class {
    };
"mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" >
    class {
    };
"flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between" >
    class {
    };
"space-y-4 text-right" >
    class {
    };
"inline-flex rounded-full bg-amber-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-amber-300" > ذكاء;
اصطناعي;
متقدم < /span>
    < h1;
class {
}
"text-4xl font-extrabold tracking-tight text-white sm:text-5xl" > منصة;
تحليل;
حسابات;
الألعاب;
العربية < /h1>
    < p;
class {
}
"max-w-2xl text-lg leading-8 text-slate-300" > دردشة;
ذكية;
تحليل;
صورة;
حقيقي;
وخطة;
تطوير;
واضحة;
لحسابك;
في;
الألعاب.تصميم;
حديث;
وسهل;
الاستخدام;
للمتصفح. < /p>
    < /div>
    < div;
class {
}
"space-y-3 text-right" >
    class {
    };
"text-sm font-semibold text-slate-300" > ابدأ;
رحلتك;
الآن;
مع;
ذكاء;
اصطناعي;
يقوم;
بتحليل;
النصوص;
من;
الصور;
ويوفر;
لك;
نصائح;
تطوير. < /p>
    < div;
class {
}
"flex flex-wrap gap-3" >
    class {
    };
"rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-200" > OCR;
حقيقي < /span>
    < span;
class {
}
"rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-200" > دردشة;
شبيهة;
بـ;
ChatGPT < /span>
    < span;
class {
}
"rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-200" > تحليل;
بالعربية < /span>
    < /div>
    < /div>
    < /header>
    < section;
class {
}
"mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.95fr]" >
    class {
    };
"space-y-8 text-right" >
    class {
    };
"rounded-[36px] border border-white/10 bg-slate-950/85 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.5)] backdrop-blur-xl" >
    class {
    };
"text-3xl font-semibold text-white" > كيف;
تعمل;
المنصة < /h2>
    < ol;
class {
}
"mt-6 space-y-4 text-slate-300" >
    class {
    };
"flex gap-3" > class {
};
"mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-slate-950" > 1 < /span><span>ارفع صورة حساب اللعبة أو صفحة الإحصائيات.</span > /li>
    < li;
class {
}
"flex gap-3" > class {
};
"mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-slate-950" > 2 < /span><span>نقرأ النصوص عبر OCR ونتعرف على البيانات المهمة.</span > /li>
    < li;
class {
}
"flex gap-3" > class {
};
"mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-slate-950" > 3 < /span><span>نستخدم نموذج AI لتحليل الحساب وإعطائك خطة تطوير عربية واضحة.</span > /li>
    < /ol>
    < /div>
    < div;
class {
}
"grid gap-5 sm:grid-cols-2" >
    class {
    };
"rounded-[28px] border border-white/10 bg-slate-900/85 p-6" >
    class {
    };
"text-xl font-semibold text-white" > دردشة;
ذكية < /h3>
    < p;
class {
}
"mt-3 text-slate-300" > واجهة;
دردشة;
حديثة;
تشبه;
تجربة;
ChatGPT;
وتتيح;
لك;
التفاعل;
مع;
مدرب;
اللعبة;
مباشرة. < /p>
    < /div>
    < div;
class {
}
"rounded-[28px] border border-white/10 bg-slate-900/85 p-6" >
    class {
    };
"text-xl font-semibold text-white" > سهل;
الاستخدام < /h3>
    < p;
class {
}
"mt-3 text-slate-300" > تصميم;
كبير;
ومنظم;
مع;
أزرار;
مرئية;
ونص;
عربي;
واضح. < /p>
    < /div>
    < /div>
    < /div>
    < div;
class {
}
"rounded-[36px] border border-white/10 bg-slate-950/90 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.55)]" >
    class {
    };
"space-y-6 text-right" >
    class {
    };
"text-sm font-semibold uppercase tracking-[0.24em] text-amber-300/80" > دردشة;
المدرب < /p>
    < h2;
class {
}
"mt-3 text-2xl font-semibold text-white" > ابدأ;
تحليل;
حسابك;
الآن < /h2>
    < p;
class {
}
"mt-2 text-slate-400" > رفع;
الصورة;
هنا;
سيبدأ;
فوراً;
العملية;
الذكية;
وسيظهر;
لك;
الرد;
في;
نافذة;
الدردشة. < /p>
    < /div>
    < div;
class {
}
"rounded-[28px] border border-slate-700/80 bg-slate-900/90 p-5" >
    class {
    };
"block text-sm font-semibold text-slate-200" > ارفع;
صورة;
الحساب < /label>
    < input;
id = "file-input";
type = "file";
accept = "image/*";
class {
}
"mt-4 w-full cursor-pointer rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-4 text-slate-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20" /  >
    id;
"analyze-button";
class {
}
"mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-6 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300" > تحليل;
الصورة < /button>
    < /div>
    < div;
class {
}
"rounded-[28px] border border-slate-700/80 bg-slate-900/90 p-5" >
    id;
"messages";
class {
}
"min-h-[360px] space-y-4 overflow-y-auto rounded-[24px] border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200 shadow-inner" >
    class {
    };
"rounded-3xl bg-slate-900 p-4 text-slate-100 shadow-sm" > مرحباً;
ارفع;
صورة;
حسابك;
أو;
اكتب;
سؤالك;
لبدء;
تحليل;
AI;
متقدم. < /div>
    < /div>
    < form;
id = "chat-form";
class {
}
"mt-4 flex flex-col gap-3 sm:flex-row" >
    id;
"chat-input";
type = "text";
placeholder = "اكتب سؤالك هنا...";
class {
}
"min-h-[54px] flex-1 rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20" /  >
    type;
"submit";
class {
}
"inline-flex min-h-[54px] items-center justify-center rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-400" > أرسل < /button>
    < /form>
    < div;
id = "status-line";
class {
}
"mt-4 rounded-3xl bg-slate-900/80 px-4 py-3 text-xs text-slate-400" > جاهز;
لتحليل;
الصورة;
أو;
الدردشة. < /div>
    < /div>
    < /div>
    < /div>
    < /section>
    < section;
class {
}
"mt-14 grid gap-6 lg:grid-cols-3" >
    class {
    };
"rounded-[28px] border border-white/10 bg-slate-900/90 p-6" >
    class {
    };
"text-lg font-semibold text-white" > تحليل;
سريع < /h3>
    < p;
class {
}
"mt-3 text-slate-300" > OCR;
يقرأ;
الصورة;
ويحولها;
إلى;
نصوص;
ثم;
نوصلها;
بنموذج;
AI;
للحصول;
على;
تحليل;
أفضل. < /p>
    < /div>
    < div;
class {
}
"rounded-[28px] border border-white/10 bg-slate-900/90 p-6" >
    class {
    };
"text-lg font-semibold text-white" > دعم;
اللغة;
العربية < /h3>
    < p;
class {
}
"mt-3 text-slate-300" > نقدم;
تجربة;
عربية;
كاملة;
من;
واجهة;
المستخدم;
إلى;
الردود;
الذكية. < /p>
    < /div>
    < div;
class {
}
"rounded-[28px] border border-white/10 bg-slate-900/90 p-6" >
    class {
    };
"text-lg font-semibold text-white" > خطة;
تطوير;
واضحة < /h3>
    < p;
class {
}
"mt-3 text-slate-300" > احصل;
على;
نصائح;
عملية;
حول;
أفضل;
العتاد;
المهارات;
والأهداف;
التي;
يجب;
أن;
تركز;
عليها. < /p>
    < /div>
    < /section>
    < /div>
    < /main>
    < /div> `;

const loader = document.getElementById('loader');
const mainContent = document.getElementById('main-content');
const startButton = document.getElementById('start-button') as HTMLButtonElement | null;
const fileInput = document.getElementById('file-input') as HTMLInputElement | null;
const analyzeButton = document.getElementById('analyze-button') as HTMLButtonElement | null;
const messages = document.getElementById('messages') as HTMLDivElement | null;
const chatForm = document.getElementById('chat-form') as HTMLFormElement | null;
const chatInput = document.getElementById('chat-input') as HTMLInputElement | null;
const statusLine = document.getElementById('status-line') as HTMLDivElement | null;

let lastExtractedText = '';

function scrollMessages() {
  if (!messages) return;
  messages.scrollTop = messages.scrollHeight;
}

function appendMessage(content: string, role: 'user' | 'assistant' = 'assistant') {
  if (!messages) return;
  const wrapper = document.createElement('div');
  wrapper.className = role === 'user'
    ? 'self-end max-w-[90%] rounded-3xl bg-amber-400/10 p-4 text-amber-100 shadow-sm'
    : 'self-start max-w-[90%] rounded-3xl bg-slate-900 p-4 text-slate-200 shadow-sm';
  wrapper.innerHTML = content;
  messages.appendChild(wrapper);
  scrollMessages();
}

function updateStatus(text: string) {
  if (!statusLine) return;
  statusLine.textContent = text;
}

async function sendAiPrompt(prompt: string) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    if (!response.ok) {
      return { text: data?.error || 'فشل الحصول على رد من نموذج الذكاء الاصطناعي.', error: true };
    }
    return { text: data.text as string, error: false };
  } catch (error) {
    return { text: 'حدث خطأ أثناء الاتصال بخادم الذكاء الاصطناعي. تأكد من تشغيل الخادم ووجود مفتاح OpenAI.', error: true };
  }
}

async function analyzeImage(file: File) {
  updateStatus('جارٍ تحليل الصورة باستخدام OCR...');
  appendMessage('<strong>أنت:</strong> أريد تحليل هذه الصورة.', 'user');
  appendMessage('<strong>المعلم:</strong> جاري استخراج النصوص من الصورة...', 'assistant');

  const worker = await createWorker(undefined, undefined, {
    logger: (m: any) => {
      if (m.status === 'recognizing text') {
        updateStatus(`;
OCR: $;
{
    Math.round((m.progress || 0) * 100);
}
 % `);
      }
    },
  });

  await worker.load();
  await worker.reinitialize('ara+eng');
  const result = await worker.recognize(file);
  await worker.terminate();

  const extractedText = result.data.text.trim();
  lastExtractedText = extractedText;

  if (!extractedText) {
    updateStatus('لم يتم العثور على نص واضح في الصورة. حاول استخدام صورة أوضح.');
    appendMessage('<strong>المعلم:</strong> لم أتمكن من قراءة نص واضح من الصورة. حاول رفع صورة أوضح تحتوي على تفاصيل الحساب.', 'assistant');
    return;
  }

  updateStatus('تم استخراج النص. الآن يتم إرسال البيانات إلى نموذج الذكاء الاصطناعي...');
  appendMessage(` < strong > النص;
المستخرج: /strong><br>${extractedText.replace(/;
n / g, '<br>';
`, 'assistant');

  const aiPrompt = `;
لقد;
استخرجت;
النص;
التالي;
من;
صورة;
حساب;
لعبة: $;
{
    extractedText;
}
قدم;
لي;
تحليلًا;
شاملًا;
باللغة;
العربية;
يتضمن: نقاط;
القوة;
نقاط;
الضعف;
أولويات;
التطوير;
ونصيحة;
عملية;
لتحسين;
الحساب. `;
  const aiResult = await sendAiPrompt(aiPrompt);

  if (aiResult.error) {
    updateStatus('حدث خطأ في تحليل AI.');
    appendMessage(` < strong > المعلم;
/strong> ${aiResult.text}`, 'assistant';
;
return;
updateStatus('تم الحصول على تحليل AI بنجاح.');
appendMessage(`<strong>الذكاء الاصطناعي:</strong><br>${aiResult.text.replace(/\n/g, '<br>')}`, 'assistant');
startButton?.addEventListener('click', () => {
    if (loader)
        loader.classList.add('hidden');
    if (mainContent) {
        mainContent.classList.remove('hidden');
        setTimeout(() => mainContent.classList.remove('opacity-0'), 50);
    }
});
analyzeButton?.addEventListener('click', async () => {
    if (!fileInput?.files || fileInput.files.length === 0) {
        updateStatus('الرجاء اختيار صورة قبل التحليل.');
        appendMessage('<strong>المعلم:</strong> الرجاء اختيار صورة أولاً.', 'assistant');
        return;
    }
    const file = fileInput.files[0];
    await analyzeImage(file);
});
chatForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!chatInput || !chatInput.value.trim())
        return;
    const question = chatInput.value.trim();
    appendMessage(`<strong>أنت:</strong> ${question}`, 'user');
    chatInput.value = '';
    let prompt = `أنت مساعد خبير في حسابات الألعاب. أجب باللغة العربية. السؤال: ${question}.`;
    if (lastExtractedText) {
        prompt = `لدي نص مستخرج من صورة حساب لعبة: ${lastExtractedText}. أجب على السؤال التالي بالاعتماد على هذا السياق: ${question}.`;
    }
    updateStatus('جارٍ إرسال السؤال إلى نموذج الذكاء الاصطناعي...');
    appendMessage('<strong>المعلم:</strong> أرسلنا سؤالك الآن، انتظر الرد...', 'assistant');
    const aiResult = await sendAiPrompt(prompt);
    if (aiResult.error) {
        updateStatus('حدث خطأ في الرد من نموذج الذكاء الاصطناعي.');
        appendMessage(`<strong>المعلم:</strong> ${aiResult.text}`, 'assistant');
        return;
    }
    updateStatus('تم استلام الرد من الذكاء الاصطناعي.');
    appendMessage(`<strong>الذكاء الاصطناعي:</strong><br>${aiResult.text.replace(/\n/g, '<br>')}`, 'assistant');
});
//# sourceMappingURL=main.js.map