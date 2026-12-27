// 사자 사자왕 — 얼굴·갈기 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

// 갈기: 얼굴 뒤를 둥글게 두르는 털 뭉치
const tufts = (n, radius, size, fill) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2;
  return `<circle cx="${(100 + Math.sin(a) * radius).toFixed(1)}" cy="${(90 - Math.cos(a) * radius * 0.92).toFixed(1)}" r="${size}" fill="url(#${fill})"/>`;
}).join('');
const mane = `${tufts(14, 53, 16, 'maneDark')}${tufts(12, 45, 16, 'mane')}<circle cx="100" cy="88" r="48" fill="url(#mane)"/>`;
const ear = '<circle cx="62" cy="56" r="14" fill="url(#gold)"/><circle cx="63" cy="58" r="7.5" fill="url(#pink)"/>';
const cardigan = `${D.tee('#fffaf5')}<path d="M100 160 V184" stroke="#f3e3d3" stroke-width="2"/>`
  + '<path d="M80 132 C72 146 68 164 67 190 L92 190 C93 168 92 148 88 134Z M120 132 C128 146 132 164 133 190 L108 190 C107 168 108 148 112 134Z" fill="url(#sun)"/>'
  + `<path d="M72 182 h19 M109 182 h19" stroke="#fff3cf" stroke-width="3"/>${D.flower(80, 172, 0.5, '#fffaf5', '#f3a95f')}${D.flower(121, 172, 0.5, '#fffaf5', '#f3a95f')}`;
const pleats = '<path d="M68 182 L132 182 L148 207 C134 216 66 216 52 207Z" fill="url(#mint)"/><path d="M80 184 L70 211 M93 184 L89 213 M107 184 L111 213 M120 184 L130 211" stroke="#5fb5a1" stroke-width="1.8" opacity=".6"/>';

export const lion = {
  id: 'lion', group: 'zoo', nickname: '사자왕', realName: '사자',
  fact: '아빠 사자는 목둘레에 갈기가 있어요', factReviewed: true,
  catchphrase: '크앙!', motion: 'sway',
  sound: [[196, 330, 0, 0.5], [330, 262, 0.5, 0.4]],
  colors: {
    gold: ['#ffe2a6', '#f8cb7c', '#e3aa55'], goldFar: ['#eec07a', '#dfab60', '#cb9449'],
    mane: ['#eba765', '#d98c49', '#bf7236'], maneDark: ['#d48a4b', '#bd7338', '#a5602c'],
  },
  stageOverrides: { baby: { accessory: 0.62 }, child: { accessory: 0.84 } },
  dressNeckY: 17,   // 갈기에 목 장식이 가려지지 않게
  svg: {
    head: `${D.mirror(ear)}${ear}${D.shape(D.HEAD_PATH, 'gold')}`,
    eyes: [[80, 94], [120, 94]],
    face: `${D.blush(110)}<ellipse cx="100" cy="113" rx="18" ry="13" fill="#fff8ea"/><path d="M93 102 h14 q2 0 .8 2 l-5.6 6 q-2.2 2 -4.4 0 l-5.6 -6 q-1.2 -2 .8 -2Z" fill="#9a6244"/>${D.mouth(113, '#8a5a3c')}<path d="M84 111h.1M81 116h.1M116 111h.1M119 116h.1" stroke="#c99a66" stroke-width="2.6" stroke-linecap="round"/>`,
    body: `${D.shape(D.BODY_PATH, 'gold')}${D.belly('#fff4dc')}`,
    limbs: { legs: D.feet('gold', '#cb9449'), arm: D.arm('gold', '#d29a4e') },
    tail: [{ x: 134, y: 200, d: '<path d="M132 204 C156 206 166 188 160 168" fill="none" stroke="#e9b565" stroke-width="7" stroke-linecap="round"/><path d="M160 172 C148 164 150 148 160 142 C170 148 174 162 160 172Z" fill="url(#mane)"/>' }],
    accessory: { back: [{ x: 100, y: 92, d: mane }], front: [] },
    quad: {
      near: 'gold', far: 'goldFar',
      tail: '<path d="M42 172 C20 172 14 158 18 142" fill="none" stroke="#e9b565" stroke-width="7" stroke-linecap="round"/><path d="M18 148 C7 140 10 126 19 121 C28 127 31 139 18 148Z" fill="url(#mane)"/>',
      mark: '<path d="M60 207 C74 195 116 195 132 205 C120 208 78 208 60 207Z" fill="#fff4dc"/>',
    },
  },
  wear: {
    child: { head: D.star(62, 70, 1.1, '#fffaf0') },
    adult: {
      legs: D.shoes('gold', '#fffaf5', 'sun', D.strap('#d99a3e')),
      body: `${pleats}${cardigan}`,
      sleeve: D.sleeve('url(#sun)', '#fff3cf'),
      over: D.collar('#fffaf5', '#f3e3d3', '#f9a9cb'),
      head: `${D.flower(46, 76, 1.35, '#fbb4d3')}${D.flower(42, 95, 0.95, '#fffaf5')}${D.flower(60, 71, 0.8, '#cdb4f2')}`,
    },
  },
};
