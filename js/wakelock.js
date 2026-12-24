// 화면 꺼짐 방지 — 미지원·실패는 조용히 무시 (안내는 4단계 부모 화면)

let lock = null;
let wanted = false;

export const isSupported = () => 'wakeLock' in navigator;

async function request() {
  try {
    if (!isSupported() || document.hidden) return;
    lock = await navigator.wakeLock.request('screen');
  } catch { lock = null; }
}

export function keepAwake() {
  wanted = true;
  if (!lock) request();
}

export function release() {
  wanted = false;
  lock?.release().catch(() => {});
  lock = null;
}

// 앱 전환 후 돌아오면 브라우저가 풀어둔 잠금을 다시 건다
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { lock = null; return; }
  if (wanted) request();
});
