// 주꾸미 꼬물이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/octopus-*.webp)

export const octopus = {
  id: 'octopus', group: 'sea', nickname: '꼬물이', realName: '주꾸미',
  fact: '다리가 여덟 개예요', factReviewed: true,
  catchphrase: '꼬물!', motion: 'squash',
  sound: [[587, 659, 0, 0.12], [523, 587, 0.14, 0.12], [587, 659, 0.28, 0.12], [659, 494, 0.42, 0.3]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 57.2, eye: [21.2, 114.2], neck: 144.1, hand: [51.5, 175.7] },
    adult: { top: 20.6, eye: [22.8, 82.6], neck: 116.6, hand: [51.5, 165.1] },
  },
};
