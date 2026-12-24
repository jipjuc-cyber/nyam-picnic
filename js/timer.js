// 타이머 상태 계산 — 순수 함수만 (화면·저장소를 만지지 않는다)

const MIN = 60 * 1000;
export const STALE_MS = 12 * 60 * MIN;   // 이보다 오래된 세션은 조용히 버린다 (spec §10)
export const FIVE_MIN_MS = 5 * MIN;

export function createSession(now, durationMs, profileId = 'p1', buddyId = null) {
  return { profileId, buddyId, startedAt: now, durationMs, pausedAt: null, pausedTotalMs: 0 };
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// 일시정지를 뺀 경과 시간. 기기 시계가 바뀌어도 0~설정값 안으로 잘라낸다
export function activeElapsedMs(s, now) {
  const end = s.pausedAt ?? now;
  return clamp(end - s.startedAt - s.pausedTotalMs, 0, s.durationMs);
}

export const remainingMs = (s, now) => s.durationMs - activeElapsedMs(s, now);
export const progress = (s, now) => activeElapsedMs(s, now) / s.durationMs;
export const isFinished = (s, now) => remainingMs(s, now) === 0;
export const isPaused = (s) => s.pausedAt != null;
export const isStale = (s, now) => now - s.startedAt > STALE_MS;

export function pause(s, now) {
  return isPaused(s) ? s : { ...s, pausedAt: now };
}

export function resume(s, now) {
  if (!isPaused(s)) return s;
  // 쉬는 동안 시계가 뒤로 가도 쉰 시간이 음수가 되지 않게
  return { ...s, pausedAt: null, pausedTotalMs: s.pausedTotalMs + Math.max(0, now - s.pausedAt) };
}

// "5분 전" 표지판의 길 위 위치(0~1). 5분 이하 소풍이면 표지판 없음(null)
export function fiveLeftPosition(durationMs) {
  return durationMs > FIVE_MIN_MS ? (durationMs - FIVE_MIN_MS) / durationMs : null;
}
