// Service worker của Girido: giúp app cài được như một ứng dụng và mở nhanh ở những lần sau.
// Chỉ cất khung app (HTML, JS, CSS, phông chữ, icon, âm thanh). Dữ liệu của bạn vẫn luôn lấy từ Supabase,
// không bao giờ được cất ở đây, nên mất mạng thì app mở được khung nhưng chưa tải được việc.
const CACHE = 'girido-shell-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/favicon.svg', '/icons/icon-192.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

const put = (request, response) => {
  // file CSS của phông chữ tải kiểu không-CORS nên trình duyệt không cho xem trạng thái (opaque): vẫn cất, để mất mạng chữ không đổi phông
  if (response && (response.ok || response.type === 'opaque')) { const copy = response.clone(); caches.open(CACHE).then((c) => c.put(request, copy)); }
  return response;
};

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !fonts) return;          // Supabase và mọi nơi khác: để trình duyệt tự lo

  // Trang: lấy bản mới trên mạng trước để luôn chạy bản mới nhất; mất mạng thì dùng bản đã cất.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((r) => put('/', r)).catch(() => caches.match('/')));
    return;
  }
  // File có tên kèm mã (assets/*), icon, âm thanh, phông chữ: không đổi nội dung, nên lấy bản đã cất trước.
  const fixed = url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icons/') || url.pathname.startsWith('/audio/') || fonts;
  if (fixed) {
    event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((r) => put(request, r))));
    return;
  }
  event.respondWith(fetch(request).then((r) => put(request, r)).catch(() => caches.match(request)));
});
