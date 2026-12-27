// 판다 동글이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/panda-*.webp)

export const panda = {
  id: 'panda', group: 'zoo', nickname: '동글이', realName: '판다',
  fact: '대나무를 아주 좋아해요', factReviewed: true,
  catchphrase: '데굴!', motion: 'sway',
  sound: [[392, 494, 0, 0.2], [494, 392, 0.24, 0.34]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 69.4, eye: [18.6, 110.7], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 37.6, eye: [20.4, 81.3], neck: 116.6, hand: [54.9, 163.7] },
  },
};
