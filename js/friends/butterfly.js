// 나비 팔랑이 — 얼굴·더듬이 한 벌, 애벌레 → 작은 나비 → 꾸민 나비 (사용자 결정 B안)

import * as D from '../draw/parts.js';

const antenna = '<path d="M86 60 C84 40 78 26 66 18" fill="none" stroke="#9cc07a" stroke-width="4.5" stroke-linecap="round"/><circle cx="65" cy="17" r="6.5" fill="#f9a9cb"/>';
const wing = '<path d="M98 164 C74 104 16 92 9 126 C4 158 50 176 98 170Z" fill="url(#pink)"/><path d="M98 168 C58 166 22 182 32 206 C44 226 86 208 100 178Z" fill="url(#lilac)"/>'
  + '<path d="M84 156 C68 126 32 112 24 130 C22 148 54 162 84 160Z" fill="#fde3ee"/><circle cx="36" cy="134" r="6" fill="#ffe39a"/><circle cx="54" cy="142" r="4.5" fill="#ffe39a"/><path d="M80 178 C60 178 44 188 48 200 C56 208 74 196 84 182Z" fill="#efe6fb"/><circle cx="58" cy="194" r="4.5" fill="#ffe39a"/>';
const segment = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#leaf)"/><path d="M${x - 5} ${y + r - 2} v7 M${x + 6} ${y + r - 2} v7" stroke="#8fb56c" stroke-width="5" stroke-linecap="round"/>`;
const ruffle = (y, w, color) => `<path d="M${100 - w * 0.6} ${y - 20} L${100 + w * 0.6} ${y - 20} L${100 + w} ${y} ${Array.from({ length: 8 }, () => `q${-w / 8} 9 ${-w / 4} 0`).join(' ')}Z" fill="${color}"/>`;
const tutu = `${ruffle(206, 54, '#fbc4da')}${ruffle(198, 50, '#fde3ee')}${ruffle(190, 45, '#fbb4d3')}`
  + '<path d="M80 134 C90 142 110 142 120 134 C127 146 129 160 126 173 C112 178 88 178 74 173 C71 160 73 146 80 134Z" fill="url(#lilac)"/><path d="M73 169 C88 175 112 175 127 169" stroke="#fffaf5" stroke-width="4" fill="none"/>'
  + [[70, 190], [88, 196], [112, 195], [131, 189]].map(([x, y]) => D.star(x, y, 0.35, '#ffe39a')).join('');

export const butterfly = {
  id: 'butterfly', group: 'home', nickname: '팔랑이', realName: '나비',
  fact: '발로 맛을 느낄 수 있어요', factReviewed: true,
  catchphrase: '팔랑!', motion: 'sway',
  sound: [[1047, 1047, 0, 0.14], [1319, 1319, 0.15, 0.14], [1568, 1568, 0.3, 0.3]],
  colors: { leaf: ['#f4fbdf', '#d9edb4', '#b4d489'] },
  stageOverrides: { baby: { accessory: 0.55 }, child: { accessory: 0.95 } },
  svg: {
    head: `${D.shape(D.HEAD_PATH, 'leaf')}<path d="M100 72 C112 62 140 70 141 97 C141 118 122 128 100 128 C78 128 59 118 59 97 C60 70 88 62 100 72Z" fill="#fff8e8"/>`,
    eyes: [[80, 95], [120, 95]],
    face: `${D.blush(111)}${D.mouth(108, '#8a6450')}`,
    body: `${D.shape(D.BODY_PATH, 'leaf')}<path d="M66 172 Q100 184 134 172 M63 190 Q100 203 137 190" stroke="#fdf6c8" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    limbs: { legs: D.feet('leaf', '#8fb56c'), arm: D.arm('leaf', '#9cc07a') },
    wings: true,
    tail: [{ x: 100, y: 166, d: wing + D.mirror(wing) }],
    accessory: { back: [{ x: 86, y: 60, d: antenna }, { x: 114, y: 60, d: D.mirror(antenna) }], front: [] },
    babyBody: {
      head: [38, 44], shadow: 78,
      body: `${segment(30, 204, 14)}${segment(50, 198, 18)}${segment(76, 194, 21)}${segment(104, 194, 23)}${segment(130, 196, 22)}<circle cx="50" cy="194" r="4.5" fill="#ffe39a"/><circle cx="76" cy="189" r="5" fill="#f9a9cb"/><circle cx="104" cy="188" r="5" fill="#ffe39a"/>`,
    },
  },
  wear: {
    child: { head: '<circle cx="66" cy="19" r="8" fill="url(#sun)"/><circle cx="134" cy="19" r="7" fill="url(#sun)"/><path d="M60 19 h12 M66 21 v4 M128 19 h12 M134 21 v4" stroke="#c8903a" stroke-width="1.7" stroke-linecap="round"/>' },
    adult: {
      legs: D.shoes('leaf', '#fffaf5', 'pink', D.strap('#e07fa9')),
      body: tutu,
      sleeve: D.sleeve('#fde3ee', '#fbb4d3'),
      over: D.flower(100, 146, 0.9, '#fffaf5'),
      head: `<path d="M56 74 C70 46 130 46 144 74" fill="none" stroke="#cdb4f2" stroke-width="7" stroke-linecap="round"/>${[[66, 62, 0.75], [82, 54, 0.9], [100, 51, 1.1], [118, 54, 0.9], [134, 62, 0.75]].map(([x, y, k]) => D.star(x, y, k, '#ffe39a')).join('')}`,
    },
  },
};
