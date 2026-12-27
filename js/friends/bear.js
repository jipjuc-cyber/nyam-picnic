// 곰 포근이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/bear-*.webp)

export const bear = {
  id: 'bear', group: 'zoo', nickname: '포근이', realName: '곰',
  fact: '겨울에 오래오래 잠을 자는 곰이 많아요', factReviewed: true,
  catchphrase: '포근!', motion: 'sway',
  sound: [[220, 262, 0, 0.3], [262, 196, 0.34, 0.45]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 69.4, eye: [21.2, 110.2], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 38.1, eye: [21.5, 81.0], neck: 116.6, hand: [54.9, 163.7] },
  },
};
