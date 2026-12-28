// 단짝과 함께 걷는 아이 그림과 꾸미기 색 — 기본 그림 위에 고른 색 조각만 겹친다. 자라지 않고, 식사 결과로 달라지지 않는다

// 그림을 바꾸면 이 번호를 올린다 → 태블릿이 기억한 예전 그림 대신 새 그림을 받는다
const ART = '?v=3';

export const KIDS = ['lilac', 'sunny'];
export const POSES = ['stand', 'walk', 'wave'];

// 고를 수 있는 색: id → 단추에 보일 색. 그림은 tools/recolor.py가 같은 id로 만든다
const DREAM = 'linear-gradient(#d4c2fa, #acdcfa)';
export const LOOKS = {
  hair: {
    dream: DREAM, rainbow: 'linear-gradient(90deg, #ffb0d0, #ffcba0, #ffec96, #b0e8b2, #a0d6fa, #ceb8fa)',
    brown: '#a87a5c', black: '#5a5366', blonde: '#ffe29c', pink: '#ffbad6', mint: '#ace6d0', sky: '#aad8fa',
  },
  dress: { purple: '#e0ccf2', pink: '#ffc4d8', yellow: '#ffe89e', sky: '#bcdefa', mint: '#b8e8d4', white: '#fcfaf8' },
  shoes: { dream: DREAM, blue: '#b6daf8', pink: '#ffbed4', yellow: '#ffe28c', mint: '#b0e4d0', white: '#faf8f6' },
};
export const SLOTS = Object.keys(LOOKS);

const DEFAULT_LOOK = {
  lilac: { hair: 'dream', dress: 'purple', shoes: 'dream' },
  sunny: { hair: 'rainbow', dress: 'pink', shoes: 'blue' },
};

// 저장에는 바꾼 것만 있다. 빈 자리와 모르는 색은 처음 모습
export function lookOf(id, look) {
  const base = DEFAULT_LOOK[id];
  return Object.fromEntries(SLOTS.map((s) => [s, Object.hasOwn(LOOKS[s], look?.[s] ?? '') ? look[s] : base[s]]));
}

export function kidPictures(id, pose, look) {
  if (!KIDS.includes(id) || !POSES.includes(pose)) return [];
  const now = lookOf(id, look);
  const changed = SLOTS.filter((s) => now[s] !== DEFAULT_LOOK[id][s]);
  return [`img/kids/${id}-${pose}.webp${ART}`, ...changed.map((s) => `img/kids/looks/${id}-${pose}-${s}-${now[s]}.webp${ART}`)];
}

// 고르지 않았거나 모르는 아이면 빈 글자 → 단짝 혼자 걷는다
export function renderKid(id, pose, look) {
  const layers = kidPictures(id, pose, look).map((src) => `<img src="${src}" alt="" draggable="false">`).join('');
  return layers && `<span class="kid-art">${layers}</span>`;
}
