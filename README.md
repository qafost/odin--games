# منصة المدرب الذكي

موقع ثابت (بدون سيرفر): دردشة عربية + رفع صور واستخراج النص منها (OCR عربي/إنجليزي داخل المتصفح بـ Tesseract.js) + تحليل بالموديل اللي تختاره.

كل مستخدم يدخل بياناته من زر **⚙ الإعدادات**: نوع الواجهة، الرابط، مفتاح API، اسم الموديل. كلها بتتحفظ في متصفحك بس (localStorage) وبتروح مباشرة للمزود.

## التشغيل على جهازك

```bash
npm install
npm run dev
```

## النشر على GitHub Pages

الموقع بيتبني تلقائيًا بـ GitHub Actions (ملف `.github/workflows/pages.yml`) أو من فرع `gh-pages`. الرابط: `https://qafost.github.io/odin--games/`

## الموديلات المدعومة

من ⚙ الإعدادات ← **اختيار سريع** تلاقي إعدادات جاهزة لمزودين مجانيين بيشتغلوا من المتصفح مباشرة (Groq، Google Gemini، OpenRouter): تختار المزود، تحط مفتاحك المجاني، وتحفظ.

| الخيار | الإعدادات |
|---|---|
| Ollama على جهازك | نوع: Ollama، رابط: `http://localhost:11434`، من غير مفتاح |
| مزود متوافق مع OpenAI وبيسمح بالمتصفح (OpenRouter، Groq…) | نوع: OpenAI، رابط المزود (مثلا `https://openrouter.ai/api/v1`)، مفتاحك، اسم الموديل |
| Ollama السحابي (ollama.com) | محتاج Worker وسيط (الشرح تحت) لأن ollama.com بيمنع الاتصال المباشر من المتصفح |

### Ollama المحلي والـ CORS

لازم تسمح للموقع باستخدام Ollama. شغّله كده:

```bash
OLLAMA_ORIGINS=https://qafost.github.io ollama serve
```

(ويندوز: اضبط متغير البيئة `OLLAMA_ORIGINS` ثم أعد تشغيل Ollama. للتجربة بس ممكن `*`.) سفاري ممكن يمنع الاتصال من https إلى localhost، استخدم كروم أو بريف.

## وسيط Cloudflare لـ Ollama السحابي (مجاني، خطوة بخطوة)

الوسيط كود صغير (`worker/worker.js`) بيمرر طلبك ومفتاحك لـ ollama.com ويضيف إذن CORS. مفيهوش تخزين ولا مفاتيح، وبيقبل بس طلبات من موقعك (`https://qafost.github.io`) ولـ ollama.com بس. تقدر تعمل كل ده من الموبايل.

1. ادخل على <https://dash.cloudflare.com> وسجّل (مجاني).
2. من القائمة: **Workers & Pages** ← **Create** ← **Create Worker**.
3. سمّيه `odin-proxy` واضغط **Deploy** (ينزل كود تجريبي).
4. اضغط **Edit code**، امسح كل الكود، والصق محتوى ملف `worker/worker.js` من الريبو (افتحه في GitHub واضغط Raw ثم انسخ الكل).
5. لو موقعك على رابط تاني غير `https://qafost.github.io`، عدّل السطر `ALLOWED_ORIGINS`.
6. اضغط **Deploy**. هيظهر رابط مثل `https://odin-proxy.اسمك.workers.dev`.
7. افتح الموقع ← **⚙ الإعدادات** واختار:
   - نوع الواجهة: Ollama
   - الرابط: `https://ollama.com`
   - مفتاح API: مفتاحك من ollama.com (اعمله من إعدادات حسابك)
   - اسم الموديل: اسم موديل سحابي (شوفه من ollama.com/search?c=cloud)
   - رابط البروكسي: `https://odin-proxy.اسمك.workers.dev/` (**لازم ينتهي بـ /**)
8. اضغط حفظ وجرّب سؤال.

لو ظهرت رسالة "origin not allowed" يبقى رابط موقعك مختلف عن `ALLOWED_ORIGINS`.

## الأمان

- المفتاح بيتخزن في متصفحك فقط. لا تحطه في الكود ولا في الريبو.
- اعمل مفتاح خاص لكل موقع وامسحه لو حسيت إنه اتسرب.
- زر «مسح بياناتي» في الإعدادات بيمسح كل شيء.
