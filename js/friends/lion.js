// 사자 사자왕 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/lion-*.webp)

export const lion = {
  id: 'lion', group: 'zoo', nickname: '사자왕', realName: '사자',
  fact: '아빠 사자는 목둘레에 갈기가 있어요', factReviewed: true,
  catchphrase: '크앙!', motion: 'sway',
  sound: [[196, 330, 0, 0.5], [330, 262, 0.5, 0.4]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 61.7, eye: [21.2, 109.9], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 21.9, eye: [21.5, 80.2], neck: 116.6, hand: [54.9, 163.7] },
  },
};
