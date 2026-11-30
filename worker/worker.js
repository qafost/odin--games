/**
 * وسيط CORS بسيط (Cloudflare Worker) — بدون تخزين وبدون أي مفاتيح.
 * الاستخدام: https://<اسم-الworker>.workers.dev/https://ollama.com/api/chat
 * - يمرّر الطلب كما هو (بما فيه Authorization بتاع المستخدم) إلى العنوان الهدف.
 * - يسمح فقط بالمواقع الموجودة في ALLOWED_ORIGINS وبالمضيفين الموجودين في ALLOWED_HOSTS.
 * - لا يسجّل ولا يخزّن شيئًا.
 */
const ALLOWED_ORIGINS = ['https://qafost.github.io']; // عدّلها لو موقعك على رابط تاني
const ALLOWED_HOSTS = ['ollama.com', 'www.ollama.com']; // المضيفون المسموح تمرير الطلبات لهم

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function reply(status, message, origin) {
  const h = { 'Content-Type': 'application/json' };
  if (origin) Object.assign(h, corsHeaders(origin));
  return new Response(JSON.stringify({ error: message }), { status, headers: h });
}

export default {
  async fetch(request) {
    const origin = request.headers.get('Origin') || '';
    if (!ALLOWED_ORIGINS.includes(origin)) return reply(403, 'origin not allowed', '');

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== 'GET' && request.method !== 'POST') {
      return reply(405, 'method not allowed', origin);
    }

    const url = new URL(request.url);
    const raw = decodeURIComponent(url.pathname.slice(1)).replace(/^(https?):\/(?!\/)/, '$1://') + url.search;
    let target;
    try {
      target = new URL(raw);
    } catch {
      return reply(400, 'bad target url', origin);
    }
    if (target.protocol !== 'https:' || !ALLOWED_HOSTS.includes(target.hostname)) {
      return reply(403, 'target host not allowed', origin);
    }

    const headers = new Headers();
    const auth = request.headers.get('Authorization');
    if (auth) headers.set('Authorization', auth);
    const ct = request.headers.get('Content-Type');
    if (ct) headers.set('Content-Type', ct);

    const upstream = await fetch(target.toString(), {
      method: request.method,
      headers,
      body: request.method === 'POST' ? request.body : undefined,
    });
    const out = new Headers(upstream.headers);
    out.delete('set-cookie');
    for (const [k, v] of Object.entries(corsHeaders(origin))) out.set(k, v);
    return new Response(upstream.body, { status: upstream.status, headers: out });
  },
};
