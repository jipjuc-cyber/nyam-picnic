// 저장 창구 — localStorage는 이 파일만 만진다 (앱 전환 시 이 파일만 교체)

import { MAX_MEALS } from './growth.js';

const PREFIX = 'nyam.';
export const SCHEMA_VERSION = 4;                 // 2: buddies[id].outfit, starSound / 3: kid / 4: looks 추가 (2026-12-28 승인)
export const READABLE_VERSIONS = [1, 2, 3, 4];   // 앞 버전은 이 항목들이 없을 뿐이라 그대로 읽힌다
const DEFAULT_MINUTES = 40;

let injected = null;
let dev = false;
let writeFailed = false;   // 메모리에만 둔다 (앱을 다시 켜면 사라짐)

// ?buddy=test 개발 모드: 프로필·세션을 nyam.dev.* 에 따로 둔다 → 진짜 기록에 섞이지 않음
// (lastMinutes·schemaVersion은 기록이 아니라 설정이라 공유)
export function useDevStorage(on) { dev = Boolean(on); }
const devKey = (key) => (dev ? `dev.${key}` : key);

// 테스트에서 가짜 저장소를 끼우는 용도
export function useStore(store) { injected = store; }

function backend() {
  try { return injected ?? globalThis.localStorage ?? null; } catch { return null; }
}

function read(key, fallback) {
  try {
    const raw = backend()?.getItem(PREFIX + key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch { return fallback; }
}

// 실패하면 false — 앱은 계속 동작, 안내는 부모 화면에서 (hasWriteFailed)
function write(key, value) {
  try { backend().setItem(PREFIX + key, JSON.stringify(value)); return true; } catch { writeFailed = true; return false; }
}

function remove(key) {
  try { backend().removeItem(PREFIX + key); return true; } catch { return false; }
}

export const hasWriteFailed = () => writeFailed;

export function ensureSchema() {
  const v = read('schemaVersion', null);
  if (v == null || v < SCHEMA_VERSION) write('schemaVersion', SCHEMA_VERSION);
}

export const isValidMinutes = (m) => Number.isInteger(m) && m >= 20 && m <= 60 && m % 5 === 0;

export function loadMinutes() {
  const m = read('lastMinutes', DEFAULT_MINUTES);
  return isValidMinutes(m) ? m : DEFAULT_MINUTES;
}

export const saveMinutes = (m) => write('lastMinutes', m);

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

export function loadSession() {
  const s = read(devKey('session'), null);
  const ok = s && isNum(s.startedAt) && isNum(s.durationMs) && s.durationMs > 0
    && isNum(s.pausedTotalMs) && (s.pausedAt === null || isNum(s.pausedAt));
  if (!ok) return null;
  if (isNum(s.holdAt) && isNum(s.holdUntil) && s.holdUntil >= s.holdAt) return s;
  const { holdAt, holdUntil, ...rest } = s;   // 천천히 기록이 없거나 깨졌으면 그것만 뺀다
  return rest;
}

export const saveSession = (s) => write(devKey('session'), s);
export const clearSession = () => remove(devKey('session'));

export function defaultProfile() {
  return {
    id: 'p1', nickname: '',
    rhythm: { bpm: 60, beats: 10, frequency: 'always' },
    voiceCount: false, starSound: true, kid: null, looks: {}, activeBuddy: null, buddies: {},
    mealsToday: { date: '', count: 0 }, graduationOffered: false,
  };
}

// ── 값 검사 — loadProfile(너그럽게 고침)과 backup.js(엄격히 거부)가 같이 쓴다 ──

export const NICKNAME_MAX = 10;
export const FREQUENCIES = ['always', 'sometimes', 'off'];
const inRange = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

export const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
export const isId = (v) => typeof v === 'string' && /^[a-z][a-z0-9-]{0,39}$/.test(v);
export const cleanNickname = (v) => [...v.trim()].slice(0, NICKNAME_MAX).join('');
export const RHYTHM_CHECKS = {
  bpm: (v) => inRange(v, 50, 90),
  beats: (v) => inRange(v, 5, 15),
  frequency: (v) => FREQUENCIES.includes(v),
};
export const isMealsToday = (v) => isObject(v) && inRange(v.count, 0, 99)
  && (v.date === '' || (typeof v.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v.date)));

const isBuddy = (b) => isObject(b) && inRange(b.meals, 0, MAX_MEALS)
  && (b.certificateSeen === undefined || typeof b.certificateSeen === 'boolean');
export const isBuddies = (v) => isObject(v) && Object.entries(v).every(([id, b]) => isId(id) && isBuddy(b));

// 옷: { 자리: 물건 id }. 어떤 물건이 있는지는 draw/outfits.js가 안다 (모르는 물건은 그리지 않을 뿐)
const OUTFIT_SLOTS = ['hat', 'neck', 'extra'];
export const isOutfit = (v) => isObject(v) && Object.entries(v).every(([k, id]) => OUTFIT_SLOTS.includes(k) && isId(id));

// 옷 기록만 깨졌으면 옷만 벗긴다. 자란 횟수는 그대로
const dropBadOutfits = (buddies) => Object.fromEntries(Object.entries(buddies).map(([id, b]) => {
  if (!isObject(b) || b.outfit === undefined || isOutfit(b.outfit)) return [id, b];
  const { outfit, ...rest } = b;
  return [id, rest];
}));

// 꾸민 색: { 아이 id: { 자리: 색 id } }. 어떤 색이 있는지는 draw/kids.js가 안다
const LOOK_SLOTS = ['hair', 'dress', 'shoes'];
const isLook = (v) => isObject(v) && Object.entries(v).every(([k, id]) => LOOK_SLOTS.includes(k) && isId(id));
export const isLooks = (v) => isObject(v) && Object.entries(v).every(([id, look]) => isId(id) && isLook(look));

function repairRhythm(saved) {
  const r = defaultProfile().rhythm;
  for (const key of Object.keys(r)) if (RHYTHM_CHECKS[key](saved?.[key])) r[key] = saved[key];
  return r;
}

// 깨진 필드만 기본값으로 바꾸고 buddies(키운 기록)는 절대 버리지 않는다.
// 읽기만 하고 쓰지 않으므로, 손상된 원본도 덮어쓰이지 않고 남는다
export function loadProfile() {
  const list = read(devKey('profiles'), null);
  const saved = Array.isArray(list) && isObject(list[0]) ? list[0] : {};
  const p = defaultProfile();
  if (typeof saved.id === 'string') p.id = saved.id;
  if (typeof saved.nickname === 'string') p.nickname = cleanNickname(saved.nickname);
  p.rhythm = repairRhythm(saved.rhythm);
  if (typeof saved.voiceCount === 'boolean') p.voiceCount = saved.voiceCount;
  if (typeof saved.starSound === 'boolean') p.starSound = saved.starSound;
  if (isId(saved.kid)) p.kid = saved.kid;
  if (isLooks(saved.looks)) p.looks = saved.looks;
  if (typeof saved.activeBuddy === 'string') p.activeBuddy = saved.activeBuddy;
  if (isObject(saved.buddies)) p.buddies = dropBadOutfits(saved.buddies);
  if (isMealsToday(saved.mealsToday)) p.mealsToday = saved.mealsToday;
  if (typeof saved.graduationOffered === 'boolean') p.graduationOffered = saved.graduationOffered;
  return p;
}

// 저장된 단짝 기록을 믿을 수 있는지: ok / empty(아직 없음) / unreadable(손상·저장소 막힘)
export function recordState() {
  try {
    const raw = backend().getItem(PREFIX + devKey('profiles'));
    if (raw == null) return 'empty';
    const p = JSON.parse(raw)[0];
    return isObject(p) && (p.buddies === undefined || isBuddies(p.buddies)) ? 'ok' : 'unreadable';
  } catch { return 'unreadable'; }
}

// 읽지 못한 기록 위에는 쓰지 않는다 → 손상된 원본이 빈 기록으로 덮이는 사고 방지
export const saveProfile = (p) => recordState() !== 'unreadable' && write(devKey('profiles'), [p]);

// ── 백업·불러오기·초기화 (spec §5-1) ──

export function exportData() {
  if (recordState() === 'unreadable') return null;
  return { schemaVersion: SCHEMA_VERSION, lastMinutes: loadMinutes(), profiles: [loadProfile()] };
}

// 검사를 마친 백업으로 통째 교체. 시간 → 기록 순서로 쓰고, 기록이 실패하면 시간을 되돌린다
// 개발 모드에서는 공유 항목인 lastMinutes를 건드리지 않는다
export function replaceData(data) {
  const before = read('lastMinutes', null);
  if (!dev && !write('lastMinutes', data.lastMinutes)) return false;
  if (write(devKey('profiles'), data.profiles)) { writeFailed = false; return true; }
  if (!dev) { if (before === null) remove('lastMinutes'); else write('lastMinutes', before); }
  return false;
}

// 단짝 기록을 맨 마지막에 지운다 → 중간에 실패하면 기록은 남는다
export function resetAll() {
  const keys = dev ? ['dev.session', 'dev.profiles'] : ['session', 'lastMinutes', 'profiles'];
  if (!keys.every(remove)) return false;
  writeFailed = false;
  ensureSchema();
  return true;
}
