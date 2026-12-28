// 백업 파일 만들기·검사 — 순수 함수만 (파일 내려받기·고르기는 parent.js)

import * as S from './storage.js';

export const MAX_BACKUP_BYTES = 1024 * 1024;
const TEST_BUDDY = 'test';   // ?buddy=test 가짜 단짝 — 진짜 기록에 섞이면 안 된다

export function buildBackup({ schemaVersion, lastMinutes, profiles }) {
  return JSON.stringify({ schemaVersion, lastMinutes, profiles }, null, 2);
}

const isBool = (v) => typeof v === 'boolean';
const PROFILE_CHECKS = {
  id: S.isId,
  nickname: (v) => typeof v === 'string' && [...v].length <= S.NICKNAME_MAX,
  rhythm: (v) => S.isObject(v) && Object.entries(S.RHYTHM_CHECKS).every(([k, ok]) => ok(v[k])),
  voiceCount: isBool,
  starSound: (v) => v === undefined || isBool(v),   // 예전 백업에는 없다
  kid: (v) => v === undefined || v === null || S.isId(v),   // 예전 백업에는 없다
  looks: (v) => v === undefined || S.isLooks(v),
  activeBuddy: (v) => v === null || S.isId(v),
  buddies: (v) => S.isBuddies(v) && Object.values(v).every((b) => b.outfit === undefined || S.isOutfit(b.outfit)),
  mealsToday: S.isMealsToday,
  graduationOffered: isBool,
};

const isProfile = (p) => S.isObject(p) && Object.entries(PROFILE_CHECKS).every(([k, ok]) => ok(p[k]));
const hasTestBuddy = (p) => p.activeBuddy === TEST_BUDDY || Object.hasOwn(p.buddies, TEST_BUDDY);

const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

// 아는 항목만 옮긴다
function cleanProfile(p) {
  const out = pick(p, Object.keys(PROFILE_CHECKS));
  out.rhythm = pick(p.rhythm, Object.keys(S.RHYTHM_CHECKS));
  out.mealsToday = pick(p.mealsToday, ['date', 'count']);
  out.buddies = Object.fromEntries(
    Object.entries(p.buddies).map(([id, b]) => [id, pick(b, ['meals', 'certificateSeen', 'outfit'])]),
  );
  return out;
}

// 하나라도 이상하면 통째로 거부한다 — 일부만 복원하면 빠진 것을 알 수 없다
export function parseBackup(text, { allowTest = false } = {}) {
  const damaged = { ok: false, reason: 'damaged' };
  let d;
  try { d = JSON.parse(text.replace(/^\uFEFF/, '')); } catch { return damaged; }
  if (!S.isObject(d) || typeof d.schemaVersion !== 'number') return damaged;
  if (!S.READABLE_VERSIONS.includes(d.schemaVersion)) return { ok: false, reason: 'version' };
  if (!S.isValidMinutes(d.lastMinutes) || !Array.isArray(d.profiles) || d.profiles.length !== 1) return damaged;
  const [p] = d.profiles;
  if (!isProfile(p) || (!allowTest && hasTestBuddy(p))) return damaged;
  return { ok: true, data: { schemaVersion: S.SCHEMA_VERSION, lastMinutes: d.lastMinutes, profiles: [cleanProfile(p)] } };
}
