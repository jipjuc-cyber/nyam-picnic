// 식사 끝 처리 — 세션을 먼저 지우고 횟수를 저장한다 (DOM 없음, app.js가 화면을 맡는다)

import * as S from './storage.js';
import * as G from './growth.js';

// 저장된 세션이 없으면 이미 끝난 것 → null (두 번 불려도 1회만)
// 순서가 중요: 세션 삭제 → 프로필 저장. 중간에 꺼지면 최악 1회 손실, 2회 집계는 없다
export function finishMeal(now) {
  const session = S.loadSession();
  if (!session) return null;
  S.clearSession();
  const r = G.countMeal(S.loadProfile(), session, now);
  if (r.counted) S.saveProfile(r.profile);   // 인정 안 되면 쓰지 않음 → 원본 그대로 보존
  return { ...r, buddyId: session.buddyId };
}
