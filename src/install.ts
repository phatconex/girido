// Cài Girido như một app (PWA): đăng ký service worker, và giữ lời mời cài đặt của trình duyệt để nút trong Cài đặt gọi ra.
import { useSyncExternalStore } from 'react';

/** Sự kiện Chrome, Edge bắn ra khi trang đủ điều kiện cài; giữ lại thì gọi prompt() sau được. */
interface InstallPrompt extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

export type InstallState =
  | 'installed'      // đang chạy trong cửa sổ app, hoặc vừa cài xong
  | 'ready'          // trình duyệt cho cài, bấm nút là hiện hộp thoại cài
  | 'manual'         // Safari: tự cài qua menu của trình duyệt
  | 'unavailable';   // trình duyệt chưa mời (chưa đủ điều kiện, hoặc không hỗ trợ)

let prompt: InstallPrompt | null = null;
let done = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

const standalone = () => typeof window !== 'undefined'
  && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: window-controls-overlay)').matches
    || (navigator as Navigator & { standalone?: boolean }).standalone === true);
const safari = () => typeof navigator !== 'undefined' && /safari/i.test(navigator.userAgent) && !/chrome|chromium|crios|edg|android/i.test(navigator.userAgent);

function state(): InstallState {
  if (done || standalone()) return 'installed';
  if (prompt) return 'ready';
  return safari() ? 'manual' : 'unavailable';
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e as InstallPrompt; emit(); });
  window.addEventListener('appinstalled', () => { prompt = null; done = true; emit(); });
}

/** Gọi trong một lần bấm của người dùng. Trả về true khi họ đồng ý cài. */
export async function install(): Promise<boolean> {
  if (!prompt) return false;
  const p = prompt;
  prompt = null;                       // mỗi lời mời chỉ dùng được một lần
  await p.prompt();
  const { outcome } = await p.userChoice;
  if (outcome === 'accepted') done = true;
  emit();
  return outcome === 'accepted';
}

export function useInstall(): InstallState {
  return useSyncExternalStore((fn) => { subs.add(fn); return () => { subs.delete(fn); }; }, state);
}
export const isMac = () => typeof navigator !== 'undefined' && /mac/i.test(navigator.platform || navigator.userAgent) && !/iphone|ipad/i.test(navigator.userAgent);
export const isIos = () => typeof navigator !== 'undefined' && (/iphone|ipad/i.test(navigator.userAgent) || (/mac/i.test(navigator.platform) && navigator.maxTouchPoints > 1));

/** Chỉ đăng ký ở bản đã build: lúc phát triển, service worker cất file cũ sẽ làm rối việc sửa mã. */
export function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => { /* không đăng ký được thì app vẫn chạy như một trang web thường */ }); });
}
