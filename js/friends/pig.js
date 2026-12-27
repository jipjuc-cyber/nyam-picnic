// 돼지 핑코 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/pig-*.webp)

export const pig = {
  id: 'pig', group: 'home', nickname: '핑코', realName: '돼지',
  fact: '코로 냄새를 아주 잘 맡아요', factReviewed: true,
  catchphrase: '꿀꿀!', motion: 'squash',
  sound: [[262, 220, 0, 0.14], [262, 220, 0.2, 0.18]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 69.4, eye: [21.2, 110.2], neck: 144.1, hand: [59.7, 178.3] },
    adult: { top: 37.6, eye: [21.5, 81.0], neck: 116.6, hand: [54.9, 163.7] },
  },
};
