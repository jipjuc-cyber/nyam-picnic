// 돌고래 첨벙이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/dolphin-*.webp)

export const dolphin = {
  id: 'dolphin', group: 'sea', nickname: '첨벙이', realName: '돌고래',
  fact: '물 위로 올라와서 숨을 쉬어요', factReviewed: true,
  catchphrase: '첨벙!', motion: 'jump',
  sound: [[880, 1319, 0, 0.16], [988, 1480, 0.2, 0.16], [1319, 784, 0.42, 0.36]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 68.9, eye: [22.3, 110.2], neck: 144.1, hand: [57.1, 177.0] },
    adult: { top: 36.5, eye: [23.9, 81.0], neck: 116.6, hand: [49.6, 163.7] },
  },
};
