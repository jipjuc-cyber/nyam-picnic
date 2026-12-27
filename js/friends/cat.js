// 고양이 냥냥이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/cat-*.webp)

export const cat = {
  id: 'cat', group: 'home', nickname: '냥냥이', realName: '고양이',
  fact: '수염으로 좁은 길을 느낄 수 있어요', factReviewed: true,
  catchphrase: '냐옹!', motion: 'sway',
  sound: [[523, 784, 0, 0.22], [784, 494, 0.22, 0.4]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 69.4, eye: [21.2, 110.7], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 39.2, eye: [21.5, 81.6], neck: 116.6, hand: [54.9, 163.7] },
  },
};
