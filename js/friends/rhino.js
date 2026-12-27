// 코뿔소 뿔뿔이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/rhino-*.webp)

export const rhino = {
  id: 'rhino', group: 'zoo', nickname: '뿔뿔이', realName: '코뿔소',
  fact: '코뿔소의 뿔은 우리 손톱과 비슷한 것으로 되어 있어요', factReviewed: true,
  catchphrase: '쿵쿵!', motion: 'squash',
  sound: [[196, 165, 0, 0.2], [196, 165, 0.3, 0.26]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 68.9, eye: [22.0, 110.7], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 35.5, eye: [24.4, 79.5], neck: 116.6, hand: [54.9, 163.7] },
  },
};
