// 양 몽실이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/sheep-*.webp)

export const sheep = {
  id: 'sheep', group: 'home', nickname: '몽실이', realName: '양',
  fact: '털을 깎아도 다시 자라요', factReviewed: true,
  catchphrase: '매애!', motion: 'bounce',
  sound: [[494, 466, 0, 0.1], [494, 466, 0.1, 0.1], [494, 466, 0.2, 0.1], [494, 466, 0.3, 0.1], [494, 440, 0.4, 0.2]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 61.7, eye: [21.2, 112.8], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 27.2, eye: [21.5, 82.1], neck: 116.6, hand: [54.9, 163.7] },
  },
};
