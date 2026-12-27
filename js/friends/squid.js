// 오징어 쭈욱이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/squid-*.webp)

export const squid = {
  id: 'squid', group: 'sea', nickname: '쭈욱이', realName: '오징어',
  fact: '긴 팔 두 개와 다리 여덟 개가 있어요', factReviewed: true,
  catchphrase: '쭈욱!', motion: 'stretch',
  sound: [[392, 1047, 0, 0.7]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 53.0, eye: [21.2, 115.2], neck: 144.1, hand: [51.5, 175.7] },
    adult: { top: 13.2, eye: [21.5, 84.2], neck: 116.6, hand: [51.5, 164.3] },
  },
};
