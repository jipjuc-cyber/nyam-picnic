// 타이머 상태 계산 — 순수 함수만 (화면·저장소를 만지지 않는다)

const MIN = 60 * 1000;
export const STALE_MS = 12 * 60 * MIN;   // 이보다 오래된 세션은 조용히 버린다 (spec §10)
export const FIVE_MIN_MS = 5 * MIN;

export function createSession(now, durationMs, profileId = 'p1', buddyId = null) {
  return { profileId, buddyId, startedAt: now, durationMs, pausedAt: null, pausedTotalMs: 0 };
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export const SLOW_MS = 30 * 1000;   // "조금 천천히" 한 번에 늘어나는 시간

// 지금까지 "조금 천천히"로 멈춰 있던 시간 (끝나면 전체 길이에서 고정)
const heldMs = (s, end) => (s.holdAt == null ? 0 : clamp(end - s.holdAt, 0, s.holdUntil - s.holdAt));
export const isHeld = (s, now) => s.holdAt != null && (s.pausedAt ?? now) < s.holdUntil;

// 지금 자리에서 30초 머문다. 머무는 중에 또 누르면 30초 더. 끝나는 시각도 그만큼 밀린다
export function slowDown(s, now) {
  if (isPaused(s)) return s;
  if (isHeld(s, now)) return { ...s, holdUntil: s.holdUntil + SLOW_MS };
  return { ...s, pausedTotalMs: s.pausedTotalMs + heldMs(s, now), holdAt: now, holdUntil: now + SLOW_MS };
}

// 일시정지와 천천히를 뺀 경과 시간. 기기 시계가 바뀌어도 0~설정값 안으로 잘라낸다
export function activeElapsedMs(s, now) {
  const end = s.pausedAt ?? now;
  return clamp(end - s.startedAt - s.pausedTotalMs - heldMs(s, end), 0, s.durationMs);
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
  const rest = Math.max(0, now - s.pausedAt);
  // 천천히 머무는 중에 쉬었으면, 남은 머무름은 다시 걸을 때 이어진다
  const hold = isHeld(s, now) ? { holdAt: s.holdAt + rest, holdUntil: s.holdUntil + rest } : {};
  return { ...s, ...hold, pausedAt: null, pausedTotalMs: s.pausedTotalMs + rest };
}

// "5분 전" 표지판의 길 위 위치(0~1). 5분 이하 소풍이면 표지판 없음(null)
export function fiveLeftPosition(durationMs) {
  return durationMs > FIVE_MIN_MS ? (durationMs - FIVE_MIN_MS) / durationMs : null;
}
