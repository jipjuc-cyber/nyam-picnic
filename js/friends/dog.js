// 강아지 멍구 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/dog-*.webp)

export const dog = {
  id: 'dog', group: 'home', nickname: '멍구', realName: '강아지',
  fact: '냄새를 아주 잘 맡아요', factReviewed: true,
  catchphrase: '멍멍!', motion: 'bounce',
  sound: [[440, 330, 0, 0.12], [440, 330, 0.2, 0.14]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 68.9, eye: [21.2, 110.7], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 37.6, eye: [21.5, 81.6], neck: 116.6, hand: [54.9, 163.7] },
  },
};
