// 개발용 주소 파라미터 — localhost에서만 켜지고 배포 주소에서는 전부 무시 (spec §3)

export const DEV_PARAMS = ['min', 'fast', 'freq', 'voice', 'bpm', 'beats', 'buddy', 'meals'];

export const isDevHost = (hostname) => hostname === 'localhost' || hostname === '127.0.0.1';

export function devParam(name, loc = globalThis.location) {
  if (!loc || !isDevHost(loc.hostname)) return null;
  return new URLSearchParams(loc.search).get(name);
}

// 가짜 단짝 시작 횟수: 정수 0~20만 ('', '6.5', '-1'은 거부)
export function devMeals(loc = globalThis.location) {
  const v = devParam('meals', loc);
  if (v == null || !/^\d+$/.test(v)) return null;
  const n = Number(v);
  return n <= 20 ? n : null;
}

// ?fast=N 배속 시계. N이 1 이상 정수가 아니면 실제 시계와 같다
export function makeClock(speed, start = Date.now(), real = Date.now) {
  const k = Number.isInteger(speed) && speed >= 1 ? speed : 1;
  return () => start + (real() - start) * k;
}
