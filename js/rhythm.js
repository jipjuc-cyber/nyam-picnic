// 꼭꼭 리듬 박자 계산 — 순수 함수만 (소리 예약은 audio.js, 화면은 app.js)

export const beatIntervalMs = (bpm) => 60000 / bpm;

// 박자 시각(ms) 목록: i × 60000 / bpm
export function beatTimes(bpm, beats) {
  return Array.from({ length: beats }, (_, i) => i * beatIntervalMs(bpm));
}

// 경과 시간까지 친 박자 수 (0ms에 첫 박), 박자 수에서 멈춘다
export function beatsDone(elapsedMs, bpm, beats) {
  if (elapsedMs < 0) return 0;
  return Math.min(beats, Math.floor(elapsedMs / beatIntervalMs(bpm)) + 1);
}

// 박자가 다 끝나는 시각 = 마지막 박 다음 한 칸
export const rhythmLengthMs = (bpm, beats) => beats * beatIntervalMs(bpm);

// 이번 입에 리듬을 할지: always / sometimes(1/3) / off
export function shouldRunRhythm(frequency, rand) {
  if (frequency === 'off') return false;
  if (frequency === 'sometimes') return rand() < 1 / 3;
  return true;
}

// 둘째 모드 음성을 낼 박자인지: BPM 70 초과면 2박마다
export const voiceOnBeat = (i, bpm) => bpm <= 70 || i % 2 === 0;

// "리듬 친구!" 덧붙일지: 끝까지 재생한 입에서 1/5, 아이 행동과 무관
export const addRhythmFriend = (rand) => rand() < 1 / 5;

// 단짝 단계별로 박자를 가끔 놓치는 확률 — 초기값, 사용 후 조정 (이 상수 한 곳에서만 바꾼다)
export const HOP_MISS_RATE = { baby: 1 / 4, child: 1 / 10, adult: 0 };

// 박자 하나의 화면 처리. 점은 항상 채우고, 놓치는 박자는 단짝 통통(hop)만 생략한다
export function beatView(n, stage, rand) {
  const miss = HOP_MISS_RATE[stage] ?? 0;
  return { filled: n, hop: miss === 0 || rand() >= miss };
}
