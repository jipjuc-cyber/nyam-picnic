// 나무 새싹이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/tree-*.webp)

export const tree = {
  id: 'tree', group: 'dream', nickname: '새싹이', realName: '나무',
  fact: '나무는 햇빛을 받으며 자라요', factReviewed: true,
  catchphrase: '쏘옥!', motion: 'stretch',
  sound: [[523, 523, 0, 0.14], [587, 587, 0.16, 0.14], [698, 1047, 0.32, 0.4]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손, 옷보다 앞에 보일 부분(새싹)
  fit: {
    child: { top: 61.2, eye: [18.8, 107.8], neck: 143.8, hand: [61.0, 184.7],
      front: 'M114.6 23.5 L145.6 28.3 L129.7 47.4 L124.9 51.6 L118.5 50.6 L115.9 39.4Z' },
    adult: { top: 15.3, eye: [20.3, 66.2], neck: 106.5, hand: [51.8, 154.7],
      front: 'M117.2 -23.4 L149.8 -21.2 L150.1 0.5 L133.1 6.8 L122.5 6.8 L118.3 -6.4Z' },
  },
};
