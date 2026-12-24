// 기린 길쭉이 — 얼굴·긴 목·무늬 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

const horn = '<path d="M84 60 L80 34" stroke="#f0c878" stroke-width="7" stroke-linecap="round"/><circle cx="79.5" cy="31" r="6.5" fill="url(#spot)"/>';
const ear = '<path d="M60 70 C44 56 30 58 26 66 C30 80 46 84 60 80Z" fill="url(#sand)"/><path d="M56 73 C46 65 38 64 33 67 C38 75 46 78 56 77Z" fill="url(#pink)"/>';
const spots = (list) => list.map(([x, y, rx, ry, t]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#spot)" transform="rotate(${t} ${x} ${y})"/>`).join('');
// 긴 목: 머리는 그대로 두고 몸이 아래로 이어진다
const neck = (top) => `<path d="M84 ${top} L81 156 Q82 172 100 172 Q118 172 119 156 L116 ${top}Z" fill="url(#sand)"/>`;
const knit = `${D.tee('#fffaf5')}<path d="M74 146 H126 M71 156 H129 M70 166 H130" stroke="#a9d3f0" stroke-width="3"/>`
  + '<path d="M70 172 L130 172 L143 206 C128 215 72 215 57 206Z" fill="url(#pink)"/><path d="M84 176 L76 209 M100 176 V212 M116 176 L124 209" stroke="#e58bb2" stroke-width="1.8" opacity=".7"/>';

export const giraffe = {
  id: 'giraffe', group: 'zoo', nickname: '길쭉이', realName: '기린',
  fact: '목이 길어서 높은 나뭇잎도 먹을 수 있어요', factReviewed: true,
  catchphrase: '길쭉!', motion: 'stretch',
  sound: [[262, 523, 0, 0.9]],
  colors: {
    sand: ['#fff0c4', '#fbdc98', '#e8bd6c'], sandFar: ['#f1d08a', '#e2bb70', '#cda257'],
    spot: ['#dba468', '#c98a4d', '#b3743a'],
  },
  stageOverrides: { baby: { accessory: 0.7 }, child: { accessory: 0.85 } },
  neckLength: { baby: 16, child: 22, adult: 36 },
  svg: {
    defs: `<clipPath id="headClip"><path d="${D.HEAD_PATH}"/></clipPath><clipPath id="bodyClip"><path d="${D.BODY_PATH}"/></clipPath>`,
    neck: (len) => `${neck(120)}${spots([[90, 142, 6, 5, 20], [109, 150, 7, 5, -15]].concat(len > 30 ? [[108, 134, 5, 4, 10]] : []))}`,
    head: `${D.shape(D.HEAD_PATH, 'sand')}<g clip-path="url(#headClip)">${spots([[64, 66, 12, 9, -30], [138, 68, 11, 9, 35], [100, 54, 9, 6, 0], [146, 96, 7, 9, 0]])}</g>`,
    eyes: [[79, 90], [121, 90]],
    face: `${D.blush(108)}<ellipse cx="100" cy="115" rx="25" ry="16" fill="#fff8e6"/><ellipse cx="92" cy="109" rx="2.4" ry="3" fill="#b98a5c"/><ellipse cx="108" cy="109" rx="2.4" ry="3" fill="#b98a5c"/>${D.mouth(118, '#8a6040')}`,
    body: `${D.shape(D.BODY_PATH, 'sand')}<g clip-path="url(#bodyClip)">${spots([[68, 168, 8, 10, 10], [134, 172, 9, 11, -10], [70, 200, 9, 8, 0], [128, 204, 9, 8, 0]])}</g>${D.belly('#fff8e6')}`,
    limbs: { legs: D.feet('spot', '#8f5a2a'), arm: D.arm('sand', '#d9a95a', '#c98a4d') },
    tail: [{ x: 134, y: 200, d: '<path d="M132 202 C148 202 156 192 154 178" fill="none" stroke="#efc67c" stroke-width="6" stroke-linecap="round"/><ellipse cx="154" cy="172" rx="6" ry="9" fill="url(#spot)"/>' }],
    accessory: { back: [{ x: 84, y: 62, d: horn }, { x: 116, y: 62, d: D.mirror(horn) }, { x: 58, y: 76, d: ear }, { x: 142, y: 76, d: D.mirror(ear) }], front: [] },
    quad: {
      near: 'sand', far: 'sandFar', paw: '#c98a4d',
      tail: '<path d="M40 172 C24 174 20 184 20 194" fill="none" stroke="#efc67c" stroke-width="6" stroke-linecap="round"/><ellipse cx="20" cy="198" rx="6" ry="9" fill="url(#spot)"/>',
      mark: spots([[60, 166, 10, 7, -10], [84, 176, 9, 7, 15], [66, 188, 8, 6, 0], [106, 190, 9, 6, 0]]),
    },
  },
  wear: {
    child: { neck: `<path d="M100 141 C88 130 78 134 79 143 C80 152 90 152 100 145 C110 152 120 152 121 143 C122 134 112 130 100 141Z" fill="url(#pink)"/><circle cx="100" cy="143" r="4.5" fill="#fffaf5"/>` },
    adult: {
      legs: D.shoes('sand', '#fffaf5', 'pink', D.strap('#e07fa9')),
      body: knit,
      sleeve: `${D.sleeve('#fffaf5', '#a9d3f0')}`,
      neck: '<path d="M77 116 C88 126 112 126 123 116 L125 131 C112 142 88 142 75 131Z" fill="url(#denim)"/><path d="M107 130 L121 128 L125 164 L111 166Z" fill="url(#denim)"/><path d="M112 165 v7 M117 165 v7 M122 164 v7" stroke="#6593cf" stroke-width="2.4" stroke-linecap="round"/><path d="M110 154 l14 -1.5" stroke="#dcebfb" stroke-width="3"/>',
      head: `<path d="M58 62 C60 36 112 28 134 48 C140 56 132 64 120 63 C98 61 78 62 64 70 C58 72 57 67 58 62Z" fill="url(#pink)"/><path d="M96 37 l2 -8" stroke="#e07fa9" stroke-width="4.5" stroke-linecap="round"/>${D.flower(126, 60, 0.95, '#fffaf5')}`,
    },
  },
};
