// 코알라 귀요미 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/koala-*.webp)

export const koala = {
  id: 'koala', group: 'zoo', nickname: '귀요미', realName: '코알라',
  fact: '나무 위에서 잠을 아주 많이 자요', factReviewed: true,
  catchphrase: '꼬옥!', motion: 'squash',
  sound: [[330, 330, 0, 0.18], [392, 392, 0.2, 0.18], [330, 262, 0.42, 0.4]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 68.9, eye: [21.2, 110.7], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 37.6, eye: [21.5, 81.0], neck: 116.6, hand: [54.9, 163.7] },
  },
};
