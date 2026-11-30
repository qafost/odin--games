# منصة المدرب الذكي

دردشة ذكاء اصطناعي عربية تعمل على جهازك: اكتب سؤالك أو ارفع صورة، وسيستخرج النص منها (OCR) ثم يحلله لك موديل [Ollama](https://ollama.com).

## المميزات

- واجهة عربية (RTL) بسيطة وسريعة
- رفع صورة → استخراج النص منها (عربي + إنجليزي) عبر Tesseract.js → تحليلها بالموديل تلقائيًا
- مؤشر حالة يوضح اتصال Ollama وتوفر الموديل
- مهام سريعة جاهزة (تحليل حساب، اقتراح معدات، خطة ترقية)

## المتطلبات

- [Node.js](https://nodejs.org) الإصدار 18 أو أحدث
- [Ollama](https://ollama.com/download) يعمل على جهازك، مع موديل مثبت، مثال:

```bash
ollama pull llama2
```

## التشغيل لأول مرة

```bash
git clone https://github.com/qafost/odin--games.git
cd odin--games
npm install
cp .env.example .env   # عدّل OLLAMA_MODEL إذا أردت موديلًا آخر
```

## التشغيل في وضع التطوير

شغّل الخادم والواجهة معًا بأمر واحد:

```bash
npm run dev:all
```

ثم افتح http://localhost:5173

## التشغيل في وضع الإنتاج

ابنِ الواجهة ثم شغّل الخادم (سيقدّم الواجهة والـ API معًا على منفذ واحد):

```bash
npm run build
npm start
```

ثم افتح http://localhost:3000

## بنية المشروع

```
├── index.html          # صفحة الدخول
├── src/
│   ├── main.ts         # واجهة الدردشة ورفع الصور
│   ├── api.ts          # الاتصال بالخادم الخلفي
│   ├── dom.ts          # أدوات بناء العناصر بأمان
│   └── style.css       # التنسيقات (Tailwind)
├── server/
│   └── index.js        # خادم Express: ‏/api/ocr و /api/chat و /api/health
└── .env.example        # إعدادات Ollama
```

## كيف يعمل؟

- `POST /api/ocr` — يستقبل صورة ويعيد النص المستخرج منها (عربي/إنجليزي).
- `POST /api/chat` — يمرر السؤال إلى Ollama ويعيد الرد.
- `GET /api/health` — يفحص اتصال Ollama وتوفر الموديل.

## ملاحظات

- التطبيق يحتاج Ollama يعمل محليًا (`ollama serve` يعمل تلقائيًا بعد التثبيت عادة).
- إذا ظهر "الموديل غير مثبت" في الواجهة، نفّذ `ollama pull <اسم-الموديل>` أو غيّر `OLLAMA_MODEL` في `.env`.
