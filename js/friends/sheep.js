// 양 몽실이 — 얼굴·곱슬 털 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

const puffs = (list, fill = 'wool') => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${fill})"/>`).join('');
const curl = (x, y) => `<path d="M${x} ${y} q5 -7 10 0 q1 5 -4 5" fill="none" stroke="#dccbe0" stroke-width="2" stroke-linecap="round"/>`;
const ear = '<path d="M60 84 C44 74 26 82 24 96 C32 106 50 104 60 96Z" fill="url(#skin)"/><path d="M55 88 C45 83 35 87 32 94 C39 99 49 98 55 94Z" fill="url(#pink)"/>';
const cap = `${puffs([[58, 70, 14], [142, 70, 14], [70, 55, 17], [130, 55, 17], [88, 46, 18], [112, 46, 18], [100, 58, 17]])}${curl(74, 56)}${curl(97, 48)}${curl(119, 57)}`;
const woolBody = `${puffs([[72, 146, 13], [128, 146, 13], [66, 164, 15], [134, 164, 15], [64, 186, 16], [136, 186, 16], [74, 204, 15], [126, 204, 15], [100, 208, 15]])}<ellipse cx="100" cy="174" rx="34" ry="42" fill="url(#wool)"/>${curl(80, 172)}${curl(108, 164)}${curl(96, 192)}${curl(120, 186)}${curl(70, 192)}`;
const vest = `${D.tee('#fffaf5')}${D.skirt('url(#lilac)')}<path d="M60 194 Q100 206 140 194" fill="none" stroke="#efe6fb" stroke-width="3"/>`
  + '<path d="M80 133 L92 134 L100 152 L108 134 L120 133 C128 146 131 162 131 176 C112 181 88 181 69 176 C69 162 72 146 80 133Z" fill="url(#mint)"/>'
  + '<path d="M70 169 C88 174 112 174 130 169" stroke="#fffaf5" stroke-width="3" stroke-dasharray="4 3" fill="none"/>'
  + D.star(83, 156, 0.55, '#ffe39a') + D.star(117, 156, 0.55, '#ffe39a');

export const sheep = {
  id: 'sheep', group: 'home', nickname: '몽실이', realName: '양',
  fact: '털을 깎아도 다시 자라요', factReviewed: true,
  catchphrase: '매애!', motion: 'bounce',
  sound: [[494, 466, 0, 0.1], [494, 466, 0.1, 0.1], [494, 466, 0.2, 0.1], [494, 466, 0.3, 0.1], [494, 440, 0.4, 0.2]],
  colors: {
    wool: ['#ffffff', '#fbf6fb', '#e9dcec'], woolFar: ['#f3ebf4', '#e8dcea', '#d8c8dc'],
    skin: ['#ffe9cf', '#f8d6b0', '#e6b98b'], skinFar: ['#efcda6', '#e2b98c', '#cda276'],
  },
  stageOverrides: { baby: { accessory: 0.66 }, child: { accessory: 0.84 } },
  svg: {
    head: `${ear}${D.mirror(ear)}${D.shape(D.HEAD_PATH, 'skin')}`,
    eyes: [[80, 96], [120, 96]],
    face: `${D.blush(111)}<path d="M94 106 q6 5 12 0 q-1 5 -6 6 q-5 -1 -6 -6Z" fill="#f28fb5"/>${D.mouth(113, '#8a6450')}`,
    body: woolBody,
    limbs: { legs: D.feet('skin', '#c99c6e'), arm: D.arm('skin', '#d6a878') },
    tail: [{ x: 134, y: 196, d: puffs([[142, 194, 11], [150, 188, 8]]) }],
    accessory: { back: [], front: [{ x: 100, y: 62, d: cap }] },
    quad: {
      near: 'skin', far: 'skinFar', tail: puffs([[34, 168, 11], [27, 162, 8]]),
      mark: `${puffs([[46, 172, 17], [54, 190, 17], [74, 196, 17], [96, 197, 17], [118, 195, 17], [136, 184, 16], [60, 158, 16], [82, 154, 17], [104, 154, 17], [126, 162, 17], [90, 176, 26]])}${curl(56, 172)}${curl(78, 166)}${curl(92, 184)}${curl(70, 190)}`,
    },
  },
  wear: {
    child: { head: `<path d="M50 80 C42 68 32 72 34 81 C35 89 44 90 50 84 C56 90 65 89 66 81 C68 72 58 68 50 80Z" fill="#f6a3c6"/><circle cx="50" cy="82" r="3.6" fill="#fffaf5"/>` },
    adult: {
      legs: D.shoes('skin', '#fffaf5', 'mint', D.strap('#4fa893')),
      body: vest,
      sleeve: D.sleeve('#fffaf5', '#a9e3d3'),
      over: D.collar('#fffaf5', '#d8ece6', '#f9a9cb'),
      head: '<path d="M60 58 C60 16 140 16 140 58Z" fill="url(#pink)"/><path d="M80 34 L76 54 M100 28 V54 M120 34 L124 54" stroke="#fde3ee" stroke-width="3" stroke-linecap="round"/><rect x="54" y="50" width="92" height="17" rx="8.5" fill="#fffaf5"/><path d="M66 54 v9 M78 54 v9 M90 54 v9 M102 54 v9 M114 54 v9 M126 54 v9" stroke="#f3cfdf" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="20" r="12" fill="#fffaf5"/>'
        + D.flower(134, 60, 1.05, '#cdb4f2'),
    },
  },
};
