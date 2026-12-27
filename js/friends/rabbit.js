// 토끼 깡총이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/rabbit-*.webp)

export const rabbit = {
  id: 'rabbit', group: 'zoo', nickname: '깡총이', realName: '토끼',
  fact: '긴 귀로 작은 소리도 잘 들어요', factReviewed: true,
  catchphrase: '깡총!', motion: 'jump',
  sound: [[660, 660, 0, 0.12], [990, 990, 0.16, 0.2]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 70.2, eye: [21.2, 110.2], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 38.1, eye: [21.5, 81.0], neck: 116.6, hand: [54.9, 163.7] },
  },
};
