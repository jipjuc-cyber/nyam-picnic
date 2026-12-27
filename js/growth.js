// 단짝 성장 규칙 — 순수 함수만. 단계는 저장하지 않고 meals에서 계산한다 (spec §6-6)

import { activeElapsedMs } from './timer.js';

export const MIN_MEAL_MS = 10 * 60 * 1000;   // 일시정지를 뺀 경과 10분 이상이면 1회
export const DAILY_CAP = 3;                  // 타이머만 반복해 키우는 것 방지
export const MAX_MEALS = 20;

const CHILD_AT = 7, ADULT_AT = 15;
const STEP_SIZE = 0.015;   // 식사 한 번에 커지는 비율 — 초기값, 사용 후 조정

export function stageOf(meals) {
  if (meals >= ADULT_AT) return 'adult';
  if (meals >= CHILD_AT) return 'child';
  return 'baby';
}

// 같은 단계 안에서 조금씩 커지는 그림 배율. 단계가 바뀌면 새 모습의 1배에서 다시 시작한다
export function sizeOf(meals) {
  const from = { baby: 0, child: CHILD_AT, adult: ADULT_AT }[stageOf(meals)];
  return 1 + (Math.min(meals, MAX_MEALS) - from) * STEP_SIZE;
}

// 한 번이라도 단계가 오른 친구 — 소풍 마을에 살고 옷을 입을 수 있다
export const isGrown = (meals) => stageOf(meals ?? 0) !== 'baby';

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
