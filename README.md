# منصة المدرب الذكي (Ollama)

مشروع واجهة عربية متكاملة: Landing Page حديثة + صفحة دردشة تشبه ChatGPT مع رفع صور لاستخراج النصوص (OCR) وتحليلها بواسطة خدمة Ollama.

المحتوى:
- landing page (صفحة هبوط) جاهزة
- صفحة دردشة (مربع إدخال مركزي، زر رفع صورة، شريط مهام جانبي)
- خادم Node.js بسيط يقوم بـ:
  - /api/ocr: تحليل صورة (data URL) عبر Tesseract.js
  - /api/chat: تمرير prompt إلى خدمة Ollama المحددة في المتغير OLLAMA_URL

## المتطلبات
- Node.js 18+ و npm
- خدمة Ollama محلياً أو عبر HTTP (مثال: http://localhost:11434)
- (اختياري) مفتاح API لـ Ollama إذا كانت الخدمة تتطلبه

## إعداد سريع
1. استنساخ المشروع

```bash
git clone <repo-url>
cd odin-figma
```

2. تثبيت الحزم

```bash
npm install
```

3. إنشاء ملف `.env` وإعداد اتصال Ollama

```bash
cat > .env <<'EOF'
OLLAMA_URL=http://localhost:11434/api/generate
# إذا تطلبت خدمة Ollama مفتاحًا:
OLLAMA_API_KEY=your_ollama_api_key_here
OLLAMA_MODEL=llama2
EOF
```

4. تشغيل خادم الواجهة الخلفية (proxy إلى Ollama وOCR):

```bash
npm run server
```

5. في نافذة طرفية أخرى، تشغيل الواجهة:

```bash
npm run dev
```

6. افتح:

```
http://localhost:5173
```

## كيفية العمل
- في Landing Page اضغط "جرب الدردشة الآن" للانتقال الى واجهة الدردشة.
- في واجهة الدردشة:
  - الصندوق الأوسط لكتابة الأسئلة.
  - زر "رفع صورة" لإرسال الصور إلى OCR ثم تحليلها بواسطة نموذج Ollama.
  - شريط المهام الجانبي يحتوي على مهام جاهزة (اقتراح معدات، خريطة ترقية، إلخ).

## ملاحظات

- تأكد من ضبط `OLLAMA_URL` بشكل صحيح حسب إعداد خادم Ollama لديك.
- إذا كانت خدمة Ollama المحلية لديك تستخدم واجهة أخرى (مثل `/run` أو `/api/generate` بصيغة مختلفة)، عدّل `server.js` ليتوافق معها.
- لتحسين: يمكن إضافة caching للمحادثات، وتحسين الصور قبل OCR، وحفظ المحادثات للمستخدمين.
