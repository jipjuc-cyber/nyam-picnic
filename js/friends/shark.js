// 상어 샤샤 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/shark-*.webp)

export const shark = {
  id: 'shark', group: 'sea', nickname: '샤샤', realName: '상어',
  fact: '이가 빠져도 새로 나요', factReviewed: true,
  catchphrase: '슈웅!', motion: 'jump',
  sound: [[494, 988, 0, 0.34], [988, 740, 0.36, 0.3]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 69.4, eye: [21.7, 109.9], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 38.1, eye: [21.7, 81.0], neck: 116.6, hand: [54.9, 163.7] },
  },
};
