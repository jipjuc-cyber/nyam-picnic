// 기린 길쭉이 — 이름·소리·움직임과 옷 자리 (그림은 img/friends/giraffe-*.webp)

export const giraffe = {
  id: 'giraffe', group: 'zoo', nickname: '길쭉이', realName: '기린',
  fact: '목이 길어서 높은 나뭇잎도 먹을 수 있어요', factReviewed: true,
  catchphrase: '길쭉!', motion: 'stretch',
  sound: [[262, 523, 0, 0.9]],
  // 그림 좌표: 모자가 얹히는 높이, 눈(가운데에서 좌우로, 높이), 목, 물건을 드는 손
  fit: {
    child: { top: 57.2, eye: [21.2, 93.5], neck: 141.2, hand: [59.7, 178.3] },
    adult: { top: 10.6, eye: [21.5, 46.9], neck: 109.4, hand: [54.9, 163.7] },
  },
};
