// 단짝이 할 말 고르기 — 단계별 한마디 + 말버릇 + 사실 (순수 함수, 문구는 phrases.js와 friends 데이터)

import { P, pickFresh } from './phrases.js';
import { addRhythmFriend } from './rhythm.js';

export const CATCH_RATE = 1 / 3;   // 말버릇이 붙는 비율 — 초기값, 사용 후 조정

// 한 입 뒤의 말. 단짝이 없거나 단계를 모르면 공용 응원.
// line은 "최근에 나온 문구" 비교용, text는 화면에 보일 말. 덧붙임은 "리듬 친구!"와 말버릇 중 하나만
export function biteTalk({ stage, friend, recent, rand }) {
  const line = pickFresh(P.biteLines[stage] ?? P.cheers, recent, rand);
  if (addRhythmFriend(rand)) return { line, text: `${line} ${P.rhythmFriend}` };
  if (friend?.catchphrase && rand() < CATCH_RATE) return { line, text: `${line} ${friend.catchphrase}` };
  return { line, text: line };
}

// 사실 한 줄: 부모가 확인한 것(factReviewed)만
export const factLine = (friend) => (friend?.factReviewed === true ? P.fact(friend.nickname, friend.fact) : '');
