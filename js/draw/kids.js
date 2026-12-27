// 단짝과 함께 걷는 아이 그림 — 옷 색으로만 부른다. 자라지 않고, 식사 결과로 달라지지 않는다

export const KIDS = ['lilac', 'sunny'];
export const POSES = ['stand', 'walk', 'wave'];

export const kidPicture = (id, pose) => `img/kids/${id}-${pose}.webp`;

// 고르지 않았거나 모르는 아이면 빈 글자 → 단짝 혼자 걷는다
export const renderKid = (id, pose) =>
  (KIDS.includes(id) && POSES.includes(pose) ? `<img class="kid-art" src="${kidPicture(id, pose)}" alt="" draggable="false">` : '');
