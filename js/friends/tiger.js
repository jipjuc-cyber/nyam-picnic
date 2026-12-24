// 호랑이 줄무늬 — 얼굴·줄무늬·볼 털 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

const STRIPE = '#8a5a3c';
const ear = '<circle cx="64" cy="54" r="15" fill="url(#amber)"/><circle cx="65" cy="56" r="8.5" fill="#fff4e2"/><path d="M52 46 C56 38 68 37 74 42 C68 42 58 43 52 46Z" fill="#8a5a3c"/>';
const cheek = '<path d="M60 98 L38 100 L49 108 L36 116 L50 119 L44 130 L68 126Z" fill="#fff4e2" stroke="#fff4e2" stroke-width="4" stroke-linejoin="round"/>';
const stripes = (d) => `<path d="${d}" fill="${STRIPE}"/>`;
const side = stripes('M50 82 Q62 82 68 87 Q60 89 50 88Z M50 95 Q60 95 65 99 Q58 101 50 101Z');
const top = stripes('M96 48 H104 Q104 64 100 72 Q96 64 96 48Z M82 50 L89 49 Q92 60 91 67 Q84 60 82 50Z M118 50 L111 49 Q108 60 109 67 Q116 60 118 50Z');
const bodySide = stripes('M58 162 Q72 162 78 168 Q70 171 59 169Z M57 180 Q70 180 76 186 Q68 189 58 187Z M60 198 Q70 198 76 203 Q70 206 62 205Z');
const jacket = '<path d="M80 133 C70 146 66 162 66 178 L92 180 C94 164 93 148 88 134Z M120 133 C130 146 134 162 134 178 L108 180 C106 164 107 148 112 134Z" fill="url(#denim)"/><path d="M68 172 l23 2 M132 172 l-23 2" stroke="#dcebfb" stroke-width="1.6" stroke-dasharray="3 2.4"/><rect x="73" y="156" width="13" height="10" rx="3" fill="#7aa6dc" stroke="#dcebfb" stroke-width="1.2"/>'
  + D.star(121, 160, 0.6, '#ffe39a');

export const tiger = {
  id: 'tiger', group: 'zoo', nickname: '줄무늬', realName: '호랑이',
  fact: '호랑이마다 줄무늬 모양이 달라요', factReviewed: true,
  catchphrase: '어흥!', motion: 'squash',
  sound: [[165, 220, 0, 0.26], [196, 294, 0.32, 0.45]],
  colors: { amber: ['#ffd59a', '#f9b45f', '#e4943a'], amberFar: ['#eeb066', '#dd974a', '#c67f34'] },
  stageOverrides: { baby: { accessory: 0.5 }, child: { accessory: 0.78 } },
  svg: {
    defs: `<clipPath id="headClip"><path d="${D.HEAD_PATH}"/></clipPath><clipPath id="bodyClip"><path d="${D.BODY_PATH}"/></clipPath>`,
    head: `${ear}${D.mirror(ear)}${D.shape(D.HEAD_PATH, 'amber')}<g clip-path="url(#headClip)">${top}${side}${D.mirror(side)}<ellipse cx="78" cy="122" rx="24" ry="18" fill="#fff4e2"/><ellipse cx="122" cy="122" rx="24" ry="18" fill="#fff4e2"/><ellipse cx="100" cy="130" rx="24" ry="15" fill="#fff4e2"/></g>`,
    eyes: [[80, 93], [120, 93]],
    face: `<circle cx="78" cy="76" r="4.5" fill="#fff4e2"/><circle cx="122" cy="76" r="4.5" fill="#fff4e2"/>${D.blush(111)}<path d="M94 104 h12 q2 0 .8 1.9 l-4.8 4.6 q-2 1.7 -4 0 l-4.8 -4.6 q-1.2 -1.9 .8 -1.900Z" fill="#f28fb5"/>${D.mouth(113, '#7a5642')}`,
    body: `${D.shape(D.BODY_PATH, 'amber')}<g clip-path="url(#bodyClip)">${bodySide}${D.mirror(bodySide)}</g>${D.belly('#fff4e2')}`,
    limbs: { legs: D.feet('amber', '#b8732c'), arm: `${D.arm('amber', '#cf8636')}<path d="M64 158 q7 1 11 5 M61.5 167 q6 0 10 4" stroke="${STRIPE}" stroke-width="3" stroke-linecap="round" fill="none"/>` },
    tail: [{ x: 134, y: 202, d: `<path d="M132 204 C162 206 170 184 160 160" fill="none" stroke="#f3a850" stroke-width="12" stroke-linecap="round"/><path d="M150 195 l8 9 M157 182 l11 3 M160 160 C162 164 163 167 164 170" stroke="${STRIPE}" stroke-width="5" stroke-linecap="round" fill="none"/>` }],
    accessory: { back: [{ x: 64, y: 112, d: cheek }, { x: 136, y: 112, d: D.mirror(cheek) }], front: [] },
    quad: {
      near: 'amber', far: 'amberFar',
      tail: `<path d="M44 174 C18 174 12 152 22 132" fill="none" stroke="#f3a850" stroke-width="12" stroke-linecap="round"/><path d="M14 158 l11 -3 M22 172 l7 -9 M22 132 C20 136 19 139 18 142" stroke="${STRIPE}" stroke-width="5" stroke-linecap="round" fill="none"/>`,
      mark: `<path d="M60 207 C74 195 116 195 132 205 C120 208 78 208 60 207Z" fill="#fff4e2"/>${stripes('M54 155 L62 153 Q66 166 63 176 Q55 166 54 155Z M72 152 L80 151 Q84 165 81 178 Q73 166 72 152Z M91 152 L99 151 Q102 162 99 172 Q92 164 91 152Z')}`,
    },
  },
  wear: {
    child: { head: `<path d="M53 76 C66 54 134 54 147 76" fill="none" stroke="#74c9b5" stroke-width="8" stroke-linecap="round"/>${D.star(136, 62, 0.95, '#ffe39a')}` },
    adult: {
      legs: D.shoes('amber', '#fffaf5', 'pink', D.laces('#fff')),
      body: `${D.tee('#fffaf5')}${D.skirt('url(#sun)')}<path d="M57 197 Q100 210 143 197" fill="none" stroke="#fff3cf" stroke-width="3"/>${jacket}`,
      sleeve: D.sleeve('url(#denim)', '#dcebfb'),
      over: D.star(100, 158, 0.75, '#f9a9cb'),
      head: `${D.sunglasses('#5fb5a1')}${D.flower(149, 78, 1.05, '#fbb4d3')}`,
    },
  },
};
