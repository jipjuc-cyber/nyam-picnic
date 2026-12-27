// 닭 꼬끼오 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/rooster-*.webp)

export const rooster = {
  id: 'rooster', group: 'home', nickname: '꼬끼오', realName: '닭',
  fact: '수탉은 아침에 "꼬끼오" 하고 울어요', factReviewed: true,
  catchphrase: '꼬끼오!', motion: 'jump',
  sound: [[523, 523, 0, 0.14], [659, 659, 0.17, 0.14], [784, 784, 0.34, 0.3], [659, 523, 0.66, 0.4]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 69.9, eye: [21.2, 110.7], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 39.2, eye: [21.5, 81.6], neck: 116.6, hand: [54.9, 163.7] },
  },
};
