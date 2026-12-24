// 단짝 성장 규칙 — 순수 함수만. 단계는 저장하지 않고 meals에서 계산한다 (spec §6-6)

import { activeElapsedMs } from './timer.js';

export const MIN_MEAL_MS = 10 * 60 * 1000;   // 일시정지를 뺀 경과 10분 이상이면 1회
export const DAILY_CAP = 3;                  // 타이머만 반복해 키우는 것 방지
export const MAX_MEALS = 20;

export function stageOf(meals) {
  if (meals >= 15) return 'adult';
  if (meals >= 7) return 'child';
  return 'baby';
}

// 성장 연출에서 보여줄 바로 앞 단계
export const STAGE_BEFORE = { child: 'baby', adult: 'child' };

// 기기 현지 날짜. toISOString은 UTC라 한국 시간 00:00~08:59가 전날이 되므로 쓰지 않는다
export function dayKey(ms) {
  const d = new Date(ms);
  const two = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

const todayCount = (mealsToday, day) =>
  mealsToday && mealsToday.date === day && Number.isInteger(mealsToday.count) ? mealsToday.count : 0;

// 식사 1회 인정 판단. 입력은 바꾸지 않고 새 프로필을 돌려준다
export function countMeal(profile, session, now) {
  const id = session.buddyId;
  const day = dayKey(session.startedAt);            // 자정을 넘겨도 시작한 날로 센다
  const before = profile.buddies?.[id]?.meals ?? 0;
  const done = todayCount(profile.mealsToday, day);
  const ok = Boolean(id)
    && activeElapsedMs(session, now) >= MIN_MEAL_MS
    && done < DAILY_CAP
    && before < MAX_MEALS;
  if (!ok) return { profile, counted: false, stageUp: false, graduated: false };
  const after = before + 1;
  const next = {
    ...profile,
    buddies: { ...profile.buddies, [id]: { ...profile.buddies?.[id], meals: after } },
    mealsToday: { date: day, count: done + 1 },
  };
  return { profile: next, counted: true, stageUp: stageOf(after) !== stageOf(before), graduated: after === MAX_MEALS };
}

// 항목이 없으면 "안 봄"으로 읽는다 (spec §5 선택 항목 예외)
export const needsCertificate = (profile, id) =>
  (profile.buddies?.[id]?.meals ?? 0) >= MAX_MEALS && !profile.buddies[id].certificateSeen;

export function markCertificateSeen(profile, id) {
  return { ...profile, buddies: { ...profile.buddies, [id]: { ...profile.buddies[id], certificateSeen: true } } };
}

// 부모에게 졸업 제안을 보일지: 20회 단짝이 있고 아직 답하지 않았을 때 (spec §6-6)
export const shouldOfferGraduation = (profile) =>
  !profile.graduationOffered && Object.values(profile.buddies).some((b) => b?.meals >= MAX_MEALS);
