// 한 숟가락의 흐름 계산 — 순수 함수만. 지난 시간으로 "지금 무엇을 할 때인지"를 정한다

export const SPOONS = 15;                    // 한 번 소풍 = 15숟가락
const CHEW_MAX = 0.3;                        // 꼭꼭 한 번이 한 숟가락의 30%를 넘지 않게 (?min=1 같은 짧은 시험용)
const SHARE = { scoop: 0.25, side: 0.35 };   // 꼭꼭을 뺀 시간을 나누는 비율, 나머지는 쉬기 — 초기값, 사용 후 조정

// 순서: 밥 뜨기 → 꼭꼭 → 반찬 고르기 → 꼭꼭 → 쉬기. 숟가락이 바뀌는 순간이 "반짝"
export function makePlan(durationMs, chewMs) {
  const length = durationMs / SPOONS;
  const chew = Math.min(chewMs, length * CHEW_MAX);
  const free = length - chew * 2;
  const phases = [
    ['scoop', free * SHARE.scoop], ['chew', chew],
    ['side', free * SHARE.side], ['chew', chew],
    ['rest', free * (1 - SHARE.scoop - SHARE.side)],
  ];
  return { length, phases };
}

// 지난 시간 → { done: 켜진 별 수, step: 0~4, phase, offset: 이 단계에 들어온 지 몇 ms }
export function spoonAt(plan, elapsedMs) {
  const done = Math.min(SPOONS, Math.max(0, Math.floor(elapsedMs / plan.length)));
  let offset = Math.max(0, elapsedMs - done * plan.length);
  let step = 0;
  while (step < plan.phases.length - 1 && offset >= plan.phases[step][1]) offset -= plan.phases[step++][1];
  return { done, step, phase: plan.phases[step][0], offset };
}
