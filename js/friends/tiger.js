// 호랑이 줄무늬 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/tiger-*.webp)

export const tiger = {
  id: 'tiger', group: 'zoo', nickname: '줄무늬', realName: '호랑이',
  fact: '호랑이마다 줄무늬 모양이 달라요', factReviewed: true,
  catchphrase: '어흥!', motion: 'squash',
  sound: [[165, 220, 0, 0.26], [196, 294, 0.32, 0.45]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 67.8, eye: [21.2, 110.7], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 37.1, eye: [21.5, 81.6], neck: 116.6, hand: [54.9, 163.7] },
  },
};
