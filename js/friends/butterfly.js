// 나비 팔랑이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/butterfly-*.webp)

export const butterfly = {
  id: 'butterfly', group: 'home', nickname: '팔랑이', realName: '나비',
  fact: '발로 맛을 느낄 수 있어요', factReviewed: true,
  catchphrase: '팔랑!', motion: 'sway',
  sound: [[1047, 1047, 0, 0.14], [1319, 1319, 0.15, 0.14], [1568, 1568, 0.3, 0.3]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 69.1, eye: [21.2, 111.5], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 36.8, eye: [21.5, 81.3], neck: 116.6, hand: [54.9, 163.7] },
  },
};
