// 티라노사우루스 티노 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/trex-*.webp)

export const trex = {
  id: 'trex', group: 'old', nickname: '티노', realName: '티라노사우루스',
  fact: '아주 먼 옛날에 살았어요', factReviewed: true,
  catchphrase: '쿠앙!', motion: 'squash',
  sound: [[165, 196, 0, 0.24], [220, 330, 0.3, 0.3], [330, 196, 0.6, 0.4]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 66.7, eye: [23.3, 106.2], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 34.4, eye: [24.4, 75.7], neck: 116.6, hand: [54.9, 163.7] },
  },
};
